---
title: "Your first thread"
linkTitle: "First thread"
description: "Add a project, start a thread, choose the agent, model and mode, and send your first message."
weight: 3
---

A *project* is a folder on your computer. A *thread* is one conversation with an agent that works in that folder. Each message you send starts a *turn*: the agent reads, edits and runs things until it is done or needs you.

## Add a project

1. Click **Add a project folder** on the start page. You can also use **Add project…** in the sidebar, the **+** at the end of the project Dock, or **Add a project folder** in the command palette (`⇧⌘P`).
2. Pick the folder.
3. YCode asks **Trust this folder?** Agents you run there can read and change its files and run commands. They may also start hooks and MCP servers configured in the folder without asking you. Click **Trust and add** only if you trust what's in it.

The project now appears in the thread list (and in the Dock, if your layout has one).

## Start a thread

Press `⌘N` (Ctrl+N on Windows and Linux), or click **+** on the thread list or a project's row. You get a **New thread** draft. The empty page asks "What should we build in *project*?".

A draft is only a draft: nothing is created until you send the first message, so you never end up with empty threads. If you type something and switch away, the draft keeps your text.

## Choose the agent, model and mode

The row of chips under the message box sets up the thread. Each chip opens a menu:

| Chip | What it sets |
|---|---|
| Agent | Which agent runs the thread. Only agents found on your computer are listed. |
| Mode | The agent's own permission modes, such as asking before edits, accepting edits, planning, or full access. The list depends on the agent. |
| Model and thinking level | Two chips joined together. With many models, the model menu has a search box at the top. The thinking levels are the ones that model offers. |
| Speed | A lightning toggle, shown only when the agent offers a faster speed. Its tooltip is the agent's own description. |
| Where the agent works | **Project folder**, **New worktree**, or one of the **Worktrees there already**. See [Work in a worktree](../../threads/worktrees/). |

What you pick is remembered for the next thread with that agent. You can change the mode, model and thinking level later, while the thread runs. If the agent refuses a switch, a note in the conversation says so and the old value stays.

## Send

Type what you want in the box ("Ask the agent to do something. @ mentions a file.") and press Enter. Shift+Enter adds a new line.

{{< clip "turn-video" "A whole turn: the request, the streamed answer, tool calls, an approval, and passing tests" >}}

Here's what happens:

1. The thread appears in the list, titled with the first line of your message. You can rename it later.
2. YCode takes a checkpoint of the project's files, then starts the agent. The title bar shows **Starting**, then **Running** with a timer.
3. The answer streams in. Thinking shows as a "Thinking…" row. Tool calls show as short rows, like "Reading a.c" changing to "Read a.c" once done. Click a row to see the full command, its output, or the diff of an edit.
4. When the agent needs your permission, the message box is replaced by an approval card. Press Enter to allow once or Esc to reject. The ▾ has the other choices the agent offers.

{{< shot "turn-asked" "An approval card in place of the message box" >}}

5. When the turn ends, a line under it says how long it worked, for example "worked 2m 13s". YCode takes another checkpoint.

{{< shot "turn-done" "A finished turn" >}}

Above each of your messages is a rule with **Turn N**, then **Changes** (what the agent changed in that turn) and **↺ Back to here**. See [Checkpoints](../../threads/checkpoints/).

## While you're elsewhere

A thread keeps running when you switch to another thread or project. The thread list shows a **Waiting for you** group at the top when a thread needs an answer, and you can answer there without opening it. On macOS, YCode also sends a system notification when a turn finishes, fails or waits for you while you're not looking at that thread.

## Next

- [Talk to the agent](../../threads/conversation/): queueing, stopping, attachments and commands.
- [Layouts](../layouts/): pick the window arrangement that suits you.
