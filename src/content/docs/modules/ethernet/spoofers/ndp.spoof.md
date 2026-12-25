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

## How NDP works

IPv6 hosts use Neighbor Discovery to find local neighbors and routers. Bettercap’s **ndp.spoof** module models false replies in that process.

The module sends two main message types: neighbor advertisements and router advertisements.

A neighbor advertisement describes a local address binding. It links a local IPv6 address to a link layer address.

A router advertisement carries router and prefix data. Hosts use that data when they build their local route state.

These two messages serve different roles. Check which message changed when you diagnose a connectivity fault.

## Neighbor advertisements

The `ndp.spoof.neighbour` value selects the IPv6 address to spoof. Its default value is `fe80::1`.

When that value is set, the module sends neighbor advertisements. Those replies describe a local address binding.

Clear `ndp.spoof.neighbour` to disable neighbor advertisements. With the field empty, no neighbor advertisements are sent.

The neighbor advertisement and router advertisement settings are separate. You can turn off one message type and keep the other.

The targets setting limits which IPv6 victims receive messages. Use a comma separated list of IPv6 addresses.

When no targets are listed, check the module output before you expect directed traffic. The target list controls who the module addresses.

## Router advertisements

The `ndp.spoof.prefix` value sets the prefix used in router advertisements. Its default value is `d00d::`.

Clear `ndp.spoof.prefix` to disable router advertisements. An empty prefix stops that message type.

The `ndp.spoof.prefix.length` value sets the prefix length. Its default value is `64`.

The `ndp.spoof.router_lifetime` value sets the router lifetime in seconds. The default value is `10` seconds.

A router advertisement carries router and prefix information. Hosts may update their route state from valid advertisements.

Check unexpected router advertisements against the approved router list. A new advertisement can explain a routing change.

## Ban mode

The `ndp.ban on` command starts the spoofer in ban mode. In this mode, connectivity for the target hosts will not work.

Use `ndp.spoof on` for the normal spoofing mode. Use `ndp.ban on` when you need the ban behavior.

The `ndp.spoof off` and `ndp.ban off` commands stop the spoofer. Both commands stop the same module.

## Checking state

Read the module output when it starts. It shows which message types are on.

A value of `fe80::1` keeps neighbor advertisements on. An empty value turns them off.

A value of `d00d::` keeps router advertisements on. An empty value turns them off.

Check the target list before a run. It limits which hosts get each message.

Use a short list when you test one host. Add more hosts only when the test needs them.

The default router lifetime is 10 seconds. Change it only when the test needs a different value.

The default prefix length is 64. Keep it unless the test needs a different prefix size.

Keep a note of each message type you turn on. It makes later output easier to compare.

This module sends NDP messages and does not capture traffic. Use a sniffer module when you need packet logs.

Stop the module when the test ends. Then check that host state returns to normal.

## How NDP differs from related tools

ARP handles IPv4 address mapping on the local link. NDP handles IPv6 neighbor and router discovery.

DHCPv6 supplies configuration to IPv6 clients. NDP advertises local neighbors and routers.

The [spoofer comparison](/modules/ethernet/spoofers/introduction/#available-spoofing-modules) lists both tools. Use it to pick the protocol that matches your test.

A changed IPv6 route can come from more than one source. Compare NDP and DHCPv6 observations before you assign a cause.

## Practical notes

Start the module after you review its message settings. Check the neighbour, prefix, lifetime, and target values.

Leave a message type enabled only when you need it. Clearing the address or prefix turns that message type off.

Use a target list when the test covers specific hosts. Leave the list empty only when the page note allows it.

Record the router lifetime and prefix settings before a run. They help explain host route changes after the run.

Review the [How Tos](/how-to/network/ipv6-ndp-dhcpv6-spoofing/) for a complete IPv6 example. Check the ARP How To for the IPv4 comparison.

## Common failure modes

No neighbor advertisement may appear when the address is empty. Check `ndp.spoof.neighbour` before you expect that message.

No router advertisement may appear when the prefix is empty. Check `ndp.spoof.prefix` before you expect that message.

A target list can exclude the host you expect to reach. Compare each entry with the actual IPv6 victim address.

A short router lifetime can make route state expire quickly. Check the lifetime value before you compare results.

A host may still use a cached route after a change. Confirm state from more than one observation point.

A changed route is not proof of spoofing. Check planned failovers and approved routers first.

## Simple checks

Check the module state before you test a host. The output shows which message types are active.

Use one host in the target list at first. A single target is easier to observe and compare.

Record the router lifetime and prefix length. Those settings affect how long host state remains.

After the test, stop the module and check host routes. Confirm that the route returns to the expected state.

Read the How To for the full IPv6 workflow. It shows NDP and DHCPv6 spoofing together.

## Related views

Read the [spoofer introduction](/modules/ethernet/spoofers/introduction/) for protocol roles. It compares ARP, NDP, DNS, and DHCPv6 behavior.

Read [DHCPv6 spoofing](/modules/ethernet/spoofers/dhcp6spoof/) for IPv6 server behavior. It covers resolver and configuration changes on IPv6 networks.

The [network inventory](/modules/ethernet/) shows discovered hosts. Use it to compare local state with expected network records.
