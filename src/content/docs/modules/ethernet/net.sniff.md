---
title: Packet filtering (net.sniff, net.fuzz)
description: Read the Bettercap packet analysis reference for capture formats, BPF filters and regular expressions. Understand the scope of each module.
sidebar:
  label: net.sniff - net.fuzz
  order: 4
---

Bettercap’s **net.sniff** module supports packet analysis, while **net.fuzz** covers protocol testing. Packet captures can contain sensitive personal data.

Filters support [BPF syntax](https://www.tcpdump.org/manpages/pcap-filter.7.html) and regular expressions.

It can also **dissect major protocols** to harvest credentials.

## How Tos

- [How to Sniff Network Traffic into Wireshark](/how-to/network/sniff-traffic-wireshark/)
- [How to Sniff Passwords and Hashes on a Network](/how-to/network/sniff-passwords-and-hashes/)
- [How to Fuzz Network Protocols](/how-to/network/fuzz-network-protocols/)

## Packet observation and protocol testing

| Module | Scope |
| --- | --- |
| `net.sniff` | Read live traffic or a PCAP file and export packet captures |
| `net.fuzz` | Active protocol tests in an isolated lab |

Captures can contain private information. Limit collection and retention to the approved scope.

See [network analysis](/modules/ethernet/) for related views.

## Commands

### `net.sniff on`

Start the **packet sniffer**.

### `net.sniff off`

Stop the **packet sniffer**.

### `net.sniff stats`

Print sniffer session configuration and statistics.

### `net.fuzz on`

Enable **fuzzing** for sniffed packets containing specified layers.

### `net.fuzz off`

Disable **fuzzing**.

## Parameters

| Parameter             | Default   | Description                                                                                                                                                           |
| --------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `net.fuzz.layers`     | `Payload` | Comma separated [types of layer](https://github.com/google/gopacket/blob/master/layers/layertypes.go#L13) to fuzz.                                                    |
| `net.fuzz.rate`       | `1.0`     | Rate in the [0.0,1.0] interval of packets to fuzz.                                                                                                                    |
| `net.fuzz.ratio`      | `0.4`     | Rate in the [0.0,1.0] interval of bytes to fuzz for each packet.                                                                                                      |
| `net.fuzz.silent`     | `false`   | If true it will not report fuzzed packets.                                                                                                                            |
| `net.sniff.filter`    | `not arp` | BPF filter for the sniffer.                                                                                                                                           |
| `net.sniff.interface` |           | Interface to sniff on.                                                                                                                                                |
| `net.sniff.local`     | `false`   | If true it will consider packets from/to this computer, otherwise it will skip them.                                                                                  |
| `net.sniff.output`    |           | If set, the sniffer will write captured packets to this pcap file.                                                                                                    |
| `net.sniff.regexp`    |           | If set, only packets with a payload matching this regular expression will be considered.                                                                              |
| `net.sniff.source`    |           | If set, the sniffer will read from this pcap file instead of the current interface.                                                                                   |
| `net.sniff.verbose`   | `false`   | If true, every captured and parsed packet will be sent to the events.stream for displaying, otherwise only the ones parsed at the application layer (sni, http, etc). |

## How sniffing works

The **net.sniff** module reads packets from one network interface. It can also read a saved PCAP file instead.

The `net.sniff on` command starts this capture. The `net.sniff off` command stops it.

The `net.sniff stats` command shows current settings and counters. Use it to confirm the active filter.

It also helps verify the source and output paths. Read these values before you trust a capture.

By default the filter is `not arp`. That setting hides local address resolution frames.

Set another BPF filter when you need those frames. The filter syntax follows standard packet capture rules.

The module checks each packet against the BPF filter first. A regexp filter can then inspect the packet payload.

Only payload matches pass that second check. A missing match removes the packet from view.

## Choosing capture settings

Use `net.sniff.interface` to pick a specific interface. Leave it empty to use the default interface.

The local flag controls traffic from this computer. With `net.sniff.local` set to `false`, local packets are skipped.

Set it to `true` to include packets sent or received here. This setting matters when testing tools on your own host.

Set `net.sniff.source` to read from a PCAP file. The module then ignores the live interface.

This is useful for repeatable offline review. You can replay the same capture many times.

Set `net.sniff.output` to write captured packets to a file. The file uses the PCAP format.

Stop sniffing before you copy or archive that file. This helps avoid a partial or open capture.

The verbose flag changes how much output appears. At `false`, only parsed application layer events are shown.

At `true`, every captured and parsed packet goes to the event stream. That produces more detail but also more noise.

The regexp setting limits which packets are considered. It matches against the packet payload.

Leave it empty to keep all filtered packets. Use a simple pattern to avoid unexpected drops.

## Filters and output

BPF filters use the syntax from standard packet capture tools. They can select hosts, ports, and protocols.

The default `not arp` filter keeps ARP frames out of the stream. This reduces noise on busy local networks.

A regular expression works at a different level. It looks inside the payload of a packet.

Use it when you need to match a text pattern. Combine it with a BPF filter to narrow results.

The event stream shows parsed details for supported protocols. This includes fields such as SNI and HTTP data.

Those parsed records help you follow a session. They also make output easier to read than raw hex.

Remember that captures can hold personal data. Keep saved files within the approved scope.

Limit both collection time and retention. Delete old captures when they are no longer needed.

## Fuzzing traffic

The **net.fuzz** module changes packets that pass the sniff filter. It does not create traffic by itself.

It works on packets that the sniffer observes. Enable the sniffer before you expect fuzzing to act.

Use `net.fuzz.layers` to choose which layers to alter. The default value is `Payload`.

You can name several layer types in a comma separated list. Layer names come from the linked gopacket type list.

The `net.fuzz.rate` value sets the share of packets to fuzz. It accepts values from `0.0` to `1.0`.

The default is `1.0`, so every packet can be changed. Lower values leave some packets untouched.

The `net.fuzz.ratio` value sets the share of bytes to change. It also accepts values from `0.0` to `1.0`.

Its default is `0.4`. That changes part of the payload in each selected packet.

Fuzzed packets are sent again on the network. The `net.fuzz.silent` option controls reporting.

When true, the module does not report fuzzed packets. Set it to `false` when you need visible feedback.

Set `net.sniff.verbose` to `true` when testing fuzzing. Then the event stream shows full packet details.

This makes it easier to see what changed. It also confirms the selected filter and layers.

## Practical notes

Use the `local-sniffer.cap` caplet as a starting point for local capture. It clears events first.

It then sets verbose to false and local to true. That setup captures traffic on the local machine.

The caplet contains a commented filter line. Uncomment it to skip ARP and DNS traffic.

That filter is useful when those protocols create noise. Keep the default if you need those frames.

The mDNS fuzzing example targets multicast DNS on one address. It sets the rate to `0.9` and the ratio to `0.4`.

It also turns verbose reporting on and silent reporting off. That combination shows each packet that gets changed.

The Wi-Fi example fuzzes specific 802.11 layers. It sets the rate to `1.0` and the ratio to `0.7`.

It lists `Dot11InformationElement` and `Dot11Data` as target layers. Change those names only when you know the frame type.

## Common failure modes

An empty capture often points to the wrong interface. Check `net.sniff.interface` before changing anything else.

You can list interfaces to find the active one. Pick the interface that carries the traffic you expect.

A filter can exclude expected traffic. Test with a broad filter first.

Then narrow it once packets appear. This avoids blaming the module for a strict filter.

The local flag can hide traffic you expect to see. Local packets are skipped when `net.sniff.local` is false.

Set it to true for host traffic. Check this first when local tests show nothing.

A payload regexp can drop packets without any match. Some protocols carry binary headers.

Those packets may not match text patterns. Start with no regexp, then add it slowly.

A saved PCAP source can be unreadable or empty. Confirm the path and file before starting the module.

Stop other capture tools that hold the same file. A locked or incomplete file can break the replay.

## Capture workflow

Before capture starts, identify whether the task needs live packets or a stored PCAP file. Choose `net.sniff.source` for stored data and leave it empty for live traffic.

Select the interface that carries the traffic of interest. A wrong interface produces an empty stream even with a broad filter.

Set a BPF filter to match the relevant addresses or protocols. Keep the filter simple first, then refine it after packets appear.

Add `net.sniff.regexp` only when payload matching is required. A pattern that matches too little can hide useful application records.

Decide whether `net.sniff.verbose` should show every packet. Verbose output includes parsed and unparsed packets in the event stream.

Set `net.sniff.output` when the capture must be saved for later review. A PCAP file keeps raw packets separate from parsed event records.

For fuzzing tests, choose target layers before changing rates. The layer list narrows which packet fields the module can alter.

A fuzz rate of one modifies every matching packet. Lower rates make the behavior easier to compare between runs.

A fuzz ratio controls how much of each selected packet changes. Keep the ratio modest until the target tolerates malformed payloads.

Use `net.sniff stats` during the run to review counters and settings. Compare those values with the expected filter and interface.

Parsed application records help identify protocols even when payload details are truncated. Use those records to orient a review before inspecting raw bytes.

A verbose capture includes packet structure that application records may omit. That extra detail increases output volume during a busy session.

The regexp filter evaluates payload content after the BPF filter passes a packet. Combining both checks reduces noise without changing capture behavior.

When reading a stored capture, confirm the source path before enabling the module. The interface setting is ignored while `net.sniff.source` supplies input.

Keep capture output files separate for each test run. Distinct names prevent accidental comparison of unrelated packet datasets.

Review filter expressions when captured protocols differ from expectations. A narrow BPF expression can exclude frames before analysis starts.

## Related views

The module works with the rest of the Ethernet tools. See the [network analysis](/modules/ethernet/) overview for those views.

The How Tos section links to focused capture guides. Use them for step by step examples with full commands.

Read [net.probe](/modules/ethernet/netprobe/) for active host discovery. Read [net.recon](/modules/ethernet/netrecon/) for passive host tracking.

These modules help place observed traffic in context. A capture makes more sense when you know the host list.

## Examples

The [local-sniffer.cap](https://github.com/bettercap/caplets/blob/master/local-sniffer.cap) caplet will sniff, parse and print all packets on the local machine:

```
events.clear

set net.sniff.verbose false
set net.sniff.local true
# uncomment to skip ARP and DNS requests
# set net.sniff.filter "not arp and not udp port 53"
net.sniff on
```

Change 90% of mDNS incoming packets by fuzzing 40% of their payload (will reinject fuzzed packets):

```bash
set net.sniff.verbose true
set net.fuzz.rate 0.9
set net.fuzz.ratio 0.4
set net.fuzz.silent false
set net.fuzz.layers Payload
set net.sniff.filter "host 224.0.0.251 and port 5353"
net.fuzz on
```

Change 100% of WiFi packets by fuzzing 70% of their `Dot11InformationElement` and `Dot11Data` layers:

```bash
set net.sniff.verbose true
set net.fuzz.rate 1.0
set net.fuzz.ratio 0.7
set net.fuzz.layers Dot11InformationElement, Dot11Data
net.fuzz on
```
