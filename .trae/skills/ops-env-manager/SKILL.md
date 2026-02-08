---
name: "ops-env-manager"
description: "Manages project environments (local, dev, hmg, prod). Invoke when user wants to list, create, delete, bootstrap, test, or inspect environments using the Ops CLI."
---

# Ops Environment Manager

This skill allows the agent to manage project environments using the `ops` CLI.

## Capabilities

- **List Environments**: View all registered environments.
- **Create Environment**: Register a new environment (local or remote).
- **Delete Environment**: Remove an environment and optionally its resources (files, db, docker).
- **Bootstrap Environment**: Install dependencies, setup .env, run migrations (Local & Remote).
- **Test Environment**: Run project tests in a specific environment.

## Commands

### 1. List Environments
Returns a JSON object with all environments.

```bash
npm run ops -- env list --json
```

### 2. Create Environment
Creates a new environment.

**Parameters:**
- `--type`: `local`, `dev`, `hmg`, `prod` (Required)
- `--name`: Custom name (Optional, defaults to auto-increment like `local`, `local2`)
- `--path`: Absolute path (Required for `local`)
- `--host`: SSH Host (Required for remote)
- `--user`: SSH User (Required for remote, default `root`)

**Example (Local):**
```bash
npm run ops -- env create --type local --path /absolute/path/to/project
```

**Example (Remote):**
```bash
npm run ops -- env create --type dev --host 192.168.1.50 --user ubuntu
```

### 3. Delete Environment
Deletes an environment. Use `--force` to skip interactive confirmation.

**Parameters:**
- `--target`: Environment name (Required)
- `--force`: Bypass confirmation (Required for agents)
- `--registry`: Remove from internal registry (Default: true)
- `--files`: Delete files (Optional)
- `--db`: Reset database (Optional)
- `--docker`: Remove containers (Optional)

**Example (Full Cleanup):**
```bash
npm run ops -- env delete --target local2 --files --db --docker --force
```

### 4. Bootstrap Environment
Runs the installation/bootstrap process (git clone, composer, npm, migrations).

**Parameters:**
- `--target`: Environment name (Required)
- `--auto`: Skip confirmations (Recommended for agents)

**Example:**
```bash
npm run ops -- env bootstrap --target local --auto
```

### 5. Test Environment
Runs the test suite (php artisan test) in the target environment.

**Parameters:**
- `--target`: Environment name (Required)

**Example:**
```bash
npm run ops -- env test --target local
```
