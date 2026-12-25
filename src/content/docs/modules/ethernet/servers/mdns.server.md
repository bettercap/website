---
title: Multicast DNS service publishing (mdns.server)
description: Understand how Bettercap describes local services with multicast DNS. Review the hostname, service type, port and TXT records.
sidebar:
  label: mdns.server
---

The Bettercap multicast DNS (mDNS) server advertises services on the local link.

An announcement identifies a service type, a hostname and a port. TXT records can describe other attributes.

Keep private data out of these fields. See [Bonjour and DNS-SD discovery](/modules/ethernet/zerogod/) for the client perspective.

## How Tos

- [How to Hack Zeroconf (mDNS and Bonjour)](/how-to/devices/hack-zeroconf/)
- [How to Fake an AirPrint Printer](/how-to/devices/fake-airprint-printer/)

## Commands

### `mdns.server on`

Start the mDNS server in the background.

### `mdns.server off`

Stop the mDNS server in the background.

## Parameters

| Parameter              | Default                      | Description                                                          |
| ---------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `mdns.server.address`  | `<interface address>`        | IPv4 address of the mDNS service.                                    |
| `mdns.server.address6` | `<interface ipv6 address>`   | IPv6 address of the mDNS service.                                    |
| `mdns.server.domain`   | `local.`                     | mDNS domain.                                                         |
| `mdns.server.host`     | `<hostname>.`                | mDNS hostname to advertise on the network.                           |
| `mdns.server.info`     | `rpBA=DE:AD:BE:EF:CA:FE ...` | Comma separated list of informative TXT records for the mDNS server. |
| `mdns.server.port`     | `52377`                      | Port of the mDNS service.                                            |
| `mdns.server.service`  | `_companion-link._tcp.`      | mDNS service name to advertise on the network.                       |
