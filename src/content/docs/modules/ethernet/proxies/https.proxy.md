---
title: HTTPS proxy and TLS trust (https.proxy)
description: Review how the Bettercap HTTPS proxy handles TLS certificates, client trust and JavaScript extensions in an authorized test environment.
sidebar:
  label: https.proxy
---

Bettercap’s **https.proxy** is a transparent HTTPS proxy with JavaScript support. Certificate trust is a key difference from the HTTP proxy.

:::note[Release coverage]
The malformed certificate section covers changes made after [release 2.43.0](https://github.com/bettercap/bettercap/releases/tag/v2.43.0). Check the [installed release](/modules/core/update/) when comparing certificate behavior.
:::

When used with a [spoofer](/modules/ethernet/spoofers/introduction/), all **HTTPS traffic** redirects to this proxy.
Port redirections are handled automatically.

:::note
When proxying a new **TLS connection**, bettercap fetches the original certificate from the target host.
It then re-signs the full chain on the fly using its own **CA**.

:::

Clients independently validate certificates. Treat trust failures as meaningful and keep test certificates confined to managed lab environments.

Compare [HTTP support](/modules/ethernet/proxies/httpproxy/) and the [JavaScript runtime](/usage/scripting/).

## How Tos

- [How to Intercept HTTPS Traffic](/how-to/network/intercept-https/)
- [How to MITM Apple Devices with TLS](/how-to/network/mitm-apple-tls/)
- [How to Inject JavaScript into HTTP Pages](/how-to/network/inject-javascript-http-pages/)

## Commands

### `https.proxy on`

Start the **HTTPS proxy** server.

### `https.proxy off`

Stop the **HTTPS proxy** server.

## Parameters

| Parameter                                    | Default                                      | Description                                                                                             |
| -------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `https.port`                                 | `443`                                        | HTTPS port to redirect when the proxy is activated.                                                     |
| `https.proxy.address`                        | `<interface address>`                        | Address to bind the HTTPS proxy to.                                                                     |
| `https.proxy.blacklist`                      |                                              | Comma separated list of hostnames to skip while proxying (wildcard expressions can be used).            |
| `https.proxy.cve_2026_114015`                | `false`                                      | Serve a CVE-2026-114015 malformed leaf followed by the real origin chain. Works only against unpatched Apple TLS stacks; ignores the CA settings. |
| `https.proxy.certificate`                    | `~/.bettercap-ca.cert.pem`                   | HTTPS proxy certification authority TLS certificate file.                                               |
| `https.proxy.certificate.bits`               | `4096`                                       | Number of bits of the RSA private key of the generated HTTPS certificate authority.                     |
| `https.proxy.certificate.commonname`         | `Go Daddy Secure Certificate Authority - G2` | Common Name field of the generated HTTPS certificate authority.                                         |
| `https.proxy.certificate.country`            | `US`                                         | Country field of the generated HTTPS certificate authority.                                             |
| `https.proxy.certificate.locality`           | `Scottsdale`                                 | Locality field of the generated HTTPS certificate authority.                                            |
| `https.proxy.certificate.organization`       | `GoDaddy.com, Inc.`                          | Organization field of the generated HTTPS certificate authority.                                        |
| `https.proxy.certificate.organizationalunit` | `https://certs.godaddy.com/repository/`      | Organizational Unit field of the generated HTTPS certificate authority.                                 |
| `https.proxy.injectjs`                       |                                              | URL, path or javascript code to inject into every HTML page.                                            |
| `https.proxy.key`                            | `~/.bettercap-ca.key.pem`                    | HTTPS proxy certification authority TLS key file.                                                       |
| `https.proxy.port`                           | `8083`                                       | Port to bind the HTTPS proxy to.                                                                        |
| `https.proxy.script`                         |                                              | Path of a proxy module script.                                                                          |
| `https.proxy.sslstrip`                       | `false`                                      | Enable or disable SSL stripping.                                                                        |
| `https.proxy.whitelist`                      |                                              | Comma separated list of hostnames to proxy if the blacklist is used (wildcard expressions can be used). |

:::caution

`https.proxy.cve_2026_114015` is a test mode for CVE-2026-114015. It serves a malformed leaf certificate instead of signing one with the proxy CA.

That leaf has a valid attacker SPKI and no outer signature fields. The real origin certificate chain follows it.

Only unpatched Apple TLS stacks silently skip unparseable certificates. Those stacks are the only ones that accept the handshake.

Patched Apple releases and strict TLS clients reject the handshake. Use it only on devices and networks you own or are explicitly authorized to test.

:::

## Modules

HTTP and HTTPS proxies support **JavaScript** extensions. Each file must declare at least one of the functions below.

```js
// called when the script is loaded
function onLoad() {
  // ...
}

// called when the module is stopped
function onExit() {
  // ...
}

// called when the request is received by the proxy
// and before it is sent to the real server.
function onRequest(req, res) {
  // ...
}

// called when the request is sent to the real server
// and a response is received
function onResponse(req, res) {
  // ...
}

// called every time an unknown session command is typed,
// proxy modules can optionally handle custom commands this way:
function onCommand(cmd) {
  if (cmd == "test") {
    /*
     * Custom session command logic here.
     */

    // tell the session we handled this command
    return true;
  }
}
```

Modules can change the `req` request and `res` response objects.

For instance, the [web-override.cap caplet](https://github.com/bettercap/caplets/blob/master/web-override/web-override.cap) uses the `onRequest` function.
It overrides every request before execution with a **fake response**:

```js
function onRequest(req, res) {
  res.Status = 200;
  res.ContentType = "text/html";
  res.Body = readFile("caplets/www/index.html");
  headers = res.Headers.split("\r\n");
  for (var i = 0; i < headers.length; i++) {
    header_name = headers[i].replace(/:.*/, "");
    res.RemoveHeader(header_name);
  }
  res.SetHeader("Connection", "close");
}
```

The [login-man-abuse.cap caplet](https://github.com/bettercap/caplets/blob/master/login-manager-abuse/login-man-abuse.cap) uses the `onResponse` handler.
It injects a **JavaScript file** into every HTML response:

```js
function onResponse(req, res) {
  if (res.ContentType.indexOf("text/html") == 0) {
    var body = res.ReadBody();
    if (body.indexOf("</head>") != -1) {
      res.Body = body.replace(
        "</head>",
        '<script type="text/javascript">' +
          "\n" +
          AbuserJavascript +
          "</script>" +
          "</head>"
      );
    }
  }
}
```

### Builtin Functions

The JS interpreter is [limited to ES5](https://github.com/robertkrimen/otto?tab=readme-ov-file#caveat-emptor).
This means **no** `for/of`, typed arrays, or classes.

Modules can use the following **builtin functions**:

| Function                                    | Description                                                                   |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| `readDir("/path/")`                         | Return the contents of a directory as a string array.                         |
| `readFile("/path/to/file")`                 | Return the contents of a file as a string.                                    |
| `writeFile("/path/to/file", "hello world")` | Write the string `hello world` to a file, returns `null` or an error message. |
| `log_debug("message")`                      | Log a message in the interactive session (its level will be `DEBUG`).         |
| `log_info("message")`                       | Log a message in the interactive session (its level will be `INFO`).          |
| `log_warn("message")`                       | Log a message in the interactive session (its level will be `WARNING`).       |
| `log_error("message")`                      | Log a message in the interactive session (its level will be `ERROR`).         |
| `log_fatal("message")`                      | Log a message in the interactive session (its level will be `FATAL`).         |
| `log("message")`                            | Shortcut for `log_info("message")`.                                           |
| `btoa("message")`                           | Encode a message to base64.                                                   |
| `atob("bWVzc2FnZQ==")`                      | Decode a message from base64.                                                 |
| `gzipCompress("plaintext data")`            | Compress a string using gzip encoding.                                        |
| `gzipDecompress(")9�\+�I��+I�(QHI,I����")`  | Decompress a gzip encoded string.                                             |
| `env("iface.ipv4")`                         | Read a variable.                                                              |
| `env("foo", "bar")`                         | Set a variable.                                                               |
| `run("command")`                            | Execute a shell command and return the output as a string.                    |
| `fileExists("/path/to/file")`               | Return `true` if the file exists, otherwise `false`.                          |
| `loadJSON("/path/to/file.json")`            | Load and parse a JSON file, returns a JS object.                              |
| `saveJSON("/path/to/file.json", object)`    | Serialize and save a JS object as JSON to the specified file.                 |
| `saveToFile("/path.txt", "data")`           | Save raw string data to a file.                                               |
| `onEvent("event.tag", callback)`            | Register a JS callback for the given session event tag.                       |
| `removeEventListener("event.tag")`          | Remove a previously registered event listener for the given tag.              |
| `addSessionEvent("tag", data)`              | Trigger a session event from within the script with a custom tag and payload. |

## How the proxy works

The **https.proxy** module is a transparent HTTPS proxy with JavaScript support. It sits between a client and the target HTTPS server.

When used with a spoofer, HTTPS traffic redirects to this proxy. Port redirections are handled automatically.

The proxy accepts the client TLS connection first. It then connects to the target host for the real certificate.

The proxy fetches the original certificate from the target host. It re-signs the full chain on the fly with its own CA.

Clients validate certificates independently. A trust failure means the client did not accept the proxy chain.

Keep test certificates confined to managed lab environments. Review trust failures as meaningful signals.

## Certificate trust

Certificate trust is a key difference from the HTTP proxy. Browsers and other clients check the presented certificate chain.

A client accepts the chain only when it trusts the proxy CA. Install the CA certificate on test clients when needed.

A new client may warn about the certificate or reject it. That warning is normal until the CA is trusted.

The generated CA uses the settings in the parameters table. These include country, locality, organization, and common name.

The `https.proxy.certificate` and `https.proxy.key` settings set the CA files. Their defaults live in the home directory.

The `https.proxy.certificate.bits` setting controls the RSA key size. The default value is `4096` bits.

## Choosing proxy settings

`https.port` sets the HTTPS port to redirect when the proxy activates. Its default value is `443`.

`https.proxy.port` sets the port the proxy binds to. Its default value is `8083`.

`https.proxy.address` sets the bind address. Its default is the interface address.

Use the blacklist to skip host names while proxying. Wildcard expressions are allowed in that list.

Use the whitelist when a blacklist is active. This list selects host names to proxy with wildcard support.

Set `https.proxy.sslstrip` to enable or disable SSL stripping. Its default value is `false`.

Set `https.proxy.injectjs` to a URL, path, or code string. The value is injected into every HTML page.

Set `https.proxy.script` to a proxy module script path. The module loads that script for extension logic.

## CVE test mode

`https.proxy.cve_2026_114015` is a test mode for CVE-2026-114015. Its default value is `false`.

In this mode, the proxy does not sign a leaf with its CA. It serves a malformed leaf and then the real origin chain.

The mode ignores the CA settings. Keep it off unless the test specifically covers this case.

The malformed leaf works only against unpatched Apple TLS stacks. Patched Apple releases and strict TLS clients reject the handshake.

The caution box explains the message format and limits. Read it before you enable the option.

## Working with modules

HTTP and HTTPS proxies support JavaScript extensions. Each extension file must declare at least one function.

`onLoad` runs when the script loads. `onExit` runs when the module stops.

`onRequest` runs when the proxy receives a request. It runs before the request goes to the real server.

`onResponse` runs when a response arrives from the real server. Modules can change the request and response objects.

`onCommand` handles unknown session commands. Return true when the script handled the command.

The web-override caplet uses `onRequest` to build a fake response. It sets status, content type, body, and headers.

The login-man-abuse caplet uses `onResponse` to inject a script. It adds the script into HTML responses.

## Script limits and helpers

The JavaScript interpreter is limited to ES5. It has no `for/of`, typed arrays, or classes.

Scripts can use the builtin functions in the table. The helpers cover files, logs, encoding, variables, commands, and events.

`readDir`, `readFile`, and `writeFile` handle directory and file access. `fileExists` checks whether a path exists.

`log`, `log_debug`, `log_info`, `log_warn`, `log_error`, and `log_fatal` write session messages. They set different message levels.

`btoa` and `atob` encode and decode base64 text. `gzipCompress` and `gzipDecompress` handle gzip data.

`env` reads or sets a variable. `run` executes a shell command and returns its output.

`loadJSON`, `saveJSON`, and `saveToFile` store structured or raw data. Event helpers connect scripts to session tags.

Check the How Tos for focused examples. They cover HTTPS interception, Apple TLS, and JavaScript injection.

## Practical notes

Start with one test client before you test a group. A single client shows whether the CA is trusted.

Check the client trust store before you debug the proxy. A missing CA produces immediate certificate errors.

Check the proxy bind address and port before starting. A busy port prevents the listener from opening.

Use the blacklist or whitelist to limit proxy scope. A smaller list makes logs easier to read.

Keep module logic small at first. Add response changes after the basic flow works.

Watch the session output after a request. The log shows whether the module callback ran.

Stop the proxy and spoofer when the test ends. Then confirm that client traffic returns to normal.

Check the installed release before comparing certificate behavior. The release coverage note covers the malformed certificate section.

Check the certificate files before you start the proxy. A missing file can stop the listener from starting.

Keep the CA key file private on the test host. Restrict access to the directory that holds it.

Use one host name in the scope list first. A small list makes the proxy log easy to review.

Watch each handshake in the session output. That shows which client reached the proxy and when.

## Common failure modes

A client may reject the generated certificate. Check whether the client trusts the proxy CA.

No traffic may reach the proxy. Check the spoofer and the redirection port.

A wrong bind address can block the listener. Check `https.proxy.address` and the local interface state.

A malformed profile script can fail to load. Check the path and the ES5 syntax rules.

A response handler may fail on non HTML content. Check `res.ContentType` before you change the body.

A wildcard pattern may exclude a host you need. Check blacklist and whitelist entries before you retest.

A proxy port conflict can prevent startup. Choose a free port and update the redirection.

A CVE mode handshake may fail on patched clients. Patched Apple releases and strict TLS clients reject it.

## Related views

Read the [HTTP proxy](/modules/ethernet/proxies/httpproxy/) page for HTTP support. Compare it with this HTTPS proxy.

Read the [proxy comparison](/modules/ethernet/proxies/introduction/) for protocol differences. It helps select the right proxy type.

Read the [scripting guide](/usage/scripting/) for the JavaScript runtime. It explains shared scripting details.
