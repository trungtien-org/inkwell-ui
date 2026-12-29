# @trungtien-org/inkwell-ui-cli

Standalone CLI, shadcn-compatible registry installer, modular AI skills manager, and built-in stdio MCP server for [Inkwell UI](https://trungtien-org.github.io/inkwell-ui/).

> **Distribution status (v2.2.0):** Currently distributed via GitHub / local tarball (`npm pack`), bundling all registry JSON files, `llms.txt`, and 8 AI skills inside `dist/assets/` so it runs 100% standalone outside the monorepo (with remote fallback to `https://trungtien-org.github.io/inkwell-ui/r/`). Not yet published to `npmjs.org`.

## Commands

```bash
inkwell-ui init
inkwell-ui list
inkwell-ui add inkwell-provider sketch-box woodblock-seal
inkwell-ui diff woodblock-seal
inkwell-ui skill list
inkwell-ui skill install --all
inkwell-ui mcp
```
