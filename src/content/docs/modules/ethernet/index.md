---
title: IPv4 and IPv6 network analysis
description: Explore Bettercap Ethernet modules for LAN inventory, IP traffic analysis, local services, protocol security and network visualization.
sidebar:
  label: Overview
  order: 0
---

Bettercap organizes information about a local network into a host list, packet observations and session events. Each view answers a different question. A host record describes a device the session has observed. A service announcement describes what a device advertises. Neither guarantees that a service is available.

## Network inventory

| Question | Reference |
| --- | --- |
| Which neighbors does the system already know? | [Passive ARP table monitoring](/modules/ethernet/netrecon/) |
| How does active discovery differ? | [Active host discovery](/modules/ethernet/netprobe/) |
| Which local services do devices advertise? | [mDNS, Bonjour and DNS-SD](/modules/ethernet/zerogod/) |
| What does the port information on a host mean? | [TCP SYN results](/modules/ethernet/synscan/) |
| How are devices related? | [Wi-Fi and LAN graphs](/modules/core/graph/) |

## Traffic and services

[Packet capture](/modules/ethernet/netsniff/) records traffic visible to an interface. The [proxy comparison](/modules/ethernet/proxies/introduction/) covers modules that process traffic between endpoints. The [server directory](/modules/ethernet/servers/introduction/) covers services hosted by Bettercap itself.

For a timeline of changes, use the [event stream](/modules/core/eventsstream/) or the [web interface](/usage/web_ui/).

## Protocol security

IPv4 uses ARP to resolve local addresses. IPv6 uses Neighbor Discovery. A dual-stack host can learn DNS settings separately from its gateway. The [spoofing overview](/modules/ethernet/spoofers/introduction/) compares the protocols, warning signs and defensive controls.

## Device management

See [Wake-on-LAN](/modules/ethernet/wol/) for device power support and [MAC address settings](/modules/utils/macchanger/) for local interface identity. For wireless hardware, check [Wi-Fi compatibility](/project/wifi-compatibility/).
