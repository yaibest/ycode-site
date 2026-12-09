---
title: "Leave notes on a diff"
linkTitle: "Diff notes"
description: "Review the agent's changes like a pull request: write notes on lines of the diff, send them back as the next task, and tick them off once they're done."
weight: 3
---

When the agent's change is almost right, you don't have to describe in a message where the problem is. Put a note on the line itself, the way you would in a code review, and send all your notes to the agent at once.

{{< clip "annotate-video" "A note on a diff line sent to the agent, which acts on it" >}}

## Open a diff

Notes go on any diff YCode shows you:

- **Changes** on the rule above one of your messages opens what that turn changed (see [Checkpoints](../checkpoints/)).
- A thread marked **Review** in the thread list opens its last turn's changes.
- A changed file in the Git view opens the uncommitted changes in the folder.

## Write a note

1. In the diff, select the change you want to comment on.
2. Click the note button in the diff's toolbar (its tooltip says "Write a note on this change"). If nothing is selected, the tooltip asks you to pick a change first.
3. In **A note on this change, for the agent**, write what should change ("What should change here?").
4. Click **Save note**.

{{< shot "annotate" "Writing a note on a change in the diff" >}}

The note appears in two places:

- **In the diff**, on a line of its own under the change it belongs to. The unchanged lines around it stay unfolded, so you can always see it.
- **Above the diff**, in a list headed "*N* review notes". Click a note in the list to jump back to its place.

To remove one note, click its ×. **Clear** removes them all.

Notes are kept when you quit and reopen YCode. Notes on a turn's diff belong to that thread, and notes on the folder's uncommitted changes belong to that folder.

## Send the notes to the agent

Click **Send to the agent** above the diff. YCode puts all your unsent notes into one message, starting with "Please revise the code as these review notes say:" and then, for each note, the file and line, the code it's about, and what you wrote.

- The message goes to the thread the diff belongs to. For the folder's uncommitted changes, it goes to a thread working in that folder. If there is none, YCode says "No thread on this folder to send them to".
- If the agent is busy with a turn, the message is queued like any other and goes out when the turn ends.
- YCode confirms with "Sent *N* notes to the agent".

## Resolve your notes

Sent notes don't disappear. They stay in the list and in the diff, tagged **sent**. If you add more notes later and send again, only the new ones go out.

Once the thread has finished a turn after you sent them, each sent note gets a **Resolved** tick. Check what the agent did, then tick the note to remove it. Notes that still need work can stay, or you can write a new note next to them.

{{< shot "annotate-done" "Sent notes after the agent's turn, ready to be resolved" >}}

If you collect too many notes, YCode asks you to send or clear some before adding more.

## Then commit

Once you're happy with the changes, you can commit them from the Git view:

- **Write it with AI** fills in the commit message from the changes you're committing. Nothing is committed until you click commit (`⌘↵`, Ctrl+Enter on Windows and Linux).
- **Commit and Push** does both in one step.
- **Open a pull request…** in the more menu opens the pull request in your browser for you to confirm. This needs the GitHub CLI (`gh`).

If a commit fails, for example because a hook refused it, YCode shows git's message and offers **Ask the agent to fix it**. The agent is told to fix the cause without committing and without bypassing the hooks.
