---
title: Network interface MAC settings (mac.changer)
description: Understand the scope of a local MAC address change in Bettercap, interface limitations and how to check the resulting network inventory.
sidebar:
  label: mac.changer
---

Change the selected interface mac address.

The change applies to the selected local interface and depends on operating system and driver support. Stopping the module restores the original address. Check the [network inventory](/modules/ethernet/) for older entries that may still refer to the previous identity.

## Commands

### `mac.changer on`

Start the mac changer module.

### `mac.changer off`

Stop the mac changer module and restore the original mac address.

## Parameters

| Parameter             | Default            | Description                                 |
| --------------------- | ------------------ | ------------------------------------------- |
| `mac.changer.address` | `<random mac>`     | Hardware address to apply to the interface. |
| `mac.changer.iface`   | `<interface name>` | Name of the interface to use.               |
