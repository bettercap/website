---
title: Web UI settings (ui)
description: Find Bettercap web interface settings, the default local address and port, and how the UI relates to authentication in the REST API.
sidebar:
  label: ui
---

Bettercap serves the web UI on your own machine. The default address is `127.0.0.1:8080`.

The [REST API](/modules/core/apirest/#authentication-and-transport) handles sign-in and session data. The UI and API each have their own address and port.

See [getting started with the web UI](/usage/web_ui/) for the events panel. Review the API credentials before using the interface.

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
