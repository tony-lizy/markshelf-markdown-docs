# MarkShelf

Local-first Markdown for macOS.

Turn any folder into a fast, searchable reading workspace. Keep your files as plain Markdown, open them in tabs, jump across large libraries with Quick Open, and read with outline, themes, Mermaid diagrams, and zero tracking.

> Your Markdown library should stay on disk, in folders you already control.

## Why It Exists

MarkShelf is built for people who already keep notes, research, exported wikis, project docs, and technical archives as files. It is also built for a newer workflow: AI writes and restructures knowledge, then humans need a calm place to read the finished Markdown library.

Read the full design rationale in [Product Philosophy](Product%20Philosophy.md).

| Old workflow | MarkShelf workflow |
| --- | --- |
| Import notes into a proprietary vault | Add a folder and start reading |
| Read AI output as waterfall chat | Read structured Markdown as a library |
| Hunt through Finder paths | Use `Cmd Shift O` across the workspace |
| Lose context after clicking links | Keep tabs, back/forward, and sidebar reveal |
| Depend on cloud renderers for diagrams | Render Mermaid locally in the app |
| Wonder what an app uploads | No account, no analytics, no background sync |

## Product Flow

```mermaid
flowchart LR
    A[Add local folder] --> B[Workspace sidebar]
    B --> C[Quick Open]
    B --> D[Folder tree]
    C --> E[Reader tabs]
    D --> E
    E --> F[Outline and links]
    E --> G[Themes and focus mode]
    E --> H[Reading state]
```

## Screenshot Copy

### Organize Without Importing

Add personal vaults, documentation folders, research archives, exported wikis, or project notes. MarkShelf reads the files where they already live.

### Move Through Large Libraries

Quick Open fuzzy-searches Markdown filenames and relative paths. The sidebar shows index status, and changed folders refresh automatically.

### Read Like a Native App

Tabs, document history, right-side outline, in-document search, PDF export, Raw Markdown tabs, and mark-as-read state are all built into the reading surface.

### Stay Local

MarkShelf runs in the macOS sandbox. It stores only local app state such as folder bookmarks, open tabs, reading position, theme, zoom, recents, and read flags.
