---
title: "Checkpoints: see a turn's changes and go back"
linkTitle: "Checkpoints"
description: "Every turn gets a checkpoint before and after it, so you can see exactly what the agent changed and go back to before any message."
weight: 2
---

## What a checkpoint is

Before each turn starts, YCode takes a snapshot of the files in the thread's folder. Your message goes to the agent only after the snapshot is done. When the turn ends, YCode takes another one. These two snapshots are the turn's *checkpoints*.

Checkpoints are kept in hidden git refs. They don't touch your branches, your staging area or your history. You won't see them in `git branch` or `git log`.

Because every turn has a "before" and an "after", YCode can always show what one turn changed, even when you or another thread changed other files in the meantime.

## See what a turn changed

Above each of your messages is a rule: **Turn N · Changes · ↺ Back to here**. Click **Changes** to open that turn's diff.

{{< clip "checkpoint-video" "Opening a turn's changes, then pointing at Back to here" >}}

The diff tab shows every file the turn changed. You can:

- Switch between **Side by side** and **Inline**.
- Step through the changes with **Previous change** / **Next change**, and through the files with **Previous file** / **Next file**.
- Open the file itself with **Open the file**.
- Choose in **What to show** between the **Working tree** (everything uncommitted) and a single turn ("**Changed in turn N**").

`⌘D` (Ctrl+D on Windows and Linux) shows or hides the changes panel.

{{< shot "turn-diff" "A thread beside the diff of its turn" >}}

## Review a finished turn

When a turn changes files, the thread is marked **Review** in the thread list, with the number of lines added and removed. The list header counts how many are waiting ("*N* to review"). Click the row to open that turn's changes. Above the diff is a bar, "Turn *N* changed *M* files":

| Button | Does |
|---|---|
| **Accept** | Marks the changes as looked at. The thread no longer waits for review. |
| **Undo this turn** | Files and conversation go back to before this turn. Shown only when the agent can go back. |
| **Continue** | Back to the thread, with the message box ready, to tell the agent what's next. |

If you're looking at the thread when the turn ends, the changes count as accepted. **Accept** matters only for turns that ended while you were elsewhere.

If the turn left new problems in the files it changed, the bar says "*N* new problems". **Let the agent fix** puts them in the message box for you to send.

## Go back to before a message

1. Find the message you want to undo, and click **↺ Back to here** on the rule above it.
2. YCode asks **Revert to here?** The files go back to how they were before that message, and the agent forgets the conversation after that point. Later messages are removed.
3. Click **Revert**. Or click **Keep the files** to rewind only the conversation and leave the files as they are now.

Your message comes back into the message box, so you can change it and send it again.

The dialog warns you when:

- Files in the folder were changed after the thread's last turn, by you or by another thread. Restoring the files undoes those too. In that case, **Keep the files** is the main button.
- Another thread is working in the same folder. Then only the conversation goes back, and the files stay.
- The agent has background tasks. Going back ends the agent's process, and they stop with it.

You can't go back while a turn is running.

## Which agents can rewind

Going back means the agent also has to forget part of the conversation. How that works depends on the agent:

| Agent | Button | What happens |
|---|---|---|
| Claude Code, Codex | **↺ Back to here** | The agent rewinds its own conversation to that point. |
| ACP agents | **↺ Back to here (new session)** | The agent can't rewind itself, so your next message starts a new session that gets the conversation up to that point. It loses the agent's own internal context from before. |

If an agent that can rewind fails to, YCode goes back in a new session instead and tells you.

A thread you have [handed to another agent](../../getting-started/agents/#hand-a-thread-to-another-agent) can go back to turns before the switch only the new-session way. A [session you imported](../organize/#import-sessions-from-claude-code-or-codex) has no checkpoints for its turns from before the import, so you can't go back to before those.
