---
title: Scheduled session tasks (ticker)
description: Review how Bettercap schedules recurring commands during a session and how time-based tasks differ from event notifications.
sidebar:
  label: ticker
---

The Bettercap **ticker** module runs session commands at regular intervals. A timer follows the clock even if the session has no new events.

See [session events](/modules/core/eventsstream/) for changes reported by a module. Use [JavaScript scripts](/usage/scripting/) for conditional logic.

## How the ticker works

The ticker module runs session commands at regular intervals. A timer follows the clock even when the session has no new events.

Each run executes the configured command list in order. The list can hold several commands separated by semicolons.

The main ticker uses the `ticker.commands` and `ticker.period` values. Named tickers carry their own command string and period.

## Main ticker and named tickers

`ticker on` starts the main ticker. `ticker off` stops the main ticker again.

`ticker.create` creates and starts a named ticker called `NAME`. It runs `COMMANDS` every `PERIOD` seconds.

`ticker.destroy` stops the named ticker called `NAME`. Use the same name you gave when you created it.

A named ticker lets several schedules run side by side. Each name keeps its own period and its own command list.

## Choosing commands and period

`ticker.commands` sets the command list for the main ticker. Its default is `clear; net.show; events.show 20`.

The value uses semicolons to separate commands. Each command runs in the order it appears in the list.

`ticker.period` sets the main ticker period in seconds. The default value is `1`, so the default list runs every second.

Choose a period that matches how fast your data changes. A short period gives more frequent output and more noise.

A long period gives slower updates and less output. Pick a value that keeps the view useful without flooding the screen.

When you set a command list with spaces, quote the whole value. The example for the main ticker shows the quoting form.

## Timers versus events

A timer follows the clock even when the session has no new events. See [session events](/modules/core/eventsstream/) for changes reported by a module.

Use the ticker for regular checks that should run on a fixed schedule. Use events for work that should react to something a module reports.

Use [JavaScript scripts](/usage/scripting/) for conditional logic. Scripts can inspect state and decide what to do next.

The ticker runs the same command list each time. It does not branch on event data by itself.

## Practical notes

Start the module you want to probe before you start the ticker. The scheduled command needs the module to be available.

Check the command list before you enable the timer. A bad command repeats at every period and fills the screen.

Keep the period short only while you watch the output. Longer periods suit background checks and quieter logs.

Test a new command list by running it once by hand. Then move the same text into the ticker settings.

Remember that a named ticker stops only when you destroy its name. The main ticker keeps its own on and off commands.

Use a clear name for each named ticker. Names like `deauthenticator` state what the task does.

## Reading the examples

The main ticker example starts probing for hosts, clears the screen and plots discovered endpoints every second. It uses the default parameters.

The second example sets a five second period and a Wi-Fi deauthentication command. It then starts the main ticker with `ticker on`.

The named ticker example creates a ticker called `deauthenticator`. It runs the deauthentication command every five seconds.

Compare the main ticker examples with the named one. The named form keeps its period and command string in the create call.

## Common failure modes

A ticker that runs too often can flood the screen. Raise `ticker.period` or shorten the command list.

A command in the list may fail when its module is not running. Start the module or remove that command from the list.

A named ticker may keep running after you forget its name. Check your notes for the name and destroy it with `ticker.destroy`.

A quoted command list can fail with bad quoting. Keep the whole value inside quotes and check the separators.

A ticker does not react to events. Use the event stream or a script when the task needs event driven logic.

## Choosing a schedule

Set the period after you decide how often the data should appear. For net probing, one second keeps the view fresh.

For slower tasks like deauthentication, five seconds leaves enough space. Match the period to the task and watch the result.

A short period is easy to read when the command list is short. A long list at a short period can hide useful lines.

## Naming and cleanup

Use one short name for each named ticker you create. The name is the handle you use to stop it later.

Destroy a named ticker when its task is done. Then create a new one if you need a different schedule.

The main ticker uses its own start and stop commands. It does not need a name and does not use the destroy command.

Write the name and period in your notes. That record helps you stop the right ticker after a long session.

## Quick review

Check the command list before you start any ticker. Run each command once to confirm it works.

Check the period against the output you expect. If the screen fills up, raise the period.

Stop the ticker when you finish the test. A running ticker keeps repeating its commands.

Use the event stream when a task should follow changes. Use the ticker when a task should follow the clock.

## Scheduling considerations

Consider the operational cost of each scheduled command list before activation. Evaluate whether the selected period matches the task tempo and output volume.

A frequent schedule increases terminal output and resource consumption substantially. A sparse schedule reduces output volume while delaying observation intervals.

Document the command list, period and ticker identification for reproducibility. Verify that named tickers are destroyed after completing scheduled verification procedures.

Confirm that the configured period remains appropriate throughout extended monitoring sessions. Review session output regularly to identify excessive repetition or delayed execution.

## Related pages

The [event trigger how-to](/how-to/tooling/trigger-attack-from-events/) shows work driven by network events. The [Wi-Fi deauthentication how-to](/how-to/wifi/deauthenticate-wifi-clients/) uses a repeating task in practice.

## How Tos

- [How to Trigger Attacks from Network Events](/how-to/tooling/trigger-attack-from-events/)
- [How to Deauthenticate Wi-Fi Clients](/how-to/wifi/deauthenticate-wifi-clients/)

## Commands

### `ticker on`

Start the **main ticker**.

### `ticker off`

Stop the **main ticker**.

### `ticker.create NAME PERIOD COMMANDS`

Create and start a **named ticker** called `NAME`.
Executes `COMMANDS` every `PERIOD` seconds.

### `ticker.destroy NAME`

Stop the named ticker called `NAME`.

## Parameters

| Parameter         | Default                           | Description                                              |
| ----------------- | --------------------------------- | -------------------------------------------------------- |
| `ticker.commands` | `clear; net.show; events.show 20` | List of commands for the main ticker separated by a `;`. |
| `ticker.period`   | `1`                               | Main ticker period in seconds.                           |

## Examples

### Main ticker

Start probing for hosts, clear the screen and plot discovered endpoints every second (will use default parameters):

```bash
net.probe on; clear; ticker on
```

Keep deauthenticating clients from the access point with BSSID `DE:AD:BE:EF:DE:AD` every five seconds:

```bash
set ticker.period 5; set ticker.commands "wifi.deauth DE:AD:BE:EF:DE:AD"; ticker on
```

### Named ticker

Deauth clients from BSSID `DE:AD:BE:EF:DE:AD` every 5 seconds.
Uses a named ticker called `deauthenticator`:

```bash
ticker.create deauthenticator 5 "wifi.deauth DE:AD:BE:EF:DE:AD"
```
