# Product Philosophy

MarkShelf is built around a simple belief: AI will write more and more of the knowledge we read, but the best place to read that knowledge is not always inside the AI tool that generated it.

## The Shift

Knowledge work is moving into AI-native software. People draft research notes in Codex, revise documents in Cursor, ask agents to summarize folders, and let assistants turn messy input into structured Markdown.

That change is powerful. It also creates a new problem.

AI tools are excellent at generation, iteration, and transformation. They are not designed for calm, immersive reading. The output often arrives as scattered chat messages, long waterfall threads, partial drafts, and inline revisions. Even when the final content is useful, the reading experience is fragmented.

MarkShelf exists for the step after generation.

## From AI Output to a Reading Library

The future knowledge base can be simple:

1. Let AI help write, clean, summarize, and restructure your material.
2. Ask AI to organize the result into a well-structured folder of Markdown files.
3. Open that folder in MarkShelf.
4. Read it as a focused, navigable library instead of a chat transcript.

```mermaid
flowchart LR
    A[Raw notes, chats, docs, research] --> B[AI tools: Cursor, Codex, agents]
    B --> C[Well-structured Markdown folder]
    C --> D[MarkShelf]
    D --> E[Immersive reading]
    D --> F[Fast navigation]
    D --> G[Local knowledge archive]
```

## Writing and Reading Are Different Modes

AI tools are optimized for creation:

- Generate a draft.
- Refactor a document.
- Ask follow-up questions.
- Compare versions.
- Produce structured files.

Reading needs a different environment:

- Stable layout.
- Quiet navigation.
- Persistent tabs.
- Outline-driven scanning.
- Clear typography.
- Reading position memory.
- Local ownership of the final knowledge base.

MarkShelf does not try to replace AI writing tools. It completes them by giving their Markdown output a proper reading surface.

## Why Markdown

Markdown is the natural handoff format between AI generation and human reading.

It is plain text, easy for AI to write, easy for developers and researchers to edit, and easy to store in normal folders. It can represent long-form notes, research reports, decision logs, documentation, diagrams, tables, and internal wikis without locking the user into a platform.

MarkShelf treats a Markdown folder as the finished knowledge artifact.

## The Product Principle

MarkShelf is not a chat interface. It is not another cloud note database. It is a local reading shelf for AI-shaped Markdown libraries.

The product should make generated knowledge feel finished:

| AI tool creates | MarkShelf makes readable |
| --- | --- |
| Drafts | Polished preview |
| Many files | Searchable workspace |
| Long reports | Outline navigation |
| Linked notes | Tabs and history |
| Diagrams | Local Mermaid rendering |
| Knowledge folders | Immersive reading sessions |

## Design North Star

When a user opens MarkShelf, the product should feel like a calm reading room for structured AI output.

The user should not feel trapped in a chat waterfall. They should not need to import files into a proprietary system. They should not wonder whether their knowledge base has left their machine.

They should be able to point MarkShelf at a folder, open a Markdown file, and read deeply.

## One Sentence

MarkShelf turns AI-generated Markdown folders into a calm, local, immersive reading experience.

See also: [Read AI-era Markdown as a Real Library](Read%20AI-era%20Markdown%20as%20a%20Real%20Library.md).
