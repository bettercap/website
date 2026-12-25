---
title: TCP SYN scan results (syn.scan)
description: Understand the meaning and limits of TCP port observations in the Bettercap host list and how they relate to network inventory.
sidebar:
  label: syn.scan
  order: 5
---

The Bettercap **syn.scan** module reports observed TCP port states during an authorized assessment. An open TCP port alone says very little about application health or security posture.

Open ports populate the `tcp-ports` metadata field for matching network endpoints. View these results with [net.show](/modules/ethernet/netrecon/#netshow) when the [net.show.meta](/modules/ethernet/netrecon/#parameters) parameter is `true`.

A TCP port observation reflects a response at one specific point in time. It does not identify a service version or prove that a service is safe.

Compare observed changes with the approved [network inventory](/modules/ethernet/) from the same network. Record the scan scope and timestamp before you make any operational decision.

## How port scanning works

The syn.scan module sends TCP connection probes across a selected range of network addresses. Each probe targets a port within the configured start and end port range.

The module records which ports answer during the active scanning session. Results appear as the tcp-ports metadata field on each discovered endpoint.

This collected metadata joins the other endpoint details gathered by the session. Review the metadata together with host identity and discovery evidence.

## Addressing and port ranges

The syn.scan command accepts an IP address range and a starting port number. The ending port parameter is optional within the documented command syntax.

When the ending port value is omitted, the scan covers the single start port. The command examples demonstrate three distinct address range formats.

A single IP address targets one individual host within the selected network. A hyphenated address range covers several consecutive addresses on the subnet.

A CIDR network notation covers the entire subnet address range. A scanning operation can inspect many network addresses and many ports simultaneously.

The total scanning work grows with both the address count and the port count. Choose narrow ranges when you need fast feedback from the scan.

Choose wider ranges when you need a broad inventory of open ports. Use the stop command to end a running scan without waiting for completion.

Use the progress command to inspect how far the current scan has reached.

## Progress reporting

Progress reporting follows the configured period interval defined in the parameter table. The period value is measured in seconds between progress reports.

A value of one reports scanning progress every single second. Set the period to match the expected duration of the scan.

Faster reporting intervals help during long running scanning jobs. Slower reporting intervals keep the session output calm during short jobs.

## Reading scan results

Scan results describe observed TCP port states from a single scan run. An open port means the target host answered at that specific moment.

The result does not name the service or software behind that port. It also does not prove that the service is safe to use.

Treat every port observation as a clue rather than a complete profile. Open ports live in the tcp-ports metadata field of each endpoint.

They are not visible in the default host table without metadata. Enable metadata output with the net.show.meta parameter before viewing rows.

Then run net.show to see the collected endpoint fields. The same metadata may include hostname, vendor and mDNS data.

Combine these fields when you build a current network inventory. Compare scan results with the approved network inventory for the same period.

A new open port can mark a meaningful change in exposure. A missing port can mark a closed service or a filtered path.

Check the target state directly before you draw any firm conclusion. Repeat the scan when the result looks surprising or incomplete.

## Practical notes

Start with a small port range against one individual host. Confirm that the scan records the expected open ports correctly.

Then widen the address set and the port set gradually. Keep notes of each range and the time of the run.

Scan results depend on the network path at that specific time. A later scan can show a different picture of the host.

Use the progress command during long running scan operations. Watch the reported period when the job lasts several minutes.

Choose a progress period that gives useful operational updates. Stop the scan when you have enough evidence for now.

Check the endpoint table after the scan finishes completely. The metadata should show the ports that answered during the run.

Keep the address syntax simple in your own documentation. Record whether you used a single address or a range.

Record the start and end ports together with the command. This makes a scan result easy to reproduce later.

A range without its ports is hard to interpret later. The module needs a valid path to the target addresses.

A local scan stays close to the expected path. A routed scan can hit other network controls and filters.

Compare results from the same path before you call out a change. Results from different paths may not match because of filtering.

## Common failure modes

A scan can return fewer ports than expected due to filtering. A host firewall can drop probes quietly without any visible error.

A port can stay closed during the exact scan window. The service can start after the scan finishes its run.

Check the host directly before you trust a negative result. A wide scan can take much longer than a small targeted one.

Reduce the port range when scan time matters most. Reduce the address range when you only need one host.

Use stop to cancel the current scan when needed. Check the endpoint metadata before you start a new scan.

A progress value can look stuck during a large scan. Progress updates depend on the configured reporting period interval.

Wait for the next reporting period before you worry. Use the progress command for an immediate status reading.

Stop the scan if the target address range is wrong. The metadata field may be missing on old recorded sessions.

Check the net.show.meta setting before you inspect a row. Reload the view after you enable metadata output.

Confirm that the module is running during the active scan. A stopped scan leaves the collected results in place.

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
