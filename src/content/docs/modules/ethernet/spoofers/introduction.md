---
title: ARP, DNS, NDP and DHCPv6 spoofing explained
description: Compare IPv4, IPv6 and DNS spoofing in Bettercap. Learn which network settings can change, what defenders can observe and which controls help.
sidebar:
  label: Introduction
  order: 1
---

## How Tos

- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)
- [How to Hack DNS with Spoofing](/how-to/network/dns-spoofing/)
- [How to Hack IPv6 with NDP and DHCPv6 Spoofing](/how-to/network/ipv6-ndp-dhcpv6-spoofing/)
- [How to Cut a Device Off the Internet with ARP](/how-to/network/arp-ban/)

## What is network spoofing?

Network spoofing means presenting false information as genuine. Bettercap covers four forms of spoofing in authorized security tests.

Each affects a different part of a host’s network settings.

## What is a MITM attack?

A man-in-the-middle (MITM) sits between two systems that exchange data. Another name for this role is an on-path attacker.

Seeing a packet does not mean someone can read its encrypted contents. Verifying the identity of each endpoint helps protect the data.

### How it works

Three services help a host reach its destination. A change to any of them can affect the connection.

- Address resolution identifies local neighbors.
- Router discovery helps a host choose a route.
- Name resolution maps a service name to an address.

### Network MITM example

![Network diagram showing an intermediary between a client and its gateway](/img/mitm.jpg)

An unexpected gateway mapping warrants investigation. Check planned failovers and changes to network equipment before treating a change as malicious.

## Which setting changed?

A device can lose access to a service even when its Wi-Fi connection is healthy. Identify the affected setting before attributing the change to spoofing.

| Observation | Protocol and role | A routine explanation | Independent check |
| --- | --- | --- | --- |
| The IPv4 gateway has a different hardware address | [ARP](https://www.rfc-editor.org/rfc/rfc826.html) maps local IPv4 addresses to link addresses | A standby router took over | Compare switch records with the failover log |
| A new IPv6 default router appears | [Neighbor Discovery](https://www.rfc-editor.org/rfc/rfc4861.html) advertises routers and prefixes | A network segment was renumbered | Compare the advertising router with the approved inventory |
| The configured DNS server changes | [DHCPv6](https://www.rfc-editor.org/rfc/rfc3646.html) or a [router advertisement](https://www.rfc-editor.org/rfc/rfc8106.html) can supply resolver addresses | A network profile changed | Compare both configuration sources with the network policy |
| A name resolves to a different address | DNS gives records for a name | A cached record expired or a service uses regional answers | Check the record type, time to live and expected DNS view |

**Resolver change or record change?** If the resolver address changed, review how the client received its settings. If the resolver stayed the same, compare answers for the same name and record type.

DNSSEC authenticates signed DNS data when validation succeeds. It leaves query contents visible unless the transport also provides encryption.

Router Advertisement Guard covers router advertisements. Other Neighbor Discovery messages and DHCPv6 replies need separate review.

## Available spoofing modules

| Protocol | What to investigate | Defensive control |
| --- | --- | --- |
| [ARP spoofing](/modules/ethernet/spoofers/arpspoof/) | An IPv4 gateway suddenly maps to a different MAC address | Review switch bindings and dynamic ARP inspection |
| [NDP spoofing](/modules/ethernet/spoofers/ndpspoof/) | Unexpected IPv6 neighbors or default routers | Review router inventory and [RA Guard](https://www.rfc-editor.org/rfc/rfc6105.html) for router advertisements |
| [DNS spoofing](/modules/ethernet/spoofers/dnsspoof/) | Resolver answers disagree with authorized records | Use trusted resolvers and [DNSSEC validation](https://www.rfc-editor.org/rfc/rfc4033.html) for signed zones |
| [DHCPv6 spoofing](/modules/ethernet/spoofers/dhcp6spoof/) | New DHCPv6 servers or unapproved DNS configuration | Audit trusted server ports and [DHCPv6-Shield](https://www.rfc-editor.org/rfc/rfc7610.html) |

Compare [LAN inventory](/modules/ethernet/) with [session events](/modules/core/eventsstream/) over time. One inconsistent observation alone cannot establish the cause.
