---
title: "Layouts, the sidebar and the Dock"
linkTitle: "Layouts"
description: "Choose between the IDE, thread page and workbench layouts, and find your way around the sidebar, panels and project Dock."
weight: 4
---

YCode has three window layouts. They show the same projects and threads, arranged around different work. Switch whenever you like: nothing is lost.

{{< clip "layouts-video" "Switching between the three layouts" >}}

## Pick a layout

| Layout | Best when | What's where |
|---|---|---|
| **IDE** | You read and edit code yourself | Files, search and Git in the sidebar; threads open as tabs next to your files |
| **Thread page** (the default) | The conversation comes first | Threads on the left, the conversation in the middle, files and changes in a panel you open beside it |
| **Workbench** | You juggle several projects | Bots, the current project's threads and its files, search and Git on the left; the conversation in the middle; open files on the right; the Dock switches projects |

To switch, open **Settings › Appearance › Layout › Window Layout**, or run **Layout: IDE**, **Layout: Thread page** or **Layout: Workbench** from the command palette (`⇧⌘P`).

Shortcuts on this page are shown for macOS. On Windows and Linux, `⌘` is Ctrl.

## IDE

The sidebar has three views: **Files** (`⌘1`), **Search** (`⌘2`) and **Git** (`⌘3`). Threads live in a panel at the bottom of the sidebar. `⌘0` shows or hides it, and you can drag its top edge to make it taller.

Threads, files and diffs open as tabs. `⌘\` splits the current tab to the right, or you can drag a tab to the edge of a pane, up to four panes. `⌘J` opens the terminal at the bottom.

## Thread page

The sidebar is the thread list, and the selected thread fills the middle. While the panel is closed, the title bar has **Files**, **Changes** (with +/- when a turn is waiting for review), **Terminal** and the panel toggle. They open a panel beside the conversation with tabs for files, diffs and the terminal, plus a drawer with Files, Search and Git (`⌘1`–`⌘3`).

You can maximize the panel to take over the page. In a narrow window, the panel covers the conversation instead of squeezing it.

## Workbench

From top to bottom, the sidebar has:

1. **Bots**, which you can fold.
2. The current project's threads, as a flat list. Drag the line below it to show more or fewer rows. The rest are under "*N* more…", which has its own search.
3. The project's name, then the Files, Search and Git views.

The conversation is in the middle. When you open a file, a panel opens on the right, and it closes again when you close its last tab. Projects are switched in the Dock. In a narrow window, the sidebar floats over the content; click outside it to put it away.

## The thread list

In every layout, the thread list is ordered by when each thread last worked, newest first:

- **Waiting for you** comes first, when any thread needs an answer. Each row carries the request. Hover it to see the agent's options and answer right there, without switching threads.
- **Pinned** threads come next.
- Then a group per project, showing its latest five threads. "*N* more…" opens a list with a search box for the rest.
- **Later** and **Archived** are at the bottom.

A folded project's name shimmers while one of its threads is running. See [Organize threads](../../threads/organize/) for search, pinning and archiving.

`⌃-` and `⌃⇧-` (Alt+← and Alt+→ on Windows and Linux) go back and forward through what you've looked at, as do ‹ and › in the title bar.

## The project Dock

Each project has a tile with initials, a short label or a picture. Different threads in a project can be in different states at once.

| State | Indicator |
|---|---|
| Waiting for you | Amber count badge |
| Failed | Red exclamation mark |
| Working | Spinning blue ring |
| Done and ready to review | Green dot |

An error takes priority over the waiting count in the same corner. A ring and a green dot can appear together.

{{< shot "dock-waiting" "The side Dock showing a thread waiting for approval" >}}

Hover over a tile to see the project's threads grouped by status. Click a row to open that thread. Drag tiles to reorder projects, right-click to start a thread or change the icon, and use **+** to add a project.

### Where the Dock goes

The Dock is set in **Settings › Appearance › Layout › Project Dock**:

- **Side**: a column of tiles beside the sidebar.
- **Bottom**: place the handle in the status bar or on the top edge of the message box. Each dot represents a project. Hover or click to open the Dock.
- **Auto**: the side while the sidebar shows, the bottom while it's hidden.

In the IDE layout the Dock is off until you turn it on. The workbench always has one (Auto by default), and the thread page has none. **Project tiles** in the same settings group sets how a project without a picture looks: **Solid**, **Plain** or **Gradient**.

{{< shot "dock-bottom" "The Dock above the message box with threads grouped by status" >}}

| Shortcut (macOS) | Windows and Linux | Does |
|---|---|---|
| `⌘⌥0` | Alt+0 | Show the project Dock |
| `⌘⌥↓` | Alt+↓ | Go to the next thread waiting for you |
| `⌘⌥1` … `⌘⌥9` | Alt+1 … Alt+9 | Go to project 1–9 in the Dock |

These work only in a layout that has a Dock.
