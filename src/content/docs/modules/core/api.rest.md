---
title: REST API and WebSocket events (api.rest)
description: Integrate Bettercap with a local application. Review authentication, TLS settings, session routes, event delivery and example JSON responses.
sidebar:
  label: api.rest
---

The Bettercap REST API gives local apps access to the current session. The [web UI](/usage/web_ui/) uses this API.

The API returns JSON and supports [session events](/modules/core/eventsstream/) over HTTP or WebSocket. See the [interface comparison](/project/introduction/#choose-an-interface) for other options.

## How Tos

- [How to Automate Bettercap with the REST API](/how-to/tooling/automate-bettercap-rest-api/)
- [How to Record and Replay a Bettercap Session](/how-to/tooling/record-replay-bettercap-session/)

## Choosing an integration

Choose the smallest interface that meets your application's needs. The links below point to the Bettercap v2.43.0 implementation.

| Need | Interface | What the client receives |
| --- | --- | --- |
| Display current state | [HTTP session snapshot](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/api_rest/api_rest_controller.go#L100-L134) | JSON describing the session at request time |
| Review recent activity | [HTTP event history](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/api_rest/api_rest_controller.go#L255-L319) | A list of retained events, optionally limited in size |
| Keep a timeline up to date | [WebSocket events](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/api_rest/api_rest_ws.go#L51-L78) | Buffered events followed by live events on the connection |
| Read an exported network map | [Graph JSON](/modules/core/graph/#export-formats) | Nodes and links in a file, with no live session access |
| Integrate a trusted agent | [MCP over stdio or HTTP](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/mcp/mcp.go) | Access to session tools with the privileges of the Bettercap process |

### Snapshot or stream?

A device count is a snapshot. A chart of when devices appeared needs a timeline.

A later snapshot cannot tell you every change that occurred while a client was offline.

In v2.43.0 the WebSocket writer sends the buffered history first. It clears the session event buffer and then listens for new events.

A second reader may therefore see a different history.

Treat the stream as a live feed. If the connection drops, mark the gap in your timeline and refresh the current state.

### Access boundaries

A status panel that only displays data can still hold credentials with broader privileges. Avoid embedding Bettercap credentials in a public page.

For a static report, use a reviewed export. Before connecting any agent, review the [MCP security warning](/modules/mcp/).

## Authentication and transport

The [documented release](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/api_rest/api_rest.go) defaults to loopback HTTP with **Basic authentication**.

| API defaults | Value |
| --- | --- |
| Release | `v2.43.0` |
| API username | `user` |
| API password | `pass` |

The [authentication check](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/api_rest/api_rest_controller.go) requires both settings to be nonempty. Keep both set and replace the default credentials.

:::caution
Keep the API local and protect the configuration. Basic authentication alone does not encrypt traffic.

TLS requires both the certificate and key settings.
:::

## Commands

### `api.rest on`

Start the **REST API** server.

### `api.rest off`

Stop the **REST API** server.

### `api.rest.record FILENAME`

Start polling the **REST API** periodically.
Records each sample in a **compressed file** that can be replayed later.

### `api.rest.record off`

Stop **recording** the session.

### `api.rest.replay FILENAME`

Start the REST API module in **replay mode** using `FILENAME`.
Reverts to normal mode once the replay is over.

### `api.rest.replay off`

Stop **replaying** the recorded session.

## Parameters

| Parameter                                 | Default                  | Description                                                                                         |
| ----------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------- |
| `api.rest.address`                        | `127.0.0.1`              | Address to bind the API REST server to.                                                             |
| `api.rest.alloworigin`                    | `*`                      | Value of the Access-Control-Allow-Origin header of the API server.                                  |
| `api.rest.certificate`                    |                          | API TLS certificate path. HTTPS requires both a certificate path and a key path.                    |
| `api.rest.certificate.bits`               | `4096`                   | Number of bits of the RSA private key of the generated HTTPS certificate.                           |
| `api.rest.certificate.commonname`         | `bettercap`              | Common Name field of the generated HTTPS certificate.                                               |
| `api.rest.certificate.country`            | `US`                     | Country field of the generated HTTPS certificate.                                                   |
| `api.rest.certificate.locality`           |                          | Locality field of the generated HTTPS certificate.                                                  |
| `api.rest.certificate.organization`       | `bettercap devteam`      | Organization field of the generated HTTPS certificate.                                              |
| `api.rest.certificate.organizationalunit` | `https://bettercap.org/` | Organizational Unit field of the generated HTTPS certificate.                                       |
| `api.rest.key`                            |                          | API TLS key path. HTTPS requires both a certificate path and a key path.                            |
| `api.rest.password`                       | `pass`                   | API HTTP basic auth password.                                                                       |
| `api.rest.port`                           | `8081`                   | Port to bind the API REST server to.                                                                |
| `api.rest.record.clock`                   | `1`                      | Number of seconds to wait while recording with api.rest.record between one sample and the next one. |
| `api.rest.username`                       | `user`                   | API HTTP basic auth username.                                                                       |
| `api.rest.websocket`                      | `false`                  | If true the `/api/events` route will be available as a websocket endpoint instead of HTTP.          |

## Routes

| Resource | What it represents |
| --- | --- |
| `/api/session` | Session state and command interface |
| `/api/session/*` | Individual views such as modules, interface information and LAN inventory |
| `/api/events` | Event history over HTTP by default, or a WebSocket stream when configured |
| `/api/file` | Host file access requiring particular care with permissions |

Example payloads illustrate the response shape. Values from a recorded session can differ from current defaults.

## How requests are handled

The REST API server listens on the configured local address and port. The default bind address is loopback and the default port is 8081.

A client sends each request using HTTP Basic authentication credentials. Both the configured user name and password values must be nonempty.

The server checks these values before it serves any API route. Change both default values before you expose the server beyond loopback.

Session routes read current state from the active bettercap session. A snapshot route returns the complete current view at request time.

The modules route lists each module along with its settings. The LAN and Wi-Fi routes return discovered local endpoints.

The events route returns stored session event records. The file route reads a requested file from the host.

An HTTP POST to the main session route sends one command. The request body is a JSON object with a cmd field.

The JSON response reports success and may include an error message. The command runs inside the same session as the interactive prompt.

Its command output is not part of the simple success response. Use the events stream or the output view when you need command text.

WebSocket mode changes only the behaviour of the events route. Set the websocket option to true to enable this mode.

The events route then accepts a WebSocket connection instead of HTTP requests. The WebSocket stream first sends buffered history and then live events.

Keep the WebSocket connection open to receive live session updates. Treat a dropped WebSocket connection as a gap in your timeline.

## Recording and replay

The record command polls the running session at regular time intervals. The record clock setting sets the delay between captured samples in seconds.

Each captured sample goes into a compressed recording file. Run the record off command to stop capturing any new samples.

The compressed recording file can later be replayed through the API. The replay command starts the API module in recorded replay mode.

It reads recorded data from the file instead of the live session. The API module returns to normal mode when playback ends.

Use the replay off command to stop playback early. A replayed API response can show old recorded values.

Check the session timestamp field when returned values look stale. Recording the session is useful for demos and offline review.

Choose a sample interval that fits the expected rate of change. A short sample interval captures more detail and makes larger recording files.

A long sample interval can miss brief intermediate states. Record the active module state and selected interface with your notes.

Those session details explain much of the data in the file.

## Practical notes

Keep API clients small and focused on one route at a time. Poll a snapshot route when you need current session counters.

Use the event stream when you need an ordered activity timeline. Use a file export when the client does not need live API access.

This reduces server load and keeps the client access path simple. Respect the JSON response shapes documented on this page.

JSON fields can be nested and some values can be null or missing. Parse JSON fields by name rather than by array position.

Check for an empty list before you compute any totals. Values from an example session may differ from your live session values.

Review the file route behaviour with extra care. It can read host files using the API process account permissions.

Keep API credentials out of browser code and application logs. Use TLS when API traffic crosses any network you do not control.

Set the CORS origin policy to the narrowest value that works.

## Common failure modes

An API request may fail when the credentials are missing. Confirm that both the API user name and password are set.

Check the HTTP Authorization header format and token encoding. A wrong port or bind address also causes connection errors.

Confirm the server is running and listening on the expected address value. An empty event list can mean the event buffer was cleared.

A DELETE request clears the event buffer. A new bettercap session also starts with no event history.

Check that the WebSocket event stream is still active. Events that arrive during a reconnect gap may be missed.

TLS can fail when only one certificate file is configured. HTTPS needs both a valid certificate path and private key path.

A self signed certificate can also cause client trust errors. Install a trusted certificate or configure the client trust store.

Keep TLS private keys readable only by the service account. Replay mode can confuse a client that expects live session data.

Mark recorded replay responses clearly in the client display. Stop replay mode when the offline review session ends.

Recheck the API module state before you resume live polling.

### `GET /api/file?name=FILENAME`

Get a file on the host

### `GET /api/events`

:::note
This route becomes a **websocket endpoint** instead of normal HTTP if `api.rest.websocket` is set to `true`.
:::

Return a list of events ( the optional `n` GET parameter will limit the number ):

<details>
<summary>Expand for the example JSON</summary>

```json
[
  {
    "tag": "sys.log",
    "time": "2018-02-22T16:57:39.449618552+01:00",
    "data": {
      "Level": 1,
      "Message": "Ticker running with period 1s."
    }
  },
  {
    "tag": "wifi.ap.new",
    "time": "2018-02-22T16:57:57.681938014+01:00",
    "data": {
      "ipv4": "0.0.0.0",
      "ipv6": "",
      "mac": "--",
      "hostname": "Some AP Name Here",
      "alias": "",
      "vendor": "",
      "first_seen": "2018-02-22T16:57:57.681877278+01:00",
      "last_seen": "2018-02-22T16:57:58.104218287+01:00",
      "frequency": 2427,
      "rssi": -56,
      "sent": 0,
      "received": 0,
      "encryption": "OPEN",
      "clients": []
    }
  }
]
```

</details>

### `DELETE /api/events`

Will clear the events buffer.

### `GET /api/session`

Get a JSON of the state of the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "options": {
    "InterfaceName": "",
    "Caplet": "../caplets/netmon.cap",
    "Debug": false,
    "Silent": false,
    "NoHistory": false,
    "Commands": "",
    "CpuProfile": "",
    "MemProfile": ""
  },
  "interface": {
    "ipv4": "192.168.1.17",
    "ipv6": "-",
    "mac": "-",
    "hostname": "enx18fffffff",
    "alias": "",
    "vendor": "Dell",
    "first_seen": "2018-02-23T06:28:43.565053179+01:00",
    "last_seen": "2018-02-23T06:28:43.565053179+01:00",
    "meta": {
      "values": {}
    }
  },
  "gateway": {
    "ipv4": "192.168.1.1",
    "ipv6": "",
    "mac": "-",
    "hostname": "gateway.",
    "alias": "",
    "vendor": "Technicolor",
    "first_seen": "2018-02-23T06:28:43.649440315+01:00",
    "last_seen": "2018-02-23T06:28:43.649440315+01:00",
    "meta": {
      "values": {}
    }
  },
  "env": {
    "data": {
      "$": "{by}{fw}{cidr} {fb}\u003e {env.iface.ipv4} {reset} {bold}» {reset}",
      "api.rest.address": "\u003cinterface address\u003e",
      "api.rest.certificate": "~/.bcap-api.rest.certificate.pem",
      "api.rest.key": "~/.bcap-api.rest.key.pem",
      "api.rest.password": "bcap",
      "api.rest.port": "8083",
      "api.rest.username": "bcap",
      "arp.spoof.targets": "\u003centire subnet\u003e",
      "dhcp6.spoof.domains": "microsoft.com, goole.com, facebook.com, apple.com, twitter.com",
      "dns.spoof.address": "\u003cinterface address\u003e",
      "dns.spoof.all": "false",
      "dns.spoof.domains": "*",
      "events.stream.filter": "",
      "gateway.address": "192.168.1.1",
      "gateway.mac": "e0:b9:e5:17:22:e4",
      "http.port": "80",
      "http.proxy.address": "\u003cinterface address\u003e",
      "http.proxy.port": "8080",
      "http.proxy.script": "",
      "http.server.address": "\u003cinterface address\u003e",
      "http.server.path": ".",
      "http.server.port": "80",
      "https.port": "443",
      "https.proxy.address": "\u003cinterface address\u003e",
      "https.proxy.certificate": "~/.bettercap-ca.cert.pem",
      "https.proxy.key": "~/.bettercap-ca.key.pem",
      "https.proxy.port": "8083",
      "https.proxy.script": "",
      "iface.index": "6",
      "iface.ipv4": "192.168.1.17",
      "iface.ipv6": "-",
      "iface.mac": "-",
      "iface.name": "enx18fffffff",
      "log.debug": "false",
      "log.silent": "false",
      "mac.changer.address": "\u003crandom mac\u003e",
      "mac.changer.iface": "\u003cinterface name\u003e",
      "net.probe.throttle": "10",
      "net.sniff.filter": "not arp",
      "net.sniff.local": "false",
      "net.sniff.output": "",
      "net.sniff.regexp": "",
      "net.sniff.source": "",
      "net.sniff.verbose": "true",
      "ticker.commands": "clear; net.show",
      "ticker.period": "1",
      "wifi.recon.channel": ""
    }
  },
  "lan": {
    "hosts": [
      {
        "ipv4": "192.168.1.33",
        "ipv6": "",
        "mac": "-",
        "hostname": "",
        "alias": "nas",
        "vendor": "Noon Technology Co.",
        "first_seen": "2018-02-23T06:28:43.661773691+01:00",
        "last_seen": "2018-02-23T06:29:10.402653849+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.29",
        "ipv6": "",
        "mac": "-",
        "hostname": "osxvm",
        "alias": "",
        "vendor": "PCS Systemtechnik GmbH",
        "first_seen": "2018-02-23T06:28:43.661807871+01:00",
        "last_seen": "2018-02-23T06:28:43.661807871+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.22",
        "ipv6": "",
        "mac": "-",
        "hostname": "yamato",
        "alias": "",
        "vendor": "Apple",
        "first_seen": "2018-02-23T06:28:43.661869827+01:00",
        "last_seen": "2018-02-23T06:29:13.734671382+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.254",
        "ipv6": "",
        "mac": "-",
        "hostname": "",
        "alias": "gateway",
        "vendor": "",
        "first_seen": "2018-02-23T06:28:43.6617926+01:00",
        "last_seen": "2018-02-23T06:28:43.6617926+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.26",
        "ipv6": "",
        "mac": "-",
        "hostname": "winvm",
        "alias": "",
        "vendor": "PCS Systemtechnik GmbH",
        "first_seen": "2018-02-23T06:28:43.661830083+01:00",
        "last_seen": "2018-02-23T06:28:43.661830083+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.76",
        "ipv6": "",
        "mac": "-",
        "hostname": "pibak",
        "alias": "",
        "vendor": "Raspberry Pi Foundation",
        "first_seen": "2018-02-23T06:28:43.661833177+01:00",
        "last_seen": "2018-02-23T06:29:07.391079854+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.3",
        "ipv6": "",
        "mac": "00:17:88:29:97:bc",
        "hostname": "",
        "alias": "lights",
        "vendor": "Philips Lighting BV",
        "first_seen": "2018-02-23T06:28:43.661849075+01:00",
        "last_seen": "2018-02-23T06:29:14.306812147+01:00",
        "meta": {
          "values": {}
        }
      },
      {
        "ipv4": "192.168.1.23",
        "ipv6": "",
        "mac": "-",
        "hostname": "pihole",
        "alias": "",
        "vendor": "Raspberry Pi Foundation",
        "first_seen": "2018-02-23T06:28:43.661854928+01:00",
        "last_seen": "2018-02-23T06:29:14.786637323+01:00",
        "meta": {
          "values": {}
        }
      }
    ]
  },
  "wifi": {
    "aps": []
  },
  "packets": {
    "Stats": {
      "Sent": 1080,
      "Received": 213207,
      "PktReceived": 3549,
      "Errors": 0
    },
    "Protos": {
      "ARP": 2918,
      "DNS": 32,
      "Ethernet": 3549,
      "ICMPv4": 44,
      "IPv4": 631,
      "TCP": 394,
      "UDP": 193
    },
    "Traffic": {
      "192.168.1.0": {
        "Sent": 0,
        "Received": 215
      },
      "192.168.1.1": {
        "Sent": 0,
        "Received": 289
      },
      "192.168.1.13": {
        "Sent": 415,
        "Received": 289
      },
      "192.168.1.14": {
        "Sent": 0,
        "Received": 289
      },
      "192.168.1.17": {
        "Sent": 41356,
        "Received": 46456
      },
      "192.168.1.20": {
        "Sent": 2658,
        "Received": 2018
      },
      "192.168.1.22": {
        "Sent": 1426,
        "Received": 215
      },
      "192.168.1.23": {
        "Sent": 2220,
        "Received": 1747
      },
      "192.168.1.254": {
        "Sent": 120,
        "Received": 320
      },
      "192.168.1.255": {
        "Sent": 0,
        "Received": 1140
      },
      "192.168.1.26": {
        "Sent": 0,
        "Received": 215
      },
      "192.168.1.29": {
        "Sent": 0,
        "Received": 215
      },
      "192.168.1.3": {
        "Sent": 1438,
        "Received": 654
      },
      "192.168.1.33": {
        "Sent": 130,
        "Received": 355
      },
      "192.168.1.34": {
        "Sent": 2303,
        "Received": 2018
      },
      "192.168.1.43": {
        "Sent": 10756,
        "Received": 8721
      },
      "192.168.1.6": {
        "Sent": 497,
        "Received": 375
      },
      "192.168.1.76": {
        "Sent": 284,
        "Received": 172
      },
      "192.168.1.78": {
        "Sent": 284,
        "Received": 172
      }
    }
  },
  "started_at": "2018-02-23T06:28:43.650628576+01:00",
  "active": true
}
```

</details>

### `POST /api/session`

Post a command to the interactive session, the JSON object being POSTed is expected to be:

<details>
<summary>Expand for the example JSON</summary>

```json
{ "cmd": "net.probe on" }
```

</details>

While the response will be:

<details>
<summary>Expand for the example JSON</summary>

```json
{ "success": true, "msg": "" }
```

</details>

### `GET /api/session/ble`

Get a JSON of the BLE devices in the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "devices": [
    {
      "last_seen": "2018-02-23T06:28:43.650628576+01:00",
      "name": "Adafruit Bluefruit LE",
      "mac": "00:AA:BB:CC:DD:33",
      "vendor": "",
      "rssi": -68
    },
    {
      "last_seen": "2018-02-23T06:28:43.650628576+01:00",
      "name": "",
      "mac": "-",
      "vendor": "",
      "rssi": -64
    }
  ]
}
```

</details>

#### Optional Arguments

- Mac address, eg. `GET /api/session/ble/00:AA:BB:CC:DD:33` - return information of a single ble endpoint with the mac address of 00:AA:BB:CC:DD:33 (the Adafruit Bluefruit LE client from the above output).

### `GET /api/session/hid`

Get a JSON of the HID devices in the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "devices": [
    {
      "last_seen": "2019-03-09T11:41:45.642403461+01:00",
      "type": "Logitech",
      "address": "32:26:9f:a4:08",
      "channels": ["65"]
    }
  ]
}
```

</details>

#### Optional Arguments

- Hardware address, eg. `GET /api/session/hid/32:26:9f:a4:08` - return information of a single HID endpoint with the hardware address of `32:26:9f:a4:08`.

### `GET /api/session/env`

Get a JSON of the environment variables in the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "data": {
    "$": "{by}{fw}{cidr} {fb}\u003e {env.iface.ipv4} {reset} {bold}» {reset}",
    "api.rest.address": "\u003cinterface address\u003e",
    "api.rest.certificate": "~/.bcap-api.rest.certificate.pem",
    "api.rest.key": "~/.bcap-api.rest.key.pem",
    "api.rest.password": "bcap",
    "api.rest.port": "8083",
    "api.rest.username": "bcap",
    "arp.spoof.targets": "\u003centire subnet\u003e",
    "dhcp6.spoof.domains": "microsoft.com, goole.com, facebook.com, apple.com, twitter.com",
    "dns.spoof.address": "\u003cinterface address\u003e",
    "dns.spoof.all": "false",
    "dns.spoof.domains": "*",
    "events.stream.filter": "",
    "gateway.address": "192.168.1.1",
    "gateway.mac": "e0:b9:e5:17:22:e4",
    "http.port": "80",
    "http.proxy.address": "\u003cinterface address\u003e",
    "http.proxy.port": "8080",
    "http.proxy.script": "",
    "http.server.address": "\u003cinterface address\u003e",
    "http.server.path": ".",
    "http.server.port": "80",
    "https.port": "443",
    "https.proxy.address": "\u003cinterface address\u003e",
    "https.proxy.certificate": "~/.bettercap-ca.cert.pem",
    "https.proxy.key": "~/.bettercap-ca.key.pem",
    "https.proxy.port": "8083",
    "https.proxy.script": "",
    "iface.index": "6",
    "iface.ipv4": "192.168.1.17",
    "iface.ipv6": "-",
    "iface.mac": "-",
    "iface.name": "enx18fffffff",
    "log.debug": "false",
    "log.silent": "false",
    "mac.changer.address": "\u003crandom mac\u003e",
    "mac.changer.iface": "\u003cinterface name\u003e",
    "net.probe.throttle": "10",
    "net.sniff.filter": "not arp",
    "net.sniff.local": "false",
    "net.sniff.output": "",
    "net.sniff.regexp": "",
    "net.sniff.source": "",
    "net.sniff.verbose": "true",
    "ticker.commands": "clear; net.show",
    "ticker.period": "1",
    "wifi.recon.channel": ""
  }
}
```

</details>

### `GET /api/session/gateway`

Get a JSON of the interface gateway of the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "ipv4": "192.168.1.1",
  "ipv6": "",
  "mac": "-",
  "hostname": "gateway.",
  "alias": "",
  "vendor": "Technicolor",
  "first_seen": "2018-02-23T06:28:43.649440315+01:00",
  "last_seen": "2018-02-23T06:28:43.649440315+01:00",
  "meta": {
    "values": {}
  }
}
```

</details>

### `GET /api/session/interface`

Get a JSON of the main interface (wifi/lan) of the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "ipv4": "192.168.1.17",
  "ipv6": "-",
  "mac": "-",
  "hostname": "enx18fffffff",
  "alias": "",
  "vendor": "Dell",
  "first_seen": "2018-02-23T06:28:43.565053179+01:00",
  "last_seen": "2018-02-23T06:28:43.565053179+01:00",
  "meta": {
    "values": {}
  }
}
```

</details>

### `GET /api/session/modules`

The JSON response lists the modules in this session. Each entry describes a module, its parameters and its handlers.

<details>
<summary>Expand for the example JSON (short extract)</summary>

```json
[
  {
    "name": "any.proxy",
    "description": "A firewall redirection to any custom proxy.",
    "author": "Simone Margaritelli <evilsocket@gmail.com>",
    "parameters": {
      "any.proxy.dst_address": {
        "name": "any.proxy.dst_address",
        "type": 0,
        "description": "Address where the proxy is listening.",
        "default_value": "<interface address>",
        "current_value": "192.168.88.21",
        "validator": ""
      },
      "any.proxy.dst_port": {
        "name": "any.proxy.dst_port",
        "type": 2,
        "description": "Port where the proxy is listening.",
        "default_value": "8080",
        "current_value": "8080",
        "validator": "^[\\-\\+]?[\\d]+$"
      },
      "any.proxy.iface": {
        "name": "any.proxy.iface",
        "type": 0,
        "description": "Interface to redirect packets from.",
        "default_value": "<interface name>",
        "current_value": "en5",
        "validator": ""
      },
      "any.proxy.protocol": {
        "name": "any.proxy.protocol",
        "type": 0,
        "description": "Proxy protocol.",
        "default_value": "TCP",
        "current_value": "TCP",
        "validator": "(TCP|UDP)"
      },
      "any.proxy.src_address": {
        "name": "any.proxy.src_address",
        "type": 0,
        "description": "Leave empty to intercept any source address.",
        "default_value": "",
        "current_value": "",
        "validator": ""
      },
      "any.proxy.src_port": {
        "name": "any.proxy.src_port",
        "type": 0,
        "description": "Remote port to redirect when the module is activated, also supported a comma separated list of ports and/or port-ranges.",
        "default_value": "80",
        "current_value": "80",
        "validator": ""
      }
    },
    "handlers": [
      {
        "name": "any.proxy on",
        "description": "Start the custom proxy redirection.",
        "parser": ""
      },
      {
        "name": "any.proxy off",
        "description": "Stop the custom proxy redirection.",
        "parser": ""
      }
    ],
    "running": false,
    "state": {}
  },
  {
    "name": "api.rest",
    "description": "Expose a RESTful API.",
    "author": "Simone Margaritelli <evilsocket@gmail.com>",
    "parameters": {
      "api.rest.address": {
        "name": "api.rest.address",
        "type": 0,
        "description": "Address to bind the API REST server to.",
        "default_value": "127.0.0.1",
        "current_value": "127.0.0.1",
        "validator": "^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$"
      },
      "api.rest.alloworigin": {
        "name": "api.rest.alloworigin",
        "type": 0,
        "description": "Value of the Access-Control-Allow-Origin header of the API server.",
        "default_value": "*",
        "current_value": "*",
        "validator": ""
      },
      "api.rest.certificate": {
        "name": "api.rest.certificate",
        "type": 0,
        "description": "API TLS certificate.",
        "default_value": "",
        "current_value": "",
        "validator": ""
      },
      "api.rest.certificate.bits": {
        "name": "api.rest.certificate.bits",
        "type": 2,
        "description": "Number of bits of the RSA private key of the generated HTTPS certificate.",
        "default_value": "4096",
        "current_value": "4096",
        "validator": "^[\\-\\+]?[\\d]+$"
      },
      "api.rest.certificate.commonname": {
        "name": "api.rest.certificate.commonname",
        "type": 0,
        "description": "Common Name field of the generated HTTPS certificate.",
        "default_value": "bettercap",
        "current_value": "bettercap",
        "validator": ".*"
      },
      "api.rest.certificate.country": {
        "name": "api.rest.certificate.country",
        "type": 0,
        "description": "Country field of the generated HTTPS certificate.",
        "default_value": "US",
        "current_value": "US",
        "validator": ".*"
      },
      "api.rest.certificate.locality": {
        "name": "api.rest.certificate.locality",
        "type": 0,
        "description": "Locality field of the generated HTTPS certificate.",
        "default_value": "",
        "current_value": "",
        "validator": ".*"
      },
      "api.rest.certificate.organization": {
        "name": "api.rest.certificate.organization",
        "type": 0,
        "description": "Organization field of the generated HTTPS certificate.",
        "default_value": "bettercap devteam",
        "current_value": "bettercap devteam",
        "validator": ".*"
      },
      "api.rest.certificate.organizationalunit": {
        "name": "api.rest.certificate.organizationalunit",
        "type": 0,
        "description": "Organizational Unit field of the generated HTTPS certificate.",
        "default_value": "https://bettercap.org/",
        "current_value": "https://bettercap.org/",
        "validator": ".*"
      },
      "api.rest.key": {
        "name": "api.rest.key",
        "type": 0,
        "description": "API TLS key",
        "default_value": "",
        "current_value": "",
        "validator": ""
      },
      "api.rest.password": {
        "name": "api.rest.password",
        "type": 0,
        "description": "API authentication password.",
        "default_value": "",
        "current_value": "",
        "validator": ""
      },
      "api.rest.port": {
        "name": "api.rest.port",
        "type": 2,
        "description": "Port to bind the API REST server to.",
        "default_value": "8081",
        "current_value": "8081",
        "validator": "^[\\-\\+]?[\\d]+$"
      },
      "api.rest.record.clock": {
        "name": "api.rest.record.clock",
        "type": 2,
        "description": "Number of seconds to wait while recording with api.rest.record between one sample and the next one.",
        "default_value": "1",
        "current_value": "1",
        "validator": "^[\\-\\+]?[\\d]+$"
      },
      "api.rest.username": {
        "name": "api.rest.username",
        "type": 0,
        "description": "API authentication username.",
        "default_value": "",
        "current_value": "",
        "validator": ""
      },
      "api.rest.websocket": {
        "name": "api.rest.websocket",
        "type": 1,
        "description": "If true the /api/events route will be available as a websocket endpoint instead of HTTPS.",
        "default_value": "false",
        "current_value": "false",
        "validator": "^(true|false)$"
      }
    },
    "handlers": [
      {
        "name": "api.rest on",
        "description": "Start REST API server.",
        "parser": ""
      },
      {
        "name": "api.rest off",
        "description": "Stop REST API server.",
        "parser": ""
      },
      {
        "name": "api.rest.record off",
        "description": "Stop recording the session.",
        "parser": ""
      },
      {
        "name": "api.rest.record FILENAME",
        "description": "Start polling the rest API periodically recording each sample in a compressed file that can be later replayed.",
        "parser": "api\\.rest\\.record (.+)"
      },
      {
        "name": "api.rest.replay off",
        "description": "Stop replaying the recorded session.",
        "parser": ""
      },
      {
        "name": "api.rest.replay FILENAME",
        "description": "Start the rest API module in replay mode using FILENAME as the recorded session file, will revert to normal mode once the replay is over.",
        "parser": "api\\.rest\\.replay (.+)"
      }
    ],
    "running": true,
    "state": {
      "load_progress": 0,
      "loading": false,
      "rec_clock": 1,
      "rec_cur_frame": 0,
      "rec_filename": "",
      "rec_frames": 0,
      "rec_started": "0001-01-01T00:00:00Z",
      "rec_stopped": "0001-01-01T00:00:00Z",
      "rec_time": 0,
      "recording": false,
      "replaying": false
    }
  },
  {
    "name": "arp.spoof",
    "description": "Keep spoofing selected hosts on the network.",
    "author": "Simone Margaritelli <evilsocket@gmail.com>",
    "parameters": {
      "arp.spoof.fullduplex": {
        "name": "arp.spoof.fullduplex",
        "type": 1,
        "description": "If true, both the targets and the gateway will be attacked, otherwise only the target (if the router has ARP spoofing protections in place this will make the attack fail).",
        "default_value": "false",
        "current_value": "false",
        "validator": "^(true|false)$"
      },
      "arp.spoof.internal": {
        "name": "arp.spoof.internal",
        "type": 1,
        "description": "If true, local connections among computers of the network will be spoofed, otherwise only connections going to and coming from the external network.",
        "default_value": "false",
        "current_value": "false",
        "validator": "^(true|false)$"
      },
      "arp.spoof.skip_restore": {
        "name": "arp.spoof.skip_restore",
        "type": 1,
        "description": "If set to true, targets arp cache won't be restored when spoofing is stopped.",
        "default_value": "false",
        "current_value": "false",
        "validator": "^(true|false)$"
      },
      "arp.spoof.targets": {
        "name": "arp.spoof.targets",
        "type": 0,
        "description": "Comma separated list of IP addresses, MAC addresses or aliases to spoof, also supports nmap style IP ranges.",
        "default_value": "<entire subnet>",
        "current_value": "192.168.88.0/24",
        "validator": ""
      },
      "arp.spoof.whitelist": {
        "name": "arp.spoof.whitelist",
        "type": 0,
        "description": "Comma separated list of IP addresses, MAC addresses or aliases to skip while spoofing.",
        "default_value": "",
        "current_value": "",
        "validator": ""
      }
    },
    "handlers": [
      {
        "name": "arp.spoof on",
        "description": "Start ARP spoofer.",
        "parser": ""
      },
      {
        "name": "arp.ban on",
        "description": "Start ARP spoofer in ban mode, meaning the target(s) connectivity will not work.",
        "parser": ""
      },
      {
        "name": "arp.spoof off",
        "description": "Stop ARP spoofer.",
        "parser": ""
      },
      {
        "name": "arp.ban off",
        "description": "Stop ARP spoofer.",
        "parser": ""
      }
    ],
    "running": false,
    "state": {}
  }
  // ...
]
```

</details>

### `GET /api/session/lan`

Get a JSON of the lan devices in the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "hosts": [
    {
      "ipv4": "192.168.1.33",
      "ipv6": "",
      "mac": "-",
      "hostname": "",
      "alias": "nas",
      "vendor": "Noon Technology Co.",
      "first_seen": "2018-02-23T06:28:43.661773691+01:00",
      "last_seen": "2018-02-23T06:29:10.402653849+01:00",
      "meta": {
        "values": {}
      }
    },
    {
      "ipv4": "192.168.1.29",
      "ipv6": "",
      "mac": "-",
      "hostname": "osxvm",
      "alias": "",
      "vendor": "PCS Systemtechnik GmbH",
      "first_seen": "2018-02-23T06:28:43.661807871+01:00",
      "last_seen": "2018-02-23T06:28:43.661807871+01:00",
      "meta": {
        "values": {}
      }
    },
    {
      "ipv4": "192.168.1.23",
      "ipv6": "",
      "mac": "00:AA:BB:CC:DD:11",
      "hostname": "pihole",
      "alias": "",
      "vendor": "Raspberry Pi Foundation",
      "first_seen": "2018-02-23T06:28:43.661854928+01:00",
      "last_seen": "2018-02-23T06:29:14.786637323+01:00",
      "meta": {
        "values": {}
      }
    }
  ]
}
```

</details>

#### Optional Arguments

- Mac address, eg. `GET /api/session/lan/00:AA:BB:CC:DD:11` - return information of a single lan endpoint with the mac address of 00:AA:BB:CC:DD:11 (the pihole from the above output).

### `GET /api/session/options`

Get a JSON of the options set for the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "InterfaceName": "",
  "Caplet": "../caplets/netmon.cap",
  "Debug": false,
  "Silent": false,
  "NoHistory": false,
  "Commands": "",
  "CpuProfile": "",
  "MemProfile": ""
}
```

</details>

### `GET /api/session/packets`

Get a JSON of the packet traffic for the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "Stats": {
    "Sent": 1080,
    "Received": 213207,
    "PktReceived": 3549,
    "Errors": 0
  },
  "Protos": {
    "ARP": 2918,
    "DNS": 32,
    "Ethernet": 3549,
    "ICMPv4": 44,
    "IPv4": 631,
    "TCP": 394,
    "UDP": 193
  },
  "Traffic": {
    "192.168.1.0": {
      "Sent": 0,
      "Received": 215
    },
    "192.168.1.1": {
      "Sent": 0,
      "Received": 289
    },
    "192.168.1.34": {
      "Sent": 2303,
      "Received": 2018
    },
    "192.168.1.76": {
      "Sent": 284,
      "Received": 172
    },
    "192.168.1.78": {
      "Sent": 284,
      "Received": 172
    }
  }
}
```

</details>

### `GET /api/session/started-at`

Get a JSON of the time the current session was started, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
"2018-02-23T06:28:43.650628576+01:00"
```

