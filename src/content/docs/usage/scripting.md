---
title: JavaScript scripting and plugins
description: Compare Bettercap session scripts, caplet files and protocol plugins. Browse the built-in JavaScript functions and their return values.
sidebar:
  label: Scripting
  order: 3
---

bettercap has a builtin **JavaScript engine** [based on Otto](https://github.com/robertkrimen/otto).
Use it to interact with the session and automate tasks.

## Choosing an extension

- A [caplet](/modules/core/caplets/) groups session commands in a reusable file.
- A session script adds JavaScript logic and can respond to [session events](/modules/core/eventsstream/).
- A [proxy plugin](/modules/ethernet/proxies/introduction/) uses callbacks defined by a specific protocol module.
- A separate application can use the [REST API](/modules/core/apirest/) without embedding its logic in a session.

Only load scripts and caplets from trusted sources. They run with the privileges of the Bettercap process.

## Session scripts

Session scripts can be loaded using the `-script FILENAME` command line argument:

```bash
sudo bettercap -script /path/to/script.js
```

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

read and write raw 802.11 frames with the radio that `wifi.recon` has opened, a USB radio or a kernel interface. Recon must be running:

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

The same raw frames can be read and written with the `wifi.radio.read` and `wifi.radio.write` commands in an interactive session or through the [MCP module](/modules/mcp/).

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
