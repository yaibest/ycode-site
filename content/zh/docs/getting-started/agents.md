---
title: "接上你的 agent"
linkTitle: "Agent"
description: "YCode 能驱动哪些 agent CLI、怎么找到它们、怎么登录，以及怎么加更多账号和供应商。"
weight: 2
---

YCode 没有自己的模型，也没有自己的账号。它启动你电脑上已经装好的 agent CLI（就是你在终端里运行的那些程序，原样不改），把它们的工作显示在窗口里。你至少需要装一个。

## YCode 认识的 agent

| Agent | YCode 启动的命令 |
|---|---|
| Claude Code | `claude` |
| Codex | `codex app-server` |
| Antigravity | `agy acp` |
| OMP | `omp acp` |
| OpenCode | `opencode acp` |
| Cursor | `cursor-agent acp` |
| GitHub Copilot | `copilot --acp` |
| Qwen Code | `qwen --acp` |
| Goose | `goose acp` |
| 其他 ACP agent | 你给的命令 |

Claude Code 和 Codex 走它们自己的协议，所以 YCode 能用上它们的会话、模型和回退。其余的讲 Agent Client Protocol（ACP）。

这些 agent YCode 一个都不替你装，也不装 Node。依赖 Node 的 agent，只有在电脑上同时找到 Node 和它的 CLI 时才可用。

## YCode 怎么找到它们

YCode 启动时会读一次登录 shell 的环境，按其中的 `PATH` 查找每个命令。所以，只要在新开的终端窗口里能启动的 agent，YCode 就找得到。

打开“设置 › Agent › CLI”（`⌘,`，Windows 和 Linux 上是 Ctrl+,）可以看到列表。每个 agent 显示“可用”“未找到”，或者它还缺什么（比如“需要 Node”）。在这里你可以：

- 用开关关掉某个 agent。关掉的 agent 在别处都不会出现。
- 装了新的 CLI 后点“重新查找”。命令面板里的“重新查找 Agent”是同一件事。
- 列表里没有的 agent，用“添加 Agent…”加进来：选协议（ACP、Claude Code 或 Codex），填命令（PATH 上的命令名或完整路径，`~` 是主目录）、参数和环境变量。协议选 Claude Code 或 Codex，就能运行这两个 CLI 的另一份，比如不在 `PATH` 上的那一份。

{{< shot "settings" "设置窗口" >}}

## 登录

每个 agent 自己负责登录，YCode 从不碰你的登录凭据。在 YCode 里用某个 agent 之前，先登录一次：

- **Claude Code**：在终端里运行 `claude`，输入 `/login`。
- **Codex**：在终端里运行 `codex login`。
- **ACP agent**：照它自己文档里的方式登录。如果 agent 告诉 YCode 需要先登录，会话里的错误会写明。

Claude Code 和 Codex 也可以在 YCode 里登录。在“设置 › Agent › 账号与供应商”里，每张订阅卡片显示是否已登录，带“登录”和退出。YCode 替你运行 CLI 自己的登录流程：

- Claude Code 可以选“Claude 订阅”“Anthropic Console（按 API 计费）”“单点登录（SSO）”。登录页在浏览器里打开；如果页面给了你一个验证码，把它粘贴到 YCode 的输入框里。
- Codex 可以选“ChatGPT”“ChatGPT（用验证码）”和“OpenAI API Key…”。选 ChatGPT 时，YCode 给出一个链接，你可以打开或复制。

## 更多账号和供应商

同一个 CLI 可以配多个账号或多个 API。每一个都是一份“档案”：一个独立的 agent 实例，像别的 agent 一样选用。

- “添加账号…”：给 Claude Code 或 Codex 再加一个登录，放在单独的配置文件夹里。加好后登录一次（在窗口里或终端里都行）。会话在同一个 CLI 的不同账号之间切换时，接着原来的会话。
- “添加供应商…”：让 Claude Code 或 Codex 改用别的 API，比如 DeepSeek、Kimi、GLM、通义千问、OpenRouter，或者你自己的中转。选它运行在哪个 CLI 上、选一个预设或“自定义 / 中转”，填 Base URL 和 API Key，再拉取这家的模型列表，勾上你要的模型。

你填写的 Key 保存在 `~/.ycode/agents.json` 里（权限 0600，只有你能读），只通过环境变量交给 agent。环境变量一栏也可以写成 `${NAME}`，YCode 会从你的 shell 环境里取值。

## 把会话交给另一个 agent

会话开始后，输入框底部的 agent 块会变成“把这个会话换给”菜单。选另一个 agent，输入框上方会写“下一条消息起由 X 接手”，旁边有“撤销”。你的下一条消息会把之前的对话一起交给新的 agent。发出之前选回原来的 agent，什么都不会变。

## 需要知道的

- YCode 只显示 agent 在这次会话里报告的权限模式、模型和选项，不会编造 agent 本身没有的模式。
- 你选过的 agent、模型、模式和思考强度会记住，下次用这个 agent 开新会话时沿用。
