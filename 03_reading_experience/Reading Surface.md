# Reading Surface

The center pane is designed for long-form reading, docs navigation, and Markdown library work.

## Layout

| Area | Purpose |
| --- | --- |
| Left sidebar | Locations, Recents, folder tree, search index status |
| Top tab strip | Open preview and Raw Markdown tabs |
| Path row | Full current file path, selectable and copyable |
| Center preview | Rendered Markdown, Mermaid, images, links, read footer |
| Right outline | Headings from the active document, clickable for navigation |

## Tabs and History

Markdown files open as tabs. Clicking an internal Markdown link opens or focuses a tab for the destination. Back and forward are tracked per preview tab, so wiki-style reading does not destroy your original context.

## Link Handling

| Link type | Behavior |
| --- | --- |
| Relative Markdown file | Opens or focuses a MarkShelf tab |
| Double-bracket wiki link | Converts to a Markdown link when the target file exists beside the source |
| Same-page heading anchor | Scrolls inside the current preview |
| HTTP, HTTPS, mailto | Opens with the system handler |
| Non-Markdown file inside workspace | Opens with the system default app |

Try this link chain:

- Open [Operating Review](../05_demo_library/research_notes/Operating%20Review.md)
- Click the double-bracket `Channel Notes` wiki link inside that page
- Use `Cmd [` and `Cmd ]` to move back and forward

## PDF Export

Use `File > Export PDF...` or `Cmd Shift P` to export the current rendered preview as a PDF.
