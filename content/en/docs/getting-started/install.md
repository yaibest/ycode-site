---
title: "Install YCode"
linkTitle: "Install"
description: "Download YCode for desktop or try the iOS beta on your iPhone or iPad through TestFlight."
weight: 1
---

## Check your platform

| Platform | Requirements | Status |
|---|---|---|
| macOS | macOS 11 or later, Apple Silicon only | Main platform |
| Windows | Windows 10 or later, x64 | Preview |
| Linux | glibc 2.28 or later, x64 or arm64 | Preview |
| iPhone / iPad | iOS 17 or iPadOS 17 or later | [TestFlight beta]({{< param "testflight" >}}) |

## Install on iPhone or iPad

Install Apple's TestFlight on your device, then open the [YCode beta invitation]({{< param "testflight" >}}) to check availability. Once installed, pair the app with YCode on your computer to follow conversations and review requests.

## Get a package

Choose a desktop package on the [download page](/download/). Install and sign in to your agents on the computer as described in [Connect your agents](../agents/).

- **macOS**: a `.dmg` disk image. Open it and drag YCode to Applications.
- **Windows**: a `…-windows-x64-setup.exe` installer, plus a `.zip`. The installer is per user: it installs into `%LOCALAPPDATA%\Programs\ycode`, adds a Start menu entry and needs no administrator rights.
- **Linux**: a `.deb`, an `.rpm` and a `.tar.gz`. The packages install `/usr/bin/ycode`, a desktop entry and icons.

### Open it on macOS the first time

macOS builds are not notarized yet, so macOS refuses to open the app with a double-click the first time. Instead:

1. In Finder, right-click YCode in Applications.
2. Choose **Open**, then **Open** again in the dialog.

After that, YCode opens normally.

## Build from source

You need git, CMake 3.16 or later and a C compiler (on macOS, the Xcode Command Line Tools). The terminal library YCode uses comes prebuilt in the repository for each platform, so you don't need anything else.

```sh
git clone https://github.com/yaibest/ycode.git
cd ycode
```

Then build a release package for your platform:

| Platform | Command | What you get |
|---|---|---|
| macOS | `make release` (add a disk image with `make dmg`) | `build-release/ycode.app` and `ycode-<version>-macos-arm64.dmg` |
| Windows | `make windows` (needs MinGW-w64 and NSIS on macOS or Linux; on Windows, Visual Studio, CMake and NSIS 3.08+) | `build-release-win/ycode-<version>-windows-x64-setup.exe` and a `.zip` |
| Linux | `make linux` (runs in Docker when you are not on Linux; `ARCH=arm64` for ARM) | `.deb`, `.rpm` and `.tar.gz` in `build-linux-x64/` |

A development build (`cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug && cmake --build build -j8`, then `./build/ycode`) also works, but for daily use the release package is faster and, on macOS, the only one that can show system notifications.

## First launch

When YCode opens with no projects, the window offers to **Add a project**. That is the next step: see [Your first thread](../first-thread/).

A new install opens in the **Thread page** layout: threads on the left, the conversation in the middle. You can switch to the IDE or Workbench layout at any time (see [Layouts](../layouts/)).

{{< shot "layout-c" "The thread page layout: the thread list on the left and the conversation in the middle" >}}

YCode starts your login shell once to read its environment, because an app opened from the Dock, Start menu or a launcher does not get the `PATH` your terminal has. Agents and commands are found on that `PATH`.

## Where your data lives

Everything YCode keeps is in one folder on your computer: `~/.ycode` on every platform (on Windows, that is the `.ycode` folder in your user folder). It holds your projects and threads, the agent list and its profiles, and pasted attachments. There is no cloud service and no telemetry.

- To use another folder, set the environment variable `YCODE_DATA_DIR` before starting YCode.
- API keys you enter for third-party providers are stored in `~/.ycode/agents.json`, readable only by you (mode 0600). YCode passes them to the agent through its environment, never on a command line, in the database or in logs.

## Closing and quitting

On macOS and Windows, closing the window only closes the window. YCode keeps running in the background with an icon in the menu bar or tray, so agents that are working, terminals and bot schedules go on. To end everything, quit with `⌘Q` (or **Quit completely** in the command palette). If agents are still working, YCode asks first.

On Linux there is no tray icon yet: closing the window quits YCode.

## Uninstall

Quit YCode completely first, then:

- **macOS**: move YCode from Applications to the Trash.
- **Windows**: uninstall YCode from the system's list of installed apps. The uninstaller removes the installed files and keeps your data folder.
- **Linux**: remove the package with your package manager (for example `sudo apt remove ycode` or `sudo dnf remove ycode`), or delete the folder you unpacked from the `.tar.gz`.

To remove your data as well, delete `~/.ycode`. Worktrees YCode made stay in each project's `.worktrees` folder until you delete them (see [Work in a worktree](../../threads/worktrees/)).

## Preview platforms: what's missing

- System notifications work only on macOS, and only in the app (`ycode.app`), not a development build.
- Linux has no tray icon, so YCode does not keep running in the background there.
- Windows has been tested on a single machine so far, and Linux only lightly.
