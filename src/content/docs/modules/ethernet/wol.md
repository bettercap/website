---
title: Wake-on-LAN support (wol)
description: Review Bettercap Wake-on-LAN support, device requirements and the difference between a wake request and confirmation that a host is online.
sidebar:
  label: wol
  order: 6
---

A module to send [Wake On LAN](https://en.wikipedia.org/wiki/Wake-on-LAN) packets in broadcast or to a specific MAC.

Wake-on-LAN requires compatible power settings, firmware and network hardware. Sending a wake request does not confirm startup. Check the [LAN inventory](/modules/ethernet/) or the device management console for current status.

## Commands

### `wol.eth MAC`

Send a WOL as a raw ethernet packet of type 0x0847 (if no MAC is specified, `ff:ff:ff:ff:ff:ff` will be used).

### `wol.udp MAC`

Send a **WOL** as an IPv4 broadcast packet to UDP port 9.
Default MAC: `ff:ff:ff:ff:ff:ff`.
