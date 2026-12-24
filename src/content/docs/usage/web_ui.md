---
title: Getting started with the web UI
description: Explore the Bettercap web interface, understand the events panel and find local UI settings and REST API authentication guidance.
sidebar:
  label: Web UI
  order: 1
---

## Web dashboard

The Bettercap web dashboard shows devices and session events in your browser. The [interactive console](/usage/interactive_session/) offers a text view of the same session.

<img src="https://raw.githubusercontent.com/bettercap/media/master/ui-events.png" alt="Bettercap web UI showing the events panel with a list of network events captured during a session" />

*The events panel shows a timeline of observations from the current session.* See the [event stream](/modules/core/eventsstream/) for event names and [network graphs](/modules/core/graph/) for relationships between devices.

The easiest way to use bettercap is through the official **[web UI](https://github.com/bettercap/ui)**.

First, install the [latest version of bettercap](https://github.com/bettercap/bettercap/releases). Then run:

```bash
sudo bettercap -eval "ui on"
```

By default, the interface opens at `http://127.0.0.1:8080/`.

- [UI settings](/modules/core/ui/) control the web address and port.
- The [REST API](/modules/core/apirest/#authentication-and-transport) handles sign-in and session data.
- The [installation guide](/project/installation/) covers other ways to install Bettercap.
