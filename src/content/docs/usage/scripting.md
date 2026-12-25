---
title: JavaScript scripting and plugins
description: Compare Bettercap session scripts, caplet files and protocol plugins. Browse the built-in JavaScript functions and their return values.
sidebar:
  label: Scripting
  order: 3
---

bettercap has a builtin **JavaScript engine** [based on Otto](https://github.com/robertkrimen/otto).
Use it to interact with the session and automate tasks.

The engine lets scripts read session state and react to events. It runs inside Bettercap, not in a browser.

Because it is embedded, a script can call session functions directly. It can also run console commands with the `run` helper.

## Choosing an extension

- A [caplet](/modules/core/caplets/) groups session commands in a reusable file.
- A session script adds JavaScript logic and can respond to [session events](/modules/core/eventsstream/).
- A [proxy plugin](/modules/ethernet/proxies/introduction/) uses callbacks defined by a specific protocol module.
- A separate application can use the [REST API](/modules/core/apirest/) without embedding its logic in a session.

Only load scripts and caplets from trusted sources. They run with the privileges of the Bettercap process.

The options differ in where the code runs and what it can touch. Choose the smallest one that solves your task.

A caplet is easiest for commands you repeat by hand. A session script fits logic that depends on events or values.

A proxy plugin lives inside one proxy module and follows its hooks. It does not replace the module that loads it.

The REST API suits a separate program in another process or language. That program reads session data over HTTP or a socket.

You can combine these tools in one session. For example, a script can enable a module and then watch its events.

## Session scripts

Session scripts can be loaded using the `-script FILENAME` command line argument:

```bash
sudo bettercap -script /path/to/script.js
```

## How scripts load

The `-script` flag loads one JavaScript file at startup. Pass the path to the file after the flag name.

You can add other startup flags next to `-script`. Common choices include `-iface` and `-eval` for initial settings.

The script file uses plain JavaScript with the ES5 syntax limit. Avoid newer syntax such as `for/of` loops, typed arrays and classes.

Scripts run inside the Bettercap process. They can call helper functions and use the `session` global object.

The `session` object holds live session data. A script can read fields such as `session.GPS` while it runs.

Use `log` to print values while you develop a script. The output goes to the console like other session logs.

## Running commands and reading data

The `run` function sends a command string to the session. It works with module commands such as `net.probe on`.

It also accepts shell commands when the string starts with `!`. Shell output is printed into the session.

Use `run` to turn modules on or change settings from code. You can also use the `-eval` flag for one-time setup.

Call `run` when a command must happen at a specific event. That links session actions to live changes in the network.

Session settings and module data live on the `session` global. Inspect it with `log` while you learn the available fields.

## Handling events

`onEvent` registers a callback for one event tag or for every event. The callback receives an event object with `tag` and `data` fields.

Pass a tag string and a function to listen for one event type. The example listens for `wifi.client.handshake` and reads its data.

Inside the callback, read fields such as `data.station` and `data.ap`. They describe the two sides of the captured handshake.

The callback can log a message, run a command or update state. Keep callbacks short so they do not block the session.

Omit the tag to receive every event. Each call then gets the full event with its tag and data.

Events arrive as modules report new observations. A script can turn an event pattern into a repeated task.

## HTTP queries

The `http.Get` helper sends an HTTP request from the script. It accepts a URL and an options map and returns a response.

Check the `Error` field before you read the response body. The example logs the error message when a request fails.

On success, `resp.JSON` holds the parsed JSON body. Read fields from that object and use them in the script.

Use this helper to send event details to a local service or API. It can fetch remote data that your script needs.

You can call HTTP helpers from any event callback. Combine them with filters so you only send the events you need.

Once loaded the script can run session commands:

```js
run("net.probe on");
```

or shell commands:

```js
run("!touch /tmp/yo");
```

register for specific events:

```js
onEvent("wifi.client.handshake", function (event) {
  var data = event.data;
  var gps = session.GPS; // session is a global object with all the session data
  var what = "handshake";

  if (data.pmkid != null) {
    what = "RSN PMKID";
  } else if (data.full) {
    what += " (full)";
  } else if (data.half) {
    what += " (half)";
  }

  log("💰 Captured " + what + ":");
  log(" station: " + data.station);
  log(" ap: " + data.ap);
  log(
    " lat:" +
      gps.Latitude +
      " lon:" +
      gps.Longitude +
      " updated_at:" +
      gps.Updated.String()
  );
});
```

register for any event:

```js
onEvent(function (event) {
  log(event.tag);
});
```

perform HTTP queries:

```js
var resp = http.Get(url, {});
if (resp.Error) {
  log(resp.Error.Error());
} else {
  log(resp.JSON.something);
}
```

read and write raw 802.11 frames with an active radio. Use one from `wifi.recon`, a USB device or a kernel interface, and keep recon running:

```js
// Wait up to 5 seconds for the next captured frame. A frame is returned once
// it contains the given hexadecimal pattern (here the SSID "Test"); omit the
// arguments for the next frame of any kind.
var frame = wifiRadioRead(5, "54657374");
if (frame) {
  // frame.hex holds the raw 802.11 frame, frame.decoded the parsed header.
  log(frame.radio + " " + frame.decoded.subtype + " at " + frame.frequency_mhz + " MHz: " + frame.hex);
}

// Write a raw 802.11 frame, given as hexadecimal bytes without radiotap or FCS.
// Check wifi.radio.info or the frame's radio capabilities first: the radio must
// be able to inject frames.
var ack = wifiRadioWrite("d4000000aabbccddeeff");
log("wrote " + ack.written + " bytes on " + ack.radio);

wifiRadioChannel(6); // USB radios only: tune the radio to a channel
wifiRadioTxPower("auto"); // USB radios only: restore the factory-calibrated TX power
```

You can also use `wifi.radio.read` and `wifi.radio.write` in the console. The same commands are available through the [MCP module](/modules/mcp/).

## Raw Wi-Fi frames

The `wifiRadioRead` helper waits for a captured 802.11 frame. It returns the frame, or null when the timeout expires.

You can pass a timeout in seconds and an optional hex pattern. The helper returns the next frame that contains that pattern.

Each returned frame includes `hex`, `decoded`, `radio` and frequency data. The `hex` field holds the raw frame bytes.

`wifiRadioWrite` sends the hex bytes as one raw 802.11 frame. The bytes must not include a radiotap header or FCS.

Check the radio capabilities before you try to inject frames. Not every radio can transmit raw frames.

USB radios can also change channel and transmit power. Use `wifiRadioChannel` and `wifiRadioTxPower` for those settings.

`wifiRadioRead` and `wifiRadioWrite` need an active radio. Start `wifi.recon` first when you use its radio.

A frame write returns an acknowledgement object. On USB radios it includes `tx_success` and the written byte count.

The scripts repository has more examples that use these helpers. Browse it for patterns before you write a new script.

## Interpreter limits

The script engine supports ES5 JavaScript only. Newer language features may fail or behave in unexpected ways.

Write loops with classic `for` or `while` statements. Keep functions simple and avoid syntax from newer versions of the language.

The same rules apply to proxy plugins and session scripts. Review both against the ES5 limit before loading them.

Test a small version first and watch the log output. Add one callback or command at a time to find errors quickly.

Modern JavaScript syntax can create subtle compatibility problems with the embedded interpreter. Validate scripts against the ES5 restriction before you deploy them in a long running session.

Event callbacks share the same interpreter, so blocking operations delay every handler. Keep callback work minimal and move lengthy processing into external tools.

Configuration mistakes inside utility functions often surface only when a specific callback executes. Instrument troublesome branches with explicit logging statements to isolate the failure quickly.

| Function                             | Description                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `wifiRadioRead([timeout], [filter])` | Wait for the next captured frame, at most `timeout` seconds (default 5), optionally only for one containing the hexadecimal byte pattern `filter`. Returns the same object as `wifi.radio.read` (the frame in `hex`, radio metadata and `decoded`), or null (with an error in the log) on timeout. |
| `wifiRadioWrite(hex)`                | Transmit the given bytes as one raw 802.11 frame, without radiotap header or FCS. Returns the acknowledgement with `radio`, the number of `written` bytes and `tx_success` on USB radios. |
| `wifiRadioChannel([channel])`       | USB radios only: show the tuned channel, or tune to a supported channel.                            |
| `wifiRadioTxPower([dbm\|auto])`     | USB radios only: show the TX power mode, set a fixed power or restore the factory-calibrated one.  |

Check the [scripts repository](http://github.com/bettercap/scripts) for example scripts.

:::note
The JS interpreter is [limited to ES5](https://github.com/robertkrimen/otto?tab=readme-ov-file#caveat-emptor).
This means **no** `for/of`, typed arrays, or classes.
:::
