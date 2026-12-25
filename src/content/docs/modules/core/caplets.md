---
title: Managing caplets and search paths
description: Find Bettercap caplets, review their search paths and check for updates. Learn how command files differ from JavaScript extensions.
sidebar:
  label: caplets
---

A **caplet** is a text file of Bettercap commands. It helps you reuse the same settings across sessions.

| Task | Command | What it tells you or changes |
| --- | --- | --- |
| Check what is installed | `caplets.show` | Lists the caplets Bettercap can find |
| Find the search paths | `caplets.paths` | Shows where Bettercap looks for files |
| Refresh the collection | `caplets.update` | Installs or updates the caplets |

If a file is missing from the list, compare its folder with the search paths. Review third-party files before you load them.

See the [session guide](/usage/interactive_session/#caplets) for caplet syntax. For tasks that need conditional logic, see [JavaScript scripting](/usage/scripting/).

## How Tos

- [How to Write a Bettercap Caplet for an Attack](/how-to/tooling/bettercap-caplet-attack-chain/)

## Commands

### `caplets.show`

Show a list of installed caplets.

### `caplets.paths`

List the directories Bettercap searches for caplets.

### `caplets.update`

Install or update the caplet collection.

## Examples

[![Terminal recording of Bettercap caplet management](https://asciinema.org/a/XVohDvyR7xW2PSsnFcqnyG8G2.png)](https://asciinema.org/a/XVohDvyR7xW2PSsnFcqnyG8G2)
