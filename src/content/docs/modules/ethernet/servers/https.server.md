---
title: HTTPS file server (https.server)
description: Review Bettercap HTTPS file serving, TLS certificate settings, the document root and how the HTTPS server differs from a proxy.
sidebar:
  label: https.server
---

The Bettercap **https.server** module serves files from a local directory over HTTPS.

The certificate identifies the server to clients. Protect the private key and keep it outside the served directory.

A file server hosts local content, while the [HTTPS proxy](/modules/ethernet/proxies/httpsproxy/) handles connections between endpoints.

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
