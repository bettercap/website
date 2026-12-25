---
title: Linux NFQUEUE filtering (packet.proxy)
description: Review Linux NFQUEUE support, native Go plugins and platform requirements for the Bettercap packet proxy.
sidebar:
  label: packet.proxy
---

Bettercap uses Linux [NFQUEUE](https://home.regit.org/netfilter-en/using-nfqueue-and-libnetfilter_queue/) for packet filtering. Extensions use [native Go plugins](https://pkg.go.dev/plugin).

See the [packet plugin repository](https://github.com/bettercap/packet.proxy-plugins) for project examples.

:::caution
This module is only supported on GNU/Linux.

:::

For a comparison with JavaScript-based extensions, see the [proxy directory](/modules/ethernet/proxies/introduction/). The Linux dependencies are listed under [installation](/project/installation/#dependencies).

## How Tos

- [How to Drop or Modify Packets with NFQUEUE](/how-to/network/nfqueue-packet-plugin/)

## Commands

### `packet.proxy on`

Start the NFQUEUE based packet proxy.

### `packet.proxy off`

Stop the NFQUEUE based packet proxy.

## Parameters

| Parameter                | Default  | Description                                                                                  |
| ------------------------ | -------- | -------------------------------------------------------------------------------------------- |
| `packet.proxy.chain`     | `OUTPUT` | Chain name of the iptables rule.                                                             |
| `packet.proxy.plugin`    |          | Go plugin file to load and call for every packet.                                            |
| `packet.proxy.queue.num` | `0`      | NFQUEUE number to create and bind to.                                                        |
| `packet.proxy.rule`      |          | Any additional iptables rule to make the queue more selective (ex. `--destination 8.8.8.8`). |

## Plugins

This module requires **native Go plugins** for performance.

The `packet.proxy.plugin` parameter is mandatory.
Provide the path to a [Go plugin](https://golang.org/pkg/plugin/) exporting an `OnPacket` callback:

```go
// test.go
package main

import (
	"github.com/bettercap/bettercap/v2/log"

	nfqueue "github.com/florianl/go-nfqueue/v2"
)

func OnPacket(queue *nfqueue.Nfqueue, attribute nfqueue.Attribute) int {
	if attribute.PacketID != nil {
		if attribute.Payload != nil {
			log.Info("We got a packet with payload:", *attribute.Payload)
		}
		// this will accept the packet, use NfDrop to
		// drop the packet instead.
		queue.SetVerdict(*attribute.PacketID, nfqueue.NfAccept)
	}
	return 0
}
```

This example uses the `gopacket` library to display packet layers.

```go
// test.go
package main

import (
	"github.com/bettercap/bettercap/v2/log"

	nfqueue "github.com/florianl/go-nfqueue/v2"
	"github.com/google/gopacket"
	"github.com/google/gopacket/layers"
)

func OnPacket(queue *nfqueue.Nfqueue, attribute nfqueue.Attribute) int {
	if attribute.PacketID != nil {
		id := *attribute.PacketID
		packet := gopacket.NewPacket(*attribute.Payload, layers.LayerTypeIPv4, gopacket.Default)
		log.Info(packet.Dump())
		queue.SetVerdict(id, nfqueue.NfAccept)
	}
	return 0
}
```

This `test.go` file can be compiled like so:

```bash
go build -buildmode=plugin test.go
```

Once the `test.so` file is generated, it can be used for the `packet.proxy.plugin` parameter.

:::note
Copy plugin `.go` files inside bettercap's source folder.
Compile from there to avoid vendor folder conflicts.
:::

## How packet filtering works

The **packet.proxy** module uses Linux NFQUEUE for packet filtering. NFQUEUE passes selected packets from the kernel to user space.

The module listens on a queue number. You set that number with `packet.proxy.queue.num`.

An iptables rule sends matching packets to that queue. The module then hands each packet to a plugin.

The plugin returns a verdict for each packet. It can accept the packet or drop it.

This design puts packet logic in a native Go plugin. The plugin runs in the same process as Bettercap.

## Platform notes

This module is only supported on GNU/Linux. The caution box states that limit clearly.

Other systems do not provide the same NFQUEUE support. Check the platform before you plan a test.

The required Linux dependencies are listed under installation. The page links to the dependency section.

The module also uses iptables rules. Confirm that the needed tools are present on the host.

## Choosing iptables settings

`packet.proxy.chain` selects the iptables chain name. Its default value is `OUTPUT`.

Choose a chain that sees the packets you want to filter. The chain value becomes part of the rule.

`packet.proxy.queue.num` sets the NFQUEUE number. Its default value is `0`.

Keep this number distinct from other active queues. A shared queue number can mix unrelated packet flows.

`packet.proxy.rule` adds an extra iptables rule fragment. The example value is `--destination 8.8.8.8`.

Use this field to make the queue more selective. Leave it empty when the chain alone is enough.

A selective rule limits which packets reach the plugin. This reduces load and keeps output focused.

## Writing plugins

This module requires native Go plugins for performance. JavaScript extensions do not apply here.

The `packet.proxy.plugin` parameter is mandatory. Provide the path to a Go plugin file.

The plugin must export an `OnPacket` callback. The module calls that callback for every packet.

The example callback reads the packet ID and payload. It logs the payload when both fields are present.

The callback then sets a verdict on the packet. The example accepts the packet with `nfqueue.NfAccept`.

The comment notes that `NfDrop` drops the packet instead. Use that verdict when the test needs a drop.

A second example uses the `gopacket` library. It decodes the payload and displays the packet layers.

Both examples return zero from the callback. Keep the callback free of long blocking work.

## Building plugins

Compile the plugin with the Go build command shown above. The command uses `-buildmode=plugin`.

That command turns `test.go` into a `test.so` file. Point `packet.proxy.plugin` at the shared object file.

The note about vendor conflicts matters here. Copy plugin `.go` files inside Bettercap's source folder.

Compile from that folder to avoid vendor folder conflicts. Build against the same project version as Bettercap.

A plugin built elsewhere may fail to load. Match the build environment to the running binary.

## Starting and stopping

Use `packet.proxy on` to start the NFQUEUE packet proxy. Use `packet.proxy off` to stop it.

Start the proxy with the plugin path already set. The module needs the callback before it can process packets.

Stop the proxy when the test ends. An active queue can hold packets until a verdict is returned.

## Practical notes

Test with a narrow rule before you filter broad traffic. The example destination rule limits the packet scope.

Keep a simple callback first. Add decode logic after the basic verdict works.

Watch the event output while packets pass through. The log shows when the callback sees a packet.

Check that the iptables chain matches your traffic path. A chain that never sees the flow will call no plugin.

Use the packet plugin repository for working examples. The page links to that collection.

Compare this module with JavaScript based extensions in the proxy directory. Pick the extension model that fits the task.

## Common failure modes

The module may refuse to run on a non Linux host. That limit comes from the NFQUEUE dependency.

Startup may fail when the plugin parameter is empty. `packet.proxy.plugin` is mandatory.

A plugin may fail to load when its build differs. Rebuild it with the same code and tool chain.

No packets may reach the callback. Check the chain, queue number, and extra rule.

A packet can stall when the callback returns no verdict. Always set an accept or drop verdict.

A queue number conflict can confuse packet handling. Check other queue users on the host.

A missing kernel module can block NFQUEUE. Confirm the Linux dependencies from the installation page.

## Simple checks

Keep the plugin small at the start. A short test shows that the queue and rule work.

Run one packet through the queue first. Check the log line before you change the rule.

A simple accept test is easy to verify. Use a drop verdict only when you expect loss.

Read the plugin output after each run. It shows the packet path and the chosen verdict.

Use one test host and one port when you can. A small scope makes the packet path clear.

Turn the proxy off when the test ends. Then check that normal traffic flows again.

Keep the plugin source with your test notes. You can then rebuild the same file later.

Check the queue number on the host. Another tool may use the same queue at once.

Keep the rule short and plain. A broad rule sends too many packets to the plugin.

Use the logs to spot a missing verdict. A stuck packet often comes from a callback error.

Check the rule output before a full run. A small printout shows if packets reach the queue.

Keep test notes short and clear. Note the rule, queue number, and plugin path.

Stop any old queue user first. Two users on one queue can block each other.

Use a short test run to save time. Then review the log for errors.

## Related views

The [proxy directory](/modules/ethernet/proxies/introduction/) compares proxy types. It shows where JavaScript extensions apply.

Read the [installation dependencies](/project/installation/#dependencies) for Linux packages. Those packages support NFQUEUE operation.

Read the [How To](/how-to/network/nfqueue-packet-plugin/) for a complete example. It walks through a packet plugin workflow.
