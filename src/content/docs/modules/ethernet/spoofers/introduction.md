---
title: ARP, DNS, NDP and DHCPv6 spoofing explained
description: Compare IPv4, IPv6 and DNS spoofing in Bettercap. Learn which network settings can change, what defenders can observe and which controls help.
sidebar:
  label: Introduction
  order: 1
---

Bettercap covers four forms of network spoofing in authorized security tests. Each affects a different part of a host’s network settings.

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

## Available spoofing modules

| Protocol | What to investigate | Defensive control |
| --- | --- | --- |
| [ARP spoofing](/modules/ethernet/spoofers/arpspoof/) | An IPv4 gateway suddenly maps to a different MAC address | Review switch bindings and dynamic ARP inspection |
| [NDP spoofing](/modules/ethernet/spoofers/ndpspoof/) | Unexpected IPv6 neighbors or default routers | Review router inventory and [RA Guard](https://www.rfc-editor.org/rfc/rfc6105.html) for router advertisements |
| [DNS spoofing](/modules/ethernet/spoofers/dnsspoof/) | Resolver answers disagree with authorized records | Use trusted resolvers and [DNSSEC validation](https://www.rfc-editor.org/rfc/rfc4033.html) for signed zones |
| [DHCPv6 spoofing](/modules/ethernet/spoofers/dhcp6spoof/) | New DHCPv6 servers or unapproved DNS configuration | Audit trusted server ports and [DHCPv6-Shield](https://www.rfc-editor.org/rfc/rfc7610.html) |

Compare [LAN inventory](/modules/ethernet/) with [session events](/modules/core/eventsstream/) over time. One inconsistent observation alone cannot establish the cause.
