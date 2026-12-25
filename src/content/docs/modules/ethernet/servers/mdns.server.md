---
title: Multicast DNS service publishing (mdns.server)
description: Understand how Bettercap describes local services with multicast DNS. Review the hostname, service type, port and TXT records.
sidebar:
  label: mdns.server
---

The Bettercap multicast DNS (mDNS) server advertises services on the local link.

An announcement identifies a service type, a hostname and a port. TXT records can describe other attributes.

Keep private data out of these fields. See [Bonjour and DNS-SD discovery](/modules/ethernet/zerogod/) for the client perspective.

## How the mDNS server works

The module runs a multicast DNS server in the background. `mdns.server on` starts the server and `mdns.server off` stops it.

The server announces local services over multicast on the active link. Other hosts hear those announcements and can discover the service.

An announcement carries three core facts about the service. It names the service type, the host and the listening port.

Clients use those facts to build a service list. They then resolve the host name and open a connection to the port.

## Service name and domain

`mdns.server.service` sets the service type announced on the link. The default value is `_companion-link._tcp.`, a TCP service name.

A service type follows the DNS-SD naming form with underscore labels. Keep the trailing dot when you enter a full qualified name.

`mdns.server.domain` sets the mDNS domain used in names. The default value is `local.`, the usual domain for link local names.

The service type and domain work together in each record. Change the service type when you need a different announcement class.

## Hostname and addresses

`mdns.server.host` sets the hostname the server advertises. By default, the value follows the system hostname with a trailing dot.

`mdns.server.address` sets the IPv4 address for the service. Its default comes from the current interface address.

`mdns.server.address6` sets the IPv6 address for the service. Its default follows the IPv6 address of the interface.

Pick addresses that belong to the link where clients listen. An announcement with an unreachable address gives clients no working path.

## Ports and TXT records

`mdns.server.port` sets the port announced for the mDNS service. The default value is `52377`, as shown in the table above.

Keep the announced port aligned with the service that will answer. A mismatch sends clients to a port with no listener.

`mdns.server.info` sets the TXT records for the announcement. The value is a comma separated list of informative entries.

TXT records add detail beyond the core service facts. Clients may read them to learn more about the advertised service.

Keep private data out of these fields. Both the service text and the TXT records may be visible to peers.

## Practical notes

Start the mDNS server before clients search for the service. A server started later will only answer later queries.

Use the [Zeroconf discovery module](/modules/ethernet/zerogod/) beside this server. Discovery shows what clients see on the same link.

Review the table values before you start the server. Defaults come from interface state and the current system hostname.

Use a short, clear TXT list when you test a service. A small list is easier to read in a discovery view.

Keep test services on an isolated link where possible. Other devices on the same link may see announcements.

Stop the server with `mdns.server off` when a test ends. The background listener will not answer new queries after that.

## Common failure modes

Clients may miss a service when the announced address is wrong. Compare the configured address with the active interface address.

A client may resolve a name but fail to connect. Check that the port in the announcement matches the real service port.

A missing hostname can leave the service hard to resolve. Confirm that `mdns.server.host` is set and valid for the link.

A broad TXT record may leak details you did not intend to share. Trim the list to informative entries that are safe to show.

If discovery lists nothing, confirm that the server is running. Then check the link and wait a moment for new announcements.

## Announcement lifecycle

The server answers queries for the names it publishes on the link. A new client asks for the service type and receives the current records.

When the server stops, it no longer answers queries from clients. Start the server again to resume announcements with the configured values.

A client may keep old records until its local cache expires. Wait for that period before you judge a configuration change.

## Comparing IPv4 and IPv6

The server can publish both an IPv4 address and an IPv6 address. Set each value when a client needs a specific address family.

Some clients prefer one family and ignore the other address. Check the discovery view to see which addresses clients received.

Use interface addresses that stay stable during the test. A changed address makes the announcement point to the wrong host.

## Example test flow

Set the service type, hostname and port for the test service. Start the mDNS server and open discovery on another host.

Confirm that the client lists the expected service name and port. Then test a connection to the announced address.

Change one setting at a time and repeat the discovery check. This keeps the cause of each change easy to identify.

## Interpreting discovery output

A discovery entry shows the announcement fields the client received. Compare each field with the values configured in your session.

The address and port show where the client will try to connect. A wrong value there explains a connection failure quickly.

TXT records appear beside the core service fields in the announcement. Check that each entry is one you intended to publish.

## Verification checklist

Verify the service configuration before starting any announcement on the link. Confirm the advertised hostname resolves correctly through local multicast resolution.

Compare the configured port with the actual listening service port. Review every TXT record entry for unnecessary or confidential information.

Document the resulting discovery output for later compatibility comparisons. Repeat the verification after any network interface configuration change.

Validate that the selected interface remains operational throughout the entire verification session. Remove temporary configuration entries after the verification procedure concludes successfully.

## Announcement compatibility

Different client implementations may interpret TXT record attributes differently. Keep the service identifier compatible with standard DNS-SD naming conventions.

Use the same domain and service type across all compatibility tests. Check IPv4 and IPv6 address records for consistent interface association.

Observe client behavior after each server restart or configuration modification. Record any automatic name resolution delays during the verification procedure.

## Simple checks

Check the server state before you test a client. Start the server and confirm it stays active.

Look at the address and port in the discovery view. Make sure both match the values you set.

Read the TXT list in the view. Remove any entry that looks private or unclear.

Stop the server when the test is over. Start it again when you need another check.

## Related pages

See [Bonjour and DNS-SD discovery](/modules/ethernet/zerogod/) for the client side of service finding. The [Zeroconf how-to](/how-to/devices/hack-zeroconf/) covers discovery steps in practice.

The [fake AirPrint printer how-to](/how-to/devices/fake-airprint-printer/) applies service publishing to a printer example. Read it for a worked case that uses these settings.

## How Tos

- [How to Hack Zeroconf (mDNS and Bonjour)](/how-to/devices/hack-zeroconf/)
- [How to Fake an AirPrint Printer](/how-to/devices/fake-airprint-printer/)

## Commands

### `mdns.server on`

Start the mDNS server in the background.

### `mdns.server off`

Stop the mDNS server in the background.

## Parameters

| Parameter              | Default                      | Description                                                          |
| ---------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `mdns.server.address`  | `<interface address>`        | IPv4 address of the mDNS service.                                    |
| `mdns.server.address6` | `<interface ipv6 address>`   | IPv6 address of the mDNS service.                                    |
| `mdns.server.domain`   | `local.`                     | mDNS domain.                                                         |
| `mdns.server.host`     | `<hostname>.`                | mDNS hostname to advertise on the network.                           |
| `mdns.server.info`     | `rpBA=DE:AD:BE:EF:CA:FE ...` | Comma separated list of informative TXT records for the mDNS server. |
| `mdns.server.port`     | `52377`                      | Port of the mDNS service.                                            |
| `mdns.server.service`  | `_companion-link._tcp.`      | mDNS service name to advertise on the network.                       |
