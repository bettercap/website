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

## How Tos

- [How to MITM a LAN with ARP Spoofing](/how-to/network/arp-spoofing-mitm/)
- [How to Cut a Device Off the Internet with ARP](/how-to/network/arp-ban/)

## Commands

### `arp.spoof on`

Start the **ARP spoofer**.

### `arp.ban on`

Start **ARP spoofer** in ban mode.
Target connectivity will not work.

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

## Examples

Ban the address `192.168.1.6` from the network:

```bash
set arp.spoof.targets 192.168.1.6; arp.ban on
```

Spoof `192.168.1.2`, `192.168.1.3` and `192.168.1.4`:

```bash
set arp.spoof.targets 192.168.1.2-4; arp.spoof on
```
