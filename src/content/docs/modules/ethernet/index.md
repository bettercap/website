---
title: IPv4 and IPv6 network analysis
description: Explore Bettercap Ethernet modules for LAN inventory, IP traffic analysis, local services, protocol security and network visualization.
sidebar:
  label: Overview
  order: 0
---

## How Tos

- [How to Find Every Device and Open Port on a LAN](/how-to/network/find-devices-and-open-ports/)
- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)
- [How to Intercept HTTPS Traffic](/how-to/network/intercept-https/)
- [How to Host Payloads with a Built-In Web Server](/how-to/network/host-payloads-web-server/)

## Connected devices

Bettercap lists devices it has seen on your local network. The list can include devices that have since disconnected.

A host record describes a device seen on the network. A service announcement tells you what that device offers.

Check the time of the last event before relying on a record.

## Network inventory

| Question | Reference |
| --- | --- |
| Which neighbors does the system already know? | [Passive ARP table monitoring](/modules/ethernet/netrecon/) |
| How does active discovery differ? | [Active host discovery](/modules/ethernet/netprobe/) |
| Which local services do devices advertise? | [mDNS, Bonjour and DNS-SD](/modules/ethernet/zerogod/) |
| What does the port information on a host mean? | [TCP SYN results](/modules/ethernet/synscan/) |
| How are devices related? | [Wi-Fi and LAN graphs](/modules/core/graph/) |

## Traffic and services

[Packet capture](/modules/ethernet/netsniff/) records traffic visible to an interface.

- [Proxies](/modules/ethernet/proxies/introduction/) process traffic between endpoints.
- [Servers](/modules/ethernet/servers/introduction/) host services in Bettercap itself.

For a timeline of changes, use the [event stream](/modules/core/eventsstream/) or the [web interface](/usage/web_ui/).

## Protocol security

IPv4 uses ARP to resolve local addresses. IPv6 uses Neighbor Discovery.

A host can learn its DNS settings separately from its gateway. The [spoofing overview](/modules/ethernet/spoofers/introduction/) compares warning signs and defenses for each protocol.

## Device management

See [Wake-on-LAN](/modules/ethernet/wol/) for device power support and [MAC address settings](/modules/utils/macchanger/) for local interface identity. For wireless hardware, check [Wi-Fi compatibility](/project/wifi-compatibility/).
