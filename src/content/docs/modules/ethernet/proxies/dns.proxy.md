---
title: DNS proxy and DNS over TLS (dns.proxy)
description: Review supported DNS transports, scripting and certificate settings in the Bettercap DNS proxy and compare it with local service discovery.
sidebar:
  label: dns.proxy
---

The Bettercap **dns.proxy** module processes DNS queries and replies in real time. It can be used for DNS spoofing, redirection, logging, or injection of custom DNS responses.

It supports **UDP**, **TCP**, and **TCP-TLS** protocols, with automatic generation of a self-signed certificate if needed.

The DNS proxy supports JavaScript extensions, as do the HTTP and HTTPS proxies.

A DNS proxy processes resolver traffic. [Multicast DNS](/modules/ethernet/servers/mdnsserver/) publishes local service information.

See [proxy protocols](/modules/ethernet/proxies/introduction/) for the extension model.

## How the DNS proxy works

A DNS query asks a resolver to translate a name into an address. The dns.proxy module receives queries and replies in real time.

It can log them, alter them or answer them directly. This makes it a base for DNS spoofing and redirection.

By default the module forwards queries to an upstream resolver. The dns.proxy.nameserver parameter selects that resolver.

The default value is the public resolver 1.1.1.1. Change it when your test needs a local resolver.

The proxy also supports automatic port redirection. The dns.port value selects the DNS port to redirect.

The default is port 53, the standard DNS port. The dns.proxy.port value selects the local listening port.

## Transports and ports

The dns.proxy.protocol parameter accepts three transport values. These are udp, tcp and tcp-tls.

UDP is the default for normal DNS queries. TCP handles cases where larger replies are needed.

The tcp-tls option carries DNS inside a TLS session.

Each transport has different client behavior. Many stub resolvers use UDP first.

They may retry over TCP after a truncated reply. Pick the transport that matches the clients under test.

The bind address comes from dns.proxy.address. It defaults to the active interface address.

Set an explicit address when the host has multiple interfaces. The listener only sees traffic sent to that address.

## Resolver and certificates

The upstream resolver receives queries the proxy forwards. Point dns.proxy.nameserver at a resolver you trust for the test.

A slow resolver makes every lookup feel slow. A reachable resolver avoids timeouts during debugging.

The TLS mode needs a certificate and key. The certificate path is set by dns.proxy.certificate.

The key path is set by dns.proxy.key. Bettercap can generate a self-signed certificate when needed.

The default files live in the bettercap certificate authority paths.

Clients must trust the certificate used for TLS. Without trust, clients reject the protected DNS session.

Install the certificate on test clients before enabling TLS mode. Keep the private key out of shared folders.

## Client filters

The dns.proxy.blacklist value skips clients while proxying. Entries are client IPs separated by commas.

Wildcards are allowed in the patterns. This lets you leave infrastructure resolvers alone during a test.

The dns.proxy.whitelist value works when a blacklist is present. It selects client IPs to proxy from that wider set.

A wildcard blacklist with a short whitelist gives a focused test. Review both lists before starting the proxy.

## Scripting a DNS module

Set dns.proxy.script to load a JavaScript proxy module. The module must declare at least one expected function.

The onLoad function runs when the script loads. The onExit function runs when the module stops.

The onRequest hook sees the query before it goes upstream. It can inspect or change the request there.

The onResponse hook sees the reply after the resolver answers. It can adjust the reply before the client receives it.

The onCommand hook handles unknown session commands. Return true when your function handles the command.

That stops the normal session error for that input. The runtime is limited to ES5, like the other proxy modules.

## Builtin helpers

Modules can read and write local files with builtins. readFile loads a file as a string.

writeFile saves a string and reports errors. readDir lists a directory as a string array.

Logging helpers write messages to the session. log_info, log_warn and log_error set different levels.

log is a short form of log_info. These messages help trace DNS activity during a test.

Event helpers connect scripts to session events. onEvent registers a callback for an event tag.

removeEventListener clears a prior callback. addSessionEvent emits a custom event from the script.

## Common failure modes

No queries arrive when redirection is off or blocked. Confirm dns.proxy.redirect and the transport settings.

Check that clients point at the right DNS server. Firewall rules can still bypass the proxy after a failed start.

Upstream failures look like slow or missing answers. Test dns.proxy.nameserver from the Bettercap host.

Switch to a reachable resolver for debugging. Return to the intended resolver once the path works.

TLS mode fails when clients do not trust the certificate. Check that certificate and key files exist and match.

Verify the client trust store includes the certificate. Start with UDP to isolate transport problems from trust issues.

A script that fails to load leaves the proxy without hooks. Read the session log for the reported error.

Confirm that hook names match the documented list. Test the script with one hook before adding more.

The proxy logs are the first place to look. They show queries that reach the local port.

Check the source and target values shown there. A mismatch points to a redirect or bind issue.

