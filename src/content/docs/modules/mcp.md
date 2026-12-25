---
title: Model Context Protocol server (MCP)
description: Compare HTTP and stdio for the Bettercap MCP server. Review session permissions, authentication and differences from the REST API.
sidebar:
  label: MCP
  order: 6
---

This module exposes the bettercap session to AI agents over the [Model Context Protocol](https://modelcontextprotocol.org) (MCP).

The server exposes the session command dispatcher. New modules can expand what a connected client can do.

:::caution
A connected MCP client can run **any** Bettercap command. It inherits the process privileges, which often include root access.

The HTTP transport binds to `127.0.0.1` and has **no authentication** unless `mcp.token` is set.

:::

For session data, compare [snapshots, streams and file exports](/modules/core/apirest/#choosing-an-integration) with the [web interface](/usage/web_ui/).

The [interface guide](/project/introduction/#choose-an-interface) explains how access differs between clients.

## How Tos

- [How to Control Bettercap with AI Agents via MCP](/how-to/tooling/control-bettercap-mcp-ai/)

## Commands

### `mcp on`

Start the MCP server.

### `mcp off`

Stop the MCP server.

## Transports

The `mcp.transport` parameter selects how the server is reached:

| Transport | Description                                                                                                                                                                             |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `http`    | Streamable HTTP server on `http://<mcp.address>:<mcp.port>/mcp`. More than one client can connect and the interactive session stays available.                                            |
| `stdio`   | Newline delimited JSON-RPC over standard input and output, for clients that start bettercap as a child process. While it runs, the interactive prompt is not started and the startup banner and logs go to stderr. |

## Tools

The server exposes five tools to the agent:

| Tool             | Description                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `run_command`    | Execute one or more bettercap commands separated by `;`, exactly as typed at the interactive prompt, and return their textual output. |
| `list_commands`  | List every available command: the core commands and, for each module, its name, description, running state and command handlers.      |
| `help`           | Return the general help text, or the commands and parameters of a module when given its name.                                         |
| `get_session`    | Return a JSON snapshot of the session: interface, gateway, discovered LAN, WiFi and BLE hosts, environment variables and module status. |
| `read_events`    | Return the most recent session events as JSON. The `limit` argument caps how many are returned.                                        |

## Parameters

| Parameter       | Default     | Description                                                                                                        |
| --------------- | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| `mcp.transport` | `http`      | Transport to use, either `http` (Streamable HTTP) or `stdio` (JSON-RPC over stdin and stdout).                      |
| `mcp.address`   | `127.0.0.1` | Address to bind the Streamable HTTP server to.                                                                     |
| `mcp.port`      | `8083`      | Port to bind the Streamable HTTP server to.                                                                        |
| `mcp.token`     |             | If set, the HTTP endpoint requires an `Authorization: Bearer <token>` header.                                       |

## Examples

Start the Streamable HTTP server on the default address `http://127.0.0.1:8083/mcp`, protected by a token:

```bash
set mcp.token change-me
mcp on
```

Start bettercap as a child process speaking MCP over stdio:

```bash
sudo bettercap -eval "set mcp.transport stdio; mcp on"
```
