# Operating Review

This sample page behaves like a real research note. It gives MarkShelf enough headings for the right outline, enough structure for table rendering, and a wiki link target for tab navigation.

## Executive Notes

The product is strongest when a user already has many Markdown files and wants a fast reader rather than another editor.

| Dimension | Signal |
| --- | --- |
| Library shape | Folder-based, not database-based |
| User intent | Read, search, inspect, archive |
| Differentiation | Local-first, keyboard-first, native macOS |
| Trust anchor | No account and no telemetry |

## Workflow Map

```mermaid
flowchart LR
    A[Research folder] --> B[Quick Open]
    A --> C[Folder tree]
    B --> D[Reader tabs]
    C --> D
    D --> E[Outline]
    D --> F[Read state]
    D --> G[Export PDF]
```

## Linked Note

Open [[Channel Notes]] to test wiki-link preprocessing. The destination should open as a MarkShelf tab and the sidebar should reveal the file.

## Screenshot Use

This page is useful for showing:

- A document with multiple headings.
- A table that looks like real work.
- A Mermaid flowchart inside a knowledge note.
- A wiki link that opens another Markdown file.
