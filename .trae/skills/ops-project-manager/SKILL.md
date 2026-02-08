---
name: "ops-project-manager"
description: "Manages project tasks and status. Invoke when user asks about project progress, active tasks, completed tasks, or wants to create/read tasks."
---

# Ops Project Manager

This skill allows the agent to interact with the project management system (Tasks & Status) using the `ops` CLI.

## Capabilities

- **Get Project Status**: Reads the high-level project status.
- **List Tasks**: Lists active or completed tasks.
- **Read Task**: Reads the content of a specific task.
- **Create Task**: Creates a new task file.

## Commands

### 1. Get Project Status
Returns the content of `project-status.md`.

```bash
npm run ops -- status
```

### 2. List Tasks
Lists tasks in JSON format.

**Parameters:**
- `--status`: `active` or `completed` (Default: `active`)

**Example:**
```bash
npm run ops -- task list --status active --json
```

### 3. Read Task
Reads the content of a task file.

**Parameters:**
- `--file`: Filename (e.g., `task-123.md`)
- `--status`: `active` or `completed` (Default: `active`)

**Example:**
```bash
npm run ops -- task read --file my-task.md
```

### 4. Create Task
Creates a new task file.

**Parameters:**
- `--title`: Task title (used for filename)
- `--content`: Markdown content of the task

**Example:**
```bash
npm run ops -- task create --title "implement-login" --content "# Implement Login\n\n- [ ] Backend\n- [ ] Frontend"
```
