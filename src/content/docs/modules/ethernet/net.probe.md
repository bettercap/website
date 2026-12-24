---
title: Active host discovery (net.probe)
description: Compare active and passive discovery in Bettercap. Learn how the LAN host list relates to the system address table and where coverage can vary.
sidebar:
  label: net.probe
  order: 1
---

Sends **probe packets** to each IP in the current subnet.
The [net.recon](/modules/ethernet/netrecon/) module uses these to detect hosts.

Active discovery generates network traffic. Passive discovery relies on existing observations. A missing response does not establish that a device is offline. See [network inventory](/modules/ethernet/) for the difference between host and service records.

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
