# Qingping Alarm Clock Card

A Home Assistant Lovelace card for managing alarms on a Qingping Cleargrass CGD1 clock through the
[qingping_alarm_clock](https://github.com/ov1d1u/qingping_alarm_clock) integration.

- Lists every alarm set on the clock: its time, the days it repeats on and whether snooze is on.
- The **Enable alarms** row, set apart from the alarms by a divider, turns all alarms on the clock on or off. While it's off the clock won't ring, even for
  alarms that are switched on, and the row says so. It's saved with **Save** like every other change.
- The **+** button in the header adds an alarm in the first free slot; clicking an alarm edits it. Both open a popup with the time, repeat days (tap a day to toggle it), and the enabled and snooze switches.
- Each alarm has a switch to turn it on or off and a button to delete it.
- Changes stay in the card until you press **Save**, which writes them to the clock in one go. While there are
  unsaved changes the bar at the bottom says "Unsaved changes", the card labels alarms as **New** or **Changed**, and keeps deleted alarms
  listed, struck through, as **Will be deleted**, with a button to restore them.
- The **refresh** button in the upper-right re-reads the alarms from the clock and discards unsaved changes.

It uses only stock Home Assistant elements (`ha-card`, `ha-form`, `ha-switch`, `ha-icon-button`, `ha-button`, `ha-alert`)
and theme variables, so it follows your theme.

## Installation

### Marketplace (formerly HACS)
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=ov1d1u&repository=qingping_alarm_clock_card&category=plugin)

Or, in the Marketplace, add this repository as a custom repository of type **Dashboard**, install it, and reload your browser.

### Manual
1. Copy `dist/qingping-alarm-clock-card.js` into `<config>/www/`.
2. Under **Settings → Dashboards → ⋮ → Resources**, add `/local/qingping-alarm-clock-card.js` as a **JavaScript module**.
3. Reload your browser.

## Configuration

Add the card from the card picker ("Qingping Alarm Clock Card") and pick the clock, or use YAML:

```yaml
type: custom:qingping-alarm-clock-card
device_id: 0123456789abcdef0123456789abcdef
title: Bedroom clock   # optional, defaults to the device name
```

| Option      | Required | Description                                       |
|-------------|----------|---------------------------------------------------|
| `device_id` | yes      | The Home Assistant device id of the clock.        |
| `title`     | no       | The card title. Defaults to the device name.      |

## Notes

- The card reads alarms with the `qingping_alarm_clock.get_alarms` service, which returns what the integration has cached.
  It reloads automatically whenever the integration re-reads the alarms.
- **Refresh** calls `qingping_alarm_clock.refresh`. The integration only re-reads the clock while no Bluetooth
  connection is open. It keeps the connection for about 30 seconds after each change, so an alarm changed on the
  clock itself during that window shows up only after a later refresh.
- The clock has 19 alarm slots. New alarms must repeat on at least one day, because the `set_alarm` service can't
  clear repeat days. One-time alarms already on the clock are shown as "Once" and can still be edited.
- Bluetooth operations can take a while. Controls are disabled until the clock answers. If saving fails partway,
  the changes that were not written stay in the card as unsaved, so you can press Save again.

## Development

```bash
npm install
npm run build   # writes dist/qingping-alarm-clock-card.js
npm run watch   # rebuilds on change
```
