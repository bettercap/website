---
title: GPS receivers and location data (gps)
description: Review how Bettercap reads coordinates from a serial GPS receiver, what a location represents and how to protect location data in reports.
sidebar:
  label: gps
---

The Bettercap **GPS** module reads location data from a GPS receiver over a serial connection.

Coordinates describe the receiver's position at the time of the fix. They do not establish another device's precise location.

Redact coordinates and timestamps from [shared reports](/project/contributing/) when they could reveal private locations.

## How the GPS module works

Many GPS receivers send position data over a serial port. The gps module reads that stream from the configured device.

It turns received fixes into location data for the session. Other modules and events can then use coordinates.

Turning the module on opens the serial connection. The receiver must be connected and powered first.

Data arrives as the receiver computes new fixes. Each position can raise a gps.new event.

The module does not locate nearby devices by itself. Coordinates describe the receiver's position at the time of the fix.

Treat them as the location of the GPS hardware. Do not present them as the location of another device.

## Serial settings

The gps.device parameter selects the serial device path. The default path is /dev/ttyUSB0.

Change it if your adapter uses another device node. List available serial devices before choosing a path.

The gps.baudrate parameter sets the serial communication speed. The default is 19200 bits per second.

It must match the receiver's configuration. A mismatched rate produces unreadable data.

Check permissions on the serial device. The user running Bettercap needs read access.

On a desktop, add the user to the relevant device group. Reconnect the adapter if the device node changes.

## Reading and setting coordinates

The gps on command starts acquiring data from the hardware. The gps off command stops acquiring from the hardware.

Stopping the module closes the serial connection. Start it again after reconnecting the adapter.

The gps.show command prints the last coordinates returned. It uses the latest data received by the module.

If no fix has arrived yet, there is nothing to show. Wait for a valid fix before reading the output.

The gps.set command assigns coordinates manually. It accepts latitude and longitude values.

This avoids needing hardware for a test. The manual values then act as the current location.

A manual set can be useful with wardriving workflows. The coordinates pair each observation with a position.

Remember that manual values do not come from the receiver. Clear or replace them before trusting later output.

## Using GPS with other modules

GPS events carry position updates into the session. Any module that listens for gps.new can use them.

The event stream shows these updates when enabled. Use the events tools to watch or trigger on them.

Some wireless workflows record observations with coordinates. Wardriving pairs access point sightings with a location.

The coordinates come from the GPS module during the scan. A stable fix improves the usefulness of the record.

The location data can also be checked directly in the session. Run gps.show after moving the receiver.

Wait several seconds for new fixes to arrive. Compare the values to confirm that updates continue.

## Handling location data

Coordinates can reveal sensitive places over time. A trace of fixes may show home or work locations.

Store collected data with care. Limit access to files that contain position records.

Reports and shared notes often do not need exact fixes. Redact coordinates and timestamps when they reveal private locations.

Keep the analysis separate from the raw location data. Share only the details the report requires.

Timestamps matter as much as coordinates. A position at a specific time can identify a person or route.

Remove or blur exact times in public material. Check attachments and exported logs before sharing them.

## Common failure modes

No data appears when the serial device path is wrong. Confirm that the adapter is present at the configured path.

Check cable connections and receiver power. Reconnect the adapter and verify the device node again.

Unreadable data usually points to a baud rate mismatch. Compare gps.baudrate with the receiver settings.

Check the receiver manual for its configured speed. Change one side and restart the module.

Stale coordinates appear when no new fixes arrive. Check that the receiver has a clear view of the sky.

Wait for the receiver to regain a lock. Look for gps.new events to confirm updates.

Permission errors stop the serial connection from opening. Verify read access for the account running Bettercap.

Fix group membership before restarting. Log out and back in when group changes do not apply.

The gps.set command may mask a hardware problem. Values entered manually remain in use without a receiver.

Remember that later readings can be manual. Restart from a known state before testing real hardware.

Write down the device path and baud rate you use. These two values explain most startup errors.

Store the receiver with its cable and adapter. That makes the next setup easier to repeat.

The fix quality can change while you move. A new position arrives only when the receiver has a lock.

Keep the receiver still while it starts. Moving too early can delay the first fix.

Use a short test run before a long scan. Check that gps.show prints fresh values.

Then run the task that needs the coordinates. Save the raw output in a safe place.

Keep the cable away from power cords. Noise can break the data stream.

Check the plug when values stop updating. A loose link often causes this.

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
