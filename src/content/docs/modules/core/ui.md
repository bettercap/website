---
title: Web UI settings (ui)
description: Find Bettercap web interface settings, the default local address and port, and how the UI relates to authentication in the REST API.
sidebar:
  label: ui
---

Bettercap serves the web UI on your own machine. The default address is `127.0.0.1:8080`.

The [REST API](/modules/core/apirest/#authentication-and-transport) handles sign-in and session data. The UI and API each have their own address and port.

See [getting started with the web UI](/usage/web_ui/) for the events panel. Review the API credentials before using the interface.

## How the web interface works

The web interface is a local control surface for an active Bettercap session. It presents session activity through panels such as the events panel linked above.

The interface relies on the REST API for sign-in and session data. The UI and API each keep their own address and port settings.

The `ui on` command activates the web interface for the current session. Run it from the session you want to inspect in a browser.

While the interface runs, the session continues to accept other commands. The terminal stays available for monitoring and configuration work.

The interface reflects the state of the session that serves it. Restarting that session also restarts the listener behind the interface.

## Binding address and port

The `ui.address` parameter decides which local address accepts interface connections. Its default value is `127.0.0.1`, the loopback address of the local machine.

Loopback traffic never leaves the host through a network interface. Only processes on the same machine can reach a listener bound that way.

Change `ui.address` only when another host must reach the interface. A broader bind address exposes the listener to more network peers.

Bind the interface to an address that belongs to the chosen interface. Addresses from other interfaces will not accept local connections.

The `ui.port` parameter sets the TCP port for the interface listener. Its default value is `8080`, a common choice for local web tools.

Port numbers separate different services on the same address. Two services cannot share one address and port at the same time.

If another local service already uses port `8080`, choose a free port instead. Update your browser URL to match the configured port.

## Authentication and sessions

Sign-in and session data belong to the REST API layer. The [REST API](/modules/core/apirest/#authentication-and-transport) page covers those credentials and transport details.

Review the API credentials before opening the interface in a browser. Default or weak credentials are easy to overlook during a short session.

The UI and API keep separate address and port settings. Changing one listener address does not automatically move the other service.

Treat the interface as a window into the live session. It shows data collected by the modules running in that session.

## Practical notes

Keep the default loopback address for local work on a single machine. This limits the listener to the host you are already using.

Use a non-default port when you run several local web tools together. A dedicated port makes the Bettercap interface easier to identify.

Set `ui.address` and `ui.port` before running `ui on`. The values configured at startup determine how the listener opens.

The session event stream feeds live module output into the interface. See the [session event stream](/modules/core/eventsstream/) for the underlying data model.

The [getting started with the web UI](/usage/web_ui/) guide covers the events panel in more detail. Read it alongside this page for a complete setup picture.

## Common failure modes

A browser that cannot connect may use the wrong port. Confirm the configured `ui.port` value and the exact URL you opened.

A refused connection often means the interface is not active. Check that `ui on` ran successfully and the listener is still running.

A remote machine cannot reach a loopback listener. That is expected behavior for the default `127.0.0.1` binding.

Another process on port `8080` can prevent the listener from starting. Pick a free port and retry the activation command.

A stale browser tab can show disconnected session data. Reload the page after restarting Bettercap or changing the listener settings.

## Relationship to other modules

The web interface is part of the core module set. Core pages such as [the ticker](/modules/core/ticker/) and [the event stream](/modules/core/eventsstream/) describe session behavior.

The [network scan graph how-to](/how-to/tooling/network-scan-graph/) shows one workflow built on session data. Review it after the interface is running and authenticated.

## Configuration workflow

Start with the default loopback address and port for local browsing. Change one setting only when a specific need appears.

Confirm the session is active before opening the browser. Running `ui on` first avoids connection errors during startup.

Use `ui.address` to match the host interface you plan to use. Keep the loopback value when remote access is not required.

Use `ui.port` to avoid conflicts with other local services. Record the chosen port so the browser address stays correct.

Check the address and port before troubleshooting a failure. A typo in the port produces the same symptom as a stopped listener.

## Reading session data

The interface shows activity from the modules of the current session. Start the modules you need before opening the events view.

The REST API provides the sign-in step and session data. The UI page and API page describe different parts of the same setup.

If the interface shows no activity, confirm the expected modules are running. An idle session can be healthy even when panels look empty.

Review the credentials and connection details on the API page. Then compare them with the settings used by the interface.

## Keeping the listener local

A loopback listener keeps the interface on the machine that runs Bettercap. Other hosts cannot connect unless the bind address changes.

Prefer the default address when only local browsing is needed. This keeps the exposure of the listener small and predictable.

Pick a port that is free before starting the interface. A busy port delays activation until a free value is chosen.

Restart the interface after changing its address or port. The new values apply when the listener opens again.

Test the page after each change.

## How Tos

- [How to Turn a Network Scan into a Graph](/how-to/tooling/network-scan-graph/)

## Commands

### `ui on`

Activates the web UI.

## Parameters

| Parameter    | Default     | Description                        |
| ------------ | ----------- | ---------------------------------- |
| `ui.address` | `127.0.0.1` | Address to bind the web ui to.     |
| `ui.port`    | `8080`      | Port to bind the web ui server to. |
