# Mermaid and Markdown Rendering

MarkShelf renders Markdown locally inside a themed WebKit preview. Mermaid is bundled with the app, so diagrams do not require a CDN.

## Markdown Coverage

| Element | Supported |
| --- | --- |
| Headings | Yes, with outline anchors |
| Paragraphs | Yes |
| Bold, italic, strikethrough | Yes |
| Inline code | Yes |
| Code fences | Yes |
| Tables | Yes |
| Blockquotes | Yes |
| Ordered and unordered lists | Yes |
| Images | Yes |
| Links | Yes, routed through the app |
| Mermaid fences | Yes, with local runtime |

## Mermaid Demo

```mermaid
flowchart TB
    A[Plain Markdown folder] --> B[MarkShelf workspace]
    B --> C[Quick Open index]
    B --> D[Sidebar tree]
    C --> E[Preview tab]
    D --> E
    E --> F[Outline]
    E --> G[Find highlights]
    E --> H[Read state]
    E --> I[PDF export]
```

## Table Demo

| Reader need | MarkShelf answer |
| --- | --- |
| Scan a long document | Right outline built from headings |
| Compare structured notes | Native table rendering |
| Inspect exact Markdown | Open Raw Markdown as a tab |
| Read diagrams offline | Bundled Mermaid runtime |
| Increase type size | Zoom from settings or shortcuts |

## Code Demo

```swift
let workspace = "plain Markdown folder"
let promise = "read locally, search instantly"
print("\(workspace): \(promise)")
```

## Quote Demo

> MarkShelf is not a cloud notes platform. It is a focused reader for local Markdown libraries.
