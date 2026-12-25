---
title: Built-in network servers by protocol
description: Compare HTTP and HTTPS file serving, multicast DNS service announcements and the MySQL client safety lab in Bettercap.
sidebar:
  label: Introduction
  order: 1
---

Bettercap can host files, announce local services and test how a database client handles file requests.

A server is an endpoint. See the [proxy comparison](/modules/ethernet/proxies/introduction/) for connections between other endpoints.

## What a local server does

A server listens on an address and port and answers requests from clients. In Bettercap, each server module focuses on one protocol and one purpose.

The built-in servers help you serve files, publish services and study client behavior. They run inside the same session as the rest of your tools.

A server is an endpoint that waits for connections. A proxy sits between endpoints and handles traffic that passes through.

## HTTP and HTTPS file serving

The HTTP server shares files from a local folder over plain HTTP. The module page covers the document root, bind address and port settings.

Choose a folder that holds only the files you mean to share. Keep private files outside the document root at all times.

The HTTPS server adds TLS to the same file serving role. It needs a certificate and a private key that clients can trust.

Check certificate trust and key storage before you start the HTTPS server. A trusted certificate and a safe key path make the test reliable.

Plain HTTP sends data without encryption. Use HTTPS when a test needs encrypted transport between client and server.

## Multicast DNS announcements

The multicast DNS server publishes a local service to peers on the link. Its announcement includes a hostname, a service type and a port.

TXT records can carry extra details about the service. Keep those records clear and free of private data.

Use discovery tools to check what peers receive from the announcement. Compare the hostname, port and service type with your settings.

Announcements reach other devices on the same link. Keep test services isolated and use sample data during a test.

## MySQL test server

The MySQL test server helps you study how a database client handles file requests. Run it in an isolated environment with sample files only.

Review the client restrictions on local file access before you test. Those restrictions shape what the client will ask for and accept.

Keep the test server away from real data and real clients. Use the lab setup to observe one behavior at a time.

## Comparing server choices

Pick the HTTP server when you need simple clear text file delivery. Pick HTTPS when the test requires TLS and certificate checks.

Pick the multicast DNS server to advertise a service on the local link. Pick the MySQL test server to study client file request behavior.

Read the module page for each server before you change its settings. Each page lists its own parameters and defaults.

## Practical notes

Keep lab services isolated from production networks. Other devices on the same link may see announcements or connect to a listener.

Use sample files instead of real documents in every test. A small sample set is easier to control and easier to review.

Check the bind address before you start any server. The default interface address keeps the listener tied to the chosen network.

Stop a server when the test ends. A background listener stays active until you turn it off.

Document the settings that worked for a test. Record the port, folder, hostname and other values that shaped the result.

## Common failure modes

A client may fail to connect when the bind address is wrong. Compare the chosen address with the interface that faces the client.

A file may return an error when the document root is wrong. Check the folder path and confirm that the file sits inside it.

A certificate warning can stop an HTTPS test. Verify that the client trusts the certificate and that the key file matches.

A missing announcement can come from a wrong service type or port. Compare the server settings with what discovery shows on the link.

A database client may refuse local file requests by policy. That result is part of the behavior the test server helps you observe.

## Starting and stopping listeners

Server modules start in the background and keep serving until you stop them. Use the module page for the exact command names and parameters.

Start one server at a time during a test. That keeps the ports, folders and announcements easy to track.

Confirm the listener is running before a client tries to connect. A stopped listener gives the client no answer on the chosen port.

## Choosing a document root

The document root sets the folder that the HTTP or HTTPS server shares. Pick a dedicated folder with only the files needed for the test.

Keep private files outside that folder. The server can deliver any file that sits inside the root and is visible to the process.

Use clear file names in the folder. Simple names make request logs and browser checks easier to read.

## Reading module output

Review the module output when a server starts or stops. It shows whether the listener opened on the expected address and port.

Compare the output with the values in the parameter table. A mismatch points to a setting that did not apply as intended.

Keep notes on the result of each test. Notes help you repeat a working setup later.

## Related pages

See the [proxy comparison](/modules/ethernet/proxies/introduction/) to compare tools that sit between endpoints. See [local service discovery](/modules/ethernet/zerogod/) and [network inventory](/modules/ethernet/) for related data.

The [web server how-to](/how-to/network/host-payloads-web-server/) shows file hosting in practice. The [rogue MySQL how-to](/how-to/network/rogue-mysql-file-theft/) walks through the database client test.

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
