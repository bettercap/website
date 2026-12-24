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

## Supported adapters

Every driver captures in monitor mode on 20 MHz channels and hops between channels. The RT3070 (`148f:3070`) is the reference adapter the stack was developed against.

| Driver      | Chips                                                                                     | Bands                         | Firmware                                                     |
| ----------- | ----------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------ |
| `run`       | Ralink RT2870, RT3070, RT3572                                                             | 2.4 GHz, 5 GHz on RT3572      | embedded                                                     |
| `run`       | Ralink RT5370, RT5372, RT5572                                                             | 2.4 GHz, 5 GHz on RT5572      | embedded                                                     |
| `rt2500usb` | Ralink RT2570                                                                             | 2.4 GHz                       | none                                                         |
| `rt73usb`   | Ralink RT2571W, RT2671                                                                    | 2.4 GHz                       | `rt73.bin`                                                   |
| `rtl8187`   | Realtek RTL8187L, RTL8187B                                                                | 2.4 GHz                       | none                                                         |
| `mt76`      | MediaTek MT7601U                                                                          | 2.4 GHz                       | `mediatek/mt7601u.bin`                                       |
| `mt76`      | MediaTek MT7610U, MT7630, MT7650                                                          | 2.4 and 5 GHz                 | `mediatek/mt7610e.bin` or `mediatek/mt7610u.bin`             |
| `mt76`      | MediaTek MT7612U                                                                          | 2.4 and 5 GHz                 | `mediatek/mt7662_rom_patch.bin` and `mediatek/mt7662.bin`    |
| `mt7663u`   | MediaTek MT7663U                                                                          | 2.4 and 5 GHz                 | `mediatek/mt7663pr2h_rebb.bin` and `mediatek/mt7663_n9_rebb.bin` |
| `mt792x`    | MediaTek MT7921AU                                                                         | 2.4 and 5 GHz                 | `WIFI_MT7961_patch_mcu_1_2_hdr.bin` and `WIFI_RAM_CODE_MT7961_1.bin` |
| `mt792x`    | MediaTek MT7925AU                                                                         | 2.4 and 5 GHz                 | `WIFI_MT7925_PATCH_MCU_1_1_hdr.bin` and `WIFI_RAM_CODE_MT7925_1_1.bin` |
| `ar9271`    | Atheros AR9271                                                                             | 2.4 GHz                       | `ath9k_htc/htc_9271-1.4.0.fw`                                |
| `ar7010`    | Atheros AR7010 with AR9280 or AR9287                                                      | 2.4 and 5 GHz                 | `ath9k_htc/htc_7010-1.4.0.fw` or `htc_7010.fw`               |
| `rtl8812au` | Realtek RTL8188EUS, RTL8188FTV, RTL8192CU, RTL8188CU, RTL8192EU, RTL8192FU                | 2.4 GHz                       | embedded                                                     |
| `rtl8812au` | Realtek RTL8812AU, RTL8821AU, RTL8814AU                                                   | 2.4 and 5 GHz                 | embedded                                                     |
| `rtw88`     | Realtek RTL8821CU, RTL8822BU, RTL8822CU                                                   | 2.4 and 5 GHz                 | embedded                                                     |
| `rtw89`     | Realtek RTL8922AU                                                                         | 2.4 and 5 GHz                 | embedded                                                     |
| `rtl8852`   | Realtek RTL8852AU, RTL8852BU                                                              | 2.4 and 5 GHz                 | `rtw8852a_fw.bin` or `rtw8852b_fw-1.bin`                      |

## Reporting compatibility

A driver listing alone cannot tell you whether someone tested your hardware revision. Include these details in a [compatibility report](/project/contributing/#improving-the-documentation).

- Bettercap release and operating system build
- Chipset, hardware revision and USB ID
- Firmware version
- Expected and observed results, including the band you tested
