---
title: Active host discovery (net.probe)
description: Compare active and passive discovery in Bettercap. Learn how the LAN host list relates to the system address table and where coverage can vary.
sidebar:
  label: net.probe
  order: 1
---

Bettercap’s **net.probe** module provides active device discovery for an authorized local network. A missing response alone cannot establish that a device is offline.

The [host list](/modules/ethernet/netrecon/) reflects the neighbors known to the system.

Active discovery generates network traffic. Passive discovery relies on existing observations.

A missing response does not prove that a device is offline. See [network inventory](/modules/ethernet/) for the difference between host and service records.

## How Tos

- [How to Find Every Device and Open Port on a LAN](/how-to/network/find-devices-and-open-ports/)
- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)

## Commands

### `net.probe on`

Start the prober.

### `net.probe off`

Stop the prober.

## Parameters

| Parameter            | Default | Description                                                                       |
| -------------------- | ------- | --------------------------------------------------------------------------------- |
| `net.probe.mdns`     | `true`  | Enable mDNS discovery probes.                                                     |
| `net.probe.nbns`     | `true`  | Enable NetBIOS name system (NBNS) discovery probes.                               |
| `net.probe.throttle` | `10`    | If greater than 0, probe packets will be throttled by this value in milliseconds. |
| `net.probe.upnp`     | `true`  | Enable UPnP discovery probes.                                                     |
| `net.probe.wsd`      | `true`  | Enable WSD discovery probes.                                                      |
