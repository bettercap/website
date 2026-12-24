---
title: Web UI settings (ui)
description: Find Bettercap web interface settings, the default local address and port, and how the UI relates to authentication in the REST API.
sidebar:
  label: ui
---

The Bettercap web UI serves the browser interface on the local machine. The default UI listener is `127.0.0.1:8080`. The UI depends on the [REST API](/modules/core/apirest/#authentication-and-transport) for session data and authentication. The two listeners have separate address and port settings.

See [getting started with the web UI](/usage/web_ui/) for the events panel. Review the API credentials before using the interface.

## Commands

### `ui on`

Activates the web UI.

## Parameters

| Parameter    | Default     | Description                        |
| ------------ | ----------- | ---------------------------------- |
| `ui.address` | `127.0.0.1` | Address to bind the web ui to.     |
| `ui.port`    | `8080`      | Port to bind the web ui server to. |
