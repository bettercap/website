---
title: Scheduled session tasks (ticker)
description: Review how Bettercap schedules recurring commands during a session and how time-based tasks differ from event notifications.
sidebar:
  label: ticker
---

The Bettercap **ticker** module runs session commands at regular intervals. A timer follows the clock even if the session has no new events.

See [session events](/modules/core/eventsstream/) for changes reported by a module. Use [JavaScript scripts](/usage/scripting/) for conditional logic.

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
