---
title: DNS spoofing and name resolution (dns.spoof)
description: Understand DNS spoofing, why resolver answers can differ and how this Bettercap module differs from the DNS proxy.
sidebar:
  label: dns.spoof
---

Bettercap’s **dns.spoof** module models false DNS answers in an authorized test environment. A DNS answer can change which server a client contacts for a name.

:::note
To receive DNS queries from other hosts and spoof domain names, activate either:
- [arp.spoof](/modules/ethernet/spoofers/arpspoof/)
- [dhcp6.spoof](/modules/ethernet/spoofers/dhcp6spoof/)
:::

Split DNS, cached records and geographic routing can all produce different answers. Compare the expected records with the approved resolver.

See [DNS validation](/modules/ethernet/spoofers/introduction/#available-spoofing-modules) and the separate [DNS proxy](/modules/ethernet/proxies/dnsproxy/).

## How Tos

- [How to Hack DNS with Spoofing](/how-to/network/dns-spoofing/)
- [How to Hack IPv6 with NDP and DHCPv6 Spoofing](/how-to/network/ipv6-ndp-dhcpv6-spoofing/)

## Commands

### `dns.spoof on`

Start the **DNS spoofer** in the background.

### `dns.spoof off`

Stop the **DNS spoofer**.

## Parameters

| Parameter           | Default               | Description                                                                                                         |
| ------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `dns.spoof.address` | `<interface address>` | IP address to map the domains to.                                                                                   |
| `dns.spoof.all`     | `false`               | If true, replies to **every** DNS request. Otherwise, only replies to requests targeting local PC. |
| `dns.spoof.domains` |                       | Comma separated values of domain names to spoof.                                                                    |
| `dns.spoof.hosts`   |                       | If not empty, this hosts file will be used to map domains to IP addresses.                                          |
| `dns.spoof.ttl`     | `1024`                | TTL of spoofed DNS replies.                                                                                         |

## Examples

Every DNS request coming to this computer for the `example.com` domain will resolve to the address `1.2.3.4`:

```bash
set dns.spoof.domains example.com; set dns.spoof.address 1.2.3.4; dns.spoof on
```

Use a hosts file instead of the `dns.spoof.*` parameters for multiple mappings:

```bash
!cat ./dns.spoof.hosts
# Output:
1.2.3.4 facebook.com
1.2.3.5 cnn.com
1.2.4.6 www.google.com

set dns.spoof.hosts ./dns.spoof.hosts; dns.spoof on
```
