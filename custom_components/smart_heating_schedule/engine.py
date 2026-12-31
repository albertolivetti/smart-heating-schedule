"""The scheduler: decides when to send which temperature to which room."""

from __future__ import annotations

import asyncio
from copy import deepcopy
from datetime import date, datetime, timedelta
from enum import StrEnum
import logging
import math
from typing import Any

from homeassistant.components.climate import ATTR_PRESET_MODE
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import (
    CALLBACK_TYPE,
    Context,
    Event,
    EventStateChangedData,
    HomeAssistant,
    callback,
)
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import entity_registry as er, issue_registry as ir
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import (
    async_call_later,
    async_track_point_in_time,
    async_track_state_change_event,
    async_track_time_change,
)
from homeassistant.helpers.start import async_at_started
from homeassistant.util import dt as dt_util
import voluptuous as vol

from .climate_control import (
    PresetTarget,
    Target,
    async_apply_target,
    async_restore,
    follows_target,
    snapshot,
)
from .const import (
    AWAY_PRESET,
    CONF_AWAY_TEMPERATURE,
    CONF_BOOST_TEMPERATURE,
    CONF_HOLIDAY_SENSOR,
    CONF_VACATION_CALENDAR,
    CONF_VACATION_KEYWORD,
    DEFAULT_AWAY_TEMPERATURE,
    DEFAULT_BOOST_TEMPERATURE,
    DEFAULT_VACATION_KEYWORD,
    DOMAIN,
    EVENT_BLOCK_STARTED,
    MAX_BOOST_HOURS,
    SIGNAL_ROOM_ADDED,
    SIGNAL_ROOM_REMOVED,
    SIGNAL_UPDATED,
)
from .models import (
    DayPlan,
    Program,
    RoomSchedule,
    Season,
    day_plan,
    default_room,
    default_seasons,
    season_for,
)
from .resolver import Segment, segment_at
from .store import ScheduleStore

_LOGGER = logging.getLogger(__name__)

RETRY_DELAY = 300
# How many days around today are asked whether they are holidays; the
# resolver looks this far too.
HOLIDAY_DAYS = 8
# How far ahead holidays and vacations are read, so the panel can show them.
VACATION_DAYS = 90


class Reason(StrEnum):
    """Why a room is being evaluated."""

    STARTUP = "startup"
    TRANSITION = "transition"
    AWAY = "away"
    EDIT = "edit"
    RETRY = "retry"
    FORCE = "force"
    EXPIRED = "expired"


