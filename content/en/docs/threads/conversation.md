---
title: "Talk to the agent"
linkTitle: "Conversation"
description: "Follow a turn as it streams, answer approvals, send more while the agent works, stop it, and attach files, pictures and commands."
weight: 1
---

Shortcuts are shown for macOS. On Windows and Linux, `⌘` is Ctrl.

## Follow a turn

The answer streams in as the agent writes it. While it works, something at the end of the conversation always moves: a "Thinking…" row, the tool that's running, or the text itself.

- **Tool calls** are one line each: an icon, what it's doing and what to ("Reading a.c", then "Read a.c"). Two or more in a row fold into one summary line, such as "read 3 files, ran 2 commands". Click to expand it.
- **Expanded**, a command shows in full with its exit code. An edit shows its diff, a read links to the file and lines, and a search lists the files it found. For a command that's still running, you see the last lines of its output as they come (with Codex).
- **Plans** and **sub-agents** get their own rows.
- When the turn ends, a line says how long it worked.

If the tool rows are too much, **Settings › General › Tool calls in the conversation** can show **All**, only the **Failed** ones, or **None** (only what's running, with thinking hidden too).

The title bar shows the thread's state (**Running** with a timer, **Waiting for you**, **Error**, **Idle**) and a context bar. Hover the bar to see the tokens used out of the model's context window, and the cost when the agent reports one. The status bar shows the same percentage, and the plan's usage windows (such as "5h 34% · week 77%") when the agent reports them.

{{< clip "long-scroll" "Scrolling a long thread" >}}

## Answer a request

When the agent asks for permission, the message box is replaced by a card. It shows the kind of request (Terminal, Edit files…), the agent's reason, and the command or diff.

- Press Enter to **Allow once**, or Esc to **Reject**.
- The ▾ holds the other answers the agent offers, such as **Always allow** or **Allow for this session**.

{{< shot "turn-asked" "An approval card with the command it asks to run" >}}

If the agent asks you a question instead, you get a question card, one question at a time. Pick an option (1–9 on the keyboard), type your own answer where allowed, then **Next** or **Answer**. Esc skips it.

You can also answer from the **Waiting for you** group in the thread list, or from a macOS notification (**Allow once** / **Reject**) when only one request is waiting.

## Choose a permission mode

The mode chip under the message box lists the agent's own permission modes. Claude Code, for example, has modes like **Plan**, **Accept edits** and **Full access**. Change it any time, even mid-thread. If the agent refuses the switch, a note in the conversation says so and the old mode stays.

## Send more while it works

You don't have to wait for a turn to end. While the agent works:

- **Enter** puts your message in a queue for after this turn. Queued messages sit at the end of the conversation with **Edit**, **Remove** and **Send now**, and go out one by one as turns end.
- **`⌘↵`** steers instead: the message goes into the turn that's running. Claude Code and Codex take it right away. For other agents it's queued. If the turn ended first, it's queued too ("Came too late for that turn: queued").

To swap the two, change **Settings › General › Sending while the agent works**.

If a turn is stopped or fails, the queue pauses until you click **Go on**.

## Stop a turn

While the agent works, the send button becomes a stop button. If the agent hasn't stopped 15 seconds later, YCode says "The agent did not stop when asked" and offers **Stop it by force**.

If a turn hits the plan's usage limit, YCode says when the limit resets and goes on by itself then, unless you've sent something in the meantime. Click **Don't** to cancel that.

When the context fills up, you can compact it with **Compact the context** from the context bar's menu or the command palette, if the agent supports it.

## Attach files and pictures

- Click the attach button, drag files in, or paste. A pasted picture gets a thumbnail and a placeholder like `[Image 1]` in your text, so you can refer to it. Deleting the placeholder removes the picture.
- A message takes at most 16 files. Very long pasted text is attached as a text file instead of going into the message.
- Large pictures are scaled down before they're sent. The conversation still shows your original.

## Quote, stash and recall

- **Quote**: select text in the conversation and click **Quote in the message**. The quote becomes a chip in the message box that links back to where it came from.
- **Stash**: `⌘S` in the message box puts the draft aside. "*N* stashed" under the box brings it back.
- **Recall**: in an empty message box, ↑ and ↓ step through what you've sent in this thread.

## Mention files and run commands

- Type `@` to pick a file from the project. The list matches as you type. Use ↑ ↓ and Enter to choose, or Esc to close it.
- Type `/` at the start of the message for the agent's commands and skills. YCode handles a few itself: `/model`, `/effort`, `/fast`, `/rename` and `/clear` (a new thread). Everything else goes to the agent as written.
