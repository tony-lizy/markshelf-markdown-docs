# Reading State and Raw Mode

MarkShelf remembers how you read, not just which file you opened.

## Persisted Local State

| State | Behavior |
| --- | --- |
| Open tabs | Restored across app launches |
| Selected tab | Restored with the tab session |
| Scroll position | Saved per document |
| Expanded folders | Saved per workspace |
| Recents | Saved locally and scoped to reachable workspace files |
| Read flags | Saved per document path |
| Theme and zoom | Restored globally |
| Search ignored folders | Saved per workspace |

## Mark as Read

Every rendered document ends with a read footer. You can click `Mark as read` or press `Cmd Shift R`.

After a document is marked as read:

- The tab shows a check badge.
- The file tree row is dimmed with a read icon.
- Recents shows the same read state.
- The footer switches to an already-read confirmation.
- `Cmd Shift R` toggles the document back to unread.

## Raw Markdown Tab

Right-click the rendered preview and choose `View Raw Markdown`. MarkShelf opens the exact source file as a `[Raw]` tab.

Raw tabs are useful for:

- Checking links before publishing.
- Copying exact Markdown.
- Comparing rendered output with source text.
- Showing that files stay plain text on disk.

## In-Document Find

Use `Cmd F` to open the find bar. Results show `current of total`, and `Cmd G` / `Cmd Shift G` moves between matches.
