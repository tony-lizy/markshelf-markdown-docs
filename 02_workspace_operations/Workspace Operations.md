# Workspace Operations

MarkShelf treats folders as first-class workspaces. You do not import files, convert them, or move them into a private database.

## Locations

Use `Add Folder...` to add any local folder that contains `.md` or `.markdown` files. The left sidebar shows each added folder under `LOCATIONS`.

| Operation | Result |
| --- | --- |
| Click a location | Switch active workspace |
| Right-click a location | Reveal in Finder, open in Cursor, create folder, or remove from app |
| Remove from app | Folder bookmark and local app state are removed, but files on disk are not deleted |
| Drag files onto a location | Files are copied into that workspace root |

## Folder Tree

The tree shows directories plus Markdown files. It is built for large libraries, not only small note folders.

- Expand and collapse folders without losing state.
- Open Markdown files in preview tabs.
- Right-click a folder to create a child folder.
- Right-click a file or folder to reveal in Finder, open in Cursor, or move it to Trash.
- Ignore noisy folders in Quick Open search.

## Exact Drop Targets

Drag a file from Finder into a specific folder row. MarkShelf copies it into the hovered folder, not a default root. If a file with the same name already exists, MarkShelf keeps the original and creates a collision-safe copy name.

```mermaid
flowchart TD
    A[Finder file] --> B{Drop target}
    B --> C[Workspace root]
    B --> D[Exact folder row]
    B --> E[Expanded child folder]
    C --> F[Copied with safe name]
    D --> F
    E --> F
```

## New Folder Flow

Folder creation is intentionally scoped. MarkShelf supports new folders from the sidebar, but does not pretend to be a full Markdown authoring environment.

1. Right-click the workspace root or any folder.
2. Choose `New Folder...`.
3. Type the folder name inline.
4. Press Return to create it, or Esc to cancel.
