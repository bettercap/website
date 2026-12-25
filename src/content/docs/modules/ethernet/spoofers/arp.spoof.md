---
title: ARP spoofing and IPv4 security (arp.spoof)
description: Understand ARP spoofing on IPv4 networks, signs of unexpected gateway address changes and the role of ARP inspection in managed networks.
sidebar:
  label: arp.spoof
---

Bettercap’s **arp.spoof** module models false IPv4 address mappings in an authorized lab. A mapping associates a local IP address with a hardware address.

Changes in local address resolution can indicate a [man-in-the-middle attack](/modules/ethernet/spoofers/introduction/#what-is-a-mitm-attack).

[ARP](https://www.rfc-editor.org/rfc/rfc826.html) maps IPv4 addresses to local link addresses. Investigate unexpected changes in the gateway mapping against switch records and planned failovers.

See [ARP inspection and other defenses](/modules/ethernet/spoofers/introduction/#available-spoofing-modules).

## How ARP spoofing works

ARP connects each IPv4 address on a local link to a hardware address. Hosts keep these mappings in a small local cache.

The arp.spoof module sends crafted replies that change entries in that cache. Targets then send traffic for a chosen address to Bettercap.

With forwarding enabled, Bettercap relays packets so connectivity continues. The default mode only attacks the target side of the connection.

The gateway keeps its normal mapping unless full duplex mode is enabled. Full duplex mode also sends replies toward the gateway.

Some managed switches use ARP inspection on local ports. Such protection can drop the crafted replies.

When that happens, the attack may fail or only partly work. The forwarding setting does not bypass those switch checks.

## Choosing targets and spoofed addresses

The arp.spoof.targets parameter decides which hosts receive crafted replies. It accepts MAC addresses, IP addresses, ranges and named aliases.

The default covers the entire local subnet. Wide targets create more traffic and more chance of disruption.

Narrow targets keep a test focused on specific devices.

The arp.spoof.spoofed parameter sets the address that Bettercap impersonates. By default it uses the gateway address.

You can supply a comma separated list of addresses or ranges. This lets one test respond for several addresses at once.

The impersonated address should match the role you want to model.

The arp.spoof.whitelist parameter skips selected hosts during spoofing. It uses the same address and range formats as targets.

Put critical hosts in this list before a broad test. The skip list is applied while replies are being sent.

The arp.spoof.internal parameter extends spoofing to local connections. By default only traffic to and from the external network is handled.

Local host to host traffic is left alone unless this option is true. Enabling it widens the scope of the test.

## Timing and restoration

The arp.spoof.interval parameter sets the delay between broadcast replies. The default value is one thousand milliseconds.

Shorter intervals refresh mappings more often but add noise. Longer intervals reduce traffic but may let correct mappings return.

Normal hosts restore their own mappings after spoofing stops. The arp.spoof.skip_restore parameter changes that behavior.

When true, Bettercap does not restore target cache entries on stop. Use it only when you plan to restore mappings another way.

Keep the interval in a range the network can tolerate. Very short intervals can flood the local link.

Watch the event stream and switch logs during the first run. Increase the interval if the link becomes busy.

## Forwarding and ban mode

Forwarding lets Bettercap pass traffic between targets and the gateway. The arp.spoof.forwarding parameter controls this behavior for normal spoofing.

Disable forwarding when you only need to observe traffic. Without forwarding, packets are not relayed to the gateway.

The arp.ban command starts the spoofer in ban mode. Targets lose connectivity while ban mode runs.

Forwarding is always disabled in ban mode regardless of that setting. Run arp.ban off to stop the ban and end the block.

Never wait for forwarding to recover in ban mode. It will not happen while the ban is active.

## Checking results

Watch the events stream while spoofing starts. Module start and stop events confirm that the command ran.

Host events can show which devices are active on the link. Compare those events with the targets you selected.

Test from a chosen target rather than from Bettercap itself. A local request may not use the affected cache entry.

The target path to the gateway is the one being changed. Check that route before drawing conclusions about success.

Inspect the target ARP cache when the operating system allows it. The gateway mapping should match the impersonated address.

Check a second host outside the target list as a control. Its mapping should remain normal if the scope is narrow.

## Common failure modes

Missing replies often mean switch protections block the attack. Try operating only on a lab segment you control.

Check whether target and gateway are on the same link. Routed traffic with many hops is outside this module's scope.

Wrong target lists produce either no effect or excess disruption. Very broad ranges can touch hosts you did not intend.

Review the subnet and whitelist before each run. Stop spoofing promptly when a test is complete.

Full duplex mode can expose both directions to errors. Some gateways and clients react badly to changed mappings.

Watch connectivity from both sides during a run. Disable full duplex if one side misbehaves.

Spoofing stops when the module exits or the session ends. Plan how mappings return to normal before you start.

The default stop behavior restores target cache entries. Confirm normal connectivity after stopping the module.

## Commands

### `arp.spoof on`

Start the **ARP spoofer**.

### `arp.ban on`

Start **ARP spoofer** in ban mode. Target connectivity will not work.

### `arp.spoof off` / `arp.ban off`

Stop the **ARP spoofer**.

## Parameters

| Parameter                | Default           | Description                                                                                                                                                                     |
| ------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `arp.spoof.fullduplex`   | `false`           | If true, both the targets and the gateway will be attacked, otherwise only the target (**if the router has ARP spoofing protections in place this will make the attack fail**). |
| `arp.spoof.forwarding`   | `true`            | If true, IP forwarding will be enabled while spoofing is active. Set to false to disable forwarding (e.g. for traffic analysis without relaying). In ban mode, forwarding is always disabled regardless of this setting. |
| `arp.spoof.internal`     | `false`           | If true, local connections among computers of the network will be spoofed as well, otherwise only connections going to and coming from the external network.                    |
| `arp.spoof.interval`     | `1000`            | Milliseconds between each ARP spoofing broadcast.                                                                                                                               |
| `arp.spoof.skip_restore` | `false`           | If set to true, targets arp cache won't be restored when spoofing is stopped.                                                                                                   |
| `arp.spoof.spoofed`      | `<gateway IP>`    | A comma separated list of IP addresses or IP ranges (nmap style) to impersonate. Defaults to the gateway address.                                                               |
| `arp.spoof.targets`      | `<entire subnet>` | A comma separated list of MAC addresses, IP addresses, IP ranges or aliases to spoof ([a list of supported range formats](https://github.com/malfunkt/iprange)).                |
| `arp.spoof.whitelist`    |                   | A comma separated list of MAC addresses, IP addresses, IP ranges or aliases to skip while spoofing.                                                                             |

Run a quick check before and after the test. Confirm that each host can reach the gateway.

A test from a wrong host shows nothing useful. Pick one target that you can watch closely.

Stop the spoofer when the test ends. Watch the event stream for the stop message.

Verify that the target can reach the gateway again. If not, clear its ARP cache.

## How Tos

- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)
- [How to Cut a Device Off the Internet with ARP](/how-to/network/arp-ban/)

## Examples

Ban the address `192.168.1.6` from the network:

```bash
set arp.spoof.targets 192.168.1.6; arp.ban on
```

Spoof `192.168.1.2`, `192.168.1.3` and `192.168.1.4`:

```bash
set arp.spoof.targets 192.168.1.2-4; arp.spoof on
```
