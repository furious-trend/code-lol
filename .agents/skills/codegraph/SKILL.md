---
name: codegraph
description: Query the codebase knowledge graph (symbols, edges, files) to understand code, locate symbols, and trace call paths — including dynamic dispatch grep can't follow.
---
Codegraph — codebase knowledge graph.

Use codegraph_codegraph_explore BEFORE grep/find/read when you need to:
- Understand how a feature works
- Locate where a symbol is defined
- Trace call paths between symbols (including dynamic dispatch)
- Survey an area of the codebase

Pass symbol names, file names, or a short natural-language question as the query. The result returns verbatim, line-numbered source grouped by file plus the call path among them — treat it as already Read; do not re-open those files.

Note: Codegraph needs a `.codegraph/` index at the project root (or above). If no index exists, fall back to built-in tools (grep, glob, read).
