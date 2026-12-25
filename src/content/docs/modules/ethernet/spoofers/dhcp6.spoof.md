---
title: DHCPv6 spoofing and DNS security (dhcp6.spoof)
description: Learn how unexpected DHCPv6 configuration affects DNS settings and which changes defenders should investigate on dual-stack networks.
sidebar:
  label: dhcp6.spoof
---

Bettercap’s **dhcp6.spoof** module models an unexpected DHCPv6 reply on a Windows network. The [DNS server option](https://www.rfc-editor.org/rfc/rfc3646.html#section-3) lists recursive resolvers for the client.

An affected client can adopt an unexpected DNS server ([details](https://blog.fox-it.com/2018/01/11/mitm6-compromising-ipv4-networks-via-ipv6/)).

:::note
This module must be used together with [dns.spoof](/modules/ethernet/spoofers/dnsspoof/) module in order to be effective.

:::

A dual-stack device can receive DNS configuration over IPv6 while retaining a working IPv4 connection. Check resolver changes and server identity against the approved configuration.

See [DHCPv6 and router controls](/modules/ethernet/spoofers/introduction/#available-spoofing-modules).

## How DHCPv6 spoofing works

DHCPv6 assigns addresses and configuration to IPv6 hosts. It can also supply other settings through options.

The DNS server option tells a client which recursive resolvers to use. The dhcp6.spoof module answers DHCPv6 requests with crafted replies.

Bettercap does not need to assign a real IPv6 address here. The module focuses on configuration values such as DNS servers.

A client that accepts the reply stores the supplied resolver list. Later name lookups then go to the addresses in that list.

This module only becomes effective with a DNS spoofing partner. Enable dns.spoof together with dhcp6.spoof.

The DNS spoofer answers the queries that follow. Without the second module, the supplied resolver may not lead anywhere useful.

## DNS options and dual-stack hosts

Many networks run IPv4 and IPv6 on the same device. A dual-stack host receives configuration for each family separately.

The IPv4 setup can stay valid while IPv6 settings change. The DNS server option travels over IPv6 in this scenario.

Windows clients are a common focus of this technique. The linked research describes how IPv6 configuration can affect IPv4 name resolution.

Clients may prefer a resolver list received over IPv6. The exact behavior depends on the operating system and policy.

Changes to resolver settings deserve a careful check. Compare the active DNS servers with the approved configuration.

Note the time of any unexpected change. A changed resolver can explain unusual name resolution results.

## Spoofed domains and parameters

The dhcp6.spoof.domains parameter lists domains to include in spoofing. The default list covers several large public domains.

You can supply a comma separated set that matches your test. Prefer a short list that reflects the names you need.

The dns.spoof.domains parameter works alongside it. Set both values when you want consistent behavior across layers.

The example on this page sets both to the same two domains. Mismatched lists can produce confusing results during a test.

Other dns.spoof settings also matter. The spoofer must know where to send matched requests.

Point replies at the host that serves the test content. The http.server module can provide that content over HTTP.

## Combining with a web server

The sample caplet serves files from a local directory. Set http.server.path before starting the web server.

Then run http.server on to begin serving files. The DHCPv6 and DNS spoofers complete the chain.

Keep the document root separate from your private files. Only the test content should live in that directory.

Review the folder contents before enabling the server. Stop the server when the exercise ends.

The example also sets a custom interactive prompt. It shows the interface IPv6 address in the prompt.

That prompt helps you track which link is active. A missing IPv6 address can prevent the module from working as expected.

## Practical notes

Start modules in a deliberate order. The web server should be ready before clients connect.

Then enable DHCPv6 spoofing and DNS spoofing. Use the events stream to confirm that modules started.

Check that the interface has the expected IPv6 address. Review the addresses assigned to the test interface.

Confirm the DHCPv6 spoofer is running on that link. A different interface will not affect the intended clients.

Keep the spoofed domain list small during first runs. A small list is easier to observe in logs.

Expand it only after the basic path works. Record which options you changed for later cleanup.

A client may request configuration at boot or after a link change. Watch session events while the client starts or reconnects.

That timing shows whether the crafted reply was accepted. Repeat the client startup if the first request was missed.

## Common failure modes

If clients keep their original resolvers, the DHCPv6 reply may be ignored. Clients can also accept the reply but still use an old cached resolver.

Flush local caches between attempts. Check the client configuration before changing module settings.

If name lookups fail after the change, dns.spoof may not be running. Confirm the DNS spoofer is enabled and listening.

Check that its domain list matches your test names. Verify the answer address reaches the serving host.

Some clients reject replies from an unexpected server. Check the source address and interface used for the reply.

Run the module on the link facing the client. Remove extra interfaces from the test path.

If the web server returns errors, check its document root first. Confirm http.server.path points at the directory you prepared.

The server logs the requests it receives. Missing files point to a path mismatch.

Check the client resolver list after the test. The list should match the DNS server you set.

Some systems keep the old values in a cache. A reboot or a cache flush can clear them.

Compare the client and server logs during the run. The logs show when a query leaves the client.

They also show which host sends the reply. Use those times to match each step.

The spoofed reply may reach clients on a different subnet. Ensure the reply path crosses the link you watch.

Watch the event stream for replies during the run. Note any client that sends a new request after a reply.

## How Tos

- [How to Hack IPv6 with NDP and DHCPv6 Spoofing](/how-to/network/ipv6-ndp-dhcpv6-spoofing/)

## Commands

### `dhcp6.spoof on`

Start the DHCPv6 spoofer in the background.

### `dhcp6.spoof off`

Stop the DHCPv6 spoofer in the background.

## Parameters

| Parameter             | Default                                                          | Description                                      |
| --------------------- | ---------------------------------------------------------------- | ------------------------------------------------ |
| `dhcp6.spoof.domains` | `microsoft.com, google.com, facebook.com, apple.com, twitter.com` | Comma separated values of domain names to spoof. |

## Examples

The mitm6.cap caplet runs the full DHCPv6 attack against a booting Windows 10 machine ([mitm6.cap](https://github.com/bettercap/caplets/blob/master/mitm6.cap)):

```bash
# let's spoof Microsoft and Google ^_^
set dns.spoof.domains microsoft.com, google.com
set dhcp6.spoof.domains microsoft.com, google.com

# every http request to the spoofed hosts will come to us
# let's give em some contents
set http.server.path /var/www/something

# serve files
http.server on
# redirect DNS request by spoofing DHCPv6 packets
dhcp6.spoof on
# send spoofed DNS replies ^_^
dns.spoof on

# set a custom prompt for ipv6
set $ {by}{fw}{cidr} {fb}> {env.iface.ipv6} {reset} {bold}» {reset}
# clear the events buffer and the screen
events.clear
clear
```
