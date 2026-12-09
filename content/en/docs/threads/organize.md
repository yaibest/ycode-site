---
title: "Organize threads"
linkTitle: "Organize"
description: "Find a thread by what was said in it, pin, snooze or archive threads, export a conversation as Markdown, and import sessions you started outside ycode."
weight: 5
---

Threads are saved as you go and come back after a restart. As they pile up, these tools keep the list short and help you find old ones.

Shortcuts are shown for macOS. On Windows and Linux, `⌘` is Ctrl.

## Search threads

Type in **Search threads** at the top of the thread list. It matches thread titles and project names, archived threads included.

Once you've typed three or more characters, a second group appears below the titles: **In the conversations**. It finds the words in what you and the agents wrote, in any thread. Each row shows the thread's title and a snippet around the match. Hover it to see more. Click a row to open the thread right at that message.

{{< shot "search-threads" "Searching threads by what was said in them" >}}

A few things to know:

- The search covers your messages, the agents' replies and sub-agents' messages. Tool input and output are not searched.
- The whole query is matched as one phrase, so quotes and search operators have no special meaning.
- Older threads are indexed in the background the first time, so their words may show up a little later.

Each project group in the list also has "*N* more…", which opens the rest of that project's threads with its own search box. In the workbench layout, that's where the search is, since its thread list has no search box at the top.

## Find in a conversation

With a thread open and the editor not focused, press `⌘F`. A find bar appears at the top of the conversation, showing which match you're on out of how many. Use **Previous** and **Next** (or Enter for next), and Esc or ✕ to close it. Each match opens the item it's in and briefly highlights it.

## Pin, snooze and archive

Right-click a thread, or use its ⋯ menu:

| Choice | Where the thread goes |
|---|---|
| **Pin** | The **Pinned** group, right below **Waiting for you** |
| **Remind me in an hour** / **Remind me tomorrow morning** | The **Later** group at the bottom, until that time comes. Then it's back in its project. |
| **Archive** | The **Archived** group at the bottom |

Pinned, snoozed and archived threads leave their project's group. For five seconds afterwards, **Undo** at the top of the list takes it back. Later you can use **Unpin**, **Back in the list now** or **Unarchive**.

## Rename or delete a thread

A new thread is named after the first line of your first message. To change it, choose **Rename** in the thread's menu, or type `/rename` in the message box. With Claude Code and Codex, the name stays in step with the agent's own name for the session, both ways.

**Delete thread** removes the thread and its conversation from YCode. If it has its own worktree, the dialog offers to delete that too (see [Work in a worktree](../worktrees/#clean-up)). Background tasks of the thread stop with it.

## Export a conversation as Markdown

Open the thread, then run **Export the conversation as Markdown** from the command palette (`⇧⌘P`). Pick where to save it. The file name defaults to the thread's title.

The file has the title, the agent, each message from you and from the agent, and each tool call's title and output. Very long tool output is shortened to its beginning and end. Thinking, plans, permission requests and compaction are left out.

## Import sessions from Claude Code or Codex

If you've worked with Claude Code or Codex in a terminal, you can bring those sessions into YCode and carry on with them.

1. Run **Import Claude Code or Codex sessions…** from the command palette. When you have no threads yet, the empty page also links to it.
2. The **Import sessions** dialog lists the sessions on this computer, newest first (Claude Code's in `~/.claude/projects`, Codex's in `~/.codex/sessions`). **Search by title or folder** narrows the list.
3. Click **Import**. If the session's folder isn't a project yet, YCode first asks you to trust it and adds it.

The imported thread shows the original conversation, and your next message continues that same session with the agent. A few limits:

- Very long sessions are imported from the end. The earlier messages aren't shown in YCode, but the agent still has them.
- Imported turns have no checkpoints, so you can't go back to before the import.
- A session already imported shows **Open** instead of **Import**.

## After a restart

Threads, queued messages and their settings survive a restart. A Claude Code or Codex agent that's been idle for half an hour is put to sleep to free its process. Your next message wakes it up in the same session.

If YCode quit while a turn was running, the thread gets a note: "This turn was cut off when YCode quit", with what it was running or waiting for at the time. Click **Continue** under it to let the agent pick up where it left off, or just send a new message.
