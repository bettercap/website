---
title: Wi-Fi adapter compatibility and monitor mode
description: Compare Linux, macOS and Windows Wi-Fi support in Bettercap. Check USB adapter chipsets, bands, firmware and the limits of built-in radios.
sidebar:
  label: Wi-Fi compatibility
  order: 4
---

Bettercap can monitor Wi-Fi through a system interface or a supported USB radio.

[Direct USB support](https://github.com/bettercap/bettercap/releases/tag/v2.43.0) arrived in version 2.43.0 for Linux, macOS and Windows. The exact adapter revision and system settings can affect support.

## Platform comparison

| Platform | Operating system interface | Direct USB radio |
| --- | --- | --- |
| Linux | Monitor mode depends on the kernel driver and hardware | Supported chipsets can use Bettercap's userland drivers |
| macOS | The built-in interface supports passive observation when disconnected from Wi-Fi | Supported USB radios use a separate driver path |
| Windows | The Wi-Fi module requires a supported USB radio | Check the chipset and firmware below |

[Installing Bettercap](/project/installation/) and having a compatible radio are separate requirements. For the full per-feature matrix, see [Wi-Fi interfaces and platform support](/modules/wifi/#interfaces-and-platform-support).

## How radio support works

Bettercap can watch Wi-Fi traffic through two kinds of radio. It uses a system interface or a supported USB adapter.

A system interface is the network card managed by the operating system. It works through libpcap like other network capture tools.

A USB radio is driven by Bettercap directly from user space. Its driver code lives in the Bettercap source tree.

Each kind of radio has different needs for frame capture and injection. Check the feature you need before you pick an adapter.

The exact adapter revision can change what a driver supports. The same retail box may hold more than one chipset.

System settings and firmware versions also affect what works. Treat each tested setup as its own result.

## Platform notes

Linux can use a system interface or a supported USB radio. Kernel drivers handle most built-in cards in monitor mode.

Monitor mode on Linux depends on the driver and the hardware. Some cards can capture but cannot inject frames.

On macOS the built-in interface can observe traffic in passive mode. It works best when the machine is not connected to a network.

Frame injection on macOS needs a supported USB radio. The Apple driver does not give access to raw frame injection.

Windows also needs a supported USB radio for Wi-Fi work. Check the chipset and firmware rows before you install the driver.

The module table lists which features work on each platform. Use it when you plan a task like capture or injection.

Bettercap installation and radio support are two separate checks. A clean install will not make an unsupported card work.

## Choosing an adapter

Start with the bands that your target network uses. A 5 GHz network needs an adapter with 5 GHz support.

The adapter table lists 2.4 GHz support for all listed chips. Only some drivers add 5 GHz support to their chips.

Bettercap monitor mode works on 20 MHz channels in the listed bands. A retail card may claim wider channels in its own spec.

Retail names can hide the real hardware inside an adapter. Two boxes with the same name may use different chips.

Check the chipset, USB vendor ID, product ID and board revision. Compare those facts with the supported list in the table.

A listed ID is a candidate match, not a promise. A silicon revision check can still reject the device.

Read the firmware column to see what the driver expects. Some drivers need a file while others use built-in firmware.

## Firmware and bands

Embedded means the release ships with the firmware it needs. None means the driver does not ask for a separate image.

A file name in the table shows the image a driver expects. The links point to the firmware notes for each chip.

The drivers in the table are part of the network code in the repository. Driver names link to their source folders in the release.

The RT5370 and RT5572 use the same driver family. The RT5572 adds 5 GHz support while the RT5370 stays on 2.4 GHz.

Some entries list two firmware files for one chip. Both files belong to the same driver entry in the table.

Read the driver source and test files when you need proof. The table notes which files support each listed adapter.

## USB IDs and hardware

A USB ID is a pair of numbers written as vendor and product. The table shows examples from the version 2.43.0 release snapshot.

The first part of the pair identifies the vendor. The second part identifies the product or board design.

The examples link to registration lines in the driver source. That shows where a vendor and product ID is matched.

A test file in the same folder shows how a profile is built. These links let you check the evidence behind a row.

The RT2870 name appears upstream but is not in the release list. Its support is unconfirmed in the 2.43.0 code.

## Identify a hardware revision

Two adapters with the same retail name can use different chips. Check the chipset, USB vendor ID, product ID and revision on your device.

Match the bands in the table to the network you plan to monitor. Check the [radio requirements](/modules/wifi/#requirements) for firmware details.

### How to read the table

- **Embedded** means the release ships with the firmware.
- **None** means the driver needs no separate firmware image.
- **A filename** identifies the firmware the driver expects.

For example, the RT5370 and RT5572 share a driver but support different bands. The RT5572 also supports 5 GHz.

## USB ID examples

A USB ID combines a vendor number and a product number. The table shows how to verify several entries against the [v2.43.0 source snapshot](https://github.com/bettercap/bettercap/tree/bf6f034fe03b3e127239a61a1687c973389f3853/network/usr).

| USB ID | Family or board | Evidence in the release |
| --- | --- | --- |
| `148f:3070` | Ralink RT3070 | [Reference adapter](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/README.md#supported-devices) and [USB registration](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/driver.go#L27-L54) |
| `07d1:3c16` | D-Link DWA-125 revision A2 | [Board registration](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/driver.go#L40-L46) |
| `07d1:3c0a` | D-Link DWA-140 revision B2 | [Board registration](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/driver.go#L40-L46) |
| `148f:5370` | Ralink RT5370 | [Driver profile](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/rt53xx.go#L16-L28) and [simulated device test](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/rt5370_test.go) |
| `148f:5572` | Ralink RT5572 | [Dual-band profile](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/rt5592.go#L11-L16) and [driver test](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/rt5572_test.go) |

A registered ID identifies a candidate driver. The [silicon revision check](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/driver.go#L145-L158) can still reject the device.

These examples document release support. A physical test report also needs the board revision, operating system, firmware and observed result.

## Supported adapters

The matrix follows the [v2.43.0 device list](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/README.md#supported-devices) and [firmware documentation](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/README.md#firmware). Driver names link to the corresponding source directories.

The listed bands refer to Bettercap’s 20 MHz monitor support. A retail adapter may advertise other bands or channel widths.

| Driver | Chips | Bands | Firmware |
| --- | --- | --- | --- |
| [`run`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/run) | Ralink RT3070, RT3071, RT3072, RT3572 | 2.4 GHz, 5 GHz on RT3572 | embedded |
| [`run`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/run) | Ralink RT5370, RT5372, RT5572 | 2.4 GHz, 5 GHz on RT5572 | embedded |
| [`rt2500usb`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rt2500usb) | Ralink RT2570 | 2.4 GHz | none |
| [`rt73usb`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rt73usb) | Ralink RT2571W, RT2671 | 2.4 GHz | `rt73.bin` |
| [`rtl8187`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rtl8187) | Realtek RTL8187L, RTL8187B | 2.4 GHz | none |
| [`mt76`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/mt76) | MediaTek MT7601U | 2.4 GHz | `mediatek/mt7601u.bin` |
| [`mt76`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/mt76) | MediaTek MT7610U, MT7630, MT7650 | 2.4 and 5 GHz | `mediatek/mt7610e.bin` or `mediatek/mt7610u.bin` |
| [`mt76`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/mt76) | MediaTek MT7612U | 2.4 and 5 GHz | `mediatek/mt7662_rom_patch.bin` and `mediatek/mt7662.bin` |
| [`mt7663u`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/mt7663u) | MediaTek MT7663U | 2.4 and 5 GHz | `mediatek/mt7663pr2h_rebb.bin` and `mediatek/mt7663_n9_rebb.bin` |
| [`mt792x`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/mt792x) | MediaTek MT7921AU | 2.4 and 5 GHz | `WIFI_MT7961_patch_mcu_1_2_hdr.bin` and `WIFI_RAM_CODE_MT7961_1.bin` |
| [`mt792x`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/mt792x) | MediaTek MT7925AU | 2.4 and 5 GHz | `WIFI_MT7925_PATCH_MCU_1_1_hdr.bin` and `WIFI_RAM_CODE_MT7925_1_1.bin` |
| [`ar9271`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/ar9271) | Atheros AR9271 | 2.4 GHz | `ath9k_htc/htc_9271-1.4.0.fw` |
| [`ar7010`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/ar7010) | Atheros AR7010 with AR9280 or AR9287 | 2.4 and 5 GHz | `ath9k_htc/htc_7010-1.4.0.fw` or `htc_7010.fw` |
| [`rtl8812au`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rtl8812au) | Realtek RTL8188EUS, RTL8188FTV, RTL8192CU, RTL8188CU, RTL8192EU, RTL8192FU | 2.4 GHz | embedded |
| [`rtl8812au`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rtl8812au) | Realtek RTL8812AU, RTL8821AU, RTL8814AU | 2.4 and 5 GHz | embedded |
| [`rtw88`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rtw88) | Realtek RTL8821CU, RTL8822BU, RTL8822CU | 2.4 and 5 GHz | embedded |
| [`rtw89`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rtw89) | Realtek RTL8922AU | 2.4 and 5 GHz | embedded |
| [`rtl8852`](https://github.com/bettercap/bettercap/tree/v2.43.0/network/usr/chips/rtl8852) | Realtek RTL8852AU, RTL8852BU | 2.4 and 5 GHz | `rtw8852a_fw.bin` or `rtw8852b_fw-1.bin` |

The upstream table also names the RT2870. The v2.43.0 [driver revision list](https://github.com/bettercap/bettercap/blob/v2.43.0/network/usr/chips/run/driver.go#L145-L158) does not include that revision, so its support is unconfirmed.

## Reporting compatibility

A driver listing alone cannot tell you whether someone tested your hardware revision. Include these details in a [compatibility report](/project/contributing/#improving-the-documentation).

- Bettercap release and operating system build
- Chipset, hardware revision and USB ID
- Firmware version
- Expected and observed results, including the band you tested

A driver list alone cannot prove that your hardware works. Your report should name the exact setup you tested.

List the Bettercap release and the operating system build. Add the chipset, hardware revision and USB ID.

Include the firmware version used by the radio. State what you expected and what you saw in your test.

Add the band you tested and the features you tried. Mention any feature that you could not test at all.

Link to the compatibility report process in the contributing guide. That page explains how to send the details.

Reports help others pick an adapter that matches their needs. They also show where a driver table needs an update.

Check public reports before you buy a new USB adapter. A matching revision and firmware give the best chance of support.

Driver compatibility depends on several interacting layers including kernel support, firmware images and radio revisions. Document each layer separately because a mismatch at any point can change behavior.

Hardware identification requires more than the retail model printed on the box. Vendor identifiers and revision details determine whether a specific driver profile applies.

Verification should include both capture and injection if your workflow requires transmission. Record which capabilities you confirmed and which remained unavailable during testing.
