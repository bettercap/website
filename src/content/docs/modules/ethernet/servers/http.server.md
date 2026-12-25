---
title: HTTP file server (http.server)
description: Review local file hosting in Bettercap, the document root and listener settings, and when to choose HTTPS for a test environment.
sidebar:
  label: http.server
---

Bettercap’s **http.server** module serves files from a local directory over HTTP.

By default, the server shares the current directory. Keep private files outside it.

HTTP sends data in clear text. See [HTTPS file serving](/modules/ethernet/servers/httpsserver/) and the [server directory](/modules/ethernet/servers/introduction/).

## How Tos

- [How to Host Payloads with a Built-In Web Server](/how-to/network/host-payloads-web-server/)

## Commands

### `http.server on`

Start the HTTP server in the background.

### `http.server off`

Stop the HTTP server in the background.

## Parameters

| Parameter             | Default               | Description                         |
| --------------------- | --------------------- | ----------------------------------- |
| `http.server.address` | `<interface address>` | Address to bind the HTTP server to. |
| `http.server.path`    | `.`                   | Server folder.                      |
| `http.server.port`    | `80`                  | Port to bind the HTTP server to.    |

## Examples

One liner to serve `/var/www/html`:

```bash
sudo bettercap -eval "set http.server.path /var/www/html; http.server on"
```