</details>

### `GET /api/session/wifi`

Get a JSON of the wifi devices (clients and access points) in the current session, example response:

<details>
<summary>Expand for the example JSON</summary>

```json
{
  "aps": [
    {
      "alias": "",
      "authentication": "PSK",
      "cipher": "TKIP",
      "clients": [],
      "encryption": "WPA2",
      "first_seen": "2018-02-23T06:28:43.650628576+01:00",
      "frequency": 2412,
      "hostname": "AP1",
      "ipv4": "0.0.0.0",
      "ipv6": "",
      "last_seen": "2018-02-23T06:28:43.650628576+01:00",
      "mac": "-",
      "meta": {
        "values": {}
      },
      "received": 0,
      "rssi": -20,
      "sent": 0,
      "vendor": ""
    },
    {
      "alias": "",
      "authentication": "PSK",
      "cipher": "TKIP",
      "clients": [],
      "encryption": "WPA2",
      "first_seen": "2018-02-23T06:28:43.650628576+01:00",
      "frequency": 2412,
      "hostname": "<hidden>",
      "ipv4": "0.0.0.0",
      "ipv6": "",
      "last_seen": "2018-02-23T06:28:43.650628576+01:00",
      "mac": "-",
      "meta": {
        "values": {}
      },
      "received": 0,
      "rssi": -16,
      "sent": 0,
      "vendor": ""
    },
    {
      "alias": "",
      "authentication": "PSK",
      "cipher": "TKIP",
      "clients": [],
      "encryption": "WPA2",
      "first_seen": "2018-02-23T06:28:43.650628576+01:00",
      "frequency": 2412,
      "hostname": "<hidden>",
      "ipv4": "0.0.0.0",
      "ipv6": "",
      "last_seen": "2018-02-23T06:28:43.650628576+01:00",
      "mac": "-",
      "meta": {
        "values": {}
      },
      "received": 0,
      "rssi": -21,
      "sent": 0,
      "vendor": ""
    },
    {
      "alias": "",
      "authentication": "PSK",
      "cipher": "CCMP",
      "clients": [
        {
          "alias": "",
          "authentication": "",
          "cipher": "",
          "encryption": "",
          "first_seen": "2018-02-23T06:28:43.650628576+01:00",
          "frequency": 2427,
          "hostname": "",
          "ipv4": "0.0.0.0",
          "ipv6": "",
          "last_seen": "2018-02-23T06:28:43.650628576+01:00",
          "mac": "00:AA:BB:CC:DD:22",
          "meta": {
            "values": {}
          },
          "received": 0,
          "rssi": -31,
          "sent": 0,
          "vendor": ""
        }
      ],
      "encryption": "WPA2",
      "first_seen": "2018-02-23T06:28:43.650628576+01:00",
      "frequency": 2427,
      "hostname": "AP2",
      "ipv4": "0.0.0.0",
      "ipv6": "",
      "last_seen": "2018-02-23T06:28:43.650628576+01:00",
      "mac": "-",
      "meta": {
        "values": {}
      },
      "received": 3100,
      "rssi": -31,
      "sent": 1040,
      "vendor": ""
    }
  ]
}
```

</details>

#### Optional Arguments

- Mac address, eg. `GET /api/session/wifi/00:AA:BB:CC:DD:22` - return information of a single wifi endpoint with the mac address of 00:AA:BB:CC:DD:22 (the connected client from the above output).
