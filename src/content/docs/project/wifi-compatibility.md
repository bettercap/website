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
