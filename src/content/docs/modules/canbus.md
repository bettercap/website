---
title: CAN bus analysis with SocketCAN, DBC and OBD-II
description: Explore CAN bus data in Bettercap. Compare SocketCAN and UDP input, interpret signals with DBC files and decode supported OBD-II parameters.
sidebar:
  label: CAN bus
  order: 5
---

Bettercap reads Controller Area Network (CAN) data from SocketCAN, UDP or a saved candump log.

The transport supplies the frames. A decoder turns the bytes in each frame into named values.

## How Tos

- [How to Hack CAN Bus: Frames, DBC and OBD-II](/how-to/devices/hack-can-bus/)
- [How to Fuzz and Replay CAN Bus Traffic](/how-to/devices/fuzz-replay-can-bus/)

## Input and decoding options

| Input or format | What it provides | Limit |
| --- | --- | --- |
| SocketCAN | Frames from a Linux CAN interface | Requires a compatible interface and OS support |
| UDP | CAN data carried over a network socket | The sender and receiver must agree on the frame format |
| candump log | Recorded frames for offline analysis | Only the traffic saved in the recording is available |
| DBC file | Signal names, bit positions, scaling and units | Definitions must match the vehicle or device and its revision |
| OBD-II (OBD2) | Built-in decoding of supported diagnostic parameter IDs (PIDs) | Manufacturer-specific signals may need separate definitions |

## How Bettercap selects a decoder

A CAN identifier tells the decoder which message definition to look up. It does not specify the physical unit of a signal.

