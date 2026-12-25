---
title: Session events and logs (events.stream)
description: Understand Bettercap event names, console output and filters. Compare the interactive event stream with delivery through the REST API.
sidebar:
  label: events.stream
---

The Bettercap **events.stream** module displays session events such as log entries and new devices. It is [enabled by default](/usage/interactive_session/#-autostart-modules).

You can also use it to execute commands when specific events occur.

Each event has a type and data from the module that reported it. For example, a host event can record when a device first appeared.

| View | What it shows |
| --- | --- |
| [Web UI](/usage/web_ui/) | Events in time order |
| [REST API or WebSocket](/modules/core/apirest/#routes) | Event data for other apps |
| [Network graph](/modules/core/graph/) | Links between devices |

## How the event stream works

Every module reports activity as session events. Each event has a tag that names its type.

It also carries data from the module that produced it. The events stream displays these events in the console.

The stream module is enabled by default when a session starts. You can still stop and restart it with its commands.

Stopping it pauses display of new events. Existing buffered events stay available until cleared.

Event data also feeds other parts of Bettercap. The web interface shows events in time order.

The REST API and WebSocket expose event data to other programs. The graph modules turn selected events into nodes and edges.

## Filtering and triggers

Filters reduce console noise during long sessions. The events.ignore command hides matching event identifiers.

The filter string matches the event tag. Repeated calls add more ignored identifiers.

The events.include command removes a filter. The argument identifies the event you want visible again.

The events.filters command prints current filters. Clearing the list restores all events with events.filters.clear.

Triggers run commands when a matching event occurs. The events.on command defines a new trigger.

Give it a tag and the commands to run. The session runs those commands each time the tag appears.

Placeholders in trigger commands read event payload fields. The syntax supports expressions and XPath queries on JSON.

The examples use fields such as a client MAC address. This connects discovery events to follow-up actions.

The events.waitfor command pauses until a tagged event arrives. Without a timeout it waits indefinitely.

With a timeout it gives up after the specified seconds. Use it in scripts to sequence work after discovery.

The events.triggers command lists defined triggers. The events.trigger.delete command removes one trigger by its identifier.

The events.triggers.clear command removes all triggers at once. Review the list before deleting so you keep needed triggers.

## Output and rotation

By default events are written to standard output. The events.stream.output parameter redirects them to a file.

Set it to a path when you want a persistent log. Leaving it empty keeps the standard console output.

Log rotation controls how large output files grow. The events.stream.output.rotate parameter turns rotation on or off.

Rotation is enabled by default. Related settings control compression and file names.

The rotate.how setting chooses size or time based rotation. The rotate.when setting gives the size or duration threshold.

The default threshold is ten megabytes in size mode. The rotate.format setting shapes the rotated file names.

The time format controls timestamps shown on events. The events.stream.time.format parameter holds a Go time layout.

The default shows hours, minutes and seconds. Change it when logs need full dates for correlation.

## HTTP dump options

Some parameters control how HTTP details appear in events. The events.stream.http.request.dump value enables request dumps.

The events.stream.http.response.dump value enables response dumps. Both are disabled by default.

The hex format option controls how dumped bodies appear. The events.stream.http.format.hex parameter is enabled by default.

Hex output keeps binary bodies readable in the console. Disable it when plain text output is more useful.

## Practical notes

Use filters during long discovery runs. Noisy events can hide the entries you care about.

Clear the buffer with events.clear before a new test. That keeps results from different stages separate.

Combine waitfor with discovery commands for timing. The examples start device discovery and wait for a new device.

A timeout prevents a script from waiting forever. Pick a timeout longer than normal discovery takes.

Triggers are powerful and easy to leave active. List them with events.triggers before ending the session.

Remove triggers that are specific to one test. Persistent triggers can fire unexpectedly in later sessions.

## Common failure modes

A misspelled filter value may hide unexpected events. Print the filter list when output is missing.

Remove the filter with events.include or clear the whole list. Check the exact tag against the event table.

A waitfor command with no timeout can hang a script. Add a timeout for automated sessions.

Shorten discovery intervals when possible. Confirm discovery modules are running before you wait.

A trigger with wrong placeholders can pass empty values. Check the event fields available for that tag.

Test the placeholder with a simple echo command first. Remove malformed triggers promptly.

Read the event table before you write a trigger. The tag must match the table exactly.

A small spelling error keeps the trigger from firing. Test with events.show after the event occurs.

Watch the buffer size during a long run. Old events can push useful ones out of view.

Save the output to a file when you need history. Clear the buffer before you start a new test.

Use short timeouts for commands that wait on events. A long wait can block the rest of your script.

Run a manual test first to learn the timing. Then set the timeout with some room to spare.

Check the output file path when logging to disk. The folder must exist and allow writes.

A wrong path drops the events you wanted to keep. Fix the path and start the stream again.

Check the clock on the host when logs move between systems. Matching times make it easy to line up events.

## How Tos

- [How to Trigger Attacks from Network Events](/how-to/tooling/trigger-attack-from-events/)
- [How to Automate Bettercap with the REST API](/how-to/tooling/automate-bettercap-rest-api/)

## Events

Use the event ID to look up what happened.

| Event ID                               | Description                                                           |
| -------------------------------------- | --------------------------------------------------------------------- |
| `ble.connection.timeout`               | Connection to the specified BLE device timed out.                     |
| `ble.device.characteristic.discovered` | A new characteristic has been discovered for a BLE device.            |
| `ble.device.connected`                 | Connected to the selected BLE device.                                 |
| `ble.device.disconnected`              | Disconnected from the selected BLE device.                            |
| `ble.device.lost`                      | A previously discovered BLE device is not in range anymore.           |
| `ble.device.new`                       | A new BLE device has been discovered.                                 |
| `ble.device.service.discovered`        | A new service has been discovered for a BLE device.                   |
| `can.device.lost`                      | A previously discovered CAN-bus device disconnected.                   |
| `can.device.new`                       | A new CAN-bus device has been discovered.                             |
| `can.message`                          | A new CAN-bus frame has been received.                                |
| `endpoint.new`                         | A new network host has been discovered.                               |
| `endpoint.lost`                        | A previously discovered network host disconnected from this network.  |
| `gateway.change`                       | IPv4 or IPv6 gateway change detected.                                 |
| `gps.new`                              | A new GPS position has been received from the [gps module](/modules/utils/gps/). |
| `graph.edge.new`                       | A new edge has been added to the graph by the [graph module](/modules/core/graph/). |
| `graph.node.new`                       | A new node has been added to the graph by the [graph module](/modules/core/graph/). |
| `hid.device.new`                       | A new wireless HID device has been discovered.                        |
| `hid.device.lost`                      | A previously discovered wireless HID device is not in range anymore.  |
| `http.spoofed-request`                 | A HTTP request has been changed by a proxy module.                    |
| `http.spoofed-response`                | A HTTP response has been changed by a proxy module.                   |
| `https.spoofed-request`                | A HTTPS request has been changed by a proxy module.                   |
| `https.spoofed-response`               | A HTTPS response has been changed by a proxy module.                  |
| `mod.started`                          | A specific module started.                                            |
| `mod.stopped`                          | A specific module stopped.                                            |
| `net.sniff.*`                          | A new payload has been sniffed.                                       |
| `session.started`                      | The session started.                                                  |
| `session.closing`                      | The session is stopping.                                              |
| `session.stopped`                      | The session is about to end.                                          |
| `syn.scan`                             | An open port has been found on the target host.                       |
| `sys.log`                              | Simple log message event.                                             |
| `tick`                                 | An event generated by the [ticker module](/modules/core/ticker/).     |
| `update.available`                     | An update is available.                                               |
| `zeroconf.browsing`                    | The [zerogod module](/modules/ethernet/zerogod/) received a Zeroconf (mDNS) query or response packet. |
| `zeroconf.service`                     | The [zerogod module](/modules/ethernet/zerogod/) discovered a Zeroconf (mDNS) service. |
| `wifi.ap.new`                          | A new WiFi access point has been discovered.                          |
| `wifi.ap.lost`                         | A previously discovered WiFi access point is not in range anymore.    |
| `wifi.client.deauthentication`         | WPA/WPA2 deauthentication frame has been detected.                    |
| `wifi.client.handshake`                | WPA/WPA2 key material has been captured.                              |
| `wifi.client.lost`                     | A previously discovered WiFi client station disconnected from its AP. |
| `wifi.client.new`                      | A new WiFi client station has been discovered.                        |
| `wifi.client.probe`                    | A WiFi client station is sending a probe for an ESSID.                |
| `wifi.bruteforce.success`              | `wifi.bruteforce` found the password of an access point.              |
| `wifi.deauthentication`                | A deauthentication frame sent by a known access point has been detected by `wifi.recon`. |
| `wifi.rogue.client.ip`                 | A client of the [rogue access point](/modules/wifi/#rogue-access-point) obtained an IP address from its DHCP server. |
| `wifi.rogue.cred`                      | The rogue access point captured credentials from a client.           |
| `wifi.rogue.enterprise.bypass`         | The rogue access point completed an enterprise authentication without receiving credentials (CVE-2023-52160). |
| `wifi.rogue.enterprise.identity`       | The rogue access point captured the outer or inner identity of an enterprise client. |
| `wifi.rogue.passpoint.query`           | A client sent a Passpoint (Hotspot 2.0) ANQP query to the rogue access point. |
| `wifi.rogue.wpa3.success`              | The rogue access point completed a WPA3 handshake with a password from `wifi.rogue.wpa3.wordlist`. |

## Basic Module Commands

### `events.stream on`

Start the events stream.

### `events.stream off`

Stop the events stream.

### `events.show LIMIT?`

Show the events stream ( `LIMIT` is an optional parameter ).

### `events.ignore FILTER`

Hide events whose identifier matches this filter. Repeat to add more filters.

### `events.include FILTER`

Used to remove filters passed with the events.ignore command.

### `events.filters`

Print the list of filters used to ignore events.

### `events.filters.clear`

Clear the list of filters passed with the `events.ignore` command.

### `events.clear`

Clear the events stream buffer.

## Advanced Module Commands

### `events.waitfor TAG TIMEOUT?`

Wait for an event with the given tag either forever or for a timeout in seconds.

### `events.on TAG COMMANDS`

Define a new **trigger** that runs COMMANDS when TAG is triggered.

Use placeholders in COMMANDS to access event payload fields. Supports [XPath queries on JSON](https://github.com/antchfx/xpath) between brackets.

### `events.triggers`

Show the list of event triggers created by the `events.on` command.

### `events.trigger.delete TRIGGER_ID`

Remove an event trigger given its TRIGGER_ID (use `events.triggers` to see the list of triggers).

### `events.triggers.clear`

Remove all event triggers (use `events.triggers` to see the list of triggers).

## Parameters

| Parameter                              | Default               | Description                                                                                   |
| -------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------- |
| `events.stream.http.format.hex`        | `true`                | If true dumped HTTP bodies will be in hexadecimal format.                                     |
| `events.stream.http.request.dump`      | `false`               | If true all HTTP requests will be dumped.                                                     |
| `events.stream.http.response.dump`     | `false`               | If true all HTTP responses will be dumped.                                                    |
| `events.stream.output`                 |                       | If not empty, events will be written to this file instead of the standard output.             |
| `events.stream.output.rotate`          | `true`                | If true will enable log rotation.                                                             |
| `events.stream.output.rotate.compress` | `true`                | If true will enable log rotation compression.                                                 |
| `events.stream.output.rotate.format`   | `2006-01-02 15:04:05` | Datetime format to use for log rotation file names.                                           |
| `events.stream.output.rotate.how`      | `size`                | Rotate by `size` or `time`.                                                                   |
| `events.stream.output.rotate.when`     | `10485760`            | File size or time duration in seconds for log rotation.                                       |
| `events.stream.time.format`            | `15:04:05`            | Date and time [format](https://golang.org/pkg/time/#Time.Format) to use for events reporting. |

## Examples

Start bettercap with full date and time format for events:

```bash
sudo bettercap -eval "set events.stream.time.format Mon Jan 2 15:04:05 -0700 MST 2006"
```

Show every event:

```bash
events.show
```

Show the last 5 events, sleep one second and then clear the buffer:

```bash
events.show 5; sleep 1; events.clear
```

Ignore the _endpoint.lost_ event:

```bash
events.ignore endpoint.lost
```

Re enable the _endpoint.lost_ event:

```bash
events.include endpoint.lost
```

Start discovering BLE devices and wait that at least one is detected:

```bash
ble.recon on; events.waitfor ble.device.new
```

Same thing but with a 10 seconds timeout:

```bash
ble.recon on; events.waitfor ble.device.new 10
```

When a new **WiFi client** is found, launch a [deauth attack](/modules/wifi/#wifideauth-bssid). When a new **access point** is found, try to associate:

```bash
events.on wifi.client.new wifi.deauth {{Client/mac}}
events.on wifi.ap.new wifi.assoc {{mac}}
```

Start bettercap without colors and terminal effects and write events to the file `~/bettercap-events.log`:

```bash
sudo bettercap -no-colors -eval "set events.stream.output ~/bettercap-events.log"
```
