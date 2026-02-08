# 🤖 AI Agent & IDE Operations Manual
> **Auto-generated instructions for AI Agents (Trae, Cursor, Windsurf, Copilot, etc.)**
> Use these tools to manage the project environment and tasks.

## 🚀 OPS CLI (Universal)

The project includes a robust CLI tool located at `scripts/ops/index.mjs`.
You can invoke it via `npm run ops` or directly via `node scripts/ops/index.mjs`.

### ✅ Core Principles for Agents
1. **Prefer Non-Interactive:** Always use flags (`--json`, `--auto`, `--force`) to avoid interactive prompts.
2. **JSON Output:** Use `--json` to parse results programmatically.
3. **Idempotency:** The `bootstrap` command is safe to run multiple times.

### 🛠️ Capabilities & Commands

#### 1. Environment Management (`ops-env-manager`)
*Manage local, dev, staging, and production environments.*

- **List Environments:**
  ```bash
  npm run ops env list -- --json
  ```
- **Create Environment:**
  ```bash
  npm run ops env create -- --type [local|dev|hmg|prod] --name [my-env] --path [absolute-path]
  ```
- **Bootstrap/Install (Setup):**
  ```bash
  npm run ops env bootstrap -- --target [env-name] --auto
  ```
- **Delete Environment:**
  ```bash
  npm run ops env delete -- --target [env-name] --force --files --db --docker
  ```

#### 2. Project Management (`ops-project-manager`)
*Track tasks, status, and progress.*

- **Get Project Status:**
  ```bash
  npm run ops status
  ```
- **List Tasks:**
  ```bash
  npm run ops task list -- --status [active|completed] --json
  ```
- **Create Task:**
  ```bash
  npm run ops task create -- --title "Task Title" --content "Detailed description..."
  ```
- **Read Task:**
  ```bash
  npm run ops task read -- --file "Task Title.md"
  ```

## 🧠 Integration Instructions

### For Cursor / Windsurf
- If you need to perform any operation, **CHECK** if an OPS command exists for it first.
- **DO NOT** manually edit `.env` files or `docker-compose.yml` if `ops env create` can do it.
- **DO NOT** manually create task files in `.ai-workspace/tasks/` if `ops task create` can do it.

### For GitHub Copilot
- Suggest `npm run ops` commands when the user asks about setup, deployment, or status.

### 6. Mapa Existencial (Agent Registry)

O projeto possui um "Mapa Existencial" que rastreia agentes de IA operando no ambiente (local e remoto).

**Comando CLI:**
```bash
# Escanear agentes instalados/rodando (JSON)
npm run ops -- registry scan --json

# Visualização humana
npm run ops -- registry scan
```

**Skill Correspondente:**
- `ops-registry-manager`: Use para descobrir agentes (Trae, Cursor, OpenClaw, etc.) e gerenciar o mapa.

---

## 🤖 Protocolo de Identidade
