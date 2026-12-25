---
title: Custom proxy routing (any.proxy)
description: Understand the role of an external proxy in Bettercap and compare its responsibilities with the built-in protocol proxies.
sidebar:
  label: any.proxy
---

Bettercap’s **any.proxy** module connects a session to a separate proxy service.

An external proxy handles the data. Its settings control which formats it accepts, how users sign in and what it logs.

Compare the [built-in proxy modules](/modules/ethernet/proxies/introduction/) to see which protocols Bettercap handles directly.

## How Tos

- [How to Intercept SSH and TCP Traffic](/how-to/network/intercept-ssh-tcp/)

## Commands

### `any.proxy on`

Start the custom proxy redirection.

### `any.proxy off`

Stop the custom proxy redirection.

## Parameters

| Parameter               | Default               | Description                                           |
| ----------------------- | --------------------- | ----------------------------------------------------- |
| `any.proxy.dst_address` | `<interface address>` | Address where the proxy is listening.                 |
| `any.proxy.dst_port`    | `8080`                | Port where the proxy is listening.                    |
| `any.proxy.iface`       | `<interface name>`    | Interface to redirect packets from.                   |
| `any.proxy.protocol`    | `TCP`                 | Proxy protocol.                                       |
| `any.proxy.src_address` |                       | Leave empty to intercept any source address.          |
| `any.proxy.src_port`    | `80`                  | Remote port to redirect when the module is activated. |

## Examples

Redirect all HTTP traffic to a local Burp proxy instance:

```bash
set any.proxy.dst_address 127.0.0.1
any.proxy on
```