class ScheduleEngine:
    """Applies room schedules to climate entities.

    Commands are only sent when the target changes (a block boundary, a
    season change, Away or an edit), so manual changes on a thermostat are
    kept until the next block and cloud APIs are not called needlessly.
    """

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: ScheduleStore) -> None:
        """Initialize the engine."""
        self.hass = hass
        self.entry = entry
        self.store = store
        self.segments: dict[str, Segment] = {}
        self.pending: set[str] = set()
        self.overridden: set[str] = set()
        self._sent_at: dict[str, datetime] = {}
        self.errors: dict[str, str] = {}
        self._started = False
        self._timers: dict[str, CALLBACK_TYPE] = {}
        self._retries: dict[str, CALLBACK_TYPE] = {}
        self._expiries: dict[str, CALLBACK_TYPE] = {}
        self._locks: dict[str, asyncio.Lock] = {}
        self._unsubs: list[CALLBACK_TYPE] = []
        self._away_end: CALLBACK_TYPE | None = None
        self.holidays: frozenset[date] = frozenset()
        self.vacations: frozenset[date] = frozenset()
        self._climate_unsub: CALLBACK_TYPE | None = None

    # ------------------------------------------------------------------
    # Lifecycle

    async def async_start(self) -> None:
        """Schedule the rooms."""
        self._unsubs.append(
            self.hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, self._registry_updated)
        )
        self._track_climate_entities()
        self._drop_past_return()
        if sources := [item for item in (self.holiday_sensor, self.vacation_calendar) if item]:
            # Ask again when a source changes or appears, and every night.
            self._unsubs.append(
                async_track_state_change_event(self.hass, sources, self._free_days_changed)
            )
            # A calendar's state says nothing about events added for later,
            # so it is also read every quarter of an hour.
            self._unsubs.append(
                async_track_time_change(
                    self.hass,
                    self._free_days_changed,
                    hour=None if self.vacation_calendar else 0,
                    minute=range(0, 60, 15) if self.vacation_calendar else 0,
                    second=30,
                )
            )
        for entity_id in self.store.rooms:
            self._update_segment(entity_id, dt_util.now())
        # A forced temperature that ran out while we were stopped is dropped:
        # the startup evaluation then applies the schedule again.
        for entity_id in list(self.store.forced):
            if entity_id in self.store.rooms and self._forced(entity_id):
                self._arm_expiry(entity_id)
            else:
                self._end_forcing(entity_id)
        self._unsubs.append(async_at_started(self.hass, self._async_at_started))

    async def _async_at_started(self, _hass: HomeAssistant) -> None:
        await self._async_load_holidays()
        await self._async_load_vacations()
        self._started = True
        self._check_missing_entities()
        await asyncio.gather(
            *(
                self.async_evaluate(entity_id, Reason.STARTUP)
                for entity_id in list(self.store.rooms)
            )
        )

    async def async_stop(self) -> None:
        """Cancel all timers and listeners."""
        for unsub in (
            *self._unsubs,
            *self._timers.values(),
            *self._retries.values(),
            *self._expiries.values(),
        ):
            unsub()
        self._unsubs.clear()
        self._timers.clear()
        self._retries.clear()
        self._expiries.clear()
        self._cancel_away_end()
        if self._climate_unsub:
            self._climate_unsub()
            self._climate_unsub = None

    # ------------------------------------------------------------------
    # Away

    @property
    def away(self) -> bool:
        """Return whether Away is on."""
        return self.store.away

    @property
    def away_temperature(self) -> float:
        """Return the temperature used for Away on thermostats without an away preset."""
        value = self.entry.options.get(CONF_AWAY_TEMPERATURE)
        if value is None:
            return DEFAULT_AWAY_TEMPERATURE.get(self.store.unit, DEFAULT_AWAY_TEMPERATURE["°C"])
        return float(value)

    async def async_set_away(
        self, away: bool, source: str | None = None, until: datetime | None = None
    ) -> None:
        """Turn Away on or off.

        ``source`` is a thermostat whose away preset was changed on the device
        or its card: it already is where the user put it, so nothing is sent
        to it, and leaving away there counts as a manual change.
        ``until`` is when Away turns itself off again.
        """
        if until is not None:
            until = dt_util.as_utc(until)
            if until <= dt_util.utcnow():
                raise _service_error("return_past")
        if away == self.store.away:
            if away and until is not None:
                self._set_return(until)
                self._notify()
            return
        self.store.away = away
        self._set_return(until if away else None)
        self.store.async_schedule_runtime_save()
        if away:
            # Leaving home cancels temperatures forced before.
            for entity_id in list(self.store.forced):
                self._end_forcing(entity_id)
        if source is not None and (segment := self.segments.get(source)) is not None:
            key, _ = self._target(source, segment)
            mode = "away" if away else "schedule"
            self._remember(source, {"key": key, "mode": mode, "temperature": segment.temperature})
        await asyncio.gather(
            *(self.async_evaluate(entity_id, Reason.AWAY) for entity_id in list(self.store.rooms))
        )
        self._notify()

    @property
    def boost_temperature(self) -> float:
        """Return the temperature of heating switched on for a few hours."""
        value = self.entry.options.get(CONF_BOOST_TEMPERATURE)
        if value is None:
            default = DEFAULT_BOOST_TEMPERATURE["°C"]
            return DEFAULT_BOOST_TEMPERATURE.get(self.store.unit, default)
        return float(value)

    async def async_set_return(self, until: datetime | None) -> None:
        """Be away until a time, or forget the return time and stay away."""
        if until is not None:
            await self.async_set_away(True, until=until)
            return
        self._set_return(None)
        self._notify()

    def _set_return(self, until: datetime | None) -> None:
        self.store.away_until = until.isoformat() if until else None
        self.store.async_schedule_runtime_save()
        self._arm_away_end()

    def _cancel_away_end(self) -> None:
        if self._away_end:
            self._away_end()
            self._away_end = None

    def _arm_away_end(self) -> None:
        self._cancel_away_end()
        if not self.store.away_until:
            return

        @callback
        def _back(_now: datetime) -> None:
            self._away_end = None
            self.hass.async_create_task(self.async_set_away(False))

        until = dt_util.parse_datetime(self.store.away_until)
        self._away_end = async_track_point_in_time(self.hass, _back, until)

    def _drop_past_return(self) -> None:
        """At startup: come back if the return time passed, else wait for it."""
        until = self.store.away_until and dt_util.parse_datetime(self.store.away_until)
        if not self.store.away or (until and until <= dt_util.utcnow()):
            if until:
                self.store.away = False
            self.store.away_until = None
            self.store.async_schedule_runtime_save()
        self._arm_away_end()

    # ------------------------------------------------------------------
    # Days off

    def _is_day_off(self, day: date) -> bool:
        iso = day.isoformat()
        return any(item["start"] <= iso <= item["end"] for item in self.store.days_off)

    async def async_add_days_off(self, start: date, end: date) -> None:
        """Make some days follow Sunday's program."""
        today = dt_util.now().date()
        if end < start or end < today:
            raise _service_error("days_off_invalid")
        item = {"start": start.isoformat(), "end": end.isoformat()}
        # Ranges well in the past no longer matter to any schedule.
        oldest = (today - timedelta(days=HOLIDAY_DAYS)).isoformat()
        kept = [old for old in self.store.days_off if old["end"] >= oldest and old != item]
        await self._async_set_days_off(sorted([*kept, item], key=lambda old: old["start"]))

    async def async_remove_days_off(self, start: date, end: date) -> None:
        """Forget days off that were added."""
        item = {"start": start.isoformat(), "end": end.isoformat()}
        await self._async_set_days_off([old for old in self.store.days_off if old != item])

    async def _async_set_days_off(self, days_off: list[dict[str, str]]) -> None:
        self.store.days_off = days_off
        self.store.async_schedule_save()
        await asyncio.gather(
            *(self.async_evaluate(entity_id, Reason.EDIT) for entity_id in list(self.store.rooms))
        )
        self._notify()

    # ------------------------------------------------------------------
    # Holidays

    @property
    def holiday_sensor(self) -> str | None:
        """Return the workday sensor that knows the holidays, if one is set."""
        return self.entry.options.get(CONF_HOLIDAY_SENSOR)

    async def _async_load_holidays(self) -> None:
        """Ask the workday sensor which weekdays from last week on are holidays."""
        if not (sensor := self.holiday_sensor):
            return
        today = dt_util.now().date()
        holidays = set()
        try:
            for offset in range(-HOLIDAY_DAYS, VACATION_DAYS + 1):
                day = today + timedelta(days=offset)
                if day.weekday() >= 5:
                    continue
                response = await self.hass.services.async_call(
                    "workday",
                    "check_date",
                    {"entity_id": sensor, "check_date": day},
                    blocking=True,
                    return_response=True,
                )
                if not response[sensor]["workday"]:
                    holidays.add(day)
        except (HomeAssistantError, vol.Invalid, KeyError) as err:
            # Keep what is already known; the next change asks again.
            _LOGGER.warning("Could not read the holidays from %s: %s", sensor, err)
            return
        self.holidays = frozenset(holidays)

    # ------------------------------------------------------------------
    # Vacations

    @property
    def vacation_calendar(self) -> str | None:
        """Return the calendar that holds the vacations, if one is set."""
        return self.entry.options.get(CONF_VACATION_CALENDAR)

    async def _async_load_vacations(self) -> None:
        """Read the days of the all-day vacation events around today."""
        if not (calendar := self.vacation_calendar):
            return
        keyword = self.entry.options.get(CONF_VACATION_KEYWORD, DEFAULT_VACATION_KEYWORD)
        keyword = keyword.strip().casefold() or DEFAULT_VACATION_KEYWORD
        today = dt_util.now().date()
        first = today - timedelta(days=HOLIDAY_DAYS)
        last = today + timedelta(days=VACATION_DAYS)
        vacations = set()
        try:
            response = await self.hass.services.async_call(
                "calendar",
                "get_events",
                {
                    "entity_id": calendar,
                    "start_date_time": dt_util.start_of_local_day(first),
                    "end_date_time": dt_util.start_of_local_day(last + timedelta(days=1)),
                },
                blocking=True,
                return_response=True,
            )
            for event in response[calendar]["events"]:
                # Events with a time of day, such as a few hours off, do not count.
                if len(event["start"]) != 10 or keyword not in event["summary"].casefold():
                    continue
                day = max(date.fromisoformat(event["start"]), first)
                # The end of an all-day event is the day after its last one.
                end = min(date.fromisoformat(event["end"]), last + timedelta(days=1))
                while day < end:
                    vacations.add(day)
                    day += timedelta(days=1)
        except (HomeAssistantError, vol.Invalid, KeyError, ValueError) as err:
            # Keep what is already known; the next reading asks again.
            _LOGGER.warning("Could not read the vacations from %s: %s", calendar, err)
            return
        self.vacations = frozenset(vacations)

    @callback
    def _free_days_changed(self, _event: Any) -> None:
        self.hass.async_create_task(self._async_refresh_free_days())

    async def _async_refresh_free_days(self) -> None:
        before = self.holidays, self.vacations
        await self._async_load_holidays()
        await self._async_load_vacations()
        if (self.holidays, self.vacations) == before:
            return
        await asyncio.gather(
            *(self.async_evaluate(entity_id, Reason.EDIT) for entity_id in list(self.store.rooms))
        )
        self._notify()

    def _target(self, entity_id: str, segment: Segment) -> tuple[str, Target]:
        """Return the target key and what to send for a segment."""
        if forced := self._forced(entity_id):
            return f"forced|{forced['temperature']}|{forced['until']}", forced["temperature"]
        if self.away:
            # Away never turns heating on where the schedule has it off.
            if segment.temperature is None:
                return "away|off", PresetTarget(AWAY_PRESET, None)
            return f"away|{self.away_temperature}", PresetTarget(AWAY_PRESET, self.away_temperature)
        return f"schedule|{segment.key}", segment.temperature

    # ------------------------------------------------------------------
    # Forced temperature

    def _forced(self, entity_id: str) -> dict[str, Any] | None:
        """Return the forced temperature of a room while it lasts."""
        forced = self.store.forced.get(entity_id)
        if forced is None:
            return None
        until = dt_util.parse_datetime(forced["until"])
        return forced if until and until > dt_util.utcnow() else None

    async def async_force(
        self, entity_id: str, temperature: float | None, until: datetime | None = None
    ) -> None:
        """Hold a temperature (None: heating off) until a time.

        It wins over the schedule and over Away. Without ``until`` it lasts
        until the current block ends.
        """
        room = self._require_room(entity_id)
        if until is None:
            segment = self.segments.get(entity_id)
            if segment is None or segment.end is None:
                raise _service_error("force_no_end", entity_id)
            until = segment.end
        until = dt_util.as_utc(until)
        if until <= dt_util.utcnow():
            raise _service_error("force_past", entity_id)
        # Without a schedule, remember what to go back to; forcing again
        # keeps what was there before the first time.
        previous = self.store.forced.get(entity_id, {}).get("restore")
        previous = previous or self.store.restoring.pop(entity_id, None)
        state = self.hass.states.get(entity_id)
        if not room.enabled and previous is None:
            if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
                raise _service_error("force_unavailable", entity_id)
            previous = snapshot(state)
        hours = math.ceil((until - dt_util.utcnow()).total_seconds() / 3600)
        self.store.forced[entity_id] = {
            "temperature": temperature,
            "until": until.isoformat(),
            # What the duration slider shows.
            "hours": min(hours, MAX_BOOST_HOURS),
        }
        if previous:
            self.store.forced[entity_id]["restore"] = previous
        self.store.async_schedule_runtime_save()
        self._arm_expiry(entity_id)
        await self.async_evaluate(entity_id, Reason.FORCE)

    async def async_boost(self, entity_id: str, hours: int) -> None:
        """Heat at the boost temperature for some hours; 0 ends it."""
        if hours:
            until = dt_util.utcnow() + timedelta(hours=hours)
            await self.async_force(entity_id, self.boost_temperature, until)
        elif self._forced(entity_id):
            await self.async_resume(entity_id)

    def boost_hours(self, entity_id: str) -> int:
        """Return the hours asked for while a forced temperature lasts, else 0."""
        forced = self._forced(entity_id)
        return forced.get("hours", 0) if forced else 0

    def _arm_expiry(self, entity_id: str) -> None:
        if unsub := self._expiries.pop(entity_id, None):
            unsub()
        until = dt_util.parse_datetime(self.store.forced[entity_id]["until"])

        @callback
        def _expired(_now: datetime) -> None:
            self._expiries.pop(entity_id, None)
            self._end_forcing(entity_id)
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.EXPIRED))

        self._expiries[entity_id] = async_track_point_in_time(self.hass, _expired, until)

    def _end_forcing(self, entity_id: str) -> None:
        """Forget the forced temperature of a room; nothing is sent."""
        if unsub := self._expiries.pop(entity_id, None):
            unsub()
        if (forced := self.store.forced.pop(entity_id, None)) is None:
            return
        room = self.store.rooms.get(entity_id)
        if room is not None and not room.enabled and "restore" in forced:
            self.store.restoring[entity_id] = forced["restore"]
        self.store.async_schedule_runtime_save()

    # ------------------------------------------------------------------
    # Evaluating and applying

    async def async_evaluate(self, entity_id: str, reason: Reason) -> None:
        """Work out the current segment of a room and apply it when needed."""
        lock = self._locks.setdefault(entity_id, asyncio.Lock())
        async with lock:
            room = self.store.rooms.get(entity_id)
            if room is None:
                return
            previous = self.segments.get(entity_id)
            segment = self._update_segment(entity_id, dt_util.now())
            if self._started:
                if segment is not None:
                    self.store.restoring.pop(entity_id, None)
                if segment is not None or self._forced(entity_id):
                    await self._async_apply(room, segment, reason)
                elif entity_id in self.store.restoring:
                    await self._async_restore(entity_id)
                if (
                    segment is not None
                    and reason is Reason.TRANSITION
                    and previous is not None
                    and previous.key != segment.key
                ):
                    self._fire_block_started(entity_id)
            self._update_overridden(entity_id)
            self._notify()

    @callback
    def _fire_block_started(self, entity_id: str) -> None:
        status = self.room_status(entity_id)
        self.hass.bus.async_fire(
            EVENT_BLOCK_STARTED,
            {
                "entity_id": entity_id,
                "season": status["season"],
                "program": status["program"],
                "block_name": status["name"],
                "temperature": status["temperature"],
                "heating_off": status["temperature"] is None,
                "away": status["away"],
                "block_start": status["start"],
                "block_end": status["end"],
                "next_temperature": status["next_temperature"],
                "next_block_name": status["next_name"],
            },
        )

    def plan(self, room: RoomSchedule, day: date) -> DayPlan:
        """Return what a room does on a date."""
        free = day in self.holidays or day in self.vacations or self._is_day_off(day)
        return day_plan(room, self.store.seasons, day, free)

    def _update_segment(self, entity_id: str, now: datetime) -> Segment | None:
        """Recalculate the current segment and (re)schedule the next transition."""
        if timer := self._timers.pop(entity_id, None):
            timer()
        room = self.store.rooms.get(entity_id)
        if room is None or not room.enabled:
            self.segments.pop(entity_id, None)
            return None
        segment = segment_at(lambda day: self.plan(room, day).blocks, now)
        self.segments[entity_id] = segment
        # Nothing changes within the resolver's window: look again tomorrow,
        # when a season further away may have come into view.
        when = segment.end or dt_util.start_of_local_day(now) + timedelta(days=1)
        self._timers[entity_id] = async_track_point_in_time(
            self.hass, self._transition_job(entity_id), when
        )
        return segment

    def _transition_job(self, entity_id: str) -> Any:
        @callback
        def _transition(_now: datetime) -> None:
            self._timers.pop(entity_id, None)
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.TRANSITION))

        return _transition

    async def _async_apply(
        self, room: RoomSchedule, segment: Segment | None, reason: Reason
    ) -> None:
        """Send the target; without a segment only a forced temperature applies."""
        entity_id = room.entity_id
        if segment is None:
            forced = self._forced(entity_id)
            key, wanted = (
                f"forced|{forced['temperature']}|{forced['until']}",
                forced["temperature"],
            )
        else:
            key, wanted = self._target(entity_id, segment)
        scheduled = segment.temperature if segment else None
        mode = "forced" if self._forced(entity_id) else "away" if self.away else "schedule"
        target = {"key": key, "mode": mode, "temperature": scheduled}
        last = self.store.last_applied.get(entity_id)
        if reason is not Reason.FORCE and last:
            if last["key"] == target["key"]:
                return
            if (
                reason is Reason.EDIT
                and last.get("mode") == target["mode"]
                and last["temperature"] == scheduled
            ):
                # The current block was moved but still wants the same
                # temperature: keep any manual change on the thermostat.
                self._remember(entity_id, target)
                return

        if retry := self._retries.pop(entity_id, None):
            retry()
        state = self.hass.states.get(entity_id)
        if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            _LOGGER.debug("%s is unavailable, applying when it is back", entity_id)
            self.pending.add(entity_id)
            return

        try:
            if await async_apply_target(
                self.hass,
                state,
                wanted,
                self.store.unit,
                Context(),
            ):
                self._sent_at[entity_id] = dt_util.utcnow()
        except (HomeAssistantError, vol.Invalid, ValueError) as err:
            _LOGGER.warning("Could not apply schedule to %s: %s", entity_id, err)
            self.errors[entity_id] = str(err)
            self.pending.add(entity_id)
            self._retries[entity_id] = async_call_later(
                self.hass, RETRY_DELAY, self._retry_job(entity_id)
            )
            return

        self.pending.discard(entity_id)
        self.errors.pop(entity_id, None)
        self._remember(entity_id, target)

    async def _async_restore(self, entity_id: str) -> None:
        """Put back a thermostat without a schedule after a forced temperature."""
        if retry := self._retries.pop(entity_id, None):
            retry()
        state = self.hass.states.get(entity_id)
        if state is None or state.state in (STATE_UNAVAILABLE, STATE_UNKNOWN):
            self.pending.add(entity_id)
            return
        try:
            await async_restore(self.hass, state, self.store.restoring[entity_id], Context())
        except (HomeAssistantError, vol.Invalid, ValueError) as err:
            _LOGGER.warning("Could not restore %s: %s", entity_id, err)
            self.errors[entity_id] = str(err)
            self.pending.add(entity_id)
            self._retries[entity_id] = async_call_later(
                self.hass, RETRY_DELAY, self._retry_job(entity_id)
            )
            return
        del self.store.restoring[entity_id]
        self.store.async_schedule_runtime_save()
        self.pending.discard(entity_id)
        self.errors.pop(entity_id, None)

    def _retry_job(self, entity_id: str) -> Any:
        @callback
        def _retry(_now: datetime) -> None:
            self._retries.pop(entity_id, None)
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.RETRY))

        return _retry

    def _remember(self, entity_id: str, target: dict[str, Any]) -> None:
        self.store.last_applied[entity_id] = target
        self.store.async_schedule_runtime_save()

    # ------------------------------------------------------------------
    # Climate entity tracking

    def _track_climate_entities(self) -> None:
        if self._climate_unsub:
            self._climate_unsub()
            self._climate_unsub = None
        if self.store.rooms:
            self._climate_unsub = async_track_state_change_event(
                self.hass, list(self.store.rooms), self._climate_changed
            )

    @callback
    def _climate_changed(self, event: Event[EventStateChangedData]) -> None:
        entity_id = event.data["entity_id"]
        new_state = event.data["new_state"]
        old_state = event.data["old_state"]
        room = self.store.rooms.get(entity_id)
        if room is not None and room.enabled and old_state is not None and new_state is not None:
            before = old_state.attributes.get(ATTR_PRESET_MODE)
            after = new_state.attributes.get(ATTR_PRESET_MODE)
            # The away preset was picked (or left) on the thermostat or its
            # card: follow it with Away. Our own commands never trigger this,
            # because they always match the current Away state.
            if (
                before != after
                and AWAY_PRESET in (before, after)
                and (after == AWAY_PRESET) != self.away
                # A forced temperature leaves the away preset while Away
                # stays on: that is our own command, not the user's.
                and not (after != AWAY_PRESET and self._forced(entity_id))
            ):
                self.hass.async_create_task(self.async_set_away(after == AWAY_PRESET, entity_id))
                return
        if (
            entity_id in self.pending
            and new_state is not None
            and new_state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
        ):
            self.hass.async_create_task(self.async_evaluate(entity_id, Reason.RETRY))
        elif self._update_overridden(entity_id):
            self._notify()

    def _update_overridden(self, entity_id: str) -> bool:
        """Check whether a room was changed by hand; return whether that changed."""
        was_overridden = entity_id in self.overridden
        if self._is_overridden(entity_id):
            self.overridden.add(entity_id)
        else:
            self.overridden.discard(entity_id)
        return was_overridden != (entity_id in self.overridden)

    def _is_overridden(self, entity_id: str) -> bool:
        """Return whether the thermostat no longer follows the block it was set to."""
        segment = self.segments.get(entity_id)
        if segment is None:
            return False
        key, wanted = self._target(entity_id, segment)
        last = self.store.last_applied.get(entity_id)
        state = self.hass.states.get(entity_id)
        sent_at = self._sent_at.get(entity_id)
        return (
            self._started
            and entity_id not in self.pending
            and last is not None
            and last["key"] == key
            and state is not None
            and state.state not in (STATE_UNAVAILABLE, STATE_UNKNOWN)
            # Cloud thermostats can report the new setpoint a while after the
            # command: only a state reported since then counts as a change.
            and (sent_at is None or state.last_updated >= sent_at)
            and not follows_target(state, wanted, self.store.unit)
        )

    # ------------------------------------------------------------------
    # Room management (used by the panel and services)

    def _require_room(self, entity_id: str) -> RoomSchedule:
        if (room := self.store.rooms.get(entity_id)) is None:
            raise RoomNotFoundError(entity_id)
        return room

    async def async_add_room(self, entity_id: str) -> RoomSchedule:
        """Start scheduling a climate entity with the default schedule."""
        if entity_id in self.store.rooms:
            return self.store.rooms[entity_id]
        room = default_room(
            entity_id, self.store.unit, self.store.seasons, self.hass.config.language
        )
        self._set_room(room)
        await self.async_evaluate(entity_id, Reason.EDIT)
        return room

    async def async_remove_room(self, entity_id: str) -> None:
        """Stop scheduling a climate entity and forget its schedule."""
        self._require_room(entity_id)
        if entity_id in self.store.forced:
            await self.async_resume(entity_id)
        del self.store.rooms[entity_id]
        self.store.restoring.pop(entity_id, None)
        for timers in (self._timers, self._retries):
            if unsub := timers.pop(entity_id, None):
                unsub()
        self.segments.pop(entity_id, None)
        self.store.last_applied.pop(entity_id, None)
        self.pending.discard(entity_id)
        self.overridden.discard(entity_id)
        self._sent_at.pop(entity_id, None)
        self.errors.pop(entity_id, None)
        self.store.async_schedule_save()
        self.store.async_schedule_runtime_save()
        self._track_climate_entities()
        ir.async_delete_issue(self.hass, DOMAIN, f"entity_missing_{entity_id}")
        async_dispatcher_send(self.hass, SIGNAL_ROOM_REMOVED.format(entity_id))
        self._notify()

    def _check_seasons(self, programs: dict[str, list[Program]]) -> None:
        known = {season.id for season in self.store.seasons}
        if unknown := set(programs) - known:
            raise vol.Invalid(f"unknown season: {', '.join(sorted(unknown))}")

    async def async_update_room(
        self,
        entity_id: str,
        *,
        enabled: bool | None = None,
        programs: dict[str, list[Program]] | None = None,
    ) -> RoomSchedule:
        """Change a room's enabled flag and/or the programs of some seasons."""
        room = self._require_room(entity_id)
        if programs is not None:
            self._check_seasons(programs)
        was_enabled = room.enabled
        if enabled is not None:
            room.enabled = enabled
            if not enabled and (forced := self.store.forced.get(entity_id)):
                # The forced temperature runs out its time, then heating stops.
                forced.setdefault("restore", {"hvac_mode": "off"})
                self.store.async_schedule_runtime_save()
        if programs is not None:
            room.programs = {**room.programs, **programs}
        self.store.async_schedule_save()
        if room.enabled and not was_enabled:
            await self.async_evaluate(entity_id, Reason.FORCE)
        else:
            await self.async_evaluate(entity_id, Reason.EDIT)
        return room

    async def async_set_room(self, room: RoomSchedule) -> None:
        """Create or replace a room schedule."""
        self._check_seasons(room.programs)
        existing = self.store.rooms.get(room.entity_id)
        if existing is None:
            self._set_room(room)
            await self.async_evaluate(room.entity_id, Reason.EDIT)
            return
        existing.programs = {}
        await self.async_update_room(room.entity_id, enabled=room.enabled, programs=room.programs)

    async def async_copy_room(self, source: str, targets: list[str]) -> None:
        """Copy the programs of one room to other rooms."""
        room = self._require_room(source)
        for target in targets:
            if target == source:
                continue
            existing = self.store.rooms.get(target)
            await self.async_set_room(
                RoomSchedule(
                    entity_id=target,
                    enabled=existing.enabled if existing else True,
                    programs=deepcopy(room.programs),
                )
            )

    async def async_resume(self, entity_id: str) -> None:
        """Re-apply the current block now, ending manual and forced changes."""
        self._require_room(entity_id)
        self._end_forcing(entity_id)
        await self.async_evaluate(entity_id, Reason.FORCE)

    # ------------------------------------------------------------------
    # Seasons

    async def async_set_seasons(self, seasons: list[Season]) -> None:
        """Replace the seasons; programs of removed seasons are deleted."""
        self.store.seasons = seasons
        known = {season.id for season in seasons}
        for room in self.store.rooms.values():
            room.programs = {
                season_id: programs
                for season_id, programs in room.programs.items()
                if season_id in known
            }
        self.store.async_schedule_save()
        await asyncio.gather(
            *(self.async_evaluate(entity_id, Reason.EDIT) for entity_id in list(self.store.rooms))
        )
        self._notify()

    async def async_reset_seasons(self) -> None:
        """Go back to the meteorological seasons of Home Assistant."""
        await self.async_set_seasons(default_seasons(self.hass.config.language))

    def _set_room(self, room: RoomSchedule) -> None:
        self.store.rooms[room.entity_id] = room
        self.store.async_schedule_save()
        self._track_climate_entities()
        async_dispatcher_send(self.hass, SIGNAL_ROOM_ADDED, room.entity_id)

    # ------------------------------------------------------------------
    # Entity registry: renamed or removed climate entities

    @callback
    def _registry_updated(self, event: Event[er.EventEntityRegistryUpdatedData]) -> None:
        data = event.data
        entity_id = data["entity_id"]
        if data["action"] == "update" and (old := data.get("old_entity_id")):
            if old in self.store.rooms:
                self._rename_room(old, entity_id)
        elif data["action"] == "remove" and entity_id in self.store.rooms:
            self._create_missing_issue(entity_id)
        elif data["action"] == "create":
            ir.async_delete_issue(self.hass, DOMAIN, f"entity_missing_{entity_id}")

    def _rename_room(self, old: str, new: str) -> None:
        _LOGGER.info("Climate entity %s was renamed to %s", old, new)
        room = self.store.rooms.pop(old)
        room.entity_id = new
        self.store.rooms[new] = room
        if last := self.store.last_applied.pop(old, None):
            self.store.last_applied[new] = last
        if forced := self.store.forced.pop(old, None):
            self.store.forced[new] = forced
        if restore := self.store.restoring.pop(old, None):
            self.store.restoring[new] = restore
        self.store.async_schedule_save()
        self.store.async_schedule_runtime_save()
        # Entities and listeners are keyed on the entity id: start over.
        self.hass.config_entries.async_schedule_reload(self.entry.entry_id)

    def _check_missing_entities(self) -> None:
        registry = er.async_get(self.hass)
        for entity_id in self.store.rooms:
            if self.hass.states.get(entity_id) is None and registry.async_get(entity_id) is None:
                self._create_missing_issue(entity_id)

    def _create_missing_issue(self, entity_id: str) -> None:
        ir.async_create_issue(
            self.hass,
            DOMAIN,
            f"entity_missing_{entity_id}",
            is_fixable=True,
            severity=ir.IssueSeverity.WARNING,
            translation_key="entity_missing",
            translation_placeholders={"entity_id": entity_id},
            data={"entity_id": entity_id},
        )

    # ------------------------------------------------------------------
    # State for entities and the panel

    def room_status(self, entity_id: str) -> dict[str, Any]:
        """Return the live status of a room."""
        segment = self.segments.get(entity_id)
        room = self.store.rooms.get(entity_id)
        plan = self.plan(room, dt_util.now().date()) if room else None
        forced = self._forced(entity_id)
        return {
            "forced": forced is not None,
            "forced_temperature": forced["temperature"] if forced else None,
            "forced_until": forced["until"] if forced else None,
            "season": plan.season.id if plan and plan.season else None,
            "program": plan.program.id if plan and plan.program else None,
            "away": self.away,
            "temperature": segment.temperature if segment else None,
            "start": segment.start.isoformat() if segment and segment.start else None,
            "end": segment.end.isoformat() if segment and segment.end else None,
            "next_temperature": segment.next_temperature if segment and segment.end else None,
            "name": segment.name if segment else None,
            "next_name": segment.next_name if segment and segment.end else None,
            "pending": entity_id in self.pending,
            "overridden": entity_id in self.overridden,
            "last_error": self.errors.get(entity_id),
        }

    def as_dict(self) -> dict[str, Any]:
        """Return everything the panel needs."""
        today = season_for(self.store.seasons, dt_util.now().date())
        return {
            "unit": self.store.unit,
            "away": self.away,
            "away_until": self.store.away_until,
            "holiday": dt_util.now().date() in self.holidays,
            "days_off": self.store.days_off,
            "holidays": sorted(day.isoformat() for day in self.holidays),
            "vacations": sorted(day.isoformat() for day in self.vacations),
            "away_temperature": self.away_temperature,
            "boost_temperature": self.boost_temperature,
            "season": today.id if today else None,
            "seasons": [season.as_dict() for season in self.store.seasons],
            "rooms": [
                {**room.as_dict(), "status": self.room_status(entity_id)}
                for entity_id, room in self.store.rooms.items()
            ],
        }

    @callback
    def _notify(self) -> None:
        async_dispatcher_send(self.hass, SIGNAL_UPDATED)


def _service_error(key: str, entity_id: str = "") -> ServiceValidationError:
    return ServiceValidationError(
        translation_domain=DOMAIN,
        translation_key=key,
        translation_placeholders={"entity_id": entity_id},
    )


class RoomNotFoundError(ServiceValidationError):
    """Raised when a climate entity has no schedule."""

    def __init__(self, entity_id: str) -> None:
        """Initialize the error."""
        super().__init__(
            translation_domain=DOMAIN,
            translation_key="room_not_found",
            translation_placeholders={"entity_id": entity_id},
        )
