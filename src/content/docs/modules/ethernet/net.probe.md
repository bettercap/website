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

## How active discovery works

The **net.probe** module finds devices by sending probe packets. It does not wait for hosts to speak first.

Each probe type targets a different local discovery service. A reply from a service adds that host to the local view.

The module sends probes from the local machine. It keeps sending them while the module remains active.

Use `net.probe on` to start the active prober. Use `net.probe off` to stop further probe traffic.

Stopping the prober stops new probe packets on the link. Hosts found earlier may remain in the host list.

## Choosing probe types

Four discovery probe types are enabled by default. Each type maps to a clear setting in the parameters table.

`net.probe.mdns` controls multicast DNS discovery probes. `net.probe.nbns` controls NetBIOS name service discovery probes.

The `net.probe.upnp` setting controls discovery probes for UPnP services. The `net.probe.wsd` setting controls probes for Web Services Discovery.

Keep a probe type at `true` when that service exists on the link. Set it to `false` to stop sending that specific probe type.

Turning off unused probe types reduces extra local traffic. It also prevents replies from services you do not need.

One network may block one protocol and allow another. Enable several probe types to improve discovery coverage.

## Throttling probe traffic

The `net.probe.throttle` setting is expressed in milliseconds. It controls the delay between probe packets on the link.

The default value is `10` milliseconds. A value of `0` or less turns throttling off completely.

Active discovery generates real traffic on the local network. A larger gap makes that probe traffic slower and lighter.

A smaller gap sends discovery probes more often. That can find hosts faster but adds more link load.

Choose a throttle value that fits the local link. Busy networks may need a larger value to stay stable.

## Reading results

The [host list](/modules/ethernet/netrecon/) shows neighbors known to the local system. It reflects data collected from more than one source.

The probe module adds hosts by sending active discovery packets. Passive tools add hosts from traffic they already see.

A missing response does not prove that a device is offline. A device may ignore a probe or block its reply port.

Check other local sources before you mark a host absent. Compare the host list with the system address table.

The [network inventory](/modules/ethernet/) keeps host and service records apart. A host can exist without any known open service.

Use both the host list and inventory views during review. They answer different questions about the same local device.

## Active and passive discovery

Active discovery sends probes and waits for protocol replies. It can find hosts that have not sent any traffic yet.

Passive discovery reads traffic that is already on the link. It does not create new probe traffic on the network.

The two discovery methods work well together. A host may answer one method and stay quiet on the other.

Passive discovery can miss hosts that remain completely silent. Active discovery can miss hosts that block probe ports.

Use whichever method fits the current task. Combine both methods when the local view needs more detail.

## Practical notes

Start the probe module after you select the right interface. Check enabled probe types before you begin the discovery run.

Watch the host list while the probe module runs. New entries show which local hosts answer the probes.

Give active probes enough time to reach local hosts. One quick burst may not reach every device on the link.

Check the host list again after you stop probing. The final view shows what the completed run discovered.

The How Tos guides cover focused discovery tasks. Those guides show complete commands for common local checks.

If the host list looks empty, verify the interface first. The prober only sees replies on the selected local link.

A host can answer one probe type and ignore the rest. Check each enabled protocol before you change probe settings.

Record the host list before you stop the module. Compare it with the next run to spot local changes.

Use a short throttle test on a small network. Measure reply volume before you lower the delay value.

## Common failure modes

No new hosts may appear on a very quiet link. Confirm the module is on and probe types are true.

A local firewall may drop discovery probe packets. Test several probe types to see which replies still arrive.

A blocked multicast path can hide mDNS discovery replies. A blocked broadcast path can hide other discovery replies.

A very large throttle value can make discovery slow. It adds a long wait between each probe packet.

A missing host in the list is only one clue. Confirm with live traffic or another discovery method first.

The host list can contain stale entries from earlier runs. Review the list source before you trust an old row.

## Related views

Read [net.recon](/modules/ethernet/netrecon/) for passive host discovery details. It reads the system address table and observes live traffic.

Read [net.sniff](/modules/ethernet/netsniff/) for packet capture and analysis. It can show traffic exchanged between probes and local hosts.

The [network inventory](/modules/ethernet/) gives the wider Ethernet view. Use it to compare hosts, services, and local state.
