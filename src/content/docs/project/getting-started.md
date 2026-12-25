---
title: A first session with your own devices
description: Get started with Bettercap on your own network. Choose a view, interpret device and event records, and find the right guide for your hardware.
sidebar:
  label: First session
  order: 2
---

Bettercap shows observations from a session. A good first question is **“When did my laptop last appear on my network?”**

Use a network you own or have permission to assess. The examples below use fictional devices and require no live traffic.

Bettercap reports what a session has seen on your network. It does not promise that a device is present right now.

Each observation carries a time and a source module. Reading those two fields helps you judge what the record means.

A host list shows the latest value for each known device. An event list shows changes in the order they arrived.

You can follow one example in the browser or in the console. Both views read the same session data.

## Choose a view

After [installing Bettercap](/project/installation/), pick one interface. You can follow the same session in multiple views.

- **I prefer a browser.** The [web dashboard](/usage/web_ui/#web-dashboard) shows devices and an event timeline. Keep the dashboard local and replace the default credentials.
- **I prefer a terminal.** The [interactive session](/usage/interactive_session/) explains the prompt and session settings.
- **I just want to understand the output.** Start with the sample records below.

The browser view works well when you want to browse history. It shows the device list and the event timeline for the current session.

The console view works well when you prefer typed commands. You can ask for a host list or filter the event output.

You do not need to pick one view for the whole session. Start the session once and open the view you need at that moment.

The API offers a third path for a local script. Use it when you want to process records in another program.

## Read a device record

Imagine a laptop called Cedar and a printer called Birch. At 09:20 the session contains these observations.

The example uses two fictional devices with simple names. Cedar is a laptop and Birch is a printer on the same network.

The table lists three observations in time order. Each row pairs a time with a short note about what the session learned.

| Time | Observation | What you know |
| --- | --- | --- |
| 09:00 | Cedar appears in the device list | Bettercap has seen an entry for the laptop |
| 09:05 | Birch announces a printing service | The printer advertised a service at that time |
| 09:18 | Cedar appears in a new event | The session has a more recent observation for the laptop |

The latest evidence for Cedar is from **09:18**. The printer’s earlier announcement leaves its current availability uncertain.

A [host list](/modules/ethernet/#connected-devices) summarizes devices. The [event stream](/modules/core/eventsstream/) puts changes in time order.

A [network map](/modules/core/graph/#reading-a-network-map) shows relationships.

The latest row for Cedar is at 09:18. That gives the most recent evidence the session holds for the laptop.

The printer announced a service at 09:05. Its current state is less certain after that earlier record.

A host list may show Cedar as a single device row. That row summarizes fields collected from several observations.

The event stream keeps each change as its own record. You can see when a device first appeared or sent new data.

A network map draws links that the session has observed. A link can show which devices share a local network.

Graphs need enough observations to show useful links. A short session may show only a small part of the network.

An ARP entry can expire even when the device is still online. If a host disappears, check whether the entry aged out.

Another module may find a host that the ARP table missed. Compare the device list with a fresh probe before you decide.

Use short aliases in notes and reports instead of real names. Consistent aliases keep a report easy to read without personal details.

A host row can include an IP address, a MAC address and a vendor name. The session updates those fields as new data arrives.

The seen time tells you when the session last had contact with a device. A later time in the device list means newer evidence.

Try the sample question with the table above. Look for Cedar in the rows and find the latest time.

That answer is 09:18, the time of Cedar's most recent record. The printer's last clear signal is from 09:05.

Observation timestamps reflect when modules recorded each event, not necessarily when the underlying activity began. Compare several timestamps before drawing conclusions about device presence.

Different modules describe devices using their own fields and metadata. Cross referencing those records often resolves contradictory looking entries.

Reliable interpretation requires understanding both collection timing and protocol behavior. Document those assumptions whenever you share findings with other analysts.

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

A clear report lets someone else repeat your observation. Include the time, interface and command you used.

Replace real device names with aliases that stay consistent. Mention the adapter or interface type where it matters.

Check screenshots for names, addresses and location details. Remove anything private before you attach the file to a report.

The contributing guide lists the exact details for bug reports. Use that list when you send the observation to the project.

Keep your first test small and focused on one question. A single clear result is easier to check than many at once.

Write down the module that produced each record you plan to cite. That detail helps readers find the same output in their own session.

If two views seem to disagree, compare the same event in both. A different filter or limit can change which rows appear.

A short list of commands in your notes makes the test easy to repeat. Include any settings you changed before the observation.

Keep the output small enough for someone else to read. Quote the few lines that show the result and link to the full log.

The guides linked from each task row go deeper into module options. Read them when a single setting decides the outcome.
