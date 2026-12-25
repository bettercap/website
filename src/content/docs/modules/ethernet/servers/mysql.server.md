---
title: MySQL client safety (mysql.server)
description: Review the purpose of the Bettercap MySQL lab module and the client-side safeguards relevant to LOCAL INFILE handling.
sidebar:
  label: mysql.server (rogue)
---

Bettercap’s **mysql.server** module simulates an untrusted MySQL server to assess how a client handles local file requests. Exposure depends on client settings and file system permissions.

Use only isolated test clients and sample data. Review [MySQL’s guidance on local files](https://dev.mysql.com/doc/refman/8.4/en/load-data-local-security.html) for client restrictions and server identity checks.

See the [server comparison](/modules/ethernet/servers/introduction/) for other service types.

## How Tos

- [How to Steal Files with a Rogue MySQL Server](/how-to/network/rogue-mysql-file-theft/)

## Commands

### `mysql.server on`

Start the **rogue MySQL server**.

### `mysql.server off`

Stop the **rogue MySQL server**.

## Parameters

| Parameter              | Default               | Description                                                                      |
| ---------------------- | --------------------- | -------------------------------------------------------------------------------- |
| `mysql.server.address` | `<interface address>` | Address to bind the mysql server to.                                             |
| `mysql.server.infile`  | `/etc/passwd`         | File you want to read. UNC paths are also supported.                             |
| `mysql.server.outfile` |                       | If filled, the INFILE buffer will be saved to this path instead of being logged. |
| `mysql.server.port`    | `3306`                | Port to bind the mysql server to.                                                |

## How the test server works

The **mysql.server** module simulates an untrusted MySQL server. It helps assess how a client handles local file requests.

The module listens on a chosen address and port. It acts as a server for the test client.

When a client connects, the module can request a local file. The client decides whether to send that file.

The module records the returned data as an INFILE buffer. You can log that buffer or save it to a file.

This test shows how client settings and file permissions affect exposure. Check both sides before you judge a result.

## Client settings

A MySQL client may allow local file reads. The example uses the `--enable-local-infile` option.

Client settings can block or permit local file requests. Exposure depends on those client settings and file system permissions.

File system permissions also limit what the client can read. A file outside the client's reach will not return data.

Use isolated test clients and sample data for this module. The page links MySQL guidance for client restrictions and server identity checks.

## Choosing server settings

`mysql.server.address` sets the bind address. Its default is the local interface address.

`mysql.server.port` sets the listening port. The default port is `3306`.

The module uses these values to accept test connections. Set them to match the client connection target.

`mysql.server.infile` names the file to request. The default value is `/etc/passwd`.

The value can also be a UNC path. The table notes that UNC paths are supported.

`mysql.server.outfile` controls where the returned buffer goes. If empty, the buffer is logged.

If set, the buffer is saved to that path instead of being logged. Confirm the path before you start the server.

## Running a test

Start the server with `mysql.server on`. Stop it with `mysql.server off`.

You can start it with a single evaluation command. The example sets `mysql.server.infile` to `/etc/hosts` first.

Connect to the server from a test client. Use the port and address from the module settings.

The example client command connects as root to a given host. It also enables local infile support.

Observe the buffer in Bettercap or at the outfile path. The location depends on the `outfile` setting.

## Practical notes

Use sample files for initial tests. A harmless file shows client behavior without exposing real data.

Check the client option before you test. Local infile must be allowed for the client to send a file.

Review file permissions on the test client. A readable sample file gives a predictable result.

Keep the test host isolated from other systems. The module is meant for controlled test clients.

Choose a port that does not conflict with another service. The default `3306` may already be in use.

Confirm the bind address before connecting. The default uses the interface address.

A UNC path may depend on network access. Verify that the client can reach the target path.

## Capturing the result

By default the INFILE buffer is logged. That log shows what the client returned.

Set `mysql.server.outfile` to store the buffer in a file. The file then holds the returned data instead of the log entry.

Pick an output path you can inspect later. Check that the process can write to that location.

The buffer may contain binary bytes. Use a tool that handles binary content when you review it.

Review the output only for the sample data in your test. Delete the saved buffer when the test ends.

## Common failure modes

No connection may reach the server. Check the bind address and port against the client command.

A client may refuse the local file request. Check its local infile setting and client policy.

A file request may return no data. Check file system permissions on the client side.

A wrong outfile path can lose the saved buffer. Check the directory and write permissions first.

A busy port can prevent the module from starting. Pick another port and update the client command.

A UNC path can fail without network access. Confirm the path and network reach from the client.

## Understanding exposure

Exposure from a local file request depends on two separate controls. The client setting must allow local reads, and the file must be readable.

A restrictive client configuration can stop the request before file access occurs. Review that configuration before you attribute a result to file permissions.

Server identity checks also affect whether a client trusts the connection. MySQL guidance covers those checks and related client restrictions.

Use sample data with predictable contents for verification. That makes the returned INFILE buffer easy to recognize in logs.

Record the client command and module settings for each run. Comparable records help separate configuration changes from permission changes.

## Simple checks

Keep the test client on an isolated network segment. Other clients should not connect to the test server.

Check the listening port before you run the client. A port conflict prevents the server from starting.

Use a small sample file with known contents. That makes the returned buffer easy to verify.

Stop the module after you collect the buffer. The stopped server no longer accepts test connections.

Keep notes about the client option and server settings. They explain differences between test runs.

## Related views

The [server comparison](/modules/ethernet/servers/introduction/) lists other service types. Use it to pick the server that matches the test.

Read the [How To](/how-to/network/rogue-mysql-file-theft/) for the full example workflow. It shows the server and client steps together.

Review [MySQL’s guidance on local files](https://dev.mysql.com/doc/refman/8.4/en/load-data-local-security.html) for client restrictions and server identity checks.

## Examples

Start the server and read `/etc/hosts` from connecting clients:

```bash
sudo bettercap -eval "set mysql.server.infile /etc/hosts; mysql.server on"
```

Connect to test and see the file output in bettercap:

```bash
mysql -u root -h 192.168.1.123 -pasdsasad --enable-local-infile
```
