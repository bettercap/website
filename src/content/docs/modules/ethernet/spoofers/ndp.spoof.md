---
title: IPv6 Neighbor Discovery spoofing (ndp.spoof)
description: Understand IPv6 Neighbor Discovery, unexpected router advertisements and how NDP differs from DHCPv6 and IPv4 ARP.
sidebar:
  label: ndp.spoof
---

Bettercap’s **ndp.spoof** module models misleading IPv6 neighbor and router advertisements. A neighbor advertisement describes a local address binding.

A router advertisement carries information about routers and network prefixes. The two messages have different roles when diagnosing a connectivity change.

[Neighbor Discovery](https://www.rfc-editor.org/rfc/rfc4861.html) handles IPv6 neighbor and router discovery. Check unexpected router advertisements against the list of authorized routers.

Compare [NDP and DHCPv6 controls](/modules/ethernet/spoofers/introduction/#available-spoofing-modules).

## How Tos

- [How to Hack IPv6 with NDP and DHCPv6 Spoofing](/how-to/network/ipv6-ndp-dhcpv6-spoofing/)
- [How to Cut a Device Off the Internet with ARP](/how-to/network/arp-ban/)

## Commands

### `ndp.spoof on`

Start NDP spoofer.

### `ndp.ban on`

Start NDP spoofer in ban mode, meaning the target(s) connectivity will not work.

### `ndp.spoof off` / `ndp.ban off`

Stop NDP spoofer.

## Parameters

| Parameter                   | Default   | Description                                                          |
| --------------------------- | --------- | -------------------------------------------------------------------- |
| `ndp.spoof.neighbour`       | `fe80::1` | Neighbour IPv6 address to spoof, clear to disable NA.                |
| `ndp.spoof.prefix`          | `d00d::`  | IPv6 prefix for router advertisements spoofing, clear to disable RA. |
| `ndp.spoof.prefix.length`   | `64`      | IPv6 prefix length for router advertisements.                        |
| `ndp.spoof.router_lifetime` | `10`      | Router lifetime for router advertisements in seconds.                |
| `ndp.spoof.targets`         |           | Comma separated list of IPv6 victim addresses.                       |
