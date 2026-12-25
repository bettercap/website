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

Bettercap reads the neighbor table that the operating system already maintains locally. It does not send extra network probes for this basic discovery view.

A host appears in the list after the operating system learns about it. The system table can remain empty on a quiet or newly connected network.

It can also keep stale neighbor entries cached for a short time. The module refreshes its local endpoint list as the system table changes.

This makes it a good first view of local IPv4 neighbors. The module records the fields that matter for later steps.

These include the IP address, the MAC address and the last seen time. Later discovery scans can add hostname, vendor and open port metadata fields.

The basic ARP view stays simple. Other bettercap modules build on top of it.

A host can exist in the list before it has any metadata. Metadata arrives later when another discovery feature identifies the host.

This view focuses on IPv4 neighbors only. A device that never talks to the host may stay hidden from this view.

A device on a different subnet may also stay hidden from passive discovery. Active discovery can find hosts that the passive table misses.

Use the comparison link above to choose the right method.

## How discovery works

Discovery runs as a bettercap module with simple on and off commands. When the module is on, it checks the system table at regular intervals.

It compares the result with the endpoints it already knows. New table entries become new endpoint objects inside the active session.

Entries that disappear can age out based on their last seen time. The session keeps the endpoint history it has already collected locally.

Turning the module on again does not erase that history. Use the clear command when you want a fresh list.

The module does not need a special packet capture mode or driver. It works through the normal network interface selected for the session.

That makes it a low impact starting point for local network inventory. It still depends on the host operating system and neighbor cache.

The operating system must populate and refresh its ARP table. Normal traffic between the host and its gateway usually starts that process.

Broadcast traffic from other hosts can add more entries over time. The session shares the same endpoint objects across several active features.

Spoofing, sniffing and the API can all read the list. This shared state is useful for automation.

It also means a clear command affects every consumer of that state. Check active consumers before clearing the list.

## Reading the host list

The show command prints the cached endpoints in a readable table. Each table row represents one endpoint known to the current session.

The default display order sorts by IP address in ascending order. Use the optional address argument to focus on one or more endpoints.

The command accepts both IP addresses and MAC addresses. The metadata form adds details collected by other active modules.

Those details can include mDNS records, UPnP data and open TCP ports. A plain table row does not prove that a service still exists today.

It only shows what the current session has learned so far. The sort setting accepts five distinct endpoint fields for ordering.

You can sort by IP, MAC, last seen time, sent bytes or received bytes. The sort direction can be either ascending or descending.

The default sort order stays on IP ascending. Sorting by last seen time is useful during active discovery work.

The most recently active hosts appear first when descending sort is used. Sorting by traffic volume helps spot the busiest network endpoints.

The limit setting keeps long endpoint tables short on screen. A limit value of zero means that no row limit applies.

These display options only change the visible table rows. They do not remove any endpoint data from the session cache.

The include and exclude filters both use regular expressions. The include filter keeps table rows with at least one matching field.

The exclude filter hides table rows that match its regular expression. The exclude pattern wins when both filters match the same row.

The pattern can match a MAC, an IP, a hostname or a vendor. For example, a pattern can look for MACs that start with a known prefix.

Another pattern can look for a vendor name containing a useful word. Start with a broad filter pattern and narrow it down as needed.

Remember that regular expression symbols carry special matching meaning. Escape those symbols when you want a literal text match.

## Practical notes

Start with a short session on a quiet network. Run discovery and inspect the raw table first.

Then apply sorting and filters. This makes it clear which entries come from the system.

It also shows which entries arrive from other modules. A host list is a snapshot of knowledge, so compare it over time.

Repeat the show command later and look for changes. Track the last seen field when activity matters.

A device can stay cached after it leaves the network. That does not mean it is still reachable.

Probe or scan the address before treating it as live. The host list matters for later modules.

Spoofers can select targets by IP or MAC. The REST API exposes the same inventory.

Graph exports can use the same endpoint data. A clean and accurate list makes those features easier to use.

Clear the list when switching networks. Names from one network should not carry into another context.

Clear it also after changing filters in a script. This avoids confusing old rows with new results.

## Common failure modes

An empty list usually means the system ARP table is empty. It can also mean the interface is not on the expected LAN.

Check the interface selected for the session. Confirm that the host can reach its gateway.

Then run discovery again. A filter with a bad pattern can hide every row.

Clear the filter or test it against a known value. A limit of zero disables the limit.

A small positive limit can make a busy list look incomplete. A missing device can simply be quiet.

Passive discovery depends on normal neighbor learning. Devices that do not communicate with this host may never appear.

Use active discovery when you need a broader view. Remember that active methods send traffic.

A stale device can also remain in the list for a short time. Trust the last seen value over the row's presence.

Cross check with a direct probe when the answer matters. Rapid changes can make snapshots differ between reads.

A host may appear in one request and vanish in the next. Treat the list as useful evidence, not a perfect record.

Keep the session interface stable while comparing results. Changing the interface changes both the cache and the system table.

Stop the module before switching to a different network.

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
