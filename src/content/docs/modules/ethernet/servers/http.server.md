---
title: HTTP file server (http.server)
description: Review local file hosting in Bettercap, the document root and listener settings, and when to choose HTTPS for a test environment.
sidebar:
  label: http.server
---

Bettercap’s **http.server** module serves files from a local directory over HTTP.

By default, the server shares the current directory. Keep private files outside it.

HTTP sends data in clear text. See [HTTPS file serving](/modules/ethernet/servers/httpsserver/) and the [server directory](/modules/ethernet/servers/introduction/).

## How the file server works

The HTTP server listens for browser and client requests on a local address. It answers each request with files from the configured document folder.

The module runs in the background while the session stays active. Commands remain available for configuration and other tasks.

Each request maps a path to a file under the document root. The server returns the matching file or an error when nothing fits.

## Selecting the document root

`http.server.path` sets the document root for the HTTP server. Its default value is `.`, the current working directory.

By default, the server shares the current directory. Keep private files outside that folder before you enable the listener.

Point the path at a dedicated folder for each test. A dedicated folder limits what clients can discover and request.

The example below serves `/var/www/html` from the command line. That folder becomes the document root for the session.

Use relative or absolute paths with care. Confirm the effective folder from the running session before you share it.

## Binding address and port

`http.server.address` sets the address used by the HTTP listener. The default follows the active interface address.

Binding to a specific address limits which network peers can reach the server. A loopback address keeps access on the local machine.

`http.server.port` sets the TCP port for incoming HTTP requests. The default value is `80`, the standard web port.

Port `80` often needs elevated permission on modern systems. Use a higher port for a quick local test when needed.

Check the address and port pair before you start the server. Another local service may already hold the chosen port.

## Plain HTTP versus HTTPS

Plain HTTP sends file content without encryption. Treat shared files as visible to anyone who can observe the traffic.

The [HTTPS file serving](/modules/ethernet/servers/httpsserver/) module adds TLS to the same file hosting role. Review certificate trust and private key storage on that page.

Choose HTTP for a short local test on a trusted link. Choose HTTPS when transport security matters for the test scenario.

Both modules share the same basic idea of a folder mapped to requests. Their security settings and listener details differ.

## Starting the server

`http.server on` starts the HTTP server in the background. `http.server off` stops the background server again.

Start the server after you set the folder and listener values. Settings changed later may need a restart to apply.

Confirm the listener started before you open a browser. The session output reports whether the command succeeded.

Stop the server when the test ends. A background listener keeps answering clients until you disable it.

## Practical notes

Serving `/var/www/html` with the one line example is a common test. The command sets the path and starts the server in one step.

Use `sudo` only when the chosen port or path needs extra rights. Port `80` is the usual case for extra permission.

Create a small set of test files in the root first. Small files make it easy to confirm which paths the server exposes.

Check file permissions for the account that runs Bettercap. A readable file is required before the server can return it.

Avoid keeping secrets in the shared directory. Remove test files when you finish the session.

## Common failure modes

A browser cannot reach a server that listens on a different address. Check `http.server.address` and compare it with the client path.

A connection refused error often shows that the server is stopped. Confirm `http.server on` ran and the listener is still active.

A missing file can come from the wrong document root. Compare `http.server.path` with the location of the file you request.

Port conflicts block the listener before it can start. Pick a free port and retry the activation command.

Permission errors appear when a low port needs more rights. Restart with the needed permission or pick a higher port.

An empty directory listing may mean a wrong path or empty folder. Check the folder contents and the configured path together.

## Configuration review

Verify the configured document directory before activating the HTTP file listener. Confirm that every shared file is accessible to the Bettercap process account.

Review the configured port and address for possible local service conflicts. Test the document path using a simple filename without spaces or symbols.

Document the listener configuration that produced a successful file response. Repeat the verification after changing the address, port or document directory.

Compare the returned server response with the requested file path and content. Observe whether the response matches the expected file type and file size.

## Operational considerations

Background operation continues until an explicit stop command is issued. Monitor session output after activation to confirm the current listener state.

Use elevated permissions only when the selected port explicitly requires privileged binding. Restrict network exposure by binding the listener to an appropriate local address.

Keep temporary test documents completely separate from private working directories. Record permission changes and restore the original configuration after testing.

## Quick review

Check the server folder before you start a test. Use small sample files that you can replace.

Open the page in a browser and note the result. Confirm that the file you expect is the one returned.

Check the address and port when a connection fails. Make one change at a time and test again.

Stop the server when the test is done. Clear test files from the folder before you finish.

Keep a short note about the settings that worked. That note makes the next test much faster.

Use HTTPS when the link needs privacy. Use plain HTTP only for short lab checks.

Review the server folder again after changing the path. A wrong path shares the wrong files.

Test one file type at a time. Simple text files are easy to check and easy to remove.

## Related pages

See the [server directory](/modules/ethernet/servers/introduction/) to compare built-in servers and their roles. See the [web server how-to](/how-to/network/host-payloads-web-server/) for a full workflow.

Review the [HTTPS module](/modules/ethernet/servers/httpsserver/) when a test needs encrypted file serving. Both pages describe the same folder based serving model.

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
