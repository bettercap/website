---
title: HTTPS file server (https.server)
description: Review Bettercap HTTPS file serving, TLS certificate settings, the document root and how the HTTPS server differs from a proxy.
sidebar:
  label: https.server
---

The Bettercap **https.server** module serves files from a local directory over HTTPS.

The certificate identifies the server to clients. Protect the private key and keep it outside the served directory.

A file server hosts local content, while the [HTTPS proxy](/modules/ethernet/proxies/httpsproxy/) handles connections between endpoints.

## How the HTTPS server works

The https.server module runs a local web server over HTTPS. It serves files from a directory on the Bettercap host.

Clients fetch those files using normal HTTPS requests. The server runs in the background while the session continues.

Turn the server on with the https.server on command. It binds to the configured address and port.

The https.server off command stops it. Stopping the server releases the listening port.

The server is separate from the proxy modules. A proxy handles connections between endpoints.

A server hosts content on the local machine. The page's distinction helps choose the right module for a task.

Common tasks include hosting payloads for a test. The linked how-to walks through that workflow.

You can also use the server for simple static pages. Keep the served folder limited to intended content.

## Certificates and keys

HTTPS uses a certificate to identify the server. The https.server.certificate parameter sets the certificate file.

Its default lives under the bettercap configuration directory. If the file does not exist, Bettercap can generate it.

The https.server.key parameter sets the private key file. It also auto generates the key when missing.

Keep the key private and outside any shared folder. Do not serve the key directory as web content.

When Bettercap generates a certificate, several fields are filled in. The certificate.bits value sets the RSA key size.

The default size is 4096 bits. The certificate.commonname value defaults to bettercap.

Other fields describe the certificate owner. The certificate.country defaults to US.

The certificate.organization defaults to bettercap devteam. The certificate.organizationalunit defaults to the bettercap website.

The certificate.locality field has no default value. Set it when your certificate fields need a specific locality.

Generated values may not match a real organization. Clients will still show certificate warnings for self-signed files.

## Serving files

The https.server.path parameter selects the document root. The default is the current directory.

Set it to a folder holding only the files you want served. The linked example serves /var/www/html.

The https.server.address parameter controls the bind address. By default the server uses the active interface address.

Set a specific address on a multi-homed host. The server listens only on that address.

The https.server.port parameter sets the listening port. The default port is 443, the usual HTTPS port.

Binding port 443 may require elevated privileges. Choose another port when running without those privileges.

## Practical notes

Check the document root before starting the server. The default path serves the current working directory.

That can expose more files than you intend. Point the path at a dedicated folder instead.

Decide on certificate handling before clients connect. Auto generated certificates are convenient for quick tests.

Clients may warn because the certificate is self-signed. Use a certificate the client trusts when warnings matter.

The one-line example starts Bettercap and enables the server. It sets https.server.path in the eval string.

Then it calls https.server on in the same command. This keeps the setup compact for a quick task.

Verify reachability from a client machine. Request a known file from the served folder.

Check the event stream for server activity. Confirm the bind address and port match the client's target.

## Common failure modes

A port conflict stops the server from binding. Another process may already use port 443.

Check listeners on the host before starting. Change https.server.port when a conflict exists.

Permission denied errors can appear on low ports. Privileges matter for ports below 1024.

Run with the needed rights or pick a higher port. Keep the test setup consistent across restarts.

Certificate errors are common with generated files. Clients may reject an unknown or self-signed certificate.

Compare the certificate file with what the client expects. Replace it and restart the server.

Missing files usually mean a wrong document root. Check https.server.path against the requested path.

Confirm the file exists under that folder. Use the exact file name in the request.

Place only the files for the test in the server folder. Remove drafts, backups and private notes from it.

The server can serve any file under that path. A clean folder avoids accidental sharing.

List the folder before each run. Check every file name and extension in the list.

Remove files that the test does not need. Update the list after you make changes.

Test the server from a second machine. Open the full address with the right port.

Check that the page loads without a certificate error. Use a known file name for the test.

Check the server status in the session. The module reports start and stop events.

Read those events when the page does not load. A failed start often names the reason.

Keep notes on the certificate fields you set. Note the common name and key size.

These values help you find the right certificate later. They also make a second run easier to repeat.

Stop the server when the test is done. Close any other modules that used its files.

Check that the port is free again. Move test files out of the folder if they are sensitive.

## How Tos

- [How to Host Payloads with a Built-In Web Server](/how-to/network/host-payloads-web-server/)

## Commands

### `https.server on`

Start the HTTPS server in the background.

### `https.server off`

Stop the HTTPS server in the background.

## Parameters

| Parameter                                     | Default                       | Description                                                               |
| --------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------- |
| `https.server.address`                        | `<interface address>`         | Address to bind the HTTPS server to.                                      |
| `https.server.certificate`                    | `~/.bettercap-httpd.cert.pem` | TLS certificate file (will be auto generated if filled but not existing). |
| `https.server.certificate.bits`               | `4096`                        | Number of bits of the RSA private key of the generated HTTPS certificate. |
| `https.server.certificate.commonname`         | `bettercap`                   | Common Name field of the generated HTTPS certificate.                     |
| `https.server.certificate.country`            | `US`                          | Country field of the generated HTTPS certificate.                         |
| `https.server.certificate.locality`           |                               | Locality field of the generated HTTPS certificate.                        |
| `https.server.certificate.organization`       | `bettercap devteam`           | Organization field of the generated HTTPS certificate.                    |
| `https.server.certificate.organizationalunit` | `https://bettercap.org/`      | Organizational Unit field of the generated HTTPS certificate.             |
| `https.server.key`                            | `~/.bettercap-httpd.key.pem` | TLS key file (will be auto generated if filled but not existing).         |
| `https.server.path`                           | `.`                           | Server folder.                                                            |
| `https.server.port`                           | `443`                         | Port to bind the HTTPS server to.                                         |

## Examples

One liner to serve `/var/www/html`:

```sh
sudo bettercap -eval "set https.server.path /var/www/html; https.server on"
```
