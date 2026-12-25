---
title: HTTP proxy and JavaScript (http.proxy)
description: Read about the Bettercap HTTP proxy, request and response hooks, and how HTTP handling differs from HTTPS and raw TCP.
sidebar:
  label: http.proxy
---

Bettercap’s **http.proxy** is a transparent HTTP proxy with JavaScript support. HTTP messages can contain private information, so use synthetic data for debugging.

When used with a [spoofer](/modules/ethernet/spoofers/introduction/), all **HTTP traffic** redirects to this proxy. Port redirections are handled automatically.

See [JavaScript extensions](/usage/scripting/) for the runtime and [HTTPS proxy support](/modules/ethernet/proxies/httpsproxy/) for the additional TLS trust requirements.

## How the HTTP proxy works

An HTTP proxy receives requests and forwards them to the real server. Responses then travel back through the proxy to the client.

In transparent mode the client does not configure a proxy itself. Bettercap redirects the connection with firewall rules instead.

The module works with a spoofer or another redirect source. Port redirection sends intercepted HTTP sessions to the proxy port.

The http.port setting selects the original port to redirect. The http.proxy.port setting selects the port where Bettercap listens.

The bind address matters when a host has several interfaces. The default uses the address of the active interface.

Set http.proxy.address when you need a specific address. The proxy only accepts traffic directed to that address.

## First steps with the proxy

Start the proxy with the http.proxy on command. It runs in the background and reports events in the session.

Stop it with http.proxy off when the test ends. Stopping the proxy also removes its redirection rules.

Port redirection is enabled by default through http.proxy.redirect. Disable it when you want to point clients at the proxy by hand.

Manual setup can be useful for quick client checks. Automatic redirection is better for whole-network tests.

The proxy is most useful when paired with a spoofer. A spoofer places Bettercap in the path of the traffic.

The proxy then receives the HTTP requests that pass through. Without that path, little traffic will reach the proxy.

## Blacklists and whitelists

Hostname filters let you limit which requests the proxy handles. The http.proxy.blacklist value skips listed hostnames.

Wildcard expressions can match many names at once. A blacklist is useful when a few sites disturb your test.

The http.proxy.whitelist value narrows handling when a blacklist is used. The sample sets the blacklist to a wildcard and lists two names.

Only cnn.com and its subdomains are then proxied. That pattern is a common way to target one domain family.

Check the order before starting the proxy. A broad blacklist with a small whitelist gives a focused run.

A blacklist alone is easier to reason about. Record both values so results are reproducible.

## Changing requests and responses

The proxy calls JavaScript functions at fixed points in a session. The onLoad function runs when the script loads.

The onExit function runs when the module stops. These hooks handle setup and cleanup tasks.

The onRequest hook runs before the request reaches the server. It can change the request or return a fake response directly.

The web-override caplet uses this hook to serve a local page. That page replaces the original content for matching requests.

The onResponse hook runs after a server response arrives. It can change headers and the response body.

The login-man-abuse caplet injects a script into HTML pages. The script is added before the closing head tag.

The onCommand hook handles custom session commands. Return true after handling a command in your script.

That tells the session that the command was processed. Other commands continue to the normal session parser.

## Scripts and injection

The http.proxy.script parameter sets the path of a proxy module. The proxy loads that file when it starts.

Keep one script for each focused task where possible. Small scripts are easier to debug and review.

The http.proxy.injectjs parameter accepts a URL, a path or inline code. That content is injected into every HTML page.

Inline code can add a simple alert for visible proof. A file path is better for larger scripts.

The http.proxy.sslstrip parameter enables or disables SSL stripping. It is disabled by default.

Enable it only when the test covers HTTPS downgrade behavior. The HTTPS proxy covers full TLS interception with its own trust requirements.

## Builtin runtime limits

The interpreter is limited to ES5 language features. Features such as for/of loops and classes are unavailable.

Write scripts with plain functions and objects instead. Check the example scripts for compatible patterns.

Builtin helpers provide files, logging and event access. File helpers read and write data on the local host.

Logging helpers write messages into the interactive session. Event helpers register and remove callbacks by tag.

## Common failure modes

No traffic reaches the proxy when redirection is missing. Check that a spoofer is active on the correct interface.

Confirm that http.proxy.redirect is enabled. Inspect firewall rules if connections still bypass the proxy.

Clients may fail if the proxy stops in the middle of a session. Long-lived connections can break when the module exits.

Restart the proxy and let clients reconnect. Close related modules when the test is complete.

Filter values with spelling errors silently skip traffic. Compare the live settings with the hostnames you expect.

Use the session to print the current parameter values. Fix the pattern before running a longer test.

A script error can stop the module from loading. Check the session log for the reported line.

Confirm that required functions are defined at the top level. Test one hook at a time when debugging.

## How Tos

- [How to Intercept HTTPS Traffic](/how-to/network/intercept-https/)
- [How to Inject JavaScript into HTTP Pages](/how-to/network/inject-javascript-http-pages/)

## Commands

### `http.proxy on`

Start the **HTTP proxy** server.

### `http.proxy off`

Stop the **HTTP proxy** server.

## Parameters

| Parameter              | Default               | Description                                                                                             |
| ---------------------- | --------------------- | ------------------------------------------------------------------------------------------------------- |
| `http.port`            | `80`                  | HTTP port to redirect when the proxy is activated.                                                      |
| `http.proxy.address`   | `<interface address>` | Address to bind the HTTP proxy to.                                                                      |
| `http.proxy.blacklist` |                       | Comma separated list of hostnames to skip while proxying (wildcard expressions can be used).            |
| `http.proxy.injectjs`  |                       | URL, path or javascript code to inject into every HTML page.                                            |
| `http.proxy.port`      | `8080`                | Port to bind the HTTP proxy to.                                                                         |
| `http.proxy.redirect`  | `true`                | Enable or disable port redirection with iptables.                                                       |
| `http.proxy.script`    |                       | Path of a proxy module script.                                                                          |
| `http.proxy.sslstrip`  | `false`               | Enable or disable SSL stripping.                                                                        |
| `http.proxy.whitelist` |                       | Comma separated list of hostnames to proxy if the blacklist is used (wildcard expressions can be used). |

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

For instance, the [web-override.cap caplet](https://github.com/bettercap/caplets/blob/master/web-override/web-override.cap) uses the `onRequest` function. It overrides every request before execution with a **fake response**:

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

The [login-man-abuse.cap caplet](https://github.com/bettercap/caplets/blob/master/login-man-abuse/login-man-abuse.cap) uses the `onResponse` handler. It injects a **JavaScript file** into every HTML response:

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

The JS interpreter is [limited to ES5](https://github.com/robertkrimen/otto?tab=readme-ov-file#caveat-emptor). This means **no** `for/of`, typed arrays, or classes.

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

## Examples

### ARP Spoof with SSL Strip

This example **ARP spoofs** the whole network. It enables **SSL strip** and injects a JavaScript alert to every HTML page:

```bash
set http.proxy.injectjs alert("Hello World")
set http.proxy.sslstrip true

http.proxy on
arp.spoof on
```

### Whitelist Specific Domains

Only proxy requests for `cnn.com` and its subdomains:

```bash
set http.proxy.blacklist *
set http.proxy.whitelist cnn.com, *.cnn.com
http.proxy on
```
