---
title: TCP SYN scan results (syn.scan)
description: Understand the meaning and limits of TCP port observations in the Bettercap host list and how they relate to network inventory.
sidebar:
  label: syn.scan
  order: 5
---

The Bettercap **syn.scan** module reports observed TCP port states in an authorized assessment. An open port alone says little about application health or security.

Open ports populate the `tcp-ports` meta field of endpoints.

View them with [net.show](/modules/ethernet/netrecon/#netshow) when [net.show.meta](/modules/ethernet/netrecon/#parameters) is `true`.

A TCP port observation reflects a response at a point in time. It does not identify a service version or prove that a service is safe.

Compare changes with the approved [network inventory](/modules/ethernet/).

## How Tos

- [How to Find Every Device and Open Port on a LAN](/how-to/network/find-devices-and-open-ports/)

## Commands

### `syn.scan IP-RANGE START-PORT END-PORT?`

Perform a syn port scanning against an IP address within the provided ports range.

### `syn.scan stop`

Stop the current syn scanning session.

### `syn.scan.progress`

Print progress of the current syn scanning session.

## Parameters

| Parameter                      | Default | Description                                            |
| ------------------------------ | ------- | ------------------------------------------------------ |
| `syn.scan.show-progress-every` | `1`     | Period in seconds for the scanning progress reporting. |

## Examples

Scan a single ip for ports `1` to `1000`:

```bash
syn.scan 192.168.1.3 1 1000
```

Scan several addresses for port `22`:

```bash
syn.scan 192.168.1.1-50 22
```

Scan the entire subnet for ports `1` to `10000`:

```bash
syn.scan 192.168.1.0/24 1 10000
```
