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

## How DNS spoofing works

The **dns.spoof** module models false DNS answers during a test. A DNS answer tells a client which server to contact for a name.

To receive queries from other hosts, activate a spoofer first. The page note lists [arp.spoof](/modules/ethernet/spoofers/arpspoof/) and [dhcp6.spoof](/modules/ethernet/spoofers/dhcp6spoof/).

Without one of those modules, other hosts may not send their queries here. Check the active spoofer before you expect remote names to resolve.

The module replies to matching queries with a chosen address. It can answer all requests or only local ones.

The reply changes the address a client uses for that name. The client then opens its connection to that address.

## Receiving DNS queries

`arp.spoof` redirects IPv4 traffic through the local host. `dhcp6.spoof` can supply resolver settings to IPv6 clients.

Both modules help place the local host on the query path. The DNS query then reaches this module for an answer.

Check which traffic path is active before you test. A missing query can mean the spoofer did not redirect it.

The resolver address on a client may come from DHCPv6. A router advertisement can also supply resolver addresses.

Compare both settings sources with the expected network policy. A changed resolver is different from a changed record.

## Choosing the answer address

The `dns.spoof.address` parameter sets the address in spoofed replies. Its default is the local interface address.

When you leave it empty, the module uses the interface address. That default points clients back to the local host.

Set a specific address when the test needs one. The example maps `example.com` to `1.2.3.4`.

Use an address that the test client can reach. An unreachable address causes a connection failure after the lookup.

The reply address and the client network must fit together. Check the subnet and route before you draw conclusions.

## Domains and hosts files

Use `dns.spoof.domains` for a comma separated list of names. The module matches requests for those domain names.

The example sets one domain to one address in a single command. This form is simple for a single test name.

Use `dns.spoof.hosts` when you need several mappings. The hosts file lists an address and a name on each line.

The sample file maps three names to three addresses. Each line has an IP address followed by a domain name.

When the hosts file is set, the module uses it for mappings. The page describes this as an alternative to the domain parameters.

Keep the hosts file readable by the running process. A missing or malformed file prevents the expected answers.

## TTL and client caches

The `dns.spoof.ttl` parameter sets the TTL in spoofed replies. The default value is `1024`.

TTL means time to live in a DNS record. A client or resolver may keep an answer until that time expires.

Cached records can produce different answers during a test. A client may reuse an old record before it asks again.

Split DNS and geographic routing can also change answers. They send clients to different servers for the same name.

Compare the expected record with the answer from an approved resolver. Check the record type, TTL, and DNS view.

## DNS spoofing mode

The `dns.spoof.all` flag changes who gets an answer. Its default value is `false`.

At `false`, the module only answers requests aimed at the local PC. At `true`, it replies to every DNS request it sees.

Use the narrower mode when the test covers local lookups. Use the wider mode only when every query belongs in scope.

Check this flag before you compare host results. A host with no reply may simply fall outside the local rule.

## Starting and stopping

The `dns.spoof on` command starts the spoofer in the background. The `dns.spoof off` command stops it.

Start the needed spoofer before you send test queries. Remove or stop it when the test ends.

Confirm that the module is on before you test a name. A stopped module cannot answer any query.

## Practical notes

Review the active spoofer, answer address, and name list first. Those three values control most visible behavior.

Run one name lookup before you test a whole group. A small check is easier to trace than a busy capture.

Check the client resolver and the returned answer. Compare both values with the expected test setup.

Use a hosts file for many names. The file keeps mappings in one readable place.

Record the answer and TTL before you stop the module. Later comparisons can then use the same baseline.

## Common failure modes

No query may reach the module when no spoofer is on. Activate ARP or DHCPv6 spoofing before you expect remote queries.

A domain mismatch can leave a name unanswered. Compare each domain entry with the requested name.

A hosts file can override an expected domain match. Check the file contents before you debug other settings.

A client cache can return an old address. Flush or wait for cache expiry before you retest.

