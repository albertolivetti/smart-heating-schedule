import { mdiCalendarRemove, mdiChevronLeft, mdiChevronRight } from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";

import { addDaysOff, removeDaysOff } from "../api";
import { addDays, addMonths, isDayOff, monthGrid, withoutDay } from "../days";
import { safeCustomElement, showToast } from "../ha";
import type { Localize } from "../localize";
import { sharedStyles } from "../styles";
import type { DaysOff, HomeAssistant } from "../types";

/** Days the user does not work: they follow Sunday's program. */
@safeCustomElement("shs-days-off")
export class DaysOffCard extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) localize!: Localize;
  @property({ attribute: false }) daysOff: DaysOff[] = [];
  /** Days off that come from the calendar and cannot be changed here. */
  @property({ attribute: false }) vacations: string[] = [];
  @property({ attribute: false }) holidays: string[] = [];

  /** Month on screen, "YYYY-MM"; empty for the current one. */
  @state() private _month = "";
  @state() private _busy = false;

  /** Today in Home Assistant's time zone, "YYYY-MM-DD". */
  private get _today(): string {
    return new Date().toLocaleDateString("sv-SE", { timeZone: this.hass.config.time_zone });
  }

  private async _call(action: () => Promise<unknown>) {
    // One change at a time: cutting a range takes more than one call.
    if (this._busy) return;
    this._busy = true;
    try {
      await action();
    } catch (err: any) {
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    } finally {
      this._busy = false;
    }
  }

  private _toggle(day: string) {
    return this._call(async () => {
      if (!isDayOff(this.daysOff, day)) {
        await addDaysOff(this.hass, day, day);
        return;
      }
      const { remove, add } = withoutDay(this.daysOff, day, this._today);
      // Add the remaining parts first, so a failure never loses them.
      for (const part of add) await addDaysOff(this.hass, part.start, part.end);
      for (const range of remove) await removeDaysOff(this.hass, range.start, range.end);
    });
  }

  private _format(day: string, options: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat(this.hass.locale.language, {
      ...options,
      timeZone: "UTC",
    }).format(new Date(`${day}T00:00:00Z`));
  }

  private _renderCalendar(today: string) {
    const month = this._month || today.slice(0, 7);
    // 5 January 2026 is a Monday.
    const weekdays = Array.from({ length: 7 }, (_, i) =>
      this._format(addDays("2026-01-05", i), { weekday: "narrow" }),
    );
    const arrow = (step: number, path: string, label: string) =>
      html`<button
        class="icon"
        aria-label=${label}
        title=${label}
        ?disabled=${step < 0 && month <= today.slice(0, 7)}
        @click=${() => (this._month = addMonths(month, step))}
      >
        <ha-svg-icon .path=${path}></ha-svg-icon>
      </button>`;
    return html`<div class="month">
        ${arrow(-1, mdiChevronLeft, this.localize("days_off.previous"))}
        <span>${this._format(`${month}-01`, { month: "long", year: "numeric" })}</span>
        ${arrow(1, mdiChevronRight, this.localize("days_off.next"))}
      </div>
      <div class="grid">
        ${weekdays.map((name) => html`<span class="secondary small">${name}</span>`)}
        ${monthGrid(month).map((day) => {
          if (!day) return html`<span></span>`;
          const vacation = this.vacations.includes(day);
          const holiday = this.holidays.includes(day);
          const fixed = vacation || holiday;
          const off = fixed || isDayOff(this.daysOff, day);
          return html`<button
            class="day ${off ? "off" : ""} ${vacation ? "vacation" : ""} ${holiday ? "holiday" : ""} ${day === today ? "today" : ""}"
            title=${holiday
              ? this.localize("days_off.holiday")
              : vacation
                ? this.localize("days_off.vacation")
                : ""}
            aria-label=${this._format(day, { weekday: "long", day: "numeric", month: "long" })}
            aria-pressed=${off ? "true" : "false"}
            ?disabled=${fixed || day < today}
            @click=${() => this._toggle(day)}
          >
            ${Number(day.slice(8))}
          </button>`;
        })}
      </div>`;
  }

  protected render() {
    const today = this._today;
    return html`<ha-card>
      <h2><ha-svg-icon .path=${mdiCalendarRemove}></ha-svg-icon>${this.localize("days_off.title")}</h2>
      <span class="secondary small">${this.localize("days_off.hint")}</span>
      ${this._renderCalendar(today)}
      ${this.vacations.length
        ? html`<span class="secondary small">${this.localize("days_off.vacation_hint")}</span>`
        : nothing}
      ${this.holidays.length
        ? html`<span class="secondary small">${this.localize("days_off.holiday_hint")}</span>`
        : nothing}
    </ha-card>`;
  }

  static styles = [
    sharedStyles,
    css`
      :host {
        display: block;
      }
      ha-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 16px;
      }
      h2 {
        align-items: center;
        display: flex;
        font-size: 18px;
        gap: 8px;
        margin: 0;
      }
      button {
        background: none;
        border: 1px solid var(--divider-color);
        border-radius: 18px;
        color: var(--primary-text-color);
        cursor: pointer;
        font: inherit;
        min-height: 36px;
        padding: 0 14px;
      }
      button[disabled] {
        cursor: default;
        opacity: 0.35;
      }
      .month {
        align-items: center;
        display: flex;
        justify-content: space-between;
        text-transform: capitalize;
      }
      .grid {
        display: grid;
        gap: 2px;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        text-align: center;
      }
      button.icon {
        border: none;
        padding: 0 6px;
      }
      button.day {
        border-color: transparent;
        border-radius: 8px;
        padding: 0;
      }
      button.day.today {
        border-color: var(--primary-color);
      }
      button.day.off {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }
      button.day.vacation {
        background: var(--success-color, #43a047);
        opacity: 1;
      }
      button.day.holiday {
        background: var(--error-color, #db4437);
        opacity: 1;
      }
      ha-svg-icon {
        --mdc-icon-size: 20px;
      }
    `,
  ];
}