Keep the redirect rules under review during long tests. Remove the rules when the proxy stops.

Leftover rules can send DNS traffic to a closed port. Confirm the client can resolve names after cleanup.

## How Tos

- [How to Hack DNS with Spoofing](/how-to/network/dns-spoofing/)

## Commands

### `dns.proxy on`

Start the DNS proxy.

### `dns.proxy off`

Stop the DNS proxy.

## Parameters

| Parameter               | Default                    | Description                                                                                 |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| `dns.port`              | `53`                       | DNS port to redirect when the proxy is activated.                                           |
| `dns.proxy.address`     | `<interface address>`      | Address to bind the DNS proxy to.                                                           |
| `dns.proxy.blacklist`   |                            | Comma separated list of client IPs to skip while proxying (wildcard allowed).               |
| `dns.proxy.certificate` | `~/.bettercap-ca.cert.pem` | DNS proxy certification authority TLS certificate file.                                     |
| `dns.proxy.key`         | `~/.bettercap-ca.key.pem`  | DNS proxy certification authority TLS key file.                                             |
| `dns.proxy.nameserver`  | `1.1.1.1`                  | DNS resolver address.                                                                       |
| `dns.proxy.port`        | `8053`                     | Port to bind the DNS proxy to.                                                              |
| `dns.proxy.protocol`    | `udp`                      | Network protocol for the DNS proxy server to use. Accepted values: `udp`, `tcp`, `tcp-tls`. |
| `dns.proxy.redirect`    | `true`                     | Enable or disable port redirection with iptables.                                           |
| `dns.proxy.script`      |                            | Path of a JS proxy script.                                                                  |
| `dns.proxy.whitelist`   |                            | Comma separated list of client IPs to proxy if the blacklist is used.                       |

### Modules

Each JavaScript extension must declare at least one of the functions below.

```js
// called when the script is loaded
function onLoad() {
  // ...
}

// called when the module is stopped
function onExit() {
  // ...
}

// called when the DNS request is received by the proxy
// and before it is sent to the real resolver.
function onRequest(req, res) {
  // ...
}

// called when the DNS request is sent to the real resolver
// and a response is received.
function onResponse(req, res) {
  // ...
}

// called every time an unknown session command is typed,
// proxy modules can optionally handle custom commands this way:
function onCommand(cmd) {
  if (cmd == "test") {
    /*
     * Custom session command logic here.
     */

    // tell the session we handled this command
    return true;
  }
}
```

#### Builtin Functions

The JS interpreter is [limited to ES5](https://github.com/robertkrimen/otto?tab=readme-ov-file#caveat-emptor) (no for/of, typed arrays, classes... )

Modules can use the following builtin functions.

| Function                                    | Description                                                                   |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| `readDir("/path/")`                         | Return the contents of a directory as a string array.                         |
| `readFile("/path/to/file")`                 | Return the contents of a file as a string.                                    |
| `writeFile("/path/to/file", "hello world")` | Write the string `hello world` to a file, returns `null` or an error message. |
| `log_debug("message")`                      | Log a message in the interactive session (its level will be `DEBUG`).         |
| `log_info("message")`                       | Log a message in the interactive session (its level will be `INFO`).          |
| `log_warn("message")`                       | Log a message in the interactive session (its level will be `WARNING`).       |
| `log_error("message")`                      | Log a message in the interactive session (its level will be `ERROR`).         |
| `log_fatal("message")`                      | Log a message in the interactive session (its level will be `FATAL`).         |
| `log("message")`                            | Shortcut for `log_info("message")`.                                           |
| `btoa("message")`                           | Encode a message to base64.                                                   |
| `atob("bWVzc2FnZQ==")`                      | Decode a message from base64.                                                 |
| `gzipCompress("plaintext data")`            | Compress a string using gzip encoding.                                        |
| `gzipDecompress(")9�\+�I��+I�(QHI,I����")`  | Decompress a gzip encoded string.                                             |
| `env("iface.ipv4")`                         | Read a variable.                                                              |
| `env("foo", "bar")`                         | Set a variable.                                                               |
| `run("command")`                            | Execute a shell command and return the output as a string.                    |
| `fileExists("/path/to/file")`               | Return `true` if the file exists, otherwise `false`.                          |
| `loadJSON("/path/to/file.json")`            | Load and parse a JSON file, returns a JS object.                              |
| `saveJSON("/path/to/file.json", object)`    | Serialize and save a JS object as JSON to the specified file.                 |
| `saveToFile("/path.txt", "data")`           | Save raw string data to a file.                                               |
| `onEvent("event.tag", callback)`            | Register a JS callback for the given session event tag.                       |
| `removeEventListener("event.tag")`          | Remove a previously registered event listener for the given tag.              |
| `addSessionEvent("tag", data)`              | Trigger a session event from within the script with a custom tag and payload. |
