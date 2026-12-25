---
title: Network proxies by protocol and extension type
description: Compare the seven Bettercap proxy modules by protocol, extension language, environment and certificate requirements.
sidebar:
  label: Introduction
  order: 1
---

Bettercap has seven proxy modules. Compare them by protocol, platform and support for extensions.

A [server](/modules/ethernet/servers/introduction/) is an endpoint. A proxy sits between endpoints.

## What a proxy does

A proxy receives traffic and handles it before passing it on. In Bettercap, a proxy module sits between two endpoints in a session.

The seven proxy modules differ by protocol, platform and support for extensions. The table above gives a quick comparison of their scope.

## HTTP and HTTPS proxies

The HTTP proxy works with HTTP messages. It exposes JavaScript hooks for requests and for responses.

The HTTPS proxy handles HTTP traffic inside TLS. It offers JavaScript hooks plus a separate certificate trust boundary.

Both modules let scripts inspect traffic at the message level. Treat certificate trust as a distinct concern from script logic.

## DNS and TCP proxies

The DNS proxy handles DNS messages across several transports. JavaScript hooks work for DNS over UDP, TCP or TLS.

The TCP proxy works on TCP streams without HTTP semantics. Its JavaScript side processes raw stream data as it arrives.

Use the DNS proxy when you need to read or change DNS messages. Use the TCP proxy when a connection has no HTTP structure to parse.

## SSH and packet proxies

The SSH proxy covers SSH sessions and their data. Host key verification and sensitive session data need particular care.

The packet proxy works on individual network packets. It relies on native Go plugins and Linux NFQUEUE for access.

## Custom proxy routing

The custom proxy module uses an external listener. That external software decides which protocols it can support.

Use it when an existing proxy service already handles the protocol you need. Compare it with the built-in modules before adding another tool.

## Choosing an extension

The [JavaScript guide](/usage/scripting/) describes the built-in scripting runtime. Each proxy module defines its own callback functions for scripts.

Read the callbacks for the module you plan to use. The callback names and data shapes differ from proxy to proxy.

The packet module uses compiled Go plugins instead of JavaScript hooks. It also requires Linux for packet handling with NFQUEUE.

Choose a JavaScript module when you want quick edits in a script. Choose the packet module when you need its native plugin model.

## Platform and trust notes

Most proxy modules run wherever the scripting runtime is available. The packet module adds a Linux requirement and native plugin builds.

TLS interception depends on a certificate trust boundary. Clients must trust the certificate used by the HTTPS proxy.

SSH sessions can expose sensitive data. Review host key checks and data handling before you capture a session.

## Observation without a proxy

Sometimes you only need to watch traffic and do not need to alter it. See [packet capture](/modules/ethernet/netsniff/) for observation without a proxy.

The [network analysis overview](/modules/ethernet/) lists related modules and shared concepts. Use it to pick a tool after you review the proxy table.

## Practical notes

Start with the module that matches the protocol in the traffic. A narrow match avoids extra setup and keeps behavior easy to reason about.

Read the module page before you set parameters or write hooks. Each page lists its own settings and examples.

Keep a small test target for each proxy. Small tests make it easier to see which hook or setting caused a change.

Record the module, settings and hook logic used in a test. Notes help you repeat a result or compare two configurations.

Use a server when you need to host an endpoint. Use a proxy when traffic must pass between existing endpoints.

Stop the proxy when the test ends. An active listener or hook continues to handle traffic until you stop it.

## Common failure modes

A script hook may never run when the proxy is not started. Confirm that the module is active before you test the hook.

TLS problems often come from an untrusted certificate. Check the trust boundary and the certificate in use.

The packet module can fail when its native plugin or platform is missing. Confirm Linux and a working plugin build first.

A proxy may not match traffic with the wrong scope. Compare the protocol in the table with the traffic you are testing.

A custom proxy may reject a protocol that the external software does not support. Check the external proxy's protocol list first.

## Quick checks

Check the module name before you start a proxy. Use the table to pick the right protocol scope.

Confirm that the module is running before you test traffic. A stopped proxy will not run hooks or pass data.

Read the module output when a hook fails. It often shows which setting or script step went wrong.

Stop each test proxy when you finish. Leaving a module active can change later tests.

## Simple workflow

Pick one protocol and one small test target. Start with the built-in proxy for that protocol.

Add a short script hook when you need to change data. Keep the hook small so its effect stays clear.

Check the result after each change. Remove the hook when the test ends.

Write down what worked in a short note. The note helps you repeat the setup later.

Compare the result with plain capture when needed. Capture shows traffic without a proxy in the path.

## Related pages

See the [server introduction](/modules/ethernet/servers/introduction/) for endpoint modules. Compare the [custom proxy](/modules/ethernet/proxies/anyproxy/) and other proxy pages for detailed settings.

The [HTTPS interception how-to](/how-to/network/intercept-https/) walks through TLS traffic work. The [SSH and TCP interception how-to](/how-to/network/intercept-ssh-tcp/) covers stream sessions.

The [JavaScript injection how-to](/how-to/network/inject-javascript-http-pages/) shows HTTP hook use in practice.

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
