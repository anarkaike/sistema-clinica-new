---
name: "ops-registry-manager"
description: "Manages the AI Agent Registry (Existential Map). Invoke when user wants to scan, list, or manage AI agents (project & system-wide) or access the map."
---

# Ops Registry Manager

This skill manages the **AI Agent Registry** (also known as the "Existential Map"), which tracks all AI agents operating across the project, local machine, and remote environments (VPS).

## Capabilities

- **Scan**: Discovers installed and running AI agents on the current machine (IDEs, CLIs, Desktop Apps, Autonomous Agents).
- **List**: Displays the current registry of known agents.
- **Sync**: (Planned) Synchronizes the local registry with the remote "Existential Map" on the VPS.

## Usage

Run these commands using the `RunCommand` tool.

### 1. Scan for Agents (Local Discovery)

Scans the local system (processes and filesystem) for known AI agents (Cursor, Trae, OpenClaw, Ollama, etc.).

```bash
# JSON output (Recommended for parsing)
npm run ops -- registry scan --json

# Human-readable output
npm run ops -- registry scan
```

### 2. Generate HTML Map

Generates a visual HTML report of the existential map.

```bash
npm run ops -- registry html
```


### 2. List Registered Agents

(Future capability - currently relies on `scan` for real-time local data)

## When to Invoke

- User asks: "What AI agents are running?"
- User asks: "Update the existential map."
- User asks: "Map all AI agents on this machine."
- User mentions "registry", "mapa existencial", or "agent discovery".
