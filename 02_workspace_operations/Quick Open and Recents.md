# Quick Open and Recents

Quick Open is the fastest way to move through a large Markdown library.

## Quick Open

Press `Cmd Shift O` and type part of a file name or path.

| Behavior | Detail |
| --- | --- |
| Search scope | Current workspace only |
| File types | `.md` and `.markdown` |
| Ranking | Filename matches outrank path-only matches |
| Empty query | Shows recently modified files |
| Result cap | Top 10 results |
| Index refresh | Rebuilds after folder changes |
| Ignored folders | Excluded from the index and marked in the tree |

## Why Filename First

When people search a note library, they usually remember the file title before the full folder path. MarkShelf therefore treats a weak filename hit as more important than a strong path-only hit.

```mermaid
flowchart LR
    Q[Typed query] --> N[Filename tier]
    Q --> P[Relative path tier]
    N --> R[Ranked results]
    P --> R
    R --> T[Open or focus tab]
    T --> S[Sidebar auto-reveals file]
```

## Recents

The `RECENTS` section shows documents opened in the current workspace. It is useful when jumping between a few active files while still keeping the full folder tree available.

- Hide or show the Recents section.
- Remove one item from Recents.
- Clear all Recents.
- Open recent documents from the macOS menu bar item.

## Index Status

The bottom of the sidebar tells you whether Quick Open is pending, indexing, or ready. This is especially useful for large folders where the first scan may take visible time.