In [Bettercap v2.43.0](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/can/can_recon.go#L76-L88) the decoder checks each frame in this order.

1. The [DBC reader](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/can/can_dbc.go) looks for the frame ID in the loaded database. A match supplies message and signal definitions.
2. If the DBC lookup fails, the [OBD-II decoder](https://github.com/bettercap/bettercap/blob/v2.43.0/modules/can/can_obd2.go) checks supported diagnostic frames when enabled.
3. If neither decoder recognizes the frame, its identifier and bytes still carry information. Their physical meaning remains unknown.

A matching DBC definition takes precedence. An incorrect database can therefore label a frame even when its signals belong to another vehicle.

See the [Linux SocketCAN reference](https://docs.kernel.org/networking/can.html). It explains the network interface and the frame data it carries.

## Choosing an input

Bettercap can read live traffic or saved traffic. The transport option chooses the live path.

Set it to can for a SocketCAN interface. Set it to udp for CAN data over a network socket.

The device option names the CAN device and defaults to can0. A candump log provides offline input.

Set the dump option to the path of the log file. The module then reads frames from that file.

The dump inject option can write those frames to the selected device. Use it when you want to replay captured traffic on a bus.

Each source has limits. A SocketCAN interface needs operating system support.

A UDP link needs both sides to agree on the frame format. A candump log contains only what was recorded.

Choose the source that matches the question. Use a live source for current state.

Use a log when the event already passed. The filter option limits which frames the module reports.

It takes a boolean expression. This is useful when the bus carries many message types.

Filter early so the output stays readable. A filter changes reporting, not the underlying bus traffic.

## Decoding with DBC and OBD-II

A DBC file describes messages and signals for a vehicle or device. The load command accepts a name from the available list or a path from disk.

The file provides names, bit positions, scaling and units. The decoder then uses those definitions for each frame.

The DBC file must match the target and its revision. A wrong file can still produce values.

Those values may look plausible while describing the wrong signal. Check the source and version of every DBC file you load.

Compare the file with the vehicle or device under study. The OBD-II decoder covers supported standard parameter IDs.

Enable it with the parse obd2 option. It does not need a DBC file for those standard IDs.

Manufacturer specific signals can still need a DBC definition. A DBC match takes precedence over the OBD-II path.

When neither decoder recognizes a frame, the module can still show it. The identifier and bytes remain available as raw data.

Their physical meaning stays unknown in that case. Record the raw frame if you need to study it later.

Add a matching definition when the signal becomes known.

## Reading a decoded signal

Consider a synthetic DBC signal called **CabinTemperature**. Each count adds half a degree Celsius to a starting value of −40 °C.

| Raw count | Calculation | Decoded value |
| --- | --- | --- |
| 124 | 124 × 0.5 − 40 | 22 °C |
| 126 | 126 × 0.5 − 40 | 23 °C |
| 128 | 128 × 0.5 − 40 | 24 °C |

The middle reading means **23 °C** only under this definition. Another DBC file could assign the same bits to a different signal.

### Comparing two recordings

Record the Bettercap version, the log source and the DBC revision with each result. Check that the signal names and units match before comparing values.

A missing signal does not mean the sensor reported zero. The log may lack the frame or the DBC may lack a definition.

Use recorded or simulated traffic for analysis. Remove identifying details before [submitting an example](/project/contributing/).

## Commands

### `can.recon on`

Start CAN-bus discovery.

### `can.recon off`

Stop CAN-bus discovery.

### `can.clear`

Clear everything collected by the discovery module.

### `can.show`

Show a list of detected CAN devices.

### `can.dbc.load NAME`

Load a DBC file from the list of available ones or from disk.

### `can.inject FRAME_EXPRESSION`

Parse FRAME_EXPRESSION as 'id#data' and inject it as a CAN frame.

### `can.fuzz ID_OR_NODE_NAME OPTIONAL_SIZE`

If an hexadecimal frame ID is specified, create a randomized version of it and inject it. If a node name is specified, a random message for the given node will be instead used.

## Parameters

| Parameter         | Default | Description                                                                  |
| ----------------- | ------- | ---------------------------------------------------------------------------- |
| `can.device`      | `can0`  | CAN-bus device.                                                              |
| `can.dump`        |         | Load CAN traffic from this candump log file.                                 |
| `can.dump.inject` | `false` | Write CAN traffic read form the candump log file to the selected can.device. |
| `can.filter`      |         | Optional boolean expression to select frames to report.                      |
| `can.parse.obd2`  | `false` | Enable built in OBD2 PID parsing.                                            |
| `can.transport`   | `can`   | Network type, can be 'can' for SocketCAN or 'udp'.                           |

## Injection and fuzzing

The inject command sends a raw frame. The argument uses the id#data form.

The command parses that expression and puts the frame on the bus. Keep the identifier and data length valid for the bus.

A malformed expression does not make a usable frame. The fuzz command creates randomized frames.

With a hexadecimal frame ID, it varies the frame content and injects it. With a node name, it picks a message for that node instead.

A DBC file makes the node mode possible. The optional size argument sets the data length for ID mode.

Use injection on a bus you control. A random frame can disturb real devices.

Start with one known frame before you fuzz. Observe how the bus and devices respond.

Keep the test short and note the IDs you use.

## Practical notes

Record the tool version with every result. Also record the input source and the DBC revision.

Signal meanings depend on those details. Two readings are comparable only when the definitions match.

Compare values with the units from the same file. A missing value can mean several things.

The frame may not appear in the capture. The DBC file may lack a definition for it.

The value may equal zero for that moment. Check all three causes before you draw a conclusion.

Use recorded or simulated traffic when you study a new definition. Remove identifying details from examples.

Share the smallest frame sample that shows the issue. Include the DBC signal definition with the sample when possible.

Review the device path before you enable the module. A SocketCAN device and a character device path are not the same.

The examples use a device path under /dev. Check what your system exposes and set the option to match.

A wrong path produces no useful traffic.

## Common failure modes

No frames appear when the input is not active. Check the device name and the transport setting.

For a log file, confirm the path and file contents. For UDP, confirm both endpoints and the frame format.

Confirm the module is running after the settings change. Decoded values can look wrong when the DBC file is wrong.

Check the file revision and the bit numbering. Test one known frame against a manual calculation.

Compare the result with the table on this page. If two definitions conflict, choose the correct one before analysis.

A filter can hide all visible frames. Test the expression on a small sample first.

Clear the filter when you need a full view. A filter is a view setting, not a repair tool.

Fuzzing can produce unexpected bus behavior. Start with a single frame.

Increase variation only after you see the response. Stop the module when the test ends.

Record the frames you sent so the result is repeatable.

## Examples

### Read, write and fuzz raw frames

The very basic of CAN-bus functionalities. Set your device and enable the module to start reading raw frames:

```bash
set can.device /dev/can0

can.recon on
```

You can also load and **replay** a dump previously captured with candump:

```bash
set can.dump obd2-candump-2023-11-22_031813.log

can.recon on
```

Inject raw frames as `id#hex-data`:

```bash
can.inject 0#aabbccddee
```

Or generate random ones for fuzzing with `can.fuzz id size`:

```bash
can.fuzz ff 8
```

And show a list of the detected ECUs:

```bash
can.show
```

### Load your own DBC files, decode traffic and fuzz with them

You can use **DBC files** that describe a specific protocol.
Bettercap will parse every frame automatically.

Good sources: [css-electronics](https://www.csselectronics.com/pages/obd2-dbc-file) and [comma.ai](https://github.com/commaai/opendbc).

```bash
set can.device /dev/can0

can.dbc.load css-electronics/obd2-pack-v5/obd2-dbc/CSS-Electronics-11-bit-OBD2-v2.2.dbc

can.recon on
```

When running with a DBC, you'll also be able to use use it for fuzzing. For instance, to generate a specific message given its id, with randomized content:

```bash
can.fuzz 12
```

To instead pick a random message from a specific ECU and generate its contents randomly:

```bash
can.fuzz ECU_name
```

### Decode OBD2 PIDs with builtin decoder

For **OBD2 standard PIDs**, you can use the builtin parser instead of a DBC:

```bash
set can.device /dev/can0
set can.parse.obd2 true
can.recon on
```
