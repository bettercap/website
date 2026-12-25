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

## How the server works

The MCP module starts a server inside the bettercap process. An MCP client connects to that server and asks for tools.

The server lists its tools and runs requests from the client. Each request maps to a session action or to session data.

The client does not connect to the network directly. Bettercap performs the work with its own interface and privileges.

The server exposes five tools to every client; the table below lists them all.

A connected client can call these tools at any time. The tool list includes command execution, help, session state and recent events.

The server returns text or JSON to the client, depending on the tool.

The server inherits the rights of the bettercap process. It runs with the same user, groups and open files.

Setups often start bettercap as root, so a client gains that access through a tool call.

Review the client and its configuration before you start the module.

## Connecting a client

The transport setting controls how a client reaches the server; the default is HTTP.

A client uses the HTTP endpoint with the address and port settings. The path for the endpoint is /mcp.

The default address is loopback and the default port is 8083. Many clients can share the HTTP endpoint.

The interactive session also stays available while the server runs. The stdio transport uses standard input and output.

The client starts bettercap as a child process and messages travel as newline delimited JSON-RPC.

The interactive prompt does not start in this mode. Startup messages and logs go to standard error instead.

Use stdio when the client manages the process; the token setting adds an HTTP check.

When the token is set, a client must send an Authorization header. The header uses the Bearer token form.

Without a token the HTTP endpoint has no authentication, though loopback limits remote access.

That binding is not a substitute for a token. Set a token whenever another local process might connect.

Check the client's ability to send headers before you choose a token.

## Using the tools

The run_command tool runs one or more session commands separated by a semicolon.

The tool returns the text output of those commands. The input is parsed like input at the interactive prompt.

Only send commands you understand, since a command can change options or stop modules.

The list_commands tool returns the available commands. It includes core commands and the command handlers for each module.

Each module entry reports its name and running state, helping you find command names.

Use help for syntax or parameters; the help tool returns general help text.

Give a module name for its details; get_session returns a JSON session snapshot.

The snapshot covers the interface, gateway and discovered hosts. It also includes Wi-Fi hosts, Bluetooth hosts and environment values.

Module status appears in the same response, and this tool does not change the session.

It is useful when a client needs a quick summary. The read_events tool returns recent session events as JSON.

The limit argument caps returned events, and a small limit keeps responses readable.

Use events for activity over time and the session snapshot for current state.

## Practical notes

Start the server only when needed, and stop it with the off command afterwards.

That reduces external client access time; check the transport before sharing startup instructions.

HTTP and stdio need different client setup; test the connection with a harmless tool call.

Listing help or commands is a safe first step, then try a read only session snapshot.

Avoid running commands until you see a valid response. This confirms the transport and token settings work.

It also catches a client that starts the wrong process. Keep the token out of shell history and logs.

Use a strong value when the endpoint handles real work. Review the address setting before you start HTTP mode.

The loopback default fits local clients, while another address expands port reach.

Change it only when the client truly runs elsewhere. The stdio mode ends when the child process ends.

The HTTP mode stays up until you stop it, so plan lifecycle around the transport.

A client that expects stdio may fail against HTTP. A client that expects HTTP needs a reachable URL.

## Common failure modes

A client may fail to connect in HTTP mode. Check that the server is running on the chosen address.

Confirm the port and the /mcp path, then check the token if required.

A firewall can also block a non loopback address. A stdio client may see startup errors in logs.

Remember that the prompt is disabled in this mode and startup output goes to stderr.

A client that reads standard output as logs can choke, so point it at stderr.

Check the command line used to start bettercap; a tool call may return an error.

Read the error output before changing settings; missing module names or bad syntax are common.

Use help to check exact syntax and list_commands to confirm a handler exists.

Some commands need a module to be running first. A client may lose its connection during a long task.

Check the server process and logs, then reconnect and read the session state again.

Events may be missing after a gap, so treat returned state as current truth.

Do not assume every intermediate event was seen.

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
