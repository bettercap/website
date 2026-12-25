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

**Resolver change or record change?** If the resolver address changed, review how the client received its settings.

If the resolver stayed the same, compare answers for the same name and record type.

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

## How the spoofing forms differ

Bettercap covers four spoofing forms: ARP, DNS, NDP, and DHCPv6. Each form changes a different part of host network settings.

ARP maps local IPv4 addresses to link addresses. DNS returns records that map names to addresses.

NDP handles IPv6 neighbor and router discovery. DHCPv6 can supply resolver addresses and other settings.

A test can focus on one form at a time. Pick the form that matches the setting under review.

The available modules table links each form to its module. Use it to move from an observation to a tool.

## Reading the observation table

Each row pairs an observation with a protocol and a routine explanation. It also lists an independent check for that observation.

Start with the observed change, not with a suspected tool. The change points to the protocol that may be involved.

Check the routine explanation before you treat the change as malicious. Planned failovers and network updates can look similar.

The table lists a changed IPv4 gateway hardware address as an ARP observation. A standby router takeover is one routine cause.

A new IPv6 default router is an NDP observation. Network renumbering is one routine cause in that row.

A changed DNS server is a DHCPv6 or router advertisement observation. A network profile change is one routine cause.

A name that resolves to a different address is a DNS observation. Cache expiry or regional answers can explain it.

Each row includes an independent check. Use that check before you decide what caused the change.

## Resolver change or record change

The page separates a resolver address change from a record answer change. Resolver settings tell the host where to send DNS queries.

Record answers tell the host which address belongs to a name. These two changes have different causes and checks.

If the resolver address changed, review how the client received its settings. DHCPv6 and router advertisements are both sources.

If the resolver stayed the same, compare answers for the same name. Keep the record type the same during that comparison.

A changed record can come from a cache or a regional answer. Compare the answer details before you pick a cause.

A changed resolver can come from a network profile or a configuration update. Check both settings sources against network policy.

## DNSSEC and discovery controls

DNSSEC authenticates signed DNS data when validation succeeds. It does not hide query contents unless transport encryption is present.

So DNSSEC can prove that signed data is authentic. It cannot prevent observers from seeing the query itself.

Router Advertisement Guard covers router advertisements on the local link. It does not cover every Neighbor Discovery message.

Other Neighbor Discovery messages and DHCPv6 replies need separate review. Check the defensive control for each protocol separately.

The available modules table lists controls for ARP, NDP, DNS, and DHCPv6. Use those controls to compare what each module changes.

ARP controls include switch bindings and dynamic ARP inspection. NDP controls include router inventory and RA Guard.

DNS controls include trusted resolvers and DNSSEC validation. DHCPv6 controls include trusted server ports and DHCPv6-Shield.

## Comparing modules and events

The [available spoofing modules](/modules/ethernet/spoofers/introduction/#available-spoofing-modules) table pairs each module with a control. Read the table by protocol, not by tool order.

The [LAN inventory](/modules/ethernet/) shows current host state. [Session events](/modules/core/eventsstream/) show activity observed during the test.

Comparing both views helps explain a change over time. Repeat an observation before you assign a cause to it.

A single sample can come from a cache or a brief fault. Use the independent check from the table to confirm the result.

## Practical notes

Start with the setting that changed on the client. Use the observation table to narrow the protocol.

Check the routine explanation for that row. A failover or renumbering can produce the same symptom.

Use the independent check before you change any tool setting. It gives a second view of the same event.

Review resolver settings first when name resolution fails. The resolver address differs from the record answer.

Check DHCPv6 and router advertisement sources for resolver changes. Compare both with the expected network policy.

Check the record type, time to live, and DNS view for answer changes. Those details separate a cache issue from a new answer.

Use a test plan that lists one protocol at a time. This keeps the observation tied to one setting.

Record the settings before and after the test. Those values make later comparison easier and more accurate.

## Common failure modes

A new observation may look like spoofing but have a normal cause. Check planned changes and failover logs first.

A resolver change may appear without any record change. Review the settings source before you suspect record spoofing.

A record change may appear without any resolver change. Compare repeated answers before you suspect the resolver path.

An encrypted connection may hide packet contents from a passive view. Seeing traffic does not prove that contents are readable.

A missing DHCPv6 reply does not prove that no server exists. Check the server port and the reply path.

A local cache can hide a new answer for some time. Wait for the TTL to expire before you compare again.

A single sample cannot separate cache, routing, and spoofing effects. Repeat the check and compare all the details.

## Quick checks

Check the host route before you change any module settings. The route shows the current gateway choice.

Check the neighbor table for IPv6 and IPv4 entries. Compare the entries with the expected network records.

Use a short test window for each observation. A short window reduces noise from unrelated traffic.

Keep one variable fixed during a comparison. Change only the module or setting under review.

Write down the answer address and resolver address. Those two values often separate the fault source.

Check the time to live on a DNS answer. A low value can make repeated answers change quickly.

Use a signed zone to test DNSSEC validation. Unsigned zones do not provide the same proof.

Do not rely on a single packet capture alone. Compare the capture with host state and logs.

A quiet link can hide a host that does not reply. Use active discovery when local coverage matters.

Stop test modules when the work ends. Then confirm that host settings return to normal.

Use the same check twice before you report a change. The second check filters out one time events.

Check both settings sources for IPv6 clients. DHCPv6 and router advertisements can both supply resolver settings.

Keep the test scope small at first. One host and one protocol are easier to trace.

Look at the observation time for each entry. A stale record can look like a new change.

Review the defensive control for the protocol you test. It gives a second way to spot a real change.

## Related pages

Read the [ARP spoofing](/modules/ethernet/spoofers/arpspoof/) page for IPv4 gateway tests. Read the [NDP spoofing](/modules/ethernet/spoofers/ndpspoof/) page for IPv6 neighbor tests.

Read the [DNS spoofing](/modules/ethernet/spoofers/dnsspoof/) page for name answer tests. Read the [DHCPv6 spoofing](/modules/ethernet/spoofers/dhcp6spoof/) page for IPv6 server tests.

Each module page lists its commands, parameters, and examples. Use those pages for exact settings after you pick the protocol.
