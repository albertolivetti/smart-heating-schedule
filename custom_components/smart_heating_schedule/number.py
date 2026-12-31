"""The slider that switches heating on for a few hours."""

from __future__ import annotations

from homeassistant.components.number import NumberEntity, NumberMode
from homeassistant.const import UnitOfTime
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import SmartHeatingConfigEntry
from .const import MAX_BOOST_HOURS, SIGNAL_ROOM_ADDED
from .engine import ScheduleEngine
from .entity import RoomEntity


async def async_setup_entry(
    hass: HomeAssistant,
    entry: SmartHeatingConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up one slider per scheduled thermostat."""
    engine = entry.runtime_data
    async_add_entities(BoostDurationNumber(engine, entity_id) for entity_id in engine.store.rooms)

    @callback
    def _room_added(entity_id: str) -> None:
        async_add_entities([BoostDurationNumber(engine, entity_id)])

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_ROOM_ADDED, _room_added))


class BoostDurationNumber(RoomEntity, NumberEntity):
    """Hours of heating at the boost temperature; 0 goes back to the schedule."""

    _attr_native_min_value = 0
    _attr_native_max_value = MAX_BOOST_HOURS
    _attr_native_step = 1
    _attr_native_unit_of_measurement = UnitOfTime.HOURS
    _attr_mode = NumberMode.SLIDER

    def __init__(self, engine: ScheduleEngine, climate_entity_id: str) -> None:
        """Initialize the slider."""
        super().__init__(engine, climate_entity_id, "boost_duration")

    @property
    def native_value(self) -> int:
        """Return the hours asked for, 0 when nothing is forced."""
        return self.engine.boost_hours(self.climate_entity_id)

    async def async_set_native_value(self, value: float) -> None:
        """Start or end heating for a few hours."""
        await self.engine.async_boost(self.climate_entity_id, int(value))
