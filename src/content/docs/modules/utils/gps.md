---
title: GPS receivers and location data (gps)
description: Review how Bettercap reads coordinates from a serial GPS receiver, what a location represents and how to protect location data in reports.
sidebar:
  label: gps
---

The Bettercap **GPS** module reads location data from a GPS receiver over a serial connection.

Coordinates describe the receiver's position at the time of the fix. They do not establish another device's precise location.

Redact coordinates and timestamps from [shared reports](/project/contributing/) when they could reveal private locations.

## How Tos

- [How to Wardrive Wi-Fi Networks with GPS](/how-to/wifi/wardrive-wifi-gps/)

## Commands

### `gps on`

Start acquiring from the GPS hardware.

### `gps off`

Stop acquiring from the GPS hardware.

### `gps.show`

Show the last coordinates returned by the GPS hardware.

### `gps.set LAT LON`

Manually set GPS location.

## Parameters

| Parameter      | Default        | Description                         |
| -------------- | -------------- | ----------------------------------- |
| `gps.baudrate` | `19200`        | Baud rate of the GPS serial device. |
| `gps.device`   | `/dev/ttyUSB0` | Serial device of the GPS hardware.  |

## Examples

Turn on GPS, wait for 5 seconds and then show the current coordinates:

```bash
gps on; sleep 5; gps.show
```
