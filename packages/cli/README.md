# `@trungtien-org/inkwell-ui-cli` (`v2.3.0`)

Standalone CLI, shadcn-compatible registry installer, modular AI skills manager, and built-in JSON-RPC 2.0 stdio **MCP Server** for [Inkwell UI](https://trungtien-org.github.io/inkwell-ui/).

> **Distribution Notice (`v2.3.0`):** Currently distributed via GitHub / local tarball (`npm pack`), bundling all **102 registry JSON items** (`103` files including `registry.json`), `llms.txt`, and **8 modular AI skills** directly inside `dist/assets/` so it runs **100% standalone outside the monorepo** (with automatic fallback to `https://trungtien-org.github.io/inkwell-ui/r/`). Not yet published to `npmjs.org`.

---

## CLI Commands

```bash
# Initialize components.json and inkwell.css in your React 19 + Tailwind v4 project
inkwell-ui init

# List all 102 registry items (style, UI primitives, blocks, studios, templates)
inkwell-ui list

# Install one or more items with automatic dependency resolution
inkwell-ui add inkwell-provider sketch-box doodle-annotations woodblock-seal

# Compare installed local files against the latest registry snapshot
inkwell-ui diff woodblock-seal

# Inspect and install modular AI skills into .agents/skills/
inkwell-ui skill list
inkwell-ui skill show ink-dong-ho-woodblock
inkwell-ui skill install --all

# Launch the built-in stdio MCP Server (JSON-RPC 2.0)
inkwell-ui mcp
```

## Running Locally from Source / Tarball

```bash
node packages/cli/dist/index.js list
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js mcp
```

## Built-in MCP Server Tools

When started via `inkwell-ui mcp`, the server exposes stdio MCP tools for AI coding agents:

- `list_components` — browse all 102 registry items by type (`style`, `ui`, `block`)
- `search_components` — search components, blocks, studios, and templates by keyword
- `get_component` — fetch complete shadcn registry JSON payload, dependencies, and source files
- `list_themes_and_tokens` — retrieve all 5 art mediums (`ink`, `draft`, `watercolor`, `woodblock`, `chalk`) × Light/Dark `--ink-*` tokens
- `list_skills` / `get_skill` — browse and read the 8 modular `ink-*` AI skills

## License

[MIT](./LICENSE) © trungtien-org
