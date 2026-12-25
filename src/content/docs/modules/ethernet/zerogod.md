---
title: Bonjour, Zeroconf and mDNS discovery (zerogod)
description: Explore local service discovery with Bettercap. Learn how DNS-SD, multicast DNS and Bonjour relate to the devices in your inventory.
sidebar:
  label: zerogod
  order: 3
---

Bettercap can find and advertise local services. It also supports service impersonation in a controlled lab.

| Term | Meaning |
| --- | --- |
| DNS Service Discovery (DNS-SD) | How clients find instances of a service |
| Multicast DNS (mDNS) | How devices resolve local names without a central DNS server |
| Bonjour | A widely used implementation of both protocols |

See [service publishing](/modules/ethernet/servers/mdnsserver/) for announcements and [network inventory](/modules/ethernet/) for host records.

## How Tos

- [How to Hack Zeroconf (mDNS and Bonjour)](/how-to/devices/hack-zeroconf/)
- [How to Fake an AirPrint Printer](/how-to/devices/fake-airprint-printer/)

## How local discovery works

Multicast DNS lets devices on one link resolve names without a central server. Each device answers queries for the names it owns.

DNS Service Discovery builds on that base to list service types and instances. A client learns what a device offers before it connects.

Bonjour is one common implementation of these two protocols. Bettercap speaks the same protocols and shows what it learns.

Discovery listens for local multicast traffic on the active interface. Devices on other links may not be visible from the same session.

## Reading service records

`zerogod.discovery on` starts DNS-SD and mDNS discovery. `zerogod.discovery off` stops it when you no longer need updates.

The `zerogod.show` command lists services for one address. Pass the address as the argument, as in the page example.

Use `zerogod.show-full` when you need the DNS records as well. The extra detail helps compare names, addresses and service entries.

A service entry names a type, a host and a port. Related records may add addresses and other details.

Discovery collects data while the session runs. Wait for replies before you expect the full set of services.

## Saving and advertising

`zerogod.save` writes the mDNS data for one address to a YAML file. Choose the address and file name in the command.

The saved file keeps the service data for later use. Review it before you advertise it on a network.

`zerogod.advertise` reads a YAML file and starts advertising those services. Use `zerogod.advertise off` to stop the announcements.

Advertising repeats the saved data as local announcements. Other devices on the link may then see those services.

Keep saved files small and clear. A simple file is easier to check before a test.

## Impersonation flow

`zerogod.impersonate` takes an address and collects its service data. Bettercap writes that data to a temp YAML file.

The module then starts advertising the collected services. Use `zerogod.impersonate off` to stop the impersonation.

This flow copies what the target announced at that moment. A target that changes its services later may look different.

Run impersonation in a controlled lab as the page notes. Compare outcomes with the normal service list from the target.

## Choosing parameters

`zerogod.advertise.certificate` sets the TLS certificate file for advertised TCP services. Bettercap makes the file if the path is set but missing.

`zerogod.advertise.key` sets the matching TLS key file. It is also made on demand when the path does not exist yet.

Keep the certificate and key paths paired. A mismatched pair can break TLS for advertised services.

`zerogod.ipp.save_path` sets where an IPP acceptor stores print documents. The default path sits under the Bettercap home folder.

`zerogod.verbose` turns on logging for every mDNS query. Leave it off for normal use and turn it on for deep checks.

## Practical notes

Start discovery before you ask for service lists. The tool can only show data it has already seen.

Use `zerogod.show` for a quick view of one host. Move to `show-full` when a name or record looks wrong.

Save a known good file before you try advertising. Then you can return to that file after a test.

Watch the active interface when results look thin. Discovery only sees traffic that reaches that link.

Stop advertising and impersonation when the test ends. Both commands stay active until you run their off form.

## Common failure modes

An empty list can mean the target is quiet or out of reach. Check the link and confirm the target still speaks mDNS.

A missing service may be cached under a different address. Compare records with `show-full` to spot the name mismatch.

Advertising may start while other hosts still show old data. Give peers time to refresh their local cache.

A certificate error can come from a missing or bad file. Check both parameter paths and let Bettercap make new files.

If logs are too quiet, enable `zerogod.verbose` for the test. Turn it off again to keep output readable.

## Related pages

See [service publishing](/modules/ethernet/servers/mdnsserver/) for the server side of announcements. See [network inventory](/modules/ethernet/) for host records.

The [Zeroconf how-to](/how-to/devices/hack-zeroconf/) walks through a full discovery session. The [AirPrint printer how-to](/how-to/devices/fake-airprint-printer/) shows a fake service example.

## Quick test routine

Start discovery and let it run for a short while. Pick one host from the list and view its services.

Save the host data to a file you can keep. Check the file and note each service name and port.

Stop discovery once you have the data you need. Use a lab link for any test that sends ads.

Stop the ads when the test is done. Keep notes on what you saw and when.

## Good habits

Use short file names and plain text in the YAML files. Read the saved file before you send its data out.

Compare the list from two hosts before you draw a conclusion. A quiet host may be off, so check it first.

If a name does not show, try the full record view. Keep one test on one link so the data stays clear.

## Commands

### `zerogod.discovery on`

Start DNS-SD / mDNS discovery.

### `zerogod.discovery off`

Stop DNS-SD / mDNS discovery.

### `zerogod.show ADDRESS`

Show discovered services given an `ADDRESS`.

### `zerogod.show-full ADDRESS`

Show discovered services **and DNS records** given an `ADDRESS`.

### `zerogod.save ADDRESS FILENAME`

Save the mDNS information of a given `ADDRESS` in the `FILENAME` yaml file.

### `zerogod.advertise FILENAME`

Start advertising the mDNS services from the `FILENAME` yaml file.

To stop advertising, use:

```bash
zerogod.advertise off
```

### `zerogod.impersonate ADDRESS`

Impersonate `ADDRESS` by advertising its services.
Captures service data, stores it in a temp YAML file, and starts advertising.

To stop impersonation, use:

```bash
zerogod.impersonate off
```

## Parameters

| Parameter                       | Default                           | Description                                                                                                  |
| ------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `zerogod.advertise.certificate` | `~/.bettercap-zerogod.cert.pem`   | TLS certificate file (will be auto generated if filled but not existing) to use for advertised TCP services. |
| `zerogod.advertise.key`         | `~/.bettercap-zerogod.key.pem`    | TLS key file (will be auto generated if filled but not existing) to use for advertised TCP services.         |
| `zerogod.ipp.save_path`         | `~/.bettercap/zerogod/documents/` | If an IPP acceptor is started, this setting defines where to save documents received for printing.           |
| `zerogod.verbose`               | `false`                           | Log every mDNS query.                                                                                        |

## Examples

### Discover services on the local network

Start the mDNS discovery:

```bash
zerogod.discovery on
```

Stop discovery:

```bash
zerogod.discovery off
```

### Show services of a specific IP

```bash
zerogod.show 192.168.1.42
```

Show **all available records** (including DNS details):

```bash
zerogod.show-full 192.168.1.42
```

### Save service information for later

Save the discovered data for a given IP to a YAML file:

```bash
zerogod.save 192.168.1.42 target-services.yml
```

### Replay and advertise services

Load and advertise previously saved services:

```bash
zerogod.advertise target-services.yml
```

Stop advertising:

```bash
zerogod.advertise off
```

### Impersonate a device on the network

Impersonate all services of a device with a given IP:

```bash
zerogod.impersonate 192.168.1.42
```

Stop impersonation:

```bash
zerogod.impersonate off
```
