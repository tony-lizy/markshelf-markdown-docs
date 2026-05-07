# Privacy Position

MarkShelf is a local macOS Markdown reader. It does not collect, transmit, sell, rent, or share personal information.

## What the App Can Access

MarkShelf can access only:

- Folders you explicitly add as workspaces.
- Markdown files you explicitly open from Finder or another app.
- Local app state needed to restore your reading experience.

## What Stays Local

| Local state | Why it exists |
| --- | --- |
| Folder bookmarks | Reopen chosen workspaces after restart |
| Open tabs | Restore the previous reading session |
| Reading position | Return to the same scroll location |
| Recents | Jump back to recently opened documents |
| Expanded folders | Preserve sidebar context |
| Theme and zoom | Keep the reader comfortable |
| Read flags | Track completed documents locally |
| Ignored folders | Keep Quick Open focused |

## What It Does Not Do

- No account system.
- No analytics.
- No advertising SDK.
- No tracking SDK.
- No server-side sync.
- No background upload path.
- No CDN call for Mermaid rendering.

## Network Boundary

MarkShelf may ask macOS or WebKit to open external links only when those links are present in Markdown files you choose to view. Normal reading, searching, Mermaid rendering, and state restoration work locally.

```mermaid
flowchart TD
    A[User-selected folder] --> B[macOS sandbox]
    B --> C[MarkShelf reader]
    C --> D[Local app state]
    C --> E[Rendered Markdown]
    E --> F{External link clicked?}
    F -->|No| G[Stays local]
    F -->|Yes| H[System opens URL]
```
