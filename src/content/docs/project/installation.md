---
title: Install on Linux, macOS, Windows and Android
description: Install Bettercap from prebuilt binaries, Homebrew, Go, Docker or source. Check dependencies, BSD support and hardware requirements by platform.
sidebar:
  label: Installation
  order: 3
---

**bettercap** supports **GNU/Linux**, **BSD**, **Android**, **Apple macOS**, and **Microsoft Windows**.

You can install the latest stable release or the bleeding edge from the [GitHub repository](https://github.com/bettercap/bettercap).

Compare the [latest stable release](https://github.com/bettercap/bettercap/releases/latest) with your [installed version](/modules/core/update/). Package managers may offer an older build.

For a specific version, choose the release file that matches your system and processor.

Pick the install path that matches your system and your current skill set. A prebuilt binary is fastest while a source build lets you change the code.

The install notes below cover package dependencies and the build steps for each system. Read the section for your platform before you run any command.

## Platform and hardware support

| Environment | What to check before installing |
| --- | --- |
| Linux | The [packet proxy](/modules/ethernet/proxies/packetproxy/) needs NFQUEUE. Check the kernel driver or supported USB chipset for Wi-Fi. |
| macOS and Windows | Compare [built-in and USB radio support](/project/wifi-compatibility/) before choosing an adapter. |
| BSD | FreeBSD and OpenBSD support local routing and ARP tables. Review the [BSD build notes](https://github.com/bettercap/bettercap#bsd-build-support) for restrictions on BLE, firewall and Wi-Fi features. |
| Android | The [Android build instructions](#compiling-on-android) require a rooted device. |
| Docker | A container cannot assume direct access to host radios or serial devices. |

After installation, choose the [web UI](/usage/web_ui/) or [interactive session](/usage/interactive_session/).

## Platform checks

Each platform section lists what to check before you start an install. Linux users should review kernel and driver support for packet capture.

On macOS and Windows, radio support depends on the adapter you choose. The compatibility guide compares built-in cards and supported USB models.

BSD systems support local routing and ARP tables through the system stack. Some wireless, BLE and firewall features have limits on BSD builds.

Android builds need a rooted device for the tools they install. Follow the build notes closely because paths and packages differ on Android.

Docker is useful for a test shell or a small isolated lab. The default container cannot assume direct access to host radios or serial devices.

After install, choose a view that fits the task in front of you. The web page suits visual work while the console suits repeated commands.

## Dependencies

You'll need these dependencies on your system:

- pkg-config
- libpcap
- libusb-1.0-0 (required by the [HID module](/modules/hid/) and by the [USB WiFi radios](/modules/wifi/#usb-radios))
- libnetfilter-queue (on Linux only, required by the [packet.proxy module](/modules/ethernet/proxies/packetproxy/))

These packages provide packet capture, USB access and packet filtering support. Linux needs one extra library for the packet proxy feature.

Install the packages with your system package tool before you build. The exact package names differ between Linux distributions and releases.

USB Wi-Fi radios and HID modules both need the libusb library. Check that the library is present on your system before you continue.

## Using pre-built binaries

Pre-built binaries are available for each new [release](https://github.com/bettercap/bettercap/releases).
Currently available for:

- Darwin arm64
- Linux amd64
- Windows amd64

Each release archive includes the binary and a SHA-256 checksum. The `firmware-notices` folder lists the licenses for the bundled Wi-Fi firmware.

Prebuilt files save time because you do not need a Go toolchain. Pick the archive that matches your system and processor type.

The release page lists checksums next to the download files. Compare the hash value before you run a new binary on your machine.

The `firmware-notices` folder in the release lists licenses for bundled Wi-Fi firmware. It ships inside the release archive next to the binary.

Darwin arm64, Linux amd64 and Windows amd64 are the listed build targets. Other systems may need a build from source with the Go toolchain.

## Using Go

If you already have the [Go toolchain](https://go.dev), install Bettercap with the following command.

```bash
go install github.com/bettercap/bettercap/v2@latest
```

The Go command downloads the source and builds the binary for your system. Keep your Go version at 1.25 or newer for this install path.

Make sure the Go bin folder is on your system path. Then you can run the tool from any shell on the machine.

## Using Docker

:::note
Modules such as `wifi.recon` need direct access to hardware unavailable in the default Docker container.
:::

bettercap is containerized using [Alpine Linux](https://alpinelinux.org/).
The resulting Docker image is small and easy to manage.

**Requires Docker version > 17.05** (uses multi-stage build).

The image is built on Alpine Linux and stays small to pull. Docker version newer than 17.05 is required for the build.

To pull latest version of the image:

```bash
docker pull bettercap/bettercap
```

To run:

```bash
docker run -it --privileged --net=host bettercap/bettercap -h
```

The example run command gives the container extra rights and host networking. Those flags let the container reach host network interfaces directly.

A default container still lacks direct access to many hardware radios. Check your module needs before you rely on the container.

## Using Homebrew

Provided you have [Homebrew](https://brew.sh) installed:

```bash
brew install bettercap
```

Homebrew installs the command and its dependencies for you. Run the command above on a Mac with Homebrew already ready.

## Compiling from sources

Before compiling, ensure:

- **[Go >= 1.25](https://golang.org/doc/install)** is correctly configured
- `$GOPATH` is defined and `$GOPATH/bin` is in `$PATH`
- For limited hardware (Raspberry Pi Zero), consider [increasing swap size](https://www.bitpi.co/2015/02/11/how-to-change-raspberry-pis-swapfile-size-on-rasbian/)

You'll also need to install the dependencies:

- build-essential
- libpcap-dev
- libusb-1.0-0-dev (required by the [HID module](/modules/hid/) and by the [USB WiFi radios](/modules/wifi/#usb-radios))
- libnetfilter-queue-dev (on Linux only, required by the [packet.proxy module](/modules/ethernet/proxies/packetproxy/))

Then compile and install to `/usr/local/bin/bettercap`:

```bash
go get github.com/bettercap/bettercap
cd $GOPATH/src/github.com/bettercap/bettercap
make build
sudo make install
```

Source builds let you run the latest changes or patch the code yourself. Go 1.25 or later is required for the build to succeed.

Set `GOPATH` and add its `bin` folder to your shell path. The build writes the installed binary into that bin folder.

Small machines with little memory may need more swap space. The notes link to a guide for Raspberry Pi swap size.

The build needs `build-essential` plus the capture and USB headers. Linux also needs the netfilter queue header for the proxy feature.

The commands above fetch the code and build it locally. The install step copies the binary to `/usr/local/bin/bettercap`.

### Compiling on Android

#### Termux Method

:::note
This procedure and bettercap itself require a rooted device.

:::

Install [Termux](https://termux.com/) and from its prompt type:

```bash
pkg install root-repo
pkg install golang git libpcap libusb
```

The Termux path needs a rooted device and the Termux app. Install the `root-repo` package before you install the other packages.

There's a [golang bug](https://github.com/bettercap/bettercap/issues/486) in Termux about hardcoded paths.
Apply this workaround:

```bash
sudo su
mount -o rw,remount /
mkdir -p /home/builder/.termux-build/_cache/18-arm-21-v2/bin/
ln -s `which pkg-config` /home/builder/.termux-build/_cache/18-arm-21-v2/bin/arm-linux-androideabi-pkg-config
```

Run the mount command to make the root filesystem writable. The other commands create the cache directory and the link.

#### Linux Deploy Method Debian based (like Ubuntu)

Install [Linux Deploy](https://play.google.com/store/apps/details?id=ru.meefik.linuxdeploy) and [JuiceSSH](https://play.google.com/store/apps/details?id=com.sonelli.juicessh). In Linux Deploy, install kalilinux_arm (requires [piggy helper](https://www.google.cl/search?q=piggy+helper+apk)).

The Linux Deploy path runs a Linux system on the phone. You need SSH access and a Debian based image such as Ubuntu.

Enable SSH, then type:

```bash
sudo apt update
sudo apt install golang git build-essential libpcap-dev libusb-1.0-0-dev libnetfilter-queue-dev
```

Install the build packages inside the Linux system with the command. The package line includes Go, git, compilers and the required headers.

You can now proceed with the compilation:

```bash
go get -u github.com/bettercap/bettercap
```

Then fetch Bettercap with the Go get command shown above. The binary lands in `go/bin/bettercap` when the build ends.

Once the build process is concluded, the binary will be located in `go/bin/bettercap`.

#### Linux Deploy Method Fedora based (like Redhat, Centos)

```bash
sudo dnf update
sudo dnf install golang git make automake gcc gcc-c++ kernel-devel libpcap-devel libusb1-devel libnetfilter_queue-devel
```

Fedora and similar systems use the `dnf` command block. It installs the same kinds of tools with RPM package names.

## Check the installed build

Run the version flag after install to confirm the binary works. The version output also tells you which release you have.

The update guide explains how to check your installed version. Compare that version with the release page when a feature is missing.

Distribution packages and Homebrew builds may trail the latest release. Read release notes to see which version added a feature.

If a module fails to load, check the dependency list for that platform. Missing libraries or headers stop some features from working.

A fresh shell after install may be needed for a new binary path. Check the path if the shell cannot find the command at all.
