import { mdiCalendarRemove, mdiDelete } from "@mdi/js";
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";

import { addDaysOff, removeDaysOff } from "../api";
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

  @state() private _start = "";
  @state() private _end = "";

  /** Today in Home Assistant's time zone, "YYYY-MM-DD". */
  private get _today(): string {
    return new Date().toLocaleDateString("sv-SE", { timeZone: this.hass.config.time_zone });
  }

  private async _call(action: () => Promise<unknown>) {
    try {
      await action();
    } catch (err: any) {
      showToast(this, this.localize("error.save", { error: err?.message ?? String(err) }));
    }
  }

  private async _add() {
    const start = this._start;
    const end = this._end || start;
    await this._call(async () => {
      await addDaysOff(this.hass, start, end);
      this._start = this._end = "";
    });
  }

  private _format(day: string): string {
    const [y, m, d] = day.split("-").map(Number);
    return new Intl.DateTimeFormat(this.hass.locale.language, {
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(new Date(y, m - 1, d));
  }

  protected render() {
    const today = this._today;
    const upcoming = this.daysOff.filter((range) => range.end >= today);
    const todayOnly = upcoming.find((range) => range.start === today && range.end === today);
    const todayInRange = upcoming.some((range) => range.start <= today);
    return html`<ha-card>
      <h2><ha-svg-icon .path=${mdiCalendarRemove}></ha-svg-icon>${this.localize("days_off.title")}</h2>
      <span class="secondary small">${this.localize("days_off.hint")}</span>
      ${todayOnly
        ? html`<button @click=${() => this._call(() => removeDaysOff(this.hass, today, today))}>
            ${this.localize("days_off.undo_today")}
          </button>`
        : todayInRange
          ? nothing
          : html`<button @click=${() => this._call(() => addDaysOff(this.hass, today, today))}>
              ${this.localize("days_off.today")}
            </button>`}
      <div class="form">
        <label class="small"
          >${this.localize("days_off.from")}
          <input
            type="date"
            min=${today}
            .value=${this._start}
            @change=${(e: Event) => (this._start = (e.target as HTMLInputElement).value)}
        /></label>
        <label class="small"
          >${this.localize("days_off.to")}
          <input
            type="date"
            min=${this._start || today}
            .value=${this._end}
            @change=${(e: Event) => (this._end = (e.target as HTMLInputElement).value)}
        /></label>
        <button ?disabled=${!this._start} @click=${this._add}>${this.localize("common.add")}</button>
      </div>
      ${upcoming.map(
        (range) => html`<div class="row">
          <span
            >${this._format(range.start)}${range.end === range.start ? "" : ` – ${this._format(range.end)}`}</span
          >
          <button
            class="icon"
            aria-label=${this.localize("common.delete")}
            title=${this.localize("common.delete")}
            @click=${() => this._call(() => removeDaysOff(this.hass, range.start, range.end))}
          >
            <ha-svg-icon .path=${mdiDelete}></ha-svg-icon>
          </button>
        </div>`,
      )}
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
      .form {
        align-items: flex-end;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      label {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      input {
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        color: var(--primary-text-color);
        font: inherit;
        padding: 6px 8px;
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
        opacity: 0.5;
      }
      .row {
        align-items: center;
        display: flex;
        justify-content: space-between;
      }
      button.icon {
        border: none;
        padding: 0 6px;
      }
      ha-svg-icon {
        --mdc-icon-size: 20px;
      }
    `,
  ];
}
