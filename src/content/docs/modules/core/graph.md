---
title: Wi-Fi and LAN network graphs (graph)
description: Explore connections between Wi-Fi and LAN nodes in Bettercap. Compare DOT and JSON exports, layout choices and address privacy settings.
sidebar:
  label: graph
---

## How Tos

- [How to Turn a Network Scan into a Graph](/how-to/tooling/network-scan-graph/)

## Network map

Bettercap builds a network map from LAN, Wi-Fi and Bluetooth Low Energy observations in a session.

A node represents an entity such as a device or a network name. An edge records a relationship between two nodes.

For example, a graph might link **Laptop A** to **Lab access point**. Devices that were offline during the session may be missing.

Use DOT for diagrams and JSON for further analysis. Review identifiers and privacy settings before sharing an export.

See [network inventory](/modules/ethernet/) and [session events](/modules/core/eventsstream/) for the observations behind a diagram.

## How the graph is built

The graph module listens to session observations while it runs. It turns each useful observation into a node or an edge.

Nodes hold entities such as hosts, access points and Bluetooth devices. Edges hold the links found between those entities.

The module keeps this structure in memory during the session. It can also store data under the configured base path.

The map reflects what bettercap observed, not what exists at every moment. The module does not scan the network by itself.

It depends on other modules for input. A LAN module may report a new endpoint.

A Wi-Fi module may report an association. A Bluetooth module may report a nearby device.

The graph combines these reports into one view. This design keeps discovery and drawing separate.

It also means the quality of the map depends on the active modules. Start the graph before the modules that produce observations.

If you start it later, early events may be missing from the map. Check the session event stream when a node does not appear.

An event may show a device that never reached the graph. Confirm that the graph module is running at that time.

Then confirm that the event type is one the graph accepts. Missing links often come from a module that was stopped too early.

The graph is a session view, not a full asset database. Restarting bettercap creates a new session state.

Use an export when you need a durable record. Record the modules that were active during the session.

That context helps explain gaps in the diagram. It also helps compare two exports taken on different days.

## Reading a network map

Consider a laptop called Cedar and a lab access point called Maple. Bettercap can represent one Wi-Fi association with two directed links.

| Source | Relationship | Target | Meaning |
| --- | --- | --- | --- |
| Cedar | `connects_to` | Maple | Cedar appears as a client of Maple |
| Maple | `manages` | Cedar | Maple appears as the access point for Cedar |

The arrows describe the same association from two perspectives. Counting the two rows as independent connections would double the result.

The [graph event handler](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/graph/module.go#L261-L318) also accepts LAN endpoint and BLE device events. A BLE observation alone cannot establish that the device joined a Wi-Fi network.

See the [relationship definitions](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/graph/edge.go) and [link creation rules](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/graph/create.go) for the meaning of each direction.

## Export formats

| Format | Best use | What to check |
| --- | --- | --- |
| [Graphviz DOT](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/graph/to_dot.go) | Draw a diagram for a report | Read the arrow labels. The distance between nodes depends on the layout. |
| [Graph JSON](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/graph/graph.go#L252-L312) | Compare records in an application | Match each link’s `source` and `target` to an `id` in `nodes`. The `edge` object describes the relationship. |

By default, the JSON export omits nodes without a connection. A device can appear in the session inventory and still be missing from the exported diagram.

The [privacy filter](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/graph/to_json.go) masks parts of MAC addresses. Review names, timestamps and any location data separately before sharing.

## Choosing an export

Use DOT when the next step is a picture. A diagram makes topology and clusters easy to see.

Use JSON when the next step is analysis. A script can read nodes and edges without parsing text.

Both exports can filter by one optional MAC address. That filter is useful when a large map hides one device.

Export the full map first if you need the surrounding context. The DOT layout setting changes how the renderer places nodes.

The default layout works well for many small maps. Other layouts can spread dense clusters in different ways.

The distance between two nodes is not a measurement of signal or traffic. Read the arrow labels for meaning.

Do not infer link quality from line length. The JSON export omits unconnected nodes by default.

Set the disconnected option when isolated devices matter. This keeps a diagram focused on relationships in the default case.

It can also hide a device that was seen but never linked. Check the session inventory before concluding that a device was absent.

The disconnected option changes the output only, not the stored map. Output file names come from the dot and json output settings.

Choose clear names when you take several exports. The graph name appears in DOT output and helps label the diagram.

Keep the layout and name stable across reports. Stable settings make two diagrams easier to compare.

## Practical notes

Review privacy before sharing any export. MAC masking is only one part of the review.

Hostnames, SSIDs, aliases and timestamps can identify a place. A device vendor can also narrow down a location.

Treat every export as sensitive session data. Check the arrow direction against the relationship table.

A single association creates two directed links. Count the association once when you summarize the map.

A BLE sighting is weaker evidence than a Wi-Fi association. Do not merge different kinds of links without context.

The linked source files define each direction and creation rule. Exports describe one session.

Run another session when you need a fresh view. Compare exports by node identifiers and edge labels.

Expect some identifiers to change between captures. Note the scan modules and filters used for each export.

This makes differences easier to explain.

## Commands

### `graph on`

Start the graph module.

### `graph off`

Stop the graph module.

### `graph.to_dot MAC?`

Generate a dot graph file from the current graph (filtering by an optional MAC).

### `graph.to_json MAC?`

Generate a JSON file from the current graph (filtering by an optional MAC).

## Parameters

| Parameter            | Default                            | Description                                     |
| -------------------- | ---------------------------------- | ----------------------------------------------- |
| `graph.disconnected` | `false`                            | Include disconnected edges in the output graph. |
| `graph.dot.layout`   | `neato`                            | Layout for dot output.                          |
| `graph.dot.name`     | `bettergraph`                      | Graph name in the dot output.                   |
| `graph.dot.output`   | `bettergraph.dot`                  | File name for dot output.                       |
| `graph.json.output`  | `bettergraph.json`                 | File name for JSON output.                      |
| `graph.path`         | `/usr/local/share/bettercap/graph` | Base path for the graph database.               |
| `graph.privacy`      | `false`                            | Obfuscate mac addresses.                        |
