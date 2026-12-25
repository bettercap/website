---
title: Custom proxy routing (any.proxy)
description: Understand the role of an external proxy in Bettercap and compare its responsibilities with the built-in protocol proxies.
sidebar:
  label: any.proxy
---

Bettercap’s **any.proxy** module connects a session to a separate proxy service.

An external proxy handles the data. Its settings control which formats it accepts, how users sign in and what it logs.

Compare the [built-in proxy modules](/modules/ethernet/proxies/introduction/) to see which protocols Bettercap handles directly.

## How custom routing works

The any.proxy module connects a Bettercap session to a separate proxy service. The external proxy handles the traffic and its own settings.

Bettercap redirects matching traffic to the destination address and port. The external service then applies its own rules and logging.

Its settings control which formats it accepts, how users sign in and what it logs. Review those settings outside Bettercap before you start a test.

## Starting and stopping redirection

`any.proxy on` starts the custom proxy redirection. `any.proxy off` stops the custom proxy redirection.

The module stays active until you stop it. Plan your test window before you enable the redirection.

Check the destination service before you start the module. If the external proxy is not listening, redirected traffic has nowhere to go.

## Setting the destination proxy

`any.proxy.dst_address` sets the address where the proxy listens. The default follows the interface address of the current session.

`any.proxy.dst_port` sets the port where the proxy listens. The default value is `8080`.

Set the destination to the address and port of the running proxy. The values must match the service you want to receive the traffic.

A loopback destination keeps the proxy on the same machine. Use it when the external service runs locally beside Bettercap.

## Source and destination ports

`any.proxy.src_port` sets the remote port to redirect. The default value is `80`, the standard HTTP port.

Traffic aimed at that remote port is redirected while the module is active. Change the value when your test uses a different remote port.

`any.proxy.src_address` sets the source address to intercept. Leave it empty to intercept any source address.

An empty source address covers all clients on the link. Set a value when you want a narrower test scope.

## Interface and protocol

`any.proxy.iface` sets the interface to redirect packets from. The default follows the active interface name.

Pick the interface that carries the traffic you plan to test. Traffic on other interfaces will not match the rule.

`any.proxy.protocol` sets the proxy protocol. The default value is `TCP`.

Match the protocol to the external service you run. A mismatch between the rule and the listener can stop traffic from flowing.

## Understanding traffic matching

A redirect rule depends on the interface, protocol, source and remote port. The module checks these fields before it sends traffic to the destination.

Leaving the source address empty makes the rule match any client. Other fields still decide which packets match the rule.

The remote port value selects traffic aimed at that port. Traffic to other remote ports follows its normal path.

## Verification steps

Send one request from a test client after you enable the module. Watch the external proxy logs for the matching request.

Compare the observed request with the settings in the session. The source and destination values should explain what the proxy saw.

Turn redirection off and repeat the request. The request should then follow its normal path again.

Record the observed result for later comparison. A short note makes a later retest faster and clearer.

## Practical notes

Start the external proxy before you enable Bettercap redirection. That order keeps the destination ready for the first packet.

Check the destination address and port together. Both values must point to the same listening service.

Keep the redirect scope narrow during early tests. A specific source address or remote port is easier to check.

Use the interface value to match the link under test. A wrong interface leaves the relevant traffic unchanged.

Record the module settings used during a test. Notes help you repeat the same redirection later.

Stop redirection with `any.proxy off` when the test ends. The external proxy can then continue on its own settings.

## Common failure modes

Traffic may stop when the destination proxy is not listening. Confirm the service address and port before you retry.

A port mismatch sends traffic to the wrong listener. Compare `any.proxy.dst_port` with the proxy service port.

A wrong interface leaves test traffic unredirected. Check `any.proxy.iface` against the active network link.

A narrow source address can skip clients you meant to test. Leave `any.proxy.src_address` empty to cover any source.

A protocol mismatch can break the redirection path. Set `any.proxy.protocol` to match the external service.

## Simple test steps

Start the local proxy first and wait for it to listen. Then turn on Bettercap redirection for the test.

Pick one client and send one plain request. Keep the test small so the result is easy to read.

Look at the proxy screen for the new request. Check that the address and port look right.

Turn the redirection off and send the request again. The request should now take its old path.

## Checking the result

Check the port first when no traffic shows up. A wrong port sends the request to an empty spot.

Check the interface next when other traffic still flows. The rule only acts on the link you name.

Check the source field when some clients are skipped. An empty field lets the rule match any client.

Write the working values in a short note. Use the note the next time you run the same test.

Stop the local proxy when the test is done. Close the tool so no old rule stays in mind.

Watch the first few requests by hand. A quick look shows if the route works at all.

Use one change at a time and test after each. That habit makes a wrong step easy to spot.

Keep the local proxy on the same host at first. A short path is easier to check than a long one.

## Related pages

See the [built-in proxy comparison](/modules/ethernet/proxies/introduction/) for modules that handle protocols directly. See the [SSH and TCP interception how-to](/how-to/network/intercept-ssh-tcp/) for a related traffic workflow.

The [JavaScript guide](/usage/scripting/) describes scripted hooks for built-in proxies. Use it when a built-in module fits your test better.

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
