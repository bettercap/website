---
title: A first session with your own devices
description: Get started with Bettercap on your own network. Choose a view, interpret device and event records, and find the right guide for your hardware.
sidebar:
  label: First session
  order: 2
---

Bettercap shows observations from a session. A good first question is **“When did my laptop last appear on my network?”**

Use a network you own or have permission to assess. The examples below use fictional devices and require no live traffic.

## Choose a view

After [installing Bettercap](/project/installation/), pick one interface. You can follow the same session in multiple views.

- **I prefer a browser.** The [web dashboard](/usage/web_ui/#web-dashboard) shows devices and an event timeline. Keep the dashboard local and replace the default credentials.
- **I prefer a terminal.** The [interactive session](/usage/interactive_session/) explains the prompt and session settings.
- **I just want to understand the output.** Start with the sample records below.

## Read a device record

Imagine a laptop called Cedar and a printer called Birch. At 09:20 the session contains these observations.

| Time | Observation | What you know |
| --- | --- | --- |
| 09:00 | Cedar appears in the device list | Bettercap has seen an entry for the laptop |
| 09:05 | Birch announces a printing service | The printer advertised a service at that time |
| 09:18 | Cedar appears in a new event | The session has a more recent observation for the laptop |

The latest evidence for Cedar is from **09:18**. The printer’s earlier announcement leaves its current availability uncertain.

A [host list](/modules/ethernet/#connected-devices) summarizes devices. The [event stream](/modules/core/eventsstream/) puts changes in time order. A [network map](/modules/core/graph/#reading-a-network-map) shows relationships.

## Choose a task

| I want to… | Start here | Check first |
| --- | --- | --- |
| Understand a missing device | [LAN hosts and the ARP table](/modules/ethernet/netrecon/) | Old entries can expire even if a device still exists |
| Choose a Wi-Fi adapter | [Compare hardware revisions](/project/wifi-compatibility/#usb-id-examples) | Match the USB ID and chipset to the adapter revision |
| Read a Bluetooth sensor listing | [Interpret a GATT service](/modules/ble/#reading-a-service-listing) | A device can advertise without exposing a value |
| Make sense of a recorded CAN signal | [Read a decoded signal](/modules/canbus/#reading-a-decoded-signal) | The signal definition must match the recording |
| Investigate an unexpected network change | [Compare protocol symptoms](/modules/ethernet/spoofers/introduction/#which-setting-changed) | Check planned changes and approved infrastructure |
| Choose a data format for a dashboard | [Compare session integrations](/modules/core/apirest/#choosing-an-integration) | Decide whether you need a snapshot or a timeline |

## Share an observation safely

Record the Bettercap version, operating system and time of the observation. Replace device names and identifiers with consistent aliases like Cedar and Birch.

Review screenshots and files for credentials, precise coordinates and personal details before [reporting an issue](/project/contributing/#reporting-bugs).
