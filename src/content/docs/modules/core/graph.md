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
