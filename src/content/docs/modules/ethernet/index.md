---
title: IPv4 and IPv6 network analysis
description: Explore Bettercap Ethernet modules for LAN inventory, IP traffic analysis, local services, protocol security and network visualization.
sidebar:
  label: Overview
  order: 0
---

## How the overview is organized

Bettercap's Ethernet modules cover local network discovery and traffic handling. They work with IPv4 and IPv6 on the same interface.

Groups in this section match common tasks. Each module page documents its own commands and settings.

Use the links here to reach the right reference page. The network inventory group covers host discovery and service details.

The traffic group covers capture, proxies and servers. The protocol and device groups cover address management and hardware.

The pages assume a working interface with local network access. Some modules need elevated privileges for raw packet operations.

Others use ordinary sockets or files. Check the linked module page for its specific needs.

## Discovery and inventory

Passive monitoring reads traffic the interface already sees. The ARP table monitor shows known neighbors without sending probes.

Active discovery sends its own probes to find hosts. That difference affects speed and network noise.

Service discovery asks devices what they advertise. The mDNS and DNS-SD tools reveal local service records.

TCP SYN results show which ports accept connections on a host. Together these views describe hosts and their roles.

Host records can become stale. The list can include devices that have since disconnected.

Check the time of the last event before trusting a record. Pair inventory data with fresh events when accuracy matters.

## Traffic, proxies and servers

Packet capture records traffic visible to the interface. It can show protocols and payloads depending on settings.

Proxies process traffic between endpoints. A configured redirection path is needed before a proxy sees traffic.

Servers run services inside Bettercap itself. The built-in web server is one example.

These servers can host test content or support other modules. Read each server page for its address and port settings.

Choose modules by the role you need. Use discovery to learn about hosts.

Use a proxy to inspect or change traffic in transit. Use a server to provide content from the local host.

## Events and visualization

Modules report activity through the event stream. The event stream shows log entries and new devices.

It feeds the web interface and other tools. Events are a convenient way to follow module activity.

The graph module builds relationships between discovered items. Its nodes and edges come from events.

Visualizing those links helps explain a network layout. Start relevant discovery modules before expecting a full graph.

The web interface offers a live view of events and state. It is useful during interactive work.

For automation, use the REST API or WebSocket. Those interfaces deliver event data to external programs.

## Protocol security

ARP maps IPv4 addresses to hardware addresses on a link. IPv6 uses Neighbor Discovery instead.

Both mapping processes can change during normal network events. Unexpected changes deserve a look against expected configuration.

A host can learn DNS settings separately from its gateway. Router advertisements and DHCPv6 carry such settings.

The spoofing overview compares warning signs and defenses. Use it to understand what each spoofer changes.

## Device management

Wake-on-LAN lets you send a wake frame to a device. The MAC changer module handles local interface identity.

Wireless hardware support depends on the adapter and driver. Check the Wi-Fi compatibility page before planning wireless work.

## Practical notes

Start with passive discovery on an unfamiliar network. Passive tools add little traffic and reveal known neighbors.

Add active probes once the baseline is clear. Note which modules changed the traffic pattern.

Keep the interface choice consistent across modules. Most modules bind to the configured interface by default.

An explicit address helps on multi-homed hosts. Mismatched interfaces produce empty or confusing results.

Record the settings you use for a test. Parameter changes persist in the session.

A short note makes a run easier to repeat. Stop modules when they are no longer needed.

## Common failure modes

Empty results often come from the wrong interface. Confirm the active interface before running discovery.

Check permissions for modules that need raw access. Read the session log for startup errors.

Proxies see no traffic without a redirect path. A spoofer or manual client setting must point traffic at them.

Confirm firewall redirection when it is enabled. Verify the proxy bind address matches the path.

Graphs stay sparse until enough events are collected. Start the related discovery modules first.

Give them time to produce events. Then view the graph or web interface.

Stale inventory entries can mislead a summary. Last event times show when data was fresh.

Clear buffers or restart discovery for a new snapshot. Compare results before and after a refresh.

## Connected devices

Bettercap lists devices it has seen on your local network. The list can include devices that have since disconnected.

A host record describes a device seen on the network. A service announcement tells you what that device offers.

Check the time of the last event before relying on a record.

Read the module page before you enable a tool. It lists the commands, parameters and defaults.

Check the defaults against the plan for your test. Change only the settings you understand.

Use the links on this page to move between related tools. Each group covers one part of the local network.

Start with discovery, then add the module you need. Keep the set of active modules small.

Look at the event stream after each step. It shows what each module found or changed.

Note any event that looks wrong. Stop the module and check its settings.

Check the module defaults before you start a scan. A default target can cover the whole subnet.

Narrow the scope to the hosts you need. Small tests are easier to read and repeat.

Keep notes on the commands you run. Write down each module and its main settings.

That record helps when you repeat the test later. It also shows what changed between runs.

Clean up active modules when a step ends. Some modules keep sending probes in the background.

A stopped module leaves less noise on the link. Check the session for modules you forgot.

## How Tos

- [How to Find Every Device and Open Port on a LAN](/how-to/network/find-devices-and-open-ports/)
- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)
- [How to Intercept HTTPS Traffic](/how-to/network/intercept-https/)
- [How to Host Payloads with a Built-In Web Server](/how-to/network/host-payloads-web-server/)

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

