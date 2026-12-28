---
name: ink-mcp-registry
description: Using @inkwell-ui/cli, shadcn Registry JSON, and the built-in stdio MCP server.
---

# CLI, Registry & MCP Server

Install components via CLI or shadcn registry:
```bash
npx @inkwell-ui/cli init
npx @inkwell-ui/cli add sketch-box woodblock-seal watercolor-wash-card
npx @inkwell-ui/cli skill install --all
```

Run the built-in stdio MCP server:
```bash
npx @inkwell-ui/cli mcp
```

Exposed MCP tools: `list_components`, `search_components`, `get_component`, `list_themes_and_tokens`, `generate_sketch_spec`, `get_illustration_guide`, `list_skills`, `get_skill`.
