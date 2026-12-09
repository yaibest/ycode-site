---
title: "Work in a worktree"
linkTitle: "Worktrees"
description: "Give a thread its own git worktree and branch, run the project's setup there, bring the changes back to your folder, and clean up afterwards."
weight: 4
---

A git worktree is a second checkout of your repository in another folder, on its own branch. A thread that works in one can't get in the way of your project folder or of other threads. You can run several agents on the same project at once and bring back only the work you want.

## Start a thread in a new worktree

1. Start a new thread (`⌘N`, Ctrl+N on Windows and Linux).
2. Click the **Where the agent works** chip under the message box and choose **New worktree**.
3. A **From…** chip appears next to it. Choose where the branch starts: **the current commit**, **the remote's default branch (fetched)**, or one of your **Branches**.
4. If your project folder has uncommitted changes, the menu also offers **Bring the *N* uncommitted changes** into the new worktree.
5. Send your message.

The thread shows "Making a worktree on *branch*; the message goes once it is ready." Once the worktree is made, the message goes to the agent. If it can't be made, you get git's reason, with **Try again** and **Run in the project folder**.

You can also choose **New thread in a worktree** from the command palette, or pick one of the **Worktrees there already** to put a new thread into an existing one.

**New worktree** is grayed out, with the reason below it, when the folder can't have one. For example, it isn't a git repository, it has no commit yet, it's already a worktree itself, or git is older than 2.17.

{{< shot "worktree-thread" "A thread working in its own worktree" >}}

### Copy ignored files

A new worktree has only what git tracks. To copy ignored files such as `.env` into each new worktree, list them in a `.worktreeinclude` file in the project. YCode tells you when it finds ignored `.env` files that it didn't copy.

## Run a setup command

To run a command in each new worktree before the agent starts, such as installing dependencies, add it to `.ycode/run.json` in the project:

```json
{
  "worktree": { "setup": "pnpm install --frozen-lockfile", "wait": true }
}
```

The command comes from the repository, so YCode asks **Run this project's setup in the new worktree?** before it runs it for the first time, and again whenever it changes. Choose **Run it** or **Create without it**.

The setup runs in your shell inside the new worktree, for up to 10 minutes. It gets the environment variables `YCODE_PROJECT_ROOT`, `YCODE_WORKTREE_PATH`, `YCODE_WORKTREE_BRANCH`, `YCODE_THREAD_ID` and `YCODE_WORKTREE_SLOT` (a small number per worktree, handy for picking a free port).

- If it succeeds, the conversation notes that it ran, and your message goes to the agent.
- If it fails and `wait` is `true` (the default), the message waits. The card shows the end of the output, with **Run the setup again** and **Go on without it**.
- If it fails and `wait` is `false`, YCode notes it and starts anyway.

## Follow the worktree from the thread

Once the thread has started, the same chip shows the worktree's branch. Its menu has:

- A summary line such as "↑3 ↓12 · merges cleanly" or "*N* files would conflict".
- **Reveal in Finder** (or Show in Explorer), **Copy Path**, and **New thread in this worktree**.
- The actions below for bringing work back.

The Git view also lists every worktree under **Worktrees**, with its changes and how many commits it's ahead.

## Bring the changes back

| Action | What it does |
|---|---|
| **Apply to the project's folder** | Puts the worktree's changes into your project folder as uncommitted, staged changes. The worktree and its branch stay as they are. |
| **Apply, with its uncommitted changes** | The same, including what isn't committed in the worktree yet. |
| **Update to its base** | Merges the branch the worktree started from into the worktree (fetching first when the base is on the remote). |

**Apply** is also on the review bar of a worktree thread's turn.

A few rules keep your folder safe. **Apply** refuses while the project folder has changes to tracked files, since YCode won't stash them for you. If applying would conflict, nothing in the project folder changes, and YCode lists the files. Update the worktree to its base and resolve the conflicts there first. When an update leaves conflicts in the worktree, the menu offers **Hand the conflicts to the agent** and **Take the merge back**.

## Where worktrees live

By default, new worktrees go in a `.worktrees` folder inside each project, kept out of git through `.git/info/exclude` (your `.gitignore` isn't touched). In **Settings › Git**, under **Worktrees**, you can set:

- **Where worktrees go**: one folder for the worktrees of all projects.
- **Branch prefix**: what new branches start with (`ycode/` by default).
- **A new worktree starts from**: the default for the **From…** chip.

## Clean up

- **Deleting a thread** offers **Delete its worktree too**. Uncommitted files are kept in a snapshot. A branch with commits of its own is kept, unless you tick **Delete the branch *X* too**.
- **Settings › Git › Storage** lists every worktree YCode made, with its branch, status, last activity and disk use. Each has **Keep** (never cleaned up automatically), **Show** and **Delete**. Deleted ones can be brought back with **Restore** for 30 days. Folders in the worktree location that YCode doesn't know are listed separately, with **Move to the trash**.
- **Clean up worktrees after (days)**, in the same settings, deletes worktrees whose branch is merged, with nothing uncommitted and no activity for that many days. 0, the default, means never.

{{< shot "settings-storage" "Settings › Git › Storage, listing worktrees and their disk use" >}}
