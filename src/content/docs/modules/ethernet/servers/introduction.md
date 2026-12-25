---
title: Built-in network servers by protocol
description: Compare HTTP and HTTPS file serving, multicast DNS service announcements and the MySQL client safety lab in Bettercap.
sidebar:
  label: Introduction
  order: 1
---

Bettercap can host files, announce local services and test how a database client handles file requests.

A server is an endpoint. See the [proxy comparison](/modules/ethernet/proxies/introduction/) for connections between other endpoints.

## How Tos

- [How to Host Payloads with a Built-In Web Server](/how-to/network/host-payloads-web-server/)
- [How to Steal Files with a Rogue MySQL Server](/how-to/network/rogue-mysql-file-theft/)

## Compare local servers

| Module | Purpose | What to check |
| --- | --- | --- |
| [HTTP server](/modules/ethernet/servers/httpserver/) | Serve local files over HTTP | Document root, bind address and visibility of files |
| [HTTPS server](/modules/ethernet/servers/httpsserver/) | Serve local files over TLS | Certificate trust, private key storage and document root |
| [Multicast DNS server](/modules/ethernet/servers/mdnsserver/) | Advertise a local service | Hostname, service type, port and TXT records |
| [MySQL test server](/modules/ethernet/servers/mysqlserver/) | Evaluate client behavior in an isolated environment | Client restrictions on local file access |

Keep lab services isolated and use sample files. Other devices on the same link may see announcements.

See [local service discovery](/modules/ethernet/zerogod/) and [network inventory](/modules/ethernet/).
