---
title: Wi-Fi and LAN network graphs (graph)
description: Explore connections between Wi-Fi and LAN nodes in Bettercap. Compare DOT and JSON exports, layout choices and address privacy settings.
sidebar:
  label: graph
---

A module to build a graph of WiFi and LAN nodes.

A node represents an observed device. An edge represents a recorded relationship. For example, a graph of a test network could connect **Laptop A** to **Lab access point**. The graph reflects what the session observed and may omit devices that were offline.

Use DOT for diagrams and JSON for further analysis. Review identifiers and privacy settings before sharing an export. See [network inventory](/modules/ethernet/) and [session events](/modules/core/eventsstream/) for the observations behind a diagram.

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
