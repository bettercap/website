---
title: Getting started with the web UI
description: Explore the Bettercap web interface, understand the events panel and find local UI settings and REST API authentication guidance.
sidebar:
  label: Web UI
  order: 1
---

## Web dashboard

The Bettercap web dashboard shows devices and session events in your browser. The [interactive console](/usage/interactive_session/) offers a text view of the same session.

The page shows live session data in a normal browser. It reads that data from the same session as the console.

The events panel lists records in time order. Each row shows an event that a module reported.

Timestamps help you see what changed and when. Use them when a report needs a clear order of events.

The event table links to module details in this guide. Look up an event name when a row is unclear.

Device views use the same endpoint records as the console. A host in the browser also appears in `net.show`.

<img src="https://raw.githubusercontent.com/bettercap/media/master/ui-events.png" alt="Bettercap web UI showing the events panel with a list of network events captured during a session" />

*The events panel shows a timeline of observations from the current session.* See the [event stream](/modules/core/eventsstream/) for event names and [network graphs](/modules/core/graph/) for relationships between devices.

The easiest way to use bettercap is through the official **[web UI](https://github.com/bettercap/ui)**.

First, install the [latest version of bettercap](https://github.com/bettercap/bettercap/releases). Then run:

```bash
sudo bettercap -eval "ui on"
```

By default, the interface opens at `http://127.0.0.1:8080/`.

## Start the web UI

Run Bettercap with the `-eval "ui on"` command shown above. The command turns on the UI module and starts its server.

The server listens on the loopback address by default. Other machines on your network cannot reach it in that state.

Open the address in a browser on the same machine. You should see the events panel with the current session data.

The UI module is controlled by the `ui on` and `ui off` commands. Its settings use the `ui.address` and `ui.port` names.

Keep the default address unless you need remote access. Changing the bind address lets other hosts reach the interface.

Sign-in uses the REST API credentials. The UI has its own address and port independent of the API server.

## Settings and sign-in

`ui.address` sets the address the web server binds to. Its default value is `127.0.0.1`, which is the local loopback address.

`ui.port` sets the port for the web server. Its default value is `8080`, as shown in the start command above.

The [REST API](/modules/core/apirest/#authentication-and-transport) handles sign-in and session data for the page. Review its authentication settings before you share the interface.

The API defaults to basic authentication with a known user and password. Both credentials must be non-empty for the check to pass.

Replace the default user and password with values from your setup. Basic authentication alone does not encrypt traffic.

TLS needs both a certificate path and a key path. Set both values so the API server can start with HTTPS.

The UI and API can use different addresses and ports. Confirm the API address when the browser cannot load session data.

Authentication settings live in the API configuration rather than the UI settings. Verify both sets of values when a browser request is rejected.

Transport encryption protects credentials in transit over a network. Enable TLS when the interface is reachable from other machines.

## Read the event timeline

The events panel is a view of the session event stream. Each row is a record with an event tag and data fields.

Modules report events when they see a new device or a change. For example, host discovery adds endpoint records to the stream.

An event row can include addresses, device names or other fields. The fields depend on the module that produced the event.

You can hide noisy events with an ignore filter in the console. `events.ignore FILTER` adds a pattern to that filter list.

`events.include FILTER` removes a pattern you added earlier. `events.filters` prints the current list of patterns.

`events.show LIMIT` prints recent events from the stream buffer. Use a limit when the buffer holds too many rows.

`events.clear` removes the current rows from the buffer. The session buffer and the browser view then start fresh.

The events stream starts by default with each new session. You can change the startup module list with `-autostart`.

Filters apply to the stream before rows reach the view. A broad pattern can hide events you still need.

The [event stream](/modules/core/eventsstream/) page lists event names and their meaning. Check that list when you need to understand a row.

## Use the browser with the console

The browser and the console show the same session. A module you start in the console appears in the page data.

Some tasks are faster in the console with direct commands. The web page is useful for browsing events and device history.

The REST API returns the same data to other local tools. You can read JSON snapshots or follow events over a socket.

The page loads its data over HTTP from the API server. If the page is blank, check that both modules are running.

Session data stays available while the process runs. Restarting Bettercap starts a fresh session with a new buffer.

The default setup keeps traffic on your own machine. Moving the server to another address widens who can connect.

The [installation guide](/project/installation/) covers other ways to install Bettercap. Use the same start command after install.

## Common checks

If the address does not load, confirm the UI module is on. Run `active` in the console to list running modules.

Check the bound address and port with `get ui.address` and `get ui.port`. A busy port stops the server from starting.

If sign-in fails, review the API user and password values. The API rejects requests when either value is empty.

If events are missing, confirm the module that emits them is running. `events.show` helps you see what reached the stream.

A filter left in place can hide rows without an error. Print the filters and clear patterns you no longer need.

Configuration values control how the server binds its socket and handles incoming connections. Review those values carefully before you expose the interface to a wider network.

Authentication failures usually indicate a mismatch between the browser session and the configured API credentials. Confirm the server restarted after you changed those values.

- [UI settings](/modules/core/ui/) control the web address and port.
- The [REST API](/modules/core/apirest/#authentication-and-transport) handles sign-in and session data.
- The [installation guide](/project/installation/) covers other ways to install Bettercap.
