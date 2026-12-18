---
title: "安装 YCode"
linkTitle: "安装"
description: "下载 YCode 桌面版，或通过 TestFlight 在 iPhone 和 iPad 上体验 iOS 测试版。"
weight: 1
---

## 先看平台

| 平台 | 要求 | 状态 |
|---|---|---|
| macOS | macOS 11 及以上，仅 Apple 芯片 | 主力平台 |
| Windows | Windows 10 及以上，x64 | 预览版 |
| Linux | glibc 2.28 及以上，x64 或 arm64 | 预览版 |
| iPhone / iPad | iOS 17 或 iPadOS 17 及以上 | [TestFlight 测试版]({{< param "testflight" >}}) |

## 在 iPhone 或 iPad 上安装

在设备上安装 Apple 的 TestFlight，再打开 [YCode 测试邀请]({{< param "testflight" >}})。测试名额以邀请页为准。安装后，将设备与电脑上的 YCode 配对，即可查看会话和处理审批请求。

## 获取安装包

到[下载页](/zh/download/)获取桌面版。请在电脑上自行安装并登录要使用的 agent，详见[接上你的 agent](../agents/)。

- **macOS**：`.dmg` 磁盘映像。打开后把 YCode 拖进“应用程序”。
- **Windows**：`…-windows-x64-setup.exe` 安装程序，另有 `.zip`。安装程序按用户安装：装在 `%LOCALAPPDATA%\Programs\ycode`，在开始菜单里加一项，不需要管理员权限。
- **Linux**：`.deb`、`.rpm` 和 `.tar.gz`。软件包会装上 `/usr/bin/ycode`、桌面入口和图标。

### 在 macOS 上第一次打开

macOS 版还没有经过公证，所以第一次双击时系统会拒绝打开。请这样做：

1. 在访达里，右键点“应用程序”中的 YCode。
2. 选“打开”，在弹出的对话框里再点一次“打开”。

之后就能正常打开了。

## 从源码构建

需要 git、CMake 3.16 及以上和一个 C 编译器（macOS 上装 Xcode Command Line Tools 即可）。YCode 用到的终端库已经按平台预先编译好放在仓库里，不需要再装别的。

```sh
git clone https://github.com/yaibest/ycode.git
cd ycode
```

然后按平台打出发布包：

| 平台 | 命令 | 产出 |
|---|---|---|
| macOS | `make release`（再加磁盘映像用 `make dmg`） | `build-release/ycode.app` 和 `ycode-<版本>-macos-arm64.dmg` |
| Windows | `make windows`（在 macOS 或 Linux 上需要 MinGW-w64 和 NSIS；在 Windows 上需要 Visual Studio、CMake 和 NSIS 3.08+） | `build-release-win/ycode-<版本>-windows-x64-setup.exe` 和 `.zip` |
| Linux | `make linux`（不在 Linux 上时会在 Docker 里构建；ARM 用 `ARCH=arm64`） | `build-linux-x64/` 里的 `.deb`、`.rpm`、`.tar.gz` |

开发构建（`cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug && cmake --build build -j8`，再运行 `./build/ycode`）也能用，但日常使用请用发布包：它更快，而且在 macOS 上只有它能发系统通知。

## 第一次启动

还没有项目时，窗口里会提示“添加项目”。这就是下一步，见[第一个会话](../first-thread/)。

新安装默认是“会话页”布局：左边是会话列表，中间是对话。随时可以换成 IDE 或工作台布局（见[布局](../layouts/)）。

{{< shot "layout-c" "会话页布局：左边是会话列表，中间是对话" >}}

YCode 启动时会运行一次你的登录 shell，读取它的环境变量。这是因为从程序坞、开始菜单或启动器打开的应用拿不到终端里的 `PATH`。agent 和各种命令都按这个 `PATH` 查找。

## 数据放在哪里

YCode 保存的所有东西都在你电脑上的一个文件夹里：三个平台都是 `~/.ycode`（Windows 上就是用户文件夹里的 `.ycode`）。里面有你的项目和会话、agent 列表和档案，以及粘贴进来的附件。没有云服务，也没有遥测。

- 想换个位置，在启动 YCode 之前设置环境变量 `YCODE_DATA_DIR`。
- 你为第三方供应商填写的 API Key 存在 `~/.ycode/agents.json` 里，只有你能读（权限 0600）。YCode 通过环境变量把它交给 agent，不会出现在命令行、数据库或日志里。

## 关窗口和退出

在 macOS 和 Windows 上，关掉窗口只是关掉窗口。YCode 会带着菜单栏或托盘里的图标留在后台，正在干活的 agent、终端和 bot 的定时任务都照常进行。要全部结束，按 `⌘Q`（或者在命令面板里选“完全退出”）。如果还有 agent 在工作，YCode 会先问你。

Linux 上暂时没有托盘图标，所以关掉窗口就是退出 YCode。

## 卸载

先完全退出 YCode，然后：

- **macOS**：把“应用程序”里的 YCode 移到废纸篓。
- **Windows**：在系统的“已安装的应用”列表里卸载 YCode。卸载程序只删除装进去的文件，你的数据文件夹会保留。
- **Linux**：用包管理器删除（例如 `sudo apt remove ycode` 或 `sudo dnf remove ycode`），或者直接删掉 `.tar.gz` 解压出来的文件夹。

如果连数据也不要了，删除 `~/.ycode`。YCode 建的工作树留在各项目的 `.worktrees` 文件夹里，需要你自己删（见[在工作树里工作](../../threads/worktrees/)）。

## 预览平台还缺什么

- 系统通知只在 macOS 上有，而且只在 `ycode.app` 里有，开发构建没有。
- Linux 没有托盘图标，所以 YCode 不会在后台继续运行。
- Windows 目前只在一台机器上完整测试过，Linux 测得更少。
