# Cronotermostato stagionale

Programmazione del riscaldamento per **stagioni** in Home Assistant, pensata per una caldaia comandata da un'entità `climate` (per esempio un `generic_thermostat`).

Fork di [talhaucar/smart-heating-schedule](https://github.com/talhaucar/smart-heating-schedule) (MIT), da cui riprende il motore che invia i comandi, la gestione delle modifiche manuali e dei riavvii.

![Il pannello Cronotermostato in Home Assistant](docs/images/panoramica.png)

| Programmi di una stagione | Modifica di una fascia | Modifica di una stagione |
| --- | --- | --- |
| ![Programmi della primavera, uno per i feriali e uno per il sabato](docs/images/programmi.png) | ![Fascia "Mattina" selezionata con nome, temperatura e orari](docs/images/modifica-fascia.png) | ![Finestra per cambiare nome, colore e date di una stagione](docs/images/modifica-stagione.png) |

## Cosa fa

Il pannello nella barra laterale permette di:

- **dividere l'anno in stagioni** con data di inizio e fine scelte da calendario. Le date si ripetono ogni anno e possono attraversare il capodanno (es. 15 ottobre → 15 aprile). Di partenza ci sono le stagioni meteorologiche di Home Assistant: inverno, primavera, estate e autunno.
- dare a ogni stagione dei **programmi**. Un programma vale per **uno o più giorni** della settimana, scelti con i pulsanti L M M G V S D, e ogni giorno appartiene a un solo programma.
- modificare le **fasce orarie** direttamente sulla barra delle 24 ore: tocchi una fascia per selezionarla, trascini i separatori per cambiare gli orari (a passi di 15 minuti), cambi la temperatura con − e +, oppure **Dividi** ed **Elimina** la fascia. A ogni fascia puoi dare un **nome** facoltativo (es. *Risveglio*, *Notte*), che compare sulla barra e nel sensore.
- tenere la caldaia **spenta fuori stagione** e nei giorni senza programma. Di default l'estate non ha programmi.
- attivare **Fuori casa**: il termostato passa al suo preset *Fuori casa* (`away`). Se non ha quel preset, usa una temperatura fissa configurabile, 15 °C di default. Nelle fasce spente il termostato resta spento e mostra comunque il preset. Fuori casa è sincronizzato col termostato: se scegli *Fuori casa* dalla card di Home Assistant si attiva anche qui, e se lo lasci (per esempio con *Comfort*) si disattiva. La tua scelta resta valida fino alla fascia successiva.

Una **forzatura** (azione `force_temperature`) vale più del programma e di Fuori casa fino alla scadenza, anche dopo un riavvio. La annullano **Annulla** nel pannello, l'azione *Riprendi programma*, e l'attivazione di Fuori casa. Funziona anche con la programmazione disattivata: alla fine il termostato torna com'era.

Per **accendere per qualche ora** ci sono i pulsanti **1 h – 4 h** nel pannello e lo slider *Durata accensione* (a 0 torna al programma). La temperatura è quella delle opzioni, 22 °C di partenza.

Con **Fuori casa** attivo puoi indicare il **rientro** (nel pannello o con l'azione `away_until`): a quell'ora Fuori casa si disattiva da solo.

Nei **giorni liberi** scelti toccandoli sul calendario del pannello si usa il programma della domenica.

Nei **festivi** dal lunedì al venerdì si usa il programma della domenica, se nelle opzioni indichi un sensore *Giorno lavorativo* (Workday).

Le **ferie** si leggono da un calendario scelto nelle opzioni: gli eventi di un giorno intero con la parola *ferie* nel titolo (modificabile) seguono il programma della domenica e nel pannello sono in verde. I festivi sono in rosso.

## Come comanda il termostato

| Situazione | Comando |
| --- | --- |
| Fascia a 20 °C | `hvac_mode: heat`, `preset_mode: none`, `temperature: 20` |
| Fascia *Spento*, fuori stagione, giorno senza programma | `hvac_mode: off` |
| Fuori casa attivo | `hvac_mode: heat`, `preset_mode: away` (o la temperatura fuori casa) |

Prima di impostare una temperatura, un preset attivo (comfort, sonno…) viene riportato a `none`, così `generic_thermostat` segue davvero il programma.

I comandi vengono inviati **solo quando cambia qualcosa**: un cambio di fascia, una nuova stagione, Fuori casa o una modifica. Se cambi la temperatura a mano, vale fino alla fascia successiva. Nel pannello compare **Torna al programma** per annullare subito la modifica manuale.

## Installazione

Richiede Home Assistant 2026.3 o successivo.

1. In **Marketplace** → **Aggiungi da collegamento**.
2. Aggiungi `https://github.com/albertolivetti/smart-heating-schedule` di tipo **Integrazione**.
3. Installa **Cronotermostato stagionale** e riavvia Home Assistant.
4. Vai in **Impostazioni → Dispositivi e servizi → Aggiungi integrazione** e scegli **Cronotermostato stagionale**.
5. Apri **Cronotermostato** nella barra laterale e scegli l'entità `climate` della caldaia.

### Aggiornamenti

Le nuove versioni escono come **release** su GitHub (`v0.2.0`, `v0.2.1`, …) con le note in italiano. Il Marketplace le propone come aggiornamento in **Impostazioni** e nel Marketplace; dopo l'aggiornamento serve un **riavvio** di Home Assistant.

## Colori delle fasce

| Colore | Temperatura |
| --- | --- |
| Azzurro | fino a 16° |
| Arancio chiaro | 17–18° |
| Arancio | 19–20° |
| Arancio scuro | 21° e oltre |
| Grigio | Spento |

I temi possono cambiarli con le variabili CSS `--shs-color-cold`, `--shs-color-cool`, `--shs-color-warm`, `--shs-color-hot` e `--shs-color-off`.

## Entità

| Entità | Descrizione |
| --- | --- |
| `switch.cronotermostato_away` | Fuori casa |
| `sensor.cronotermostato_active_season` | Stagione di oggi (sconosciuta fuori stagione) |
| `number.<termostato>_heating_duration` | Durata accensione, da 0 a 4 ore |
| `sensor.<termostato>_heating_ends` | Fine della temperatura forzata |
| `switch.<termostato>_schedule` | Attiva o disattiva la programmazione |
| `sensor.<termostato>_scheduled_temperature` | Temperatura richiesta ora. Attributi: `season`, `program`, `away`, `block_name`, `block_start`, `block_end`, `next_temperature`, `next_block_name`, `heating_off`, `forced_until`, `overridden`, `pending`, `last_error` |

## Azioni

```yaml
# Torna alla fascia in corso, annullando le modifiche manuali
action: smart_heating_schedule.resume_schedule
target:
  entity_id: climate.riscaldamento

# Tiene 22 °C per 3 ore, anche se nel frattempo cambia fascia
action: smart_heating_schedule.force_temperature
target:
  entity_id: climate.riscaldamento
data:
  temperature: 22
  duration: { hours: 3 }   # oppure until: "2027-01-02 07:00:00"; senza, fino alla fascia successiva
# per tenere spento: heating_off: true al posto di temperature

# Legge stagioni e programmi
action: smart_heating_schedule.get_schedule
data:
  entity_id: climate.riscaldamento
response_variable: programmazione

# Sostituisce i programmi di una o più stagioni (per id di stagione)
action: smart_heating_schedule.set_schedule
data:
  entity_id: climate.riscaldamento
  programs:
    winter:
      - id: feriali
        name: Feriali
        days: [mon, tue, wed, thu, fri]
        blocks:
          - { start: "00:00", temperature: 17 }
          - { start: "06:30", temperature: 20, name: Risveglio }
          - { start: "22:30", temperature: 17, name: Notte }
      - id: weekend
        name: Weekend
        days: [sat, sun]
        blocks:
          - { start: "00:00", temperature: 17 }
          - { start: "08:00", temperature: 21 }
```

Ogni giorno di programma inizia con una fascia alle `00:00`. Gli orari sono su una griglia di 15 minuti, `temperature: null` significa spento e `name` (facoltativo, fino a 30 caratteri) dà un nome alla fascia.

## Automazioni sulle fasce

All'inizio di ogni fascia viene lanciato l'evento `smart_heating_schedule_block_started`, con `entity_id`, `season`, `program`, `block_name`, `temperature`, `heating_off`, `away`, `block_start`, `block_end`, `next_temperature` e `next_block_name`. Fasce vicine con la stessa temperatura e lo stesso nome contano come una sola.

```yaml
# Accende il deumidificatore quando inizia la fascia "Risveglio"
triggers:
  - trigger: event
    event_type: smart_heating_schedule_block_started
    event_data:
      entity_id: climate.riscaldamento
      block_name: Risveglio
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.deumidificatore
```

L'evento parte solo ai cambi di fascia, non quando modifichi il programma o riavvii Home Assistant. Per sapere in ogni momento la fascia in corso usa l'attributo `block_name` del sensore.

## Opzioni

In **Impostazioni → Dispositivi e servizi → Cronotermostato stagionale → Configura**:

- **Temperatura fuori casa**, per i termostati senza preset `away`;
- **Temperatura accensione a tempo**;
- **Sensore dei giorni festivi**;
- **Calendario delle ferie** e **parola che indica le ferie**;
- **Mostra il pannello solo agli amministratori**.

## Dati

Stagioni e programmi sono salvati in `.storage/smart_heating_schedule` e finiscono nei backup di Home Assistant. Le programmazioni settimanali Casa/Fuori casa dell'integrazione originale vengono convertite automaticamente in programmi per ogni stagione, estate esclusa.

## Licenza

MIT, come il progetto originale.
