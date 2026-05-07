# Architecture Map

This sample document is designed for a clean Mermaid screenshot.

```mermaid
flowchart TB
    subgraph Files[Local files]
        A[Markdown folders]
        B[Images and PDFs]
    end

    subgraph App[MarkShelf]
        C[Workspace bookmarks]
        D[Quick Open index]
        E[Markdown parser]
        F[WebKit preview]
        G[Local state store]
    end

    A --> C
    A --> D
    A --> E
    B --> F
    E --> F
    C --> G
    D --> G
    F --> G
```

## What This Shows

- Files stay on disk.
- Workspace access is explicit.
- Search index and reading state are local.
- Rendered Markdown, Mermaid, and images stay inside the app surface.
