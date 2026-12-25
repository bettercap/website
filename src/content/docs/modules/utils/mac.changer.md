---
title: Network interface MAC settings (mac.changer)
description: Understand the scope of a local MAC address change in Bettercap, interface limitations and how to check the resulting network inventory.
sidebar:
  label: mac.changer
---

Bettercap’s **mac.changer** module manages the MAC address of a local network interface. Support depends on the operating system and driver.

Stopping the module restores the original address. Check the [network inventory](/modules/ethernet/) for older entries that still show the previous address.

## Commands

### `mac.changer on`

Start the mac changer module.

### `mac.changer off`

Stop the mac changer module and restore the original mac address.

## Parameters

| Parameter             | Default            | Description                                 |
| --------------------- | ------------------ | ------------------------------------------- |
| `mac.changer.address` | `<random mac>`     | Hardware address to apply to the interface. |
| `mac.changer.iface`   | `<interface name>` | Name of the interface to use.               |

## What the module changes

The **mac.changer** module changes the MAC address of one local interface. The MAC address is the hardware address used on the local link.

This change is local to the machine where Bettercap runs. It does not change addresses on other hosts.

The module support depends on the operating system and driver. Some drivers accept a new address without trouble.

Other drivers reject the change or ignore the request. Check the output before you assume the change worked.

The change affects the interface you select. It does not touch other network interfaces on the host.

## Choosing an interface and address

Use `mac.changer.iface` to name the interface to change. The default is a placeholder for a real interface name.

Set the name exactly as the system lists it. A misspelled name can leave the wrong interface unchanged.

Use `mac.changer.address` to set the new hardware address. The default value is a random MAC address.

When no address is given, the module picks a random one. This is useful when you do not need a fixed value.

You can set a specific address when a test needs one. Use the normal six byte MAC format for that value.

Keep the new address valid for the link type. A malformed address may fail before the change starts.

## Starting and stopping

The `mac.changer on` command starts the module. It applies the selected address to the chosen interface.

The `mac.changer off` command stops the module. It restores the original MAC address.

Stopping the module is the normal way to undo the change. Do not rely on a reboot for that step.

Check the command output after each step. The driver may report an error even when the command returns.

If the change fails, the interface may keep its old address. Treat the error message as the first clue.

## Checking results

Check the interface address after the module starts. Use the system tools you normally trust for this check.

Confirm that the address matches the one you set. If you left the default, confirm that it changed.

Check the address again after the module stops. The original value should be back in place.

The [network inventory](/modules/ethernet/) can keep older entries. Those entries may still show the previous address.

Do not treat an old inventory row as a failed restore. Refresh or review the inventory before you decide.

The inventory also helps track other local hosts. Its view can differ from the live interface state.

## Practical notes

Use a fixed address when another test depends on it. A random address changes each time the module starts.

A fixed address makes logs easier to compare. Keep a note of the value while the test runs.

Run one MAC change at a time when debugging. This keeps the cause of each result clear.

Watch for duplicate addresses on the same link. Two hosts with the same MAC can cause confusing traffic.

The module changes only the local interface. It does not rewrite records on a switch or router.

Keep the module stop command close at hand during a test. Stopping it returns the interface to its original address.

A short run limits the time the new address is active. This also limits stale entries in other views.

## Address selection

The random default is handy for a quick test. Each start can produce a different hardware address.

A fixed address is better when you repeat a test. It keeps logs and packet captures consistent.

Choose the address from the valid range for the interface. Avoid a value already used by another host.

The address field only changes the interface you name. Other interfaces on the same host stay as they are.

## Working with the inventory

The inventory may list an old address after a restore. This can happen when a record was stored before the change.

Review the record time and source before you worry. An old entry does not always mean the module failed.

Start a fresh review after the module stops. Compare the live interface with the new inventory data.

The inventory view is separate from the driver state. Each source can update at a different time.

## Common failure modes

A missing interface name is a common cause of failure. Check `mac.changer.iface` against the system list.

Some drivers do not allow a MAC change. The module cannot override a driver that refuses the request.

Some wireless drivers manage the address themselves. They may reset it or reject the new value.

A bad address format can also cause a failure. Check the address string before you start the module.

If the address does not change, read the full error. The message often names the interface or the rejected value.

If restore fails, stop and check the driver state. Repeated start and stop calls may not fix a stuck device.

## Testing and verification

Verify the selected interface before you start the module. A mismatched interface name leaves the target adapter untouched.

Record the original hardware address before the test begins. That value is the baseline for the restore check.

When the module starts, compare the live address with the configured value. A random default should differ from the baseline address.

If the driver reports an error, stop and inspect the full message. The message usually identifies the rejected address or interface.

Some wireless drivers handle link layer addresses through their own settings. Those drivers may ignore or reset a module change.

After stopping the module, confirm that the original address is active again. A mismatch means the restore step did not complete.

The Ethernet inventory may retain records created before the change. Treat those older records as historical observations, not live state.

Run a fresh inventory review after the restore completes. The updated view should reflect the current interface address.

Keep test notes that list the interface, address, and driver result. Those notes explain later differences between inventory snapshots.

Use one interface per test when comparing driver behavior. Mixing interfaces makes it harder to assign the observed result.

## Related tools

The [network inventory](/modules/ethernet/) is a related view. It shows discovered hosts and their known addresses.

Use it with the module to compare old and new records. That comparison helps explain stale entries.

The module has no proxy or spoofing role. It only changes the local interface address.

Review the [module overview](/project/introduction/) for other tools. Pick the module that matches the task in front of you.
