---
title: "Connect your agents"
linkTitle: "Agents"
description: "Which agent CLIs YCode can drive, how it finds them, how you sign in, and how to add more accounts or providers."
weight: 2
---

YCode doesn't have its own model or account. It starts the agent CLIs already installed on your computer, the same unmodified programs you run in a terminal, and shows their work in its window. You need at least one of them.

## Agents YCode knows

| Agent | Command YCode starts |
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
| Any other ACP agent | the command you give it |

Claude Code and Codex are driven through their own protocols, so YCode can use their sessions, models and rewinding. The others speak the Agent Client Protocol (ACP).

YCode doesn't install any of these, and it doesn't install Node. An agent that needs Node is offered only when both Node and the agent's CLI are found on your computer.

## How YCode finds them

When YCode starts, it reads your login shell's environment once and looks for each command on that `PATH`. So an agent you can start from a new terminal window is one YCode can find.

Open **Settings › Agent › CLI** (`⌘,`, Ctrl+, on Windows and Linux) to see the list. Each agent shows **Available**, **Not found**, or what it needs (for example **Needs Node**). From there you can:

- Turn an agent off with its switch. An agent that is off doesn't appear anywhere else.
- Click **Scan Again** after you install a new CLI. The command palette has the same thing as **Scan for agents again**.
- Use **Add Agent…** for an agent that isn't in the list. Pick its protocol (ACP, Claude Code or Codex), give the command (a name on `PATH` or a full path; `~` is your home folder), its arguments and environment variables. Choosing Claude Code or Codex here lets you run another copy of those CLIs, such as one that isn't on your `PATH`.

{{< shot "settings" "The settings window" >}}

## Sign in

Each agent handles its own sign-in, and YCode never touches your login credentials. Sign in once before you use an agent in ycode:

- **Claude Code**: run `claude` in a terminal and type `/login`.
- **Codex**: run `codex login` in a terminal.
- **ACP agents**: sign in the way that agent's own documentation says. If an agent tells YCode it needs a login, the error in the thread says so.

You can also sign in to Claude Code and Codex from YCode. In **Settings › Agent › Accounts**, each subscription card shows whether you're logged in, with **Log In** and log out. YCode runs the CLI's own login for you:

- Claude Code offers **Claude subscription**, **Anthropic Console (API billing)** and **Single sign-on (SSO)**. Its sign-in page opens in your browser. If the page gives you a code, paste it into the box in YCode.
- Codex offers **ChatGPT**, **ChatGPT, with a code** and **OpenAI API key…**. For ChatGPT, YCode shows a link to open or copy.

## More accounts and providers

You can use one CLI with more than one account or API. Each one is a *profile*, a separate instance of the agent that you pick like any other agent.

- **Add Account…** adds another login of Claude Code or Codex, in a config folder of its own. After adding it, log in once (in the window or in a terminal). If you switch a thread between accounts of the same CLI, the same session goes on.
- **Add Provider…** makes Claude Code or Codex talk to another API, such as DeepSeek, Kimi, GLM, Qwen, OpenRouter or a relay of your own. Choose the CLI it runs in, a preset or **Custom / relay**, the **Base URL** and **API key**, then fetch the provider's model list and tick the models you want.

Keys you type are saved in `~/.ycode/agents.json` (mode 0600, readable only by you) and reach the agent only through its environment. In an environment variable field you can write `${NAME}` instead, and YCode takes the value from your shell's environment.

## Hand a thread to another agent

Once a thread has started, the agent chip at the bottom of the message box becomes **Switch this thread to**. Pick another agent and the box shows "*X* takes over with your next message", with **Undo**. Your next message brings the new agent the conversation so far. Switching back to the original agent before you send changes nothing.

## Things to know

- YCode shows only the permission modes, models and options an agent reports for this session. It doesn't make up modes the agent doesn't have.
- Choices you make (agent, model, mode, thinking level) are remembered for your next new thread with that agent.
