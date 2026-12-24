---
title: WiFi
description: The WiFi modules use a WiFi interface supporting monitor mode and packet injection, either managed by the operating system or a supported USB adapter driven directly by bettercap, in order to scan the 802.11 spectrum, perform deauthentication attacks on connected client stations, perform RSN PMKID based clientless attacks on vulnerable access points, automatically sniff and save key material either from complete WPA/WPA2 handshakes or PMKID packets, host a rogue access point, bruteforce authentication and perform MediaTek SAEnguine attacks
sidebar:
  order: 3
---

The WiFi modules use a WiFi interface supporting monitor mode and packet injection in order to:

- scan the [802.11 spectrum](https://en.wikipedia.org/wiki/IEEE_802.11)
- perform deauthentication attacks on connected client stations
- perform [RSN PMKID based](https://www.evilsocket.net/2019/02/13/Pwning-WiFi-networks-with-bettercap-and-the-PMKID-client-less-attack/) clientless attacks on vulnerable access points
- _automatically sniff and save key material_ either from complete WPA/WPA2/WPA3 handshakes or PMKID packets
- send spoofed management beacons to create fake access points or fake client probes
- host a [rogue access point](#rogue-access-point)
- perform authentication wordlist attacks with `wifi.bruteforce`
- run the MediaTek [SAEnguine](#saenguine) attack suite

:::note
The interface only needs to support monitor mode and packet injection.
Bettercap will switch it to the right mode automatically.
Make sure no other processes are using the same wifi interface.

:::

## Interfaces and platform support

The WiFi module can use two kinds of radios:

- **A kernel interface**, such as `wlan0` on Linux or `en0` on macOS, through libpcap. This is the default whenever such an interface is selected.
- **A [USB radio](#usb-radios)**, a supported USB adapter that bettercap drives directly without the operating system wireless stack.

What each feature needs:

| Feature                                     | Linux                                | macOS                                                | Windows                        |
| ------------------------------------------- | ------------------------------------ | ---------------------------------------------------- | ------------------------------ |
| `wifi.recon`, `wifi.show`                   | Kernel interface or USB radio        | Kernel interface `en0`, or USB radio                 | USB radio                      |
| Frame injection (`wifi.deauth`, `wifi.ap`, `wifi.assoc`, `wifi.probe`, `wifi.fake_auth`, `wifi.channel_switch_announce`) | Kernel interface or USB radio | USB radio only: the Apple driver does not expose frame injection | USB radio only |
| `wifi.bruteforce`                           | Yes                                  | Yes                                                  | Not supported                  |
| `wifi.wps`                                  | Yes                                  | Not supported                                        | Not supported                  |
| `wifi.rogue`                                | Yes                                  | Not supported                                        | Not supported                  |
| `wifi.saenguine`                            | Yes                                  | Not supported                                        | Not supported                  |

:::note
On macOS, start bettercap with the built-in interface and make sure it is not connected to any WiFi network:

```bash
sudo bettercap -iface en0
```

With `en0` the module can discover access points and capture handshakes. To inject frames on macOS, use a USB radio.

:::

:::note
The commands that inject frames (`wifi.deauth`, `wifi.assoc`, `wifi.probe`, `wifi.fake_auth`, `wifi.channel_switch_announce` and `wifi.ap`) require `wifi.recon` to be running. Without it they return `this command requires wifi.recon on`. On a radio that cannot transmit, such as the macOS kernel driver, a pcap file or a receive-only USB driver, they fail with a single error instead of sending frames.

:::

## USB radios

bettercap includes userland drivers for a number of USB WiFi adapters. When one of them is selected, bettercap claims the adapter over USB, loads its firmware and reads and writes 802.11 frames itself. The same code path is used on Linux, macOS and Windows, which is how monitor mode and frame injection are available on macOS and Windows, where the operating system drivers do not allow injection. On Linux it also removes the dependency on `iw`, `iwlist` and nl80211.

Everything else is unchanged: the same commands, events, REST API, caplets and `.pcap` handshake output.

### Selecting an adapter

Run `wifi.radio.show` to list the supported adapters that are connected. It can be run before selecting an interface and while recon is off. Each row gives the selector of the adapter, its USB ID, the driver name and its bus address. The `usbN` indices change when adapters are plugged or unplugged.

```
wifi.radio.show
set wifi.interface usb0
wifi.recon on
wifi.show
```

An adapter can also be selected by USB ID, for example `set wifi.interface usb:148f:3070`. Use the `usbN` selectors when identical adapters are connected.

The `-iface` argument is the interface of the session, used by the LAN modules, so keep it on the normal network interface and select the radio through the module:

```bash
sudo bettercap -iface en0 -eval "set wifi.interface usb0; wifi.recon on; wifi.show"
```

### Requirements

- The kernel driver must not own the adapter. On Linux bettercap asks libusb to detach it automatically, but an adapter that the kernel already initialized may need to be replugged. Unloading the kernel driver (for example `modprobe -r rt2800usb`) avoids surprises.
- Ralink and Realtek firmware is embedded in the binary. MediaTek and Atheros firmware is not, because their licenses do not allow shipping it inside the bettercap binary, and has to be installed from the distribution's firmware package or by the user. Firmware is looked up in `BETTERCAP_WIFI_FIRMWARE` or `BETTERCAP_WIFI_FIRMWARE_DIR` if set, then among the embedded images, then in the usual firmware directories (`/lib/firmware`, `/usr/local/share/bettercap` and `~/.bettercap`).
- Adapters draw more current than a laptop USB port may allow while transmitting. Use a powered hub.
- The drivers and their firmware add about 5 MB to the binary. The licenses of the embedded firmware are in the `firmware-notices` folder of each release archive.

### Supported adapters

Every driver captures in monitor mode on 20 MHz channels and hops between channels. The RT3070 (`148f:3070`) is the reference adapter the stack was developed against.

| Driver      | Chips                                                                                     | Bands                         | Firmware                                                     |
| ----------- | ----------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------ |
| `run`       | Ralink RT2870, RT3070, RT3572                                                             | 2.4 GHz, 5 GHz on RT3572      | embedded                                                     |
| `run`       | Ralink RT5370, RT5372, RT5572                                                             | 2.4 GHz, 5 GHz on RT5572      | embedded                                                     |
| `rt2500usb` | Ralink RT2570                                                                             | 2.4 GHz                       | none                                                         |
| `rt73usb`   | Ralink RT2571W, RT2671                                                                    | 2.4 GHz                       | `rt73.bin`                                                   |
| `rtl8187`   | Realtek RTL8187L, RTL8187B                                                                | 2.4 GHz                       | none                                                         |
| `mt76`      | MediaTek MT7601U                                                                          | 2.4 GHz                       | `mediatek/mt7601u.bin`                                       |
| `mt76`      | MediaTek MT7610U, MT7630, MT7650                                                          | 2.4 and 5 GHz                 | `mediatek/mt7610e.bin` or `mediatek/mt7610u.bin`             |
| `mt76`      | MediaTek MT7612U                                                                          | 2.4 and 5 GHz                 | `mediatek/mt7662_rom_patch.bin` and `mediatek/mt7662.bin`    |
| `mt7663u`   | MediaTek MT7663U                                                                          | 2.4 and 5 GHz                 | `mediatek/mt7663pr2h_rebb.bin` and `mediatek/mt7663_n9_rebb.bin` |
| `mt792x`    | MediaTek MT7921AU                                                                         | 2.4 and 5 GHz                 | `WIFI_MT7961_patch_mcu_1_2_hdr.bin` and `WIFI_RAM_CODE_MT7961_1.bin` |
| `mt792x`    | MediaTek MT7925AU                                                                         | 2.4 and 5 GHz                 | `WIFI_MT7925_PATCH_MCU_1_1_hdr.bin` and `WIFI_RAM_CODE_MT7925_1_1.bin` |
| `ar9271`    | Atheros AR9271                                                                             | 2.4 GHz                       | `ath9k_htc/htc_9271-1.4.0.fw`                                |
| `ar7010`    | Atheros AR7010 with AR9280 or AR9287                                                      | 2.4 and 5 GHz                 | `ath9k_htc/htc_7010-1.4.0.fw` or `htc_7010.fw`               |
| `rtl8812au` | Realtek RTL8188EUS, RTL8188FTV, RTL8192CU, RTL8188CU, RTL8192EU, RTL8192FU                | 2.4 GHz                       | embedded                                                     |
| `rtl8812au` | Realtek RTL8812AU, RTL8821AU, RTL8814AU                                                   | 2.4 and 5 GHz                 | embedded                                                     |
| `rtw88`     | Realtek RTL8821CU, RTL8822BU, RTL8822CU                                                   | 2.4 and 5 GHz                 | embedded                                                     |
| `rtw89`     | Realtek RTL8922AU                                                                         | 2.4 and 5 GHz                 | embedded                                                     |
| `rtl8852`   | Realtek RTL8852AU, RTL8852BU                                                              | 2.4 and 5 GHz                 | `rtw8852a_fw.bin` or `rtw8852b_fw-1.bin`                      |

### Radio commands

`wifi.radio.show` lists the connected adapters and works at any time. The other commands act on the radio that recon has opened: a USB radio, or the kernel interface when `wifi.interface` is not a USB selector. `wifi.radio.info`, `wifi.radio.read` and `wifi.radio.write` work on both kinds of radio; `wifi.radio.read` and `wifi.radio.write` require `wifi.recon on` and do not work while `wifi.rogue`, `wifi.bruteforce` or `wifi.saenguine` owns the interface.

#### `wifi.radio.show`

List the supported USB adapters that are connected, with their `wifi.interface` selector, USB ID, driver and bus address.

#### `wifi.radio.info`

Show the factory MAC address, the tuned channel, the supported channels and the driver capabilities of the active radio as JSON. On a kernel interface it works once `wifi.recon on` has opened the interface; `raw_tx` tells you whether it can inject frames.

#### `wifi.radio.channel [CHANNEL]`

Show the tuned channel, or tune to a supported channel and pin recon to it. USB radios only.

#### `wifi.radio.txpower [DBM|auto]`

Show the TX power mode, set a fixed power in dBm, or restore the factory calibrated power with `auto`. USB radios only.

#### `wifi.radio.read [TIMEOUT] [HEX_FILTER]`

Wait for the next captured frame and print it as JSON. Works on any radio while recon is running, and sees every frame the radio captures, including malformed frames and frames with a bad checksum.

`TIMEOUT` is how many seconds to wait, a number between 0 and 600; the default is 5. When it times out the command fails with a `waiting for a frame` error. `HEX_FILTER` waits only for a frame that contains the given bytes, written as hexadecimal, for example `54657374` for a frame carrying the string `Test`. Without a filter the next frame is returned.

The JSON object has:

| Field            | Description                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| `radio`          | Name of the radio the frame was captured on.                                                      |
| `timestamp`      | UTC time of the capture, in RFC 3339 format.                                                      |
| `hex`            | The full 802.11 frame as hexadecimal bytes, without radiotap header or FCS.                       |
| `length`         | Size of the frame in bytes.                                                                       |
| `channel`        | Channel number of the frequency the frame was captured on.                                        |
| `frequency_mhz`  | Frequency in MHz.                                                                                 |
| `rssi_dbm`       | Signal strength in dBm.                                                                           |
| `noise_dbm`      | Noise in dBm.                                                                                     |
| `rate_mbps`      | Data rate in Mbit/s.                                                                              |
| `short_preamble` | Whether the frame used a short preamble.                                                          |
| `l2_padding`     | Whether `hex` includes the alignment bytes the hardware inserts between the 802.11 header and payload. |
| `bad_fcs`        | Whether the frame failed its checksum.                                                            |
| `decoded`        | What could be decoded from the frame, see below.                                                  |

`decoded` always has `type` (`management`, `control`, `data` or `extension`), `subtype` (for example `beacon`, `deauthentication`, `authentication`, `probe-request`, `qos-data`), `type_subtype` (the raw first byte), `duration`, the addresses `addr1` to `addr4` (only the ones the frame has), `flags` (`to_ds`, `from_ds`, `more_fragments`, `retry`, `power_management`, `more_data`, `protected`), `sequence`, `fragment` and `info`. `info` holds the fields that are specific to the frame:

- an `ssid` for beacons and probe responses, an empty SSID is shown as `<hidden>`;
- `beacon_interval_tu` for beacons, `listen_interval` for association requests;
- `authentication` with the `algorithm` (`open`, `shared-key` or `sae`), the transaction number and the status;
- `reason` and `reason_string` for deauthentication and disassociation frames;
- `status`, `status_string` and `aid` for association responses, `action_category` for action frames;
- `ethertype` and `eapol` for data frames: the message number (`1` to `4`) of an EAPOL-Key exchange and its key type, flags, replay counter and nonce;
- `information_elements` with the type, length and value of each element, and the OUI of vendor specific ones.

Frames gopacket cannot decode still return their metadata and `hex`, with `decoded.error` saying so.

#### `wifi.radio.probe`

Send one broadcast probe request from the factory MAC address of the adapter, on the current channel.

#### `wifi.radio.write HEX`

Transmit the given bytes as one raw 802.11 frame, without radiotap header or FCS. Works on any radio that can inject frames (check `raw_tx` in `wifi.radio.info`) while recon is running. The driver and the hardware choose the rate, the retries and the FCS. On success it prints a JSON acknowledgement with the `radio` and the number of `written` bytes, and on USB radios also the transmit counter `tx_success` when the driver keeps one.

The same functions are available to scripts as `wifiRadioRead([timeout], [filter])`, `wifiRadioWrite(hex)`, `wifiRadioChannel([channel])` and `wifiRadioTxPower([dbm|"auto"])`, see [scripting](/usage/scripting/).

### When to use a USB radio

Use a USB radio when the adapter managed by the operating system cannot do what you need:

| Situation                                                                                   | What to do                                                                                       |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| You are on macOS or Windows and want to inject frames (deauth, `wifi.ap`, `wifi.bruteforce`) | Use a USB radio. On macOS the built-in interface can discover networks and capture handshakes, but not transmit. |
| Your Linux adapter has no monitor mode driver, or you do not want to depend on `iw`         | Use a USB radio. bettercap drives the chip itself, without kernel modules or `iw`.              |
| You want the same behaviour and the same scripts on Linux, macOS and Windows                | Use a USB radio. The same driver code runs on the three systems.                                   |
| You want to use `wifi.rogue` or `wifi.saenguine`                                             | Stay on Linux. These features are Linux only.                                                     |
| Your built-in adapter already works and you only need discovery and handshake capture       | Keep the kernel interface. It is the default and needs no extra hardware.                         |
| Your adapter is not in the [supported list](#supported-adapters)                            | Use the kernel interface, or a different adapter.                                                  |

### USB radio examples

List the supported adapters that are connected, then select the first one and start discovery:

```bash
wifi.radio.show
set wifi.interface usb0
wifi.recon on
```

Select an adapter by USB ID instead of by index, which stays valid when other adapters are plugged in. Here `148f:3070` is a Ralink RT3070:

```bash
set wifi.interface usb:148f:3070
wifi.recon on
```

On macOS or Windows, keep the session on the normal network interface and select the radio through the module. Here `en0` is the built-in interface of a Mac:

```bash
sudo bettercap -iface en0 -eval "set wifi.interface usb0; wifi.recon on; wifi.show"
```

Inject frames on macOS, which the built-in interface cannot do. Deauthenticate the clients of one access point every five seconds:

```bash
set wifi.interface usb0
wifi.recon on
set ticker.period 5
set ticker.commands "wifi.deauth DE:AD:BE:EF:DE:AD"
ticker on
```

Bruteforce the password of an access point on macOS, which needs frame injection and therefore a USB radio:

```bash
set wifi.interface usb0
set wifi.bruteforce.target TargetRouter
set wifi.bruteforce.wordlist /path/to/wordlist.txt
wifi.bruteforce on
```

Check what the adapter is and what it can do, including its factory MAC address, the supported channels and whether it can transmit raw frames:

```bash
wifi.radio.show
wifi.radio.info
```

Tune the adapter to channel 6 and keep recon there instead of hopping, then restore hopping on all channels:

```bash
wifi.radio.channel 6
wifi.recon.channel clear
```

Read one frame at a time, for example to look at a frame in a script, and send a diagnostic probe request from the factory MAC address of the adapter:

```bash
wifi.radio.read
wifi.radio.probe
```

Set the transmit power to 20 dBm, then go back to the factory calibrated power:

```bash
wifi.radio.txpower 20
wifi.radio.txpower auto
```

Send a raw 802.11 frame given as hexadecimal bytes, replacing `HEX` with the bytes of the frame. The adapter must report the `raw_tx` capability in `wifi.radio.info`:

```bash
wifi.radio.write HEX
```

If the adapter does not show up in `wifi.radio.show`, check that:

- it is powered, for example through a powered hub;
- on Linux, no kernel driver owns it. Unload the kernel driver (for example `modprobe -r rt2800usb`) or unplug and replug the adapter;
- its firmware is available, when the [supported adapters](#supported-adapters) table does not list it as embedded. MediaTek and Atheros firmware has to come from the distribution or from `BETTERCAP_WIFI_FIRMWARE`.

## Commands

### `wifi.recon on`

Start 802.11 wireless base stations discovery, channel hopping and handshakes/PMKID capture.

### `wifi.recon off`

Stop 802.11 wireless base stations discovery.

### `wifi.recon MAC`

Set 802.11 base station address to filter for.

### `wifi.recon clear`

Remove the 802.11 base station filter.

### `wifi.recon.channel CHANNEL`

Comma separated list of channels to hop on.

### `wifi.recon.channel clear`

Enable channel hopping on all supported channels.

### `wifi.clear`

Clear all access points collected by the WiFi discovery module.

### `wifi.show`

Show current wireless stations list (default sorting by RSSI).

### `wifi.show.wps BSSID`

Show WPS information about a given station (use `all`, `*` or `ff:ff:ff:ff:ff:ff` to select all).

### `wifi.wps BSSID [PIN|empty|capture|brute]`

Run the built-in WPS attack (reaver/Pixie-Dust functionality, with no external tools) against a WPS-enabled access point previously discovered by `wifi.recon`. The target can be a BSSID or an ESSID.

- `wifi.wps BSSID` associates as a WPS Registrar, captures M1-M3, runs the built-in Pixie-Dust solver to recover the WPS PIN offline and, if the PIN is found, completes WPS enrollment (M4-M8) to recover and log the SSID and WPA PSK.
- `wifi.wps BSSID PIN` skips the offline solver and enrolls directly with the given 8-digit PIN (use `empty` for the empty PIN).
- `wifi.wps BSSID capture` only captures M1-M3 and logs the Pixie-Dust parameters (`PKE`, `PKR`, `E-Nonce`, `R-Nonce`, `AuthKey`, `E-Hash1`, `E-Hash2`) as JSON.
- `wifi.wps BSSID brute` (or `bruteforce`) runs the online exhaustive PIN search, reaver style: all 10,000 possible first halves are tested (using a fixed second half), then the 1,000 possible second-half prefixes for the accepted first half. This can take a long time and may trigger access point rate-limiting or lockout; the loop waits `wifi.wps.brute.lock_delay` when the access point reports its WPS setup locked, and `wifi.wps stop` aborts it.
- `wifi.wps stop` (or `wifi.wps off`) stops a running attack.

The recovered credentials (including a PIN found by the online brute-force loop) are logged and emitted as a `wifi.wps.result` event with `bssid`, `essid`, `pin`, `psk`, `auth_type` and `encr_type`. Progress of the online loop is logged periodically and stored under the `wps.brute.*` module state keys (`phase`, `index`, `total`, `attempts`, `progress`, `rate`, `first_half`). The attack needs a radio that can inject and receive raw 802.11 frames; on Linux it creates an IBSS shadow or active monitor interface automatically so that the access point's replies are acknowledged at the PHY level. `wifi.recon`, `wifi.bruteforce`, `wifi.rogue` and `wifi.saenguine` must be off when it starts.

```bash
wifi.recon on
# wait for the target access point to show up in wifi.show
wifi.recon off
wifi.wps 80:45:dd:70:60:9d
```

If Pixie-Dust does not recover the PIN, the captured parameters are logged so they can be inspected or processed offline. The PIN can also be supplied directly after the target, or searched online with `wifi.wps BSSID brute`.

### `wifi.deauth BSSID`

Start a **802.11 deauth attack**.
The argument can be the BSSID of a client or of an access point, an exact ESSID, a case-sensitive ESSID wildcard such as `Corp*`, or `all`, `*` or `ff:ff:ff:ff:ff:ff` for everything.
When an access point is selected, every client of that access point is deauthenticated.

### `wifi.assoc BSSID`

Send an association request to receive a [RSN PMKID](https://hashcat.net/forum/thread-7717.html) key.
The argument can be the BSSID of an access point, an exact ESSID, a case-sensitive ESSID wildcard such as `Corp*`, or `all`, `*` or `ff:ff:ff:ff:ff:ff` for every access point.

### `wifi.probe BSSID ESSID`

Send a fake client probe with the given station BSSID, searching for ESSID.

### `wifi.fake_auth BSSID CLIENT`

Send a fake authentication frame with the client's address to the access point, which makes the access point disconnect the client.

### `wifi.channel_switch_announce BSSID CHANNEL`

Start a 802.11 channel hop attack, all clients will be forced to change channel, which leads to a connection drop.

### `wifi.ap`

Inject fake management beacons in order to create a fake access point.

### `wifi.client.probe.ap.filter FILTER`

Use this regular expression on the access point name to filter client probes, `clear` to reset the filter.

### `wifi.client.probe.sta.filter FILTER`

Use this regular expression on the station address to filter client probes, `clear` to reset the filter.

### `wifi.bruteforce on`

Attempt to bruteforce WiFi authentication (see [bruteforce specific parameters](#bruteforce-specific-parameters)).
Recon and bruteforce are mutually exclusive.
When bruteforce stops, including after Ctrl-C, the interface is restored to its previous state.

### `wifi.bruteforce off`

Stop previously started bruteforcing.

### `wifi.radio.*`

The [radio commands](#radio-commands). `wifi.radio.read [TIMEOUT] [HEX_FILTER]` and `wifi.radio.write HEX` work on any radio while recon is running.

## Parameters

| Parameter                             | Default                            | Description                                                                                                                                                                                     |
| ------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wifi.interface`                      |                                    | If filled, the module will use this interface instead of the one provided by the `-iface` argument or detected automatically. It can be an interface name, a `usbN` selector or a `usb:VID:PID` selector. Run `wifi.radio.show` to list the connected USB radios. |
| `wifi.source.file`                    |                                    | If set, the wifi module will read from this pcap file instead of the hardware interface.                                                                                                        |
| `wifi.region`                         |                                    | Set the WiFi region to this value before activating the interface.                                                                                                                              |
| `wifi.txpower`                        | `default`                          | Startup TX power in dBm. The default uses the factory power on USB radios and 30 dBm on kernel interfaces. Use `auto` or `0` for automatic power, or `0dBm` for an explicit zero.                                |
| `wifi.hop.period`                     | `250`                              | If channel hopping is enabled (empty `wifi.recon.channel`), this is the time in millseconds the algorithm will hop on every channel (it'll be doubled if both 2.4 and 5.0 bands are available). |
| `wifi.rssi.min`                       | `-200`                             | Minimum WiFi signal strength in dBm.                                                                                                                                                            |
| `wifi.skip-broken`                    | `true`                             | If true, dot11 packets with an invalid checksum will be skipped.                                                                                                                                |
| `wifi.handshakes.aggregate`           | `true`                             | If true, all handshakes will be saved inside a single file, otherwise a folder with per-network pcap files will be created.                                                                     |
| `wifi.handshakes.file`                | `~/bettercap-wifi-handshakes.pcap` | File path of the pcap file to save handshakes to.                                                                                                                                               |
| `wifi.show.filter`                    |                                    | Defines a regular expression filter for `wifi.show`.                                                                                                                                            |
| `wifi.show.exclude`                   |                                    | Hides rows in `wifi.show` whose fields match this regular expression, even when the filter matches.                                                                                             |
| `wifi.show.limit`                     | `0`                                | If greater than zero, defines limit for `wifi.show`.                                                                                                                                            |
| `wifi.show.manufacturer`              | `false`                            | If true, wifi.show will also show the devices manufacturers.                                                                                                                                    |
| `wifi.show.sort`                      | `rssi asc`                         | Defines sorting field (`rssi`, `bssid`, `essid`, `channel`, `encryption`, `clients`, `seen`, `sent`, `rcvd`) and direction (`asc` or `desc`) for `wifi.show`.                                   |
| `wifi.assoc.acquired`                 | `false`                            | Send association to AP's for which key material was already acquired.                                                                                                                           |
| `wifi.assoc.open`                     | `false`                            | Send association requests to open networks.                                                                                                                                                     |
| `wifi.assoc.skip`                     |                                    | Comma separated list of BSSID to skip while sending association requests.                                                                                                                       |
| `wifi.assoc.silent`                   | `false`                            | If true, messages from wifi.assoc will be suppressed.                                                                                                                                           |
| `wifi.deauth.acquired`                | `false`                            | Send wifi deauth packets from AP's for which key material was already acquired.                                                                                                                 |
| `wifi.deauth.open`                    | `true`                             | Send wifi deauth packets to open networks.                                                                                                                                                      |
| `wifi.deauth.skip`                    |                                    | Comma separated list of BSSID to skip while sending deauth packets.                                                                                                                             |
| `wifi.deauth.silent`                  | `false`                            | If true, messages from `wifi.deauth` will be suppressed.                                                                                                                                        |
| `wifi.fake_auth.silent`               | `false`                            | If true, messages from wifi.fake_auth will be suppressed.                                                                                                                                       |
| `wifi.channel_switch_announce.silent` | `false`                            | If true, messages from wifi.channel_switch_announce will be suppressed.                                                                                                                         |
| `wifi.ap.ssid`                        | `FreeWiFi`                         | SSID of the fake access point.                                                                                                                                                                  |
| `wifi.ap.bssid`                       | `<random mac>`                     | BSSID of the fake access point.                                                                                                                                                                 |
| `wifi.ap.channel`                     | `1`                                | Channel of the fake access point.                                                                                                                                                               |
| `wifi.ap.encryption`                  | `true`                             | If true, the fake access point will use WPA2, otherwise it'll result as an open AP.                                                                                                             |
| `wifi.ap.ttl`                         | `300`                              | Seconds of inactivity for an access points to be considered not in range anymore.                                                                                                               |
| `wifi.sta.ttl`                        | `300`                              | Seconds of inactivity for a client station to be considered not in range or not connected to its access point anymore.                                                                          |

### Bruteforce specific parameters

| Parameter                       | Default                 | Description                                                                                                                |
| ------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `wifi.bruteforce.target`        |                         | One or more comma separated targets to bruteforce as ESSID or BSSID. Leave empty to bruteforce all visibile access points. |
| `wifi.bruteforce.wordlist`      | `/usr/share/dict/words` | Wordlist file to use for bruteforcing.                                                                                     |
| `wifi.bruteforce.backend`       | `raw`                   | `raw` performs the 802.11 authentication (WEP, WPA, WPA2 and WPA3-SAE) in Go from the monitor interface, creating the shadow interface needed to have frames acknowledged at the PHY level. It needs a radio that can inject frames, which on macOS means a USB radio. `wpa_supplicant` lets the system supplicant connect on a managed interface (`wpa_supplicant` on Linux, `networksetup` on macOS). |
| `wifi.bruteforce.workers`       | `1`                     | How many parallel workers. WARNING: Some routers will ban multiple concurrent attempts.                                    |
| `wifi.bruteforce.timeout`       | `15`                    | Timeout in seconds for each association attempt.                                                                           |
| `wifi.bruteforce.wide`          | `false`                 | Attempt a password for each access point before moving to the next one.                                                    |
| `wifi.bruteforce.stop_at_first` | `true`                  | Stop bruteforcing after the first successful attempt.                                                                      |

### WPS specific parameters

| Parameter        | Default | Description                                                                                                                                                                                                                                     |
| ---------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wifi.wps.mode`  | `auto`  | Pixie-Dust offline PIN recovery mode: `auto` tries the built-in weak PRNG modes in order, or force `rt` (Ralink/MediaTek/CL), `ecos`/`ecos-simple` (eCos LCG), `rtl` (RTL819x time seed), `simplest` or `knuth`.                                |
| `wifi.wps.timeout` | `5`   | Timeout in seconds for each WPS authentication/EAP exchange step.                                                                                                                                                                              |
| `wifi.wps.brute.delay` | `0` | Milliseconds to wait between online PIN brute-force candidates. Increase if the access point rate-limits or drops rapid attempts. |
| `wifi.wps.brute.retries` | `2` | Retries for the current candidate when an exchange fails with a transport timeout instead of an explicit WSC NACK. |
| `wifi.wps.brute.lock_delay` | `60` | Seconds to wait when the access point reports WPS setup locked before retrying the same candidate (`0` aborts on lockout). |
| `wifi.wps.brute.progress` | `100` | Log online PIN brute-force progress every N candidates (`0` disables periodic progress logs). |

## Rogue access point

`wifi.rogue` hosts a rogue access point. It answers the probe requests of nearby clients with the network names they are looking for (KARMA/MANA), so that they connect to bettercap instead of their real access point. Depending on `wifi.rogue.encryption`, clients then get internet access through the host, or their handshake and credentials are captured.

:::note
`wifi.rogue` is only supported on **Linux**.
It takes over the wireless interface, so `wifi.recon` and `wifi.bruteforce` must be off when it starts, otherwise `wifi.rogue on` returns `turn off wifi.recon first`.
To see which networks and clients are nearby before you start, run `wifi.recon on` and `wifi.show`, then turn recon off.

:::

### Commands

#### `wifi.rogue on`

Start the rogue access point.

#### `wifi.rogue off`

Stop the rogue access point.

#### `wifi.rogue show`

Show the rogue access point status: connected clients, their IP addresses and traffic.

#### `wifi.rogue.deauth MAC [AP_BSSID]`

Deauthenticate a client from its access point. The access point is looked up among the discovered stations when its BSSID is not given.

#### `wifi.rogue.csa BSSID`

Announce that the given access point is moving to the channel of the rogue access point, with a flood of channel switch announcements. This also works on 802.11w (PMF) protected links.

#### `wifi.rogue.btm MAC [AP_BSSID]`

Steer a client to the rogue access point with 802.11v BSS Transition Management requests, sent as if they came from its current access point. The access point is looked up among the discovered stations when its BSSID is not given.

### Parameters

| Parameter                           | Default                                                                                                                 | Description                                                                                                                                                                                                          |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wifi.rogue.ssid`                   | `FreeWiFi`                                                                                                              | Base SSID advertised by the rogue access point. If empty, only the attraction set (karma, loud, pool and learned SSIDs) is served.                                                                                      |
| `wifi.rogue.encryption`             | `open`                                                                                                                  | Security advertised: `open` bridges client traffic (DHCP and NAT), `wpa2` captures WPA2 half handshakes, `wpa3` and `wpa3-only` harvest SAE exchanges, `enterprise` captures EAP credentials (PEAP/MSCHAPv2, GTC), `owe` runs Enhanced Open. |
| `wifi.rogue.bssid`                  |                                                                                                                         | BSSID of the rogue access point. Defaults to the MAC address of the interface.                                                                                                                                        |
| `wifi.rogue.channel`                | `0`                                                                                                                     | Channel of the rogue access point. `0` keeps the current channel.                                                                                                                                                    |
| `wifi.rogue.karma`                  | `true`                                                                                                                  | Answer any directed probe request and learn the preferred network lists of each client (KARMA/MANA).                                                                                                                  |
| `wifi.rogue.loud`                   | `false`                                                                                                                 | Answer broadcast probes and beacon the globally learned SSID list (loud mode).                                                                                                                                       |
| `wifi.rogue.hidden`                 | `true`                                                                                                                  | Also send a beacon with a blank SSID, to trigger the probing of hidden networks (iOS).                                                                                                                               |
| `wifi.rogue.pool`                   | `attwifi,xfinitywifi,Nintendo_Zone1,NZ@McD1,BTWiFi-with-FON,linksys,NETGEAR,FreeWifi`                                  | Comma separated extra SSIDs to impersonate, on top of the learned ones.                                                                                                                                              |
| `wifi.rogue.pool.creds`             | `Tesla Guest:abcd123456,sonoffDiy:20170618sn`                                                                           | Comma separated `ssid:password` pairs that give impersonated SSIDs a WPA2 network clients can fully connect to.                                                                                                       |
| `wifi.rogue.password`               |                                                                                                                         | WPA2 password of the rogue access point. When set, clients complete the 4-way handshake and get a working encrypted connection. When empty, only the half handshake is captured.                                      |
| `wifi.rogue.wpa3.wordlist`          |                                                                                                                         | Wordlist for the online dictionary attack against WPA3 (SAE) clients of the rogue access point.                                                                                                                       |
| `wifi.rogue.wpa3.tdi`               | `false`                                                                                                                 | Include the Transition Disable KDE in completed WPA3 handshakes, so that clients stop accepting WPA2 for this SSID.                                                                                                   |
| `wifi.rogue.owe_transition`         | `false`                                                                                                                 | Advertise an Enhanced Open (OWE) companion BSS on the open base SSID, so that OWE-capable clients upgrade to it.                                                                                                      |
| `wifi.rogue.enterprise.cert`        |                                                                                                                         | Path of a PEM certificate for the PEAP server of the enterprise rogue access point. If not set, a certificate is generated and saved together with `wifi.rogue.enterprise.key`.                                      |
| `wifi.rogue.enterprise.key`         |                                                                                                                         | Path of a PEM private key for the PEAP server of the enterprise rogue access point.                                                                                                                                  |
| `wifi.rogue.enterprise.cn`          |                                                                                                                         | Common name of the generated PEAP server certificate.                                                                                                                                                                |
| `wifi.rogue.enterprise.tlv_bypass`  | `false`                                                                                                                 | Accept enterprise authentications right after the TLS handshake (CVE-2023-52160). Vulnerable clients get a working connection without sending credentials.                                                            |
| `wifi.rogue.passpoint`              | `false`                                                                                                                 | Advertise Passpoint (Hotspot 2.0) on the enterprise network and answer ANQP queries. Clients with matching Passpoint profiles auto-join, the others reveal their global MAC address.                                 |
| `wifi.rogue.passpoint.ois`          | `5a03ba0000,001bc50460`                                                                                                 | Comma separated hex roaming consortium OIs (3 or 5 bytes each) advertised. The defaults are OpenRoaming and eduroam.                                                                                                  |
| `wifi.rogue.passpoint.realms`       |                                                                                                                         | Comma separated NAI realms advertised via ANQP, for example `eduroam.org`.                                                                                                                                            |
| `wifi.rogue.passpoint.domains`      |                                                                                                                         | Comma separated domain names advertised in the ANQP Domain Name element.                                                                                                                                              |
| `wifi.rogue.passpoint.mccmnc`       |                                                                                                                         | MCC and MNC (5 or 6 digits) for the 3GPP Cellular Network ANQP element. Empty means 3GPP queries are not answered.                                                                                                    |
| `wifi.rogue.dhcp`                   | `true`                                                                                                                  | Run the built-in DHCP server for the clients of the rogue access point.                                                                                                                                              |
| `wifi.rogue.subnet`                 | `10.0.0.0/24`                                                                                                           | Subnet of the DHCP pool. The rogue access point takes the first address and the clients get addresses from `.100` to `.199`.                                                                                          |
| `wifi.rogue.upstream`               |                                                                                                                         | Upstream interface used to NAT the traffic of rogue clients, for example `eth0`. When empty, any interface with a route is used.                                                                                       |
| `wifi.rogue.forward`                | `true`                                                                                                                  | Enable IP forwarding and NAT (masquerade) from rogue clients to the internet.                                                                                                                                        |
| `wifi.rogue.forward_mcast`          | `true`                                                                                                                  | Forward broadcast and multicast frames from the host to rogue clients (mDNS, router advertisements, discovery). Disable it to keep the air clean of host traffic.                                                    |
| `wifi.rogue.route_overlap`          | `true`                                                                                                                  | Push the route overlap trick (`0.0.0.0/1` and `128.0.0.0/1`) with DHCP options 121 and 249.                                                                                                                           |
| `wifi.rogue.dhcp.routes`            |                                                                                                                         | Comma separated CIDRs pushed to rogue clients as classless static routes through bettercap, for example public ranges to pull out of a client VPN tunnel.                                              |
| `wifi.rogue.captive_portal`         |                                                                                                                         | Path of a directory served as a captive portal. Its `index.html` answers the connectivity checks of the devices, so that they show the login popup, and every other page is served from it. Requires `wifi.rogue.dhcp`. |
| `wifi.rogue.filter.ssid`            |                                                                                                                         | Comma separated SSIDs to include in or exclude from impersonation. The base SSID is always served.                                                                                                                    |
| `wifi.rogue.filter.ssid.mode`       | `allow`                                                                                                                 | `allow` impersonates only the listed SSIDs, `deny` impersonates all but them.                                                                                                                                        |
| `wifi.rogue.filter.mac`             |                                                                                                                         | Comma separated client MAC addresses to include or exclude.                                                                                                                                                           |
| `wifi.rogue.filter.mac.mode`        | `allow`                                                                                                                 | `allow` serves only the listed clients, `deny` serves all but them.                                                                                                                                                   |
| `wifi.rogue.essid_strip`            | `false`                                                                                                                 | Append a carriage return to impersonated SSIDs. It renders identically but is a different profile for the client, which defeats the "security settings changed" block of Windows.                                    |
| `wifi.rogue.modern_phy`             | `true`                                                                                                                  | Copy the PHY capabilities (HT, VHT, HE) of the real access points and advertise zero load, to win scan selections against them.                                                                                       |
| `wifi.rogue.autosteer`              | `false`                                                                                                                 | Periodically deauthenticate the clients of the real access points being impersonated, so that they roam to the rogue access point.                                                                                    |
| `wifi.rogue.soft_deauth`            | `true`                                                                                                                  | After capturing the M2 of a client, deauthenticate it with reason 5 (AP busy). Android does not count this as a wrong password, so the client keeps re-associating.                                                   |
| `wifi.rogue.deauth.reason`          | `3`                                                                                                                     | Reason code used by `wifi.rogue.deauth`. `3` makes clients rescan and reconnect. Avoid `4`, `6`, `7` and `8`.                                                                                                          |
| `wifi.rogue.ack_shadow`             | `ibss`                                                                                                                  | How to acknowledge client frames: `ibss` (ad-hoc shadow interface, widest driver support), `ap` (infrastructure frames only, needed by some iOS versions) or `none` (no acknowledgements, association may fail).        |
| `wifi.rogue.shadow_ssid`            |                                                                                                                         | SSID used by the acknowledgement shadow interface on the air.                                                                                                                                                        |

The rogue access point generates these events, see [events.stream](/modules/core/events.stream/): `wifi.rogue.client.ip`, `wifi.rogue.cred`, `wifi.rogue.enterprise.identity`, `wifi.rogue.enterprise.bypass`, `wifi.rogue.passpoint.query` and `wifi.rogue.wpa3.success`.

### Rogue access point examples

Every scenario below starts the same way: pick the wireless interface with `wifi.interface`, make sure recon and bruteforce are off, then run `wifi.rogue on`. The parameters can be changed and the module restarted between scenarios with `wifi.rogue off`.

#### An open network that gives clients internet access

The rogue access point answers the probe requests of nearby clients with the network names they are looking for, so they connect to it. With `wifi.rogue.encryption open` it runs a DHCP server and forwards the traffic of the clients to the internet through `eth0`:

```bash
set wifi.interface wlan0
set wifi.rogue.ssid FreeWifi
set wifi.rogue.encryption open
set wifi.rogue.upstream eth0
wifi.rogue on
wifi.rogue show
```

`wifi.rogue.show` lists the connected clients with their IP addresses and traffic. Each client that gets an IP address also generates a `wifi.rogue.client.ip` event.

#### Only impersonate specific networks

By default the rogue access point answers every client (`wifi.rogue.karma`) and advertises a default list of well known network names (`wifi.rogue.pool`). To answer only the clients looking for `CorpWiFi` and `GuestNet`, on top of the base SSID:

```bash
set wifi.rogue.ssid ""
set wifi.rogue.pool CorpWiFi,GuestNet
set wifi.rogue.filter.ssid CorpWiFi,GuestNet
set wifi.rogue.filter.ssid.mode allow
wifi.rogue on
```

To do the opposite and serve every known network except one, keep the default pool and deny a single SSID:

```bash
set wifi.rogue.filter.ssid CorpWiFi
set wifi.rogue.filter.ssid.mode deny
wifi.rogue on
```

Clients can be selected the same way with `wifi.rogue.filter.mac` and `wifi.rogue.filter.mac.mode`.

#### Capture WPA2 handshakes

With `wifi.rogue.encryption wpa2` and no password, the rogue access point advertises a WPA2 network and captures the half handshake of every client that tries to connect. The handshake is saved like any other captured by the WiFi module, to `wifi.handshakes.file`:

```bash
set wifi.rogue.ssid CorpWiFi
set wifi.rogue.encryption wpa2
set wifi.handshakes.file ~/corp-handshakes.pcap
wifi.rogue on
```

After each handshake the client is disconnected with a deauthentication frame, so that it tries again (`wifi.rogue.soft_deauth`).

#### Offer a working WPA2 network

When the password is known, set it with `wifi.rogue.password`. Clients then complete the 4-way handshake and get a working encrypted connection, which is forwarded like for an open network:

```bash
set wifi.rogue.ssid CorpWiFi
set wifi.rogue.encryption wpa2
set wifi.rogue.password sup3rs3cr3t
set wifi.rogue.upstream eth0
wifi.rogue on
```

#### Run a dictionary attack against WPA3 clients

With `wifi.rogue.encryption wpa3`, clients perform a WPA3 (SAE) exchange with the rogue access point. If `wifi.rogue.wpa3.wordlist` is set, each exchange tests one password of the list, and clients keep retrying. A successful exchange generates a `wifi.rogue.wpa3.success` event with the password:

```bash
set wifi.rogue.ssid CorpWiFi
set wifi.rogue.encryption wpa3
set wifi.rogue.wpa3.wordlist /usr/share/wordlists/rockyou.txt
wifi.rogue on
```

#### Capture enterprise credentials

With `wifi.rogue.encryption enterprise`, the rogue access point acts as a PEAP server. It records the user name of each client and, depending on the client, the cleartext password or an MSCHAPv2 hash in hashcat format. Each set of credentials generates a `wifi.rogue.cred` event:

```bash
set wifi.rogue.ssid CorpWiFi
set wifi.rogue.encryption enterprise
set wifi.rogue.enterprise.cn radius.corp.example.com
wifi.rogue on
```

The server certificate is generated on first use and reused afterwards, so that clients keep trusting it. To use your own certificate instead, set `wifi.rogue.enterprise.cert` and `wifi.rogue.enterprise.key`.

Clients vulnerable to CVE-2023-52160 can be connected without sending any credentials by enabling the TLV bypass. Each such client generates a `wifi.rogue.enterprise.bypass` event:

```bash
set wifi.rogue.enterprise.tlv_bypass true
wifi.rogue on
```

#### Attract Passpoint clients

Passpoint (Hotspot 2.0) is advertised on the enterprise network. Clients with a matching profile, such as eduroam or OpenRoaming, join automatically, while the others reveal their MAC address in their queries:

```bash
set wifi.rogue.ssid eduroam
set wifi.rogue.encryption enterprise
set wifi.rogue.passpoint true
set wifi.rogue.passpoint.realms eduroam.org
wifi.rogue on
```

Each query generates a `wifi.rogue.passpoint.query` event.

#### Show a captive portal

With `wifi.rogue.captive_portal` set to a directory, clients of the open network get the login popup of their operating system. The `index.html` of the directory answers the connectivity checks and every other page is served from the directory:

```bash
set wifi.interface wlan0
set wifi.rogue.encryption open
set wifi.rogue.captive_portal /path/to/portal
wifi.rogue on
```

The captive portal requires the built-in DHCP server, which is enabled by default.

#### Pull clients away from the real access point

With `wifi.rogue.autosteer`, the rogue access point periodically disconnects the clients of the real access points it impersonates, so that they roam to the rogue access point:

```bash
set wifi.rogue.ssid CorpWiFi
set wifi.rogue.autosteer true
wifi.rogue on
```

Single clients can be moved by hand. Disconnect one client from its access point, so that it has to connect again:

```bash
wifi.rogue.deauth DE:AD:BE:EF:00:01
```

Announce that the real access point is moving to another channel. This also works on clients that protect their management frames with 802.11w:

```bash
wifi.rogue.csa DE:AD:BE:EF:DE:AD
```

Ask a client to switch to another access point with an 802.11v BSS Transition Management request, sent as if it came from the client's current access point:

```bash
wifi.rogue.btm DE:AD:BE:EF:00:01
```

#### React to what the clients do

Use [events.on](/modules/core/events.stream/) to run a command when something happens. Print the list of connected clients each time a client gets an IP address, and stop the rogue access point as soon as a WPA3 password is found:

```bash
events.on wifi.rogue.client.ip "wifi.rogue show"
events.on wifi.rogue.wpa3.success "wifi.rogue off"
```

## SAEnguine

`wifi.saenguine` is a suite of attacks against access points based on MediaTek chipsets.

:::note
`wifi.saenguine` is only supported on **Linux** and needs a radio that can inject frames.

:::

### `wifi.saenguine MODE|TARGET`

`wifi.saenguine <ESSID|BSSID>` runs the full zero-PMK authentication bypass chain against the target: clock recovery, association, WPS-element association bypass, a handshake with a predicted `GenRandom` nonce, and an encrypted confirmation of the session. The session can then be used to obtain a DHCP lease, to ping, to remove a connected client and to stay online, depending on the `wifi.saenguine.*` parameters.

The other modes are:

| Mode                                               | Description                                                                 |
| -------------------------------------------------- | --------------------------------------------------------------------------- |
| `state <pcap> [bssid]`                             | Offline search of the SAE LFSR state in a capture, with PMK recovery.       |
| `wps <target>`                                     | Run only the WPS-element association bypass.                                 |
| `preauth <target> <sender_ip> <target_ip>`         | Send only the encrypted ARP confirmation probe.                              |
| `stale <target> <client_mac>`                      | Check for a stale SAE record for the client on the target.                   |
| `kick <target> <victim_mac> [alg]`                 | Remove the client with authentication frames. `[alg]` is the authentication algorithm. |
| `kick4 <target> <victim_mac>`                      | Remove the client with a 4-address frame.                                    |
| `pmf <target> <victim_mac>`                        | Probe the protected management frames (PMF) category bit of the client.      |
| `stop`                                             | Stop the running attack.                                                     |

### Parameters

| Parameter                      | Default              | Description                                                                                                                    |
| ------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `wifi.saenguine.primer`        | `auto`               | Association primer for the zero-PMK chain: `auto` detects the authentication suite of the target, or force `sae`, `mixed` or `wpa2`. |
| `wifi.saenguine.arp`           |                      | Optional `sender_ip target_ip` pair for the encrypted ARP confirmation probe. When empty, an encrypted DHCP discover and lease are used. |
| `wifi.saenguine.dhcp`          | `true`               | Obtain a DHCP lease over the zero-key session and keep the offered address.                                                     |
| `wifi.saenguine.ping`          | `true`               | Verify the zero-key session with encrypted ICMP echo requests.                                                                 |
| `wifi.saenguine.hold`          | `0`                  | Seconds to keep the zero-key session online after the lease, answering the ARP and ICMP probes of the router. `0` disables it.  |
| `wifi.saenguine.victim`        |                      | Optional MAC address of a connected client to remove with a protected 4-address frame once the zero-key session is up.          |
| `wifi.saenguine.shadow`        | `true`               | Create an IBSS shadow interface, so that the hardware acknowledges the association responses and the handshake frames. Disable it to use plain monitor injection. |
| `wifi.saenguine.clock_join`    | `false`              | Associate as a WPA2-PSK station to obtain a handshake message 1 to calibrate the clock of the access point, even when one from an ordinary client might be available. |
| `wifi.saenguine.clock_timeout` | `15`                 | Seconds to wait for an ordinary handshake message 1 to calibrate the clock of the access point.                                 |
| `wifi.saenguine.clock_window`  | `60`                 | Initial clock search radius, in seconds, around the beacon timestamp estimate.                                                  |
| `wifi.saenguine.boot_to_bss`   | `16.824`             | Seconds from the boot of the access point to the start of its BSS. Only used as a coarse clock fallback when no handshake message 1 can be calibrated. |
| `wifi.saenguine.retries`       | `4`                  | Maximum number of association attempts of the zero-PMK handshake chain.                                                         |
| `wifi.saenguine.burst`         | `128`                | ANonce candidates sent per nonce phase.                                                                                         |
| `wifi.saenguine.probe_repeats` | `2`                  | Encrypted confirmation probes sent per candidate.                                                                               |
| `wifi.saenguine.dhcp_hostname` | `bettercap-saenguine`| Host name sent in the DHCP request of the zero-key session.                                                                    |
| `wifi.saenguine.silent`        | `false`              | If true, only log the progress at debug level.                                                                                  |

### SAEnguine examples

`wifi.saenguine` takes over the wireless interface like `wifi.rogue` does: `wifi.recon` and `wifi.bruteforce` must be off when it starts, otherwise it returns `turn off wifi.recon first`.

To find the target first, run `wifi.recon on` and `wifi.show`, note the ESSID or the BSSID of the access point, then run `wifi.recon off`. The target can be given either by name or by BSSID.

#### Run the full authentication bypass

Run the complete zero-PMK chain against the access point named `MTK-Office`. If it succeeds, bettercap obtains a DHCP lease over the zero-key session and verifies it with encrypted ping requests:

```bash
set wifi.interface wlan0
set wifi.saenguine.primer auto
wifi.saenguine MTK-Office
```

Use the BSSID instead of the name when several access points share it:

```bash
wifi.saenguine DE:AD:BE:EF:DE:AD
```

To keep the session online for two minutes after the lease, and to log the progress only in debug mode:

```bash
set wifi.saenguine.hold 120
set wifi.saenguine.silent true
wifi.saenguine MTK-Office
```

#### Change how the session is confirmed

By default the zero-key session is confirmed with an encrypted DHCP discover and lease. To confirm it with an encrypted ARP request instead, give the sender and target addresses and disable DHCP:

```bash
set wifi.saenguine.arp 192.168.1.50 192.168.1.1
set wifi.saenguine.dhcp false
wifi.saenguine MTK-Office
```

#### Remove a connected client

Once the zero-key session is up, `wifi.saenguine.victim` removes a client of the access point with a protected 4-address frame:

```bash
set wifi.saenguine.victim DE:AD:BE:EF:00:01
wifi.saenguine MTK-Office
```

The same can be done on its own, without running the chain, with the `kick` and `kick4` modes:

```bash
wifi.saenguine kick MTK-Office DE:AD:BE:EF:00:01
wifi.saenguine kick4 MTK-Office DE:AD:BE:EF:00:01
```

#### Run only one step

Recover the PMK from the SAE exchanges of a capture file, without a radio. If the capture contains several access points, the BSSID selects one:

```bash
wifi.saenguine state ./capture.pcap
wifi.saenguine state ./capture.pcap DE:AD:BE:EF:DE:AD
```

Run only the WPS-element association bypass against the target:

```bash
wifi.saenguine wps MTK-Office
```

Send only the encrypted ARP confirmation probe:

```bash
wifi.saenguine preauth MTK-Office 192.168.1.50 192.168.1.1
```

Check whether the access point still holds an SAE record for a client, and probe the PMF category bit of a client:

```bash
wifi.saenguine stale MTK-Office DE:AD:BE:EF:00:01
wifi.saenguine pmf MTK-Office DE:AD:BE:EF:00:01
```

#### Adjust the attack

The clock of the access point is calibrated from a handshake message 1. To obtain one by associating as a WPA2-PSK station, even when an ordinary client handshake message 1 might be available:

```bash
set wifi.saenguine.clock_join true
wifi.saenguine MTK-Office
```

If the association attempts fail, allow more attempts with `wifi.saenguine.retries` and widen the clock search radius with `wifi.saenguine.clock_window`. Start bettercap with `-debug` and keep `wifi.saenguine.silent` false to see the progress:

```bash
set wifi.saenguine.retries 8
set wifi.saenguine.clock_window 120
wifi.saenguine MTK-Office
```

#### Stop a running attack

```bash
wifi.saenguine stop
```

## Examples

Run bettercap using `eth0` as the main interface but start the wifi module on `wlan0` instead:

```bash
sudo bettercap -iface eth0 -eval "set wifi.interface wlan0; wifi.recon on"
```

Do the same with a USB radio on macOS:

```bash
sudo bettercap -iface en0 -eval "set wifi.interface usb0; wifi.recon on"
```

Keep deauthing clients from the access point with BSSID `DE:AD:BE:EF:DE:AD` every five seconds:

```bash
set ticker.period 5; set ticker.commands "wifi.deauth DE:AD:BE:EF:DE:AD"; ticker on
```

Use the [ticker](/modules/core/ticker/) and `wifi.recon` modules to create a WiFi scanner (performing channel hopping on every supported frequency):

```bash
set ticker.commands "clear; wifi.show"; wifi.recon on; ticker on
```

Sort by BSSID and filter for BSSIDs starting with `F4`:

```bash
set wifi.show.sort bssid asc
set wifi.show.filter ^F4
wifi.show
```

Only recon on channels 1, 2 and 3:

```bash
wifi.recon.channel 1,2,3; wifi.recon on
```

Will send management beacons as the fake access point "Banana" with BSSID `DE:AD:BE:EF:DE:AD` on channel 5 without encryption:

```bash
set wifi.ap.ssid Banana
set wifi.ap.bssid DE:AD:BE:EF:DE:AD
set wifi.ap.channel 5
set wifi.ap.encryption false
wifi.recon on; wifi.ap
```

Bruteforce using a wordlist on Linux:

```bash
set wifi.interface wlan0
set wifi.bruteforce.target TargetRouter
set wifi.bruteforce.wordlist /path/to/your/wordlist.txt
set wifi.bruteforce.stop_at_first true
wifi.bruteforce on
```

On macOS the default `raw` backend needs a USB radio, because `en0` cannot inject frames. See the [USB radio examples](#usb-radio-examples).
