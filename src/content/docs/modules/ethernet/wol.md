---
title: Wake-on-LAN support (wol)
description: Review Bettercap Wake-on-LAN support, device requirements and the difference between a wake request and confirmation that a host is online.
sidebar:
  label: wol
  order: 6
---

Bettercap’s **wol** module sends a [Wake-on-LAN](https://learn.microsoft.com/en-us/troubleshoot/windows-client/deployment/wake-on-lan-feature) request to wake a compatible computer on your network.

Wake-on-LAN requires compatible power settings, firmware and network hardware. Sending a wake request does not confirm startup.

Check the [LAN inventory](/modules/ethernet/) or the device management console for current status.

## Commands

### `wol.eth MAC`

Send a Wake-on-LAN Ethernet frame of type `0x0847`. The default address is `ff:ff:ff:ff:ff:ff`.

### `wol.udp MAC`

Send a **WOL** as an IPv4 broadcast packet to UDP port 9.
Default MAC: `ff:ff:ff:ff:ff:ff`.
