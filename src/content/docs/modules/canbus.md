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

See the [Linux SocketCAN reference](https://docs.kernel.org/networking/can.html) for the distinction between the network interface and the frame data it carries.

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