A reply with an unreachable address can look like a resolver fault. Check routing after the name resolves.

A changed answer can have a normal cause. Split DNS, cached records, and geographic routing can all change replies.

## Related views

Use [DNS validation](/modules/ethernet/spoofers/introduction/#available-spoofing-modules) to compare answers. Check signed zones with DNSSEC validation when available.

Read the separate [DNS proxy](/modules/ethernet/proxies/dnsproxy/) for proxy behavior. Compare it with this spoofer when choosing a tool.

See [DHCPv6 spoofing](/modules/ethernet/spoofers/dhcp6spoof/) for IPv6 resolver settings. See [ARP spoofing](/modules/ethernet/spoofers/arpspoof/) for IPv4 paths.

The [spoofer introduction](/modules/ethernet/spoofers/introduction/) compares all four spoofing forms. It explains how each changes host network settings.

## Resolver behavior and validation

DNS resolution depends on several local and remote factors. Split DNS views and geographic routing can return different addresses.

A resolver cache can keep a previous record until its TTL expires. That cached record may differ from the current answer.

Compare the record type, time to live, and expected DNS view. This comparison separates a resolver change from a record change.

DNSSEC validation authenticates signed DNS data when validation succeeds. It does not hide query contents without encrypted transport.

A changed resolver address points to a configuration source issue. Review DHCPv6 and router advertisement settings for that client.

If the resolver address stays the same, compare repeated answers. Check the same name and record type across queries.

The module changes one part of the resolution path. It does not alter the authoritative records on the target server.

A successful reply only proves the client received an answer. Verify the destination address before you infer a network fault.

A failed connection after a correct lookup points elsewhere. Check routing and service availability before you blame DNS spoofing.

DNS spoofing differs from the separate DNS proxy module. Use the [DNS proxy](/modules/ethernet/proxies/dnsproxy/) when proxy behavior is required.

The spoofing module only answers queries that reach it. The active ARP or DHCPv6 spoofer determines that traffic path.

Keep test records concise and limited in time. Long retention increases the chance of stale cached observations.

## Observation and verification

Check the client configuration before you begin a test. Note the resolver address and the expected answer for each name.

A single inconsistent observation cannot establish the cause. Compare multiple observations before you attribute a change to spoofing.

The DNS validation section lists defensive controls for investigation. Review DNSSEC validation and trusted resolver configuration during analysis.

Record the spoofed address and TTL during the test. Those values simplify later verification and cache analysis.

Use the examples as minimal templates for initial testing. Expand the domain list only after the basic resolution works.

A hosts file provides centralized mapping for several domains. Confirm file permissions before you rely on those mappings.

The all flag changes the scope from local to complete interception. Document that selection before collecting comparison observations.

## Operational notes

Start with a single domain and a single client during initial testing. A small scope simplifies observation of query and answer behavior.

The module runs in the background after activation. Continue using the interactive session for verification and configuration changes.

Check the active spoofing mode before comparing responses across clients. The local-only default restricts answers to requests targeting this computer.

Confirm that every requested name appears in the domain list. The module needs a configured mapping before it can answer that query.

Hosts file entries use a simple address and name format. Verify each line before relying on the file for resolution.

The answer address must be valid for the client network. An address outside reachable routes may produce misleading connectivity failures.

Session events and logs can help correlate queries and replies. Collect only the specific observations needed for the current test.

A resolver change can originate from network configuration updates. Compare DHCPv6 and router advertisement sources before attributing that change to DNS spoofing.

A record change can occur without any resolver change. Compare repeated answers for the same name and record type from the expected resolver.

Wait for TTL expiry or clear the cache before repeating a lookup. This reduces confusion between cached and fresh resolver responses.

The TTL value in spoofed replies affects later client behavior. Choose it with the test duration and cache observation plan in mind.

Use the built-in How Tos guides for complete workflow examples. Reuse the documented commands before modifying individual parameters.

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
