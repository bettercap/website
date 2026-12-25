---
title: Interactive sessions and caplets
description: Explore the Bettercap command line, session settings and caplet files. Find the available options and links to the module references.
sidebar:
  label: Interactive Session
  order: 2
---

Starting Bettercap with `sudo bettercap` opens an **interactive session**. Use it to run commands, manage modules and change settings.

The prompt waits for one command at a time. Type a command and press enter to run it.

Each command either changes a setting or calls a module. Module commands often end with `on` or `off`.

Use `help` to list all commands and running modules. Use `help MODULE_NAME` to see that module's own commands.

The `active` command shows which modules are on. It also lists their settings and current values.

A session can run for a short check or for many hours. Use `clear` to keep the screen easy to read.

The `quit` command closes the session and exits. It has a short form, `q`, for quick use.

See [command line arguments](#command-line-arguments) for all options.

For repeated tasks, see [caplet management](/modules/core/caplets/) and the [ticker](/modules/core/ticker/). The [event stream](/modules/core/eventsstream/) reports session changes, and the [API](/modules/core/apirest/) exposes session data to applications.

:::tip
You can run commands on separate lines.

```
clear
net.show
```

To run both on one line, separate them with a semicolon (`clear; net.show`).

:::

The session has two kinds of commands.

- **[Core commands](#core-commands)**: Basic operations like setting parameters, getting values, and clearing the screen
- **Session modules**: Commands for specific features that use session settings

Core commands control the session itself. They read values, set values and manage the screen.

Module commands belong to the feature they control. Each module has its own small set of commands.

## Caplets

A **caplet** is a plain text file of commands that Bettercap runs line by line.

Caplet filenames end in `.cap`.

For instance, a simple caplet would set `ticker.commands` and enable two modules. It turns on [net.probe](/modules/ethernet/netprobe/) and [ticker](/modules/core/ticker/):

```
// example.cap
set ticker.commands 'clear; net.show; events.show 10'
net.probe on
ticker on
```

Once saved as an `example.cap` file, you'll be able to load and execute it via:

```bash
sudo bettercap -caplet /path/to/example.cap
```

It is also possible to load a caplet by name, without its path and extension:

```bash
sudo bettercap -caplet example
```

A caplet is a simple way to save a setup you use often. It holds commands in the same order you would type them.

You can also load a caplet by its short name. Bettercap looks in a few known folders in a set order.

The caplet search starts in the current folder. It then checks the caplets folder and the paths in `$CAPSPATH`.

The last place it checks is the shared caplets folder. That is where the caplet update command installs files.

Use `caplets.show` to see what is installed. If a file is missing, check the search path for a typo.

In this case the search order will be:

1. `./example.cap`
2. `./caplets/example.cap`
3. Any folder in the environment variable `$CAPSPATH` (values are separated by `:`, like for `$PATH`).
4. `/usr/local/share/bettercap/caplets/example.cap` (the default path where caplets are installed).

You can install or update the predefined caplets from [the caplets repository](https://github.com/bettercap/caplets).
Use the [caplet module](/modules/core/caplets/) from the command line:

```bash
sudo bettercap -eval "caplets.update; q"
```

Or simply from the interactive session:

```bash
caplets.update
```

You can then check what's been installed in `/usr/local/share/bettercap/caplets/` with the command:

```bash
caplets.show
```

## Command Line Arguments

The basic command line arguments ( `bettercap -h` ) are:

### `-autostart MODULES`

A comma separated list of modules that are automatically started (default to `events.stream`).

### `-caplet FILENAME`

Read commands from this file and execute them in the interactive session.

### `-caplets-path PATH`

Specify an alternative base path for caplets.

### `-eval COMMANDS`

Run commands in the interactive session to set variables from the command line. Separate multiple commands with a semicolon.

### `-script FILENAME`

Load a [session script](/usage/scripting/).

### `-iface INTERFACE`

Select a network interface by name, IP or MAC address. Leave this blank to use the default interface.

### `-gateway-override ADDRESS`

Use the provided IP address instead of the default gateway.
If not specified or invalid, the default gateway is auto-detected.

### `-no-history`

Disable the interactive session history file `~/.bettercap.history`.

### `-no-colors`

Disable terminal colors and effects.

### `-env-file FILENAME`

Load saved settings from a file, normally `~/bettercap.env`. An empty value turns off environment persistence.

### `-silent`

Suppress all logs which are not errors.

### `-cpu-profile FILENAME`

Write a CPU profile file when exiting (used for debugging and benchmarking).

### `-mem-profile FILENAME`

Write memory profile file when exiting (used for debugging and benchmarking).

### `-debug`

Enable debug messages (**must be used [to report bugs](/project/contributing/#reporting-bugs)**).

### `-version`

Print version and build information, then exit (**must be used [to report bugs](/project/contributing/#reporting-bugs)**).

Flags start with a single dash in the Bettercap style. Each flag takes a value unless it is a simple switch.

Use `-iface` to pick a network card by name, IP or MAC. Leave it out to let Bettercap pick the default interface.

Use `-eval` to run session commands at startup. Join several commands with a semicolon in one string.

Use `-caplet` or `-script` to load saved work at startup. This keeps long setups out of the command line.

The `-debug` and `-version` flags help when you report a bug. Both add useful details to an issue.

## Core Commands

### `help`

List all commands and show which modules are running.

### `help MODULE_NAME`

Will print the module specific help menu, with its sub commands and parameters.

### `active`

Show which modules are running and their parameters.

### `quit` or `q`

Close the session and exit.

### `sleep SECONDS`

Sleep for the given amount of seconds.

### `get PARAMETER`

Get the value of the specified parameter, use `*` for all.

### `set PARAMETER VALUE`

Set the value of `PARAMETER` to `VALUE`, use `""` or `''` to clear its contents.

### `read PARAMETER PROMPT`

Show a `PROMPT` to ask the user for input that will be saved inside `PARAMETER`.

### `clear`

Clear the screen.

### `include CAPLET`

Load and run this caplet in the current session.
You can also just specify the caplet name as a command.

### `!COMMAND`

Execute a shell command and print its output into the session.

### `alias MAC NAME`

Assign an alias to a given endpoint given its MAC address (will be persistent on `~/bettercap.aliases`).

:::tip
Bettercap saves aliases on disk and shares them across modules and sessions. The Wi-Fi module can display a name you assigned on another network.

:::

Core commands are short and easy to remember. Most of them act on the session, not on the network.

`get` prints one setting, or all settings when you pass `*`. `set` changes a setting and `read` asks you for a value.

A shell command starts with an exclamation mark. Bettercap runs it and prints the output in the session.

Aliases give a MAC address a friendly name. Bettercap saves them to disk so other sessions can use them too.

## Customizing the Prompt

The interactive session prompt can be modified by setting the `$` variable.
For instance:

```bash
set $ something
```

This sets the prompt to the string `something`.

You can also access parameters and use colors/effects with special operators.
See the `$` parameter default value:

```
get $

{by}{fw}{cidr} {fb}{env.iface.ipv4} {reset} {bold}» {reset}
```

The available effects are:

| Operator  | Description                                                                      |
| --------- | -------------------------------------------------------------------------------- |
| `{bold}`  | Set text to bold.                                                                |
| `{dim}`   | Set dim effect on text.                                                          |
| `{r}`     | Set text foreground color to red.                                                |
| `{g}`     | Set text foreground color to green.                                              |
| `{b}`     | Set text foreground color to blue.                                               |
| `{y}`     | Set text foreground color to yellow.                                             |
| `{fb}`    | Set text foreground color to black.                                              |
| `{fw}`    | Set text foreground color to white.                                              |
| `{bdg}`   | Set text background color to dark gray.                                          |
| `{br}`    | Set text background color to red.                                                |
| `{bg}`    | Set text background color to green.                                              |
| `{by}`    | Set text background color to yellow.                                             |
| `{blb}`   | Set text background color to light blue.                                         |
| `{reset}` | Reset text effects (added by default at the end of the prompt if not specified). |

There are also other operators you can use in order to access specific information about the session.

| Operator               | Description                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------- |
| `{cidr}`               | Selected interface subnet CIDR.                                                     |
| `{net.sent}`           | Number of bytes being sent by the tool on the network.                              |
| `{net.sent.human}`     | Number of bytes being sent by the tool on the network (human readable form).        |
| `{net.errors}`         | Number of errors while sending packets.                                             |
| `{net.received}`       | Number of bytes being sniffed from the tool on the network.                         |
| `{net.received.human}` | Number of bytes being sniffed from the tool from the network (human readable form). |
| `{net.packets}`        | Number of packets being sniffed by the tool from the network.                       |

You can also access any session variable using the `{env.NAME-OF-THE-VAR}` operator.

The prompt is just a setting called `$`. Change it with `set $` to show what you need.

You can place colors and text effects in the prompt. The operators above set bold text, colors and a reset.

Session values can appear in the prompt with braces. The default prompt shows the interface address this way.

The default prompt replaces `{env.iface.ipv4}` with the current interface address.

To check the value, use `get iface.ipv4`.

## Examples

Set the `arp.spoof.targets` parameter and enable the `arp.spoof` module:

```bash
sudo bettercap -eval "set arp.spoof.targets 192.168.1.20; arp.spoof on"
```

To quickly get a module's help menu and quit (like a `man` command), use `-eval`:

```bash
sudo bettercap -eval "help net.recon; q"
```

Ask the user to fill the `arp.spoof.targets` parameter:

```bash
read arp.spoof.targets "Select the target to spoof: "
```

Set the alias _"MY IPAD"_ to the device with MAC address `DE:AD:DE:AD:BE:EF`:

```bash
alias DE:AD:DE:AD:BE:EF MY IPAD
```

The examples show how to combine flags and commands. Try them with values that fit your own session.

You can also type any of these commands at the prompt. The command line is handy for quick one-time settings.
