---
title: Network proxies by protocol and extension type
description: Compare the seven Bettercap proxy modules by protocol, extension language, environment and certificate requirements.
sidebar:
  label: Introduction
  order: 1
---

Bettercap has seven proxy modules. Compare them by protocol, platform and support for extensions.

A [server](/modules/ethernet/servers/introduction/) is an endpoint. A proxy sits between endpoints.

## How Tos

- [How to Intercept SSH and TCP Traffic](/how-to/network/intercept-ssh-tcp/)
- [How to Intercept HTTPS Traffic](/how-to/network/intercept-https/)
- [How to Inject JavaScript into HTTP Pages](/how-to/network/inject-javascript-http-pages/)

## Compare network proxies

| Module | Scope | Extension or constraint |
| --- | --- | --- |
| [HTTP](/modules/ethernet/proxies/httpproxy/) | HTTP messages | JavaScript request and response hooks |
| [HTTPS](/modules/ethernet/proxies/httpsproxy/) | HTTP over TLS | JavaScript hooks and a separate certificate trust boundary |
| [DNS](/modules/ethernet/proxies/dnsproxy/) | DNS messages | JavaScript hooks for DNS over UDP, TCP or TLS |
| [TCP](/modules/ethernet/proxies/tcpproxy/) | TCP streams | JavaScript processes stream data without HTTP semantics |
| [SSH](/modules/ethernet/proxies/sshproxy/) | SSH sessions | Host key verification and sensitive session data require particular care |
| [Packet](/modules/ethernet/proxies/packetproxy/) | Individual network packets | Native Go plugins and Linux NFQUEUE |
| [Custom proxy](/modules/ethernet/proxies/anyproxy/) | External listener | The external software determines protocol support |

## Choosing an extension

The [JavaScript guide](/usage/scripting/) describes Bettercap's built-in runtime. Each proxy defines its own callbacks.

The packet module uses [compiled Go plugins](https://github.com/bettercap/packet.proxy-plugins) and requires Linux.

For observation without a proxy, see [packet capture](/modules/ethernet/netsniff/) and the [network analysis overview](/modules/ethernet/).
