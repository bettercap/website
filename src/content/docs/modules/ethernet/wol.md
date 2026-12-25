---
title: Wake-on-LAN support (wol)
description: Review Bettercap Wake-on-LAN support, device requirements and the difference between a wake request and confirmation that a host is online.
sidebar:
  label: wol
  order: 6
---

Bettercap’s **wol** module sends a [Wake-on-LAN](https://learn.microsoft.com/en-us/troubleshoot/windows-client/deployment/wake-on-lan-feature) request to wake a compatible computer on your network.

Wake-on-LAN requires compatible power settings, firmware and network hardware. Sending a wake request does not confirm startup.

Check the [LAN inventory](/modules/ethernet/) or the device management console for current status.

## How the wake request works

The module sends a wake request to a target computer on your local network. The target must be configured and willing to accept that specific request.

Wake-on-LAN support depends on power settings, firmware and network hardware together. A host without that full chain will not respond to the request.

Bettercap offers two delivery methods for the same basic task. One uses an Ethernet frame, and the other uses an IPv4 broadcast packet.

## Ethernet frame versus UDP packet

The `wol.eth` command sends an Ethernet frame of type `0x0847`. It places the request directly on the local link.

The `wol.udp` command sends an IPv4 broadcast packet to UDP port 9. This form can travel across routers that forward broadcast traffic.

Use `wol.eth` when the target sits on the same local segment. Use `wol.udp` when you need the broadcast to reach beyond that link.

Both commands accept a target MAC address as their argument. If you omit the address, the default is `ff:ff:ff:ff:ff:ff`.

## Choosing the target address

A unicast MAC identifies one network adapter on the local link. Most wake requests target the unicast address of the machine you want to start.

The broadcast address reaches every device on the segment. Some setups expect the broadcast form rather than a unicast frame.

Pick the address that matches the adapter with wake support. A machine with several network ports may hold a different address on each port.

Check the [LAN inventory](/modules/ethernet/) for recorded MAC addresses. That list helps you match an address to the right host.

## Checking host readiness

Confirm that power settings allow the adapter to wake the host. The setting lives in firmware and the operating system network driver.

Confirm that the network hardware supports wake events on that port. Not every adapter or switch port passes the required traffic.

Keep the host connected to power and to a wired link when needed. A host without power or link state cannot react to a request.

Review the device management console for the current power state. It can show whether the host has started after a request.

## Practical notes

Send the wake request from a host on the same network segment first. Start with the simplest path before you try routed options.

Note the command, target address and time for every wake attempt. These notes help you match a request to a later change in state.

Wait before you repeat a request that appears to fail. A host can take some time to finish its boot sequence.

Use the LAN inventory to check when the target appears on the network. The inventory reflects observed presence, not a promise of startup.

The module only sends a wake request. It offers no direct feedback about the target power state.

A request that leaves no visible change may still need hardware changes. Check firmware, adapter settings and switch behavior in that case.

## Confirming a host is awake

Sending a wake request does not confirm that startup succeeded. Treat the send step and the check step as separate actions.

Check the [LAN inventory](/modules/ethernet/) after a short wait. A new host entry shows that traffic from the machine reached the network.

Use the device management console when inventory data is not enough. It can report power state and boot progress directly.

Compare repeated checks to see whether the host stays online. A host that appears briefly may be failing during boot.

## Common failure modes

A host may ignore wake requests when its power settings disable them. Recheck the power options and firmware settings on the target.

A request can fail when the network hardware does not support it. Confirm the adapter and switch port before you change other settings.

The wrong MAC address produces a request that reaches no target. Compare the address with the LAN inventory before sending again.

UDP broadcasts may stop at routers that block such traffic. Try the Ethernet form on the local segment to isolate routing issues.

A quiet network can make a working request look broken. Check host power and link lights while you wait for the boot.

## Related pages

The [module index](/modules/ethernet/) lists the LAN inventory and other networking modules. Review it for shared discovery and host tracking tools.

The [Wake-on-LAN reference](https://learn.microsoft.com/en-us/troubleshoot/windows-client/deployment/wake-on-lan-feature) describes host requirements in more depth. Use it when you need to adjust firmware or driver settings.

## Planning a wake test

Define one target host and confirm its adapter address before the test. Record the chosen delivery method alongside the command you plan to run.

Repeat the test on the same network segment for consistent results. A change in switch port or link speed can alter reachability.

Keep the rest of the network quiet during a short test. Extra broadcast traffic can make the observed result harder to interpret.

## Interpreting the outcome

A host that appears later in inventory shows successful startup. A host absent after a reasonable wait may need a hardware review.

Repeat the check from a second observation point when possible. Independent confirmation separates a failed request from a slow boot.

Document the firmware, power and adapter settings for a working host. That baseline makes future comparisons much easier to judge.

## Configuration review

Review the target power configuration before you blame the wake request. Firmware settings and adapter options both affect whether wake events work.

Confirm the recorded address against the current LAN inventory entry. An old inventory record can point to an address that moved hosts.

Choose the Ethernet delivery path for a direct local segment test. Choose the UDP delivery path when routed broadcast delivery is required.

Observe the target through the management console during each verification attempt. Keep the command history and observation notes together for later review.

## Commands

### `wol.eth MAC`

Send a Wake-on-LAN Ethernet frame of type `0x0847`. The default address is `ff:ff:ff:ff:ff:ff`.

### `wol.udp MAC`

Send a **WOL** as an IPv4 broadcast packet to UDP port 9.
Default MAC: `ff:ff:ff:ff:ff:ff`.
