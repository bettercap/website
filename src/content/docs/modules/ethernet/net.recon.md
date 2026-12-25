---
title: Passive ARP monitoring (net.recon)
description: Learn how Bettercap builds its LAN host list from the system ARP table, what the entries mean and why a device may be missing.
sidebar:
  label: net.recon
  order: 2
---

## How Tos

- [How to Find Every Device and Open Port on a LAN](/how-to/network/find-devices-and-open-ports/)
- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)

## LAN hosts in the ARP table

Bettercap periodically checks the system **ARP table** for new LAN hosts.

The table contains IPv4 neighbors known to the operating system. Entries may expire or remain after a device disconnects.

Compare [active discovery](/modules/ethernet/netprobe/) and the [network graph](/modules/core/graph/) when interpreting a host list.

## Commands

### `net.recon on`

Start **network hosts discovery**.

### `net.recon off`

Stop **network hosts discovery**.

### `net.clear`

Clear all endpoints collected by the **hosts discovery** module.

### `net.show`

Show cached hosts list.
Default sorting by IP.

### `net.show ADDRESS1, ADDRESS2`

Show information about specific addresses.
Accepts IP or MAC.

### `net.show.meta ADDRESS1, ADDRESS2`

Show metadata about specific addresses.
Includes mDNS, UPnP, open ports, etc.

## Parameters

| Parameter         | Default  | Description                                                                                                 |
| ----------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `net.show.filter`  |          | Defines a regular expression filter for `net.show`.
| `net.show.exclude` |          | Hides rows in `net.show` whose fields match this regular expression, even when the filter matches.                                                         |
| `net.show.limit`  | `0`      | If greater than zero, defines limit for `net.show`.                                                         |
| `net.show.meta`   | `false`  | If true, the net.show command will show all metadata collected about each endpoint.                         |
| `net.show.sort`   | `ip asc` | Defines sorting field (`ip`, `mac`, `seen`, `sent`, `rcvd`) and direction (`asc` or `desc`) for `net.show`. |

## Examples

Sort by IP and filter for MAC addresses starting with `B8`:

```bash
set net.show.sort ip asc
set net.show.filter ^B8
net.show
```

Filter by endpoints with the string `Apple` in their hostname or vendor fields:

```bash
set net.show.filter Apple
net.show
```

Show top 10 endpoints sorted by last activity timestamp:

```bash
set net.show.sort seen desc
set net.show.limit 10
net.show
```
