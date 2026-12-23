---
title: Scripting
description: bettercap has a builtin JavaScript engine based on Otto that you can use to interact with the session and automate tasks.
sidebar:
  order: 3
---

bettercap has a builtin **JavaScript engine** [based on Otto](https://github.com/robertkrimen/otto).
Use it to interact with the session and automate tasks.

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

control a USB radio selected with `wifi.interface` (see the [WiFi module](/modules/wifi/#usb-radios)):

```js
var frame = wifiRadioRead(); // wait up to five seconds for the next captured frame
if (frame) {
  log(frame.radio + " received " + (frame.hex.length / 2) + " bytes at " + frame.frequency_mhz + " MHz");
}

wifiRadioChannel(6); // tune the radio to a channel, or read it with wifiRadioChannel()
wifiRadioTxPower("auto"); // set the TX power in dBm, or restore the factory power with "auto"
wifiRadioWrite("d09e..." /* raw 802.11 frame as hexadecimal bytes */);
```

The functions mirror the `wifi.radio.*` commands:

| Function                             | Description                                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `wifiRadioRead()`                   | Return the next captured frame as an object with `hex`, `radio`, `frequency_mhz`, signal and noise, or `null`. |
| `wifiRadioWrite(hex)`                | Transmit the given bytes as one raw 802.11 frame, without radiotap header or FCS.                   |
| `wifiRadioChannel([channel])`       | Show the tuned channel, or tune to a supported channel.                                             |
| `wifiRadioTxPower([dbm\|auto])`     | Show the TX power mode, set a fixed power or restore the factory-calibrated one.                    |

Check the [scripts repository](http://github.com/bettercap/scripts) for example scripts.

:::note
The JS interpreter is [limited to ES5](https://github.com/robertkrimen/otto?tab=readme-ov-file#caveat-emptor).
This means **no** `for/of`, typed arrays, or classes.
:::
