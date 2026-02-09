#!/usr/bin/env node

/**
 * OpenHands Task Manager
 * Interface CLI para gerenciar tarefas manualmente
 */

const fs = require('fs').promises;
const path = require('path');

class TaskManager {
    constructor() {
        this.projectRoot = process.cwd();
        this.tasksDir = path.join(this.projectRoot, '.ai-doc/data/tasks');
    }

    async listTasks(status = 'all') {
        const folders = {
            backlog: '55--backlog',
            indev: '33--in-dev',
            done: '77--done'
        };

        const results = {};

        for (const [key, folder] of Object.entries(folders)) {
            if (status !== 'all' && key !== status) continue;
            
            try {
                const folderPath = path.join(this.tasksDir, folder);
                const files = await fs.readdir(folderPath);
                const tasks = [];

                for (const file of files) {
                    if (file.endsWith('.md')) {
                        const content = await fs.readFile(path.join(folderPath, file), 'utf8');
                        const task = this.parseTask(file, content);
                        tasks.push(task);
                    }
                }

                results[key] = tasks;
            } catch (error) {
                results[key] = [];
            }
        }

        return results;
    }

    parseTask(filename, content) {
        const frontmatter = this.extractFrontmatter(content);
        
        return {
            filename,
            title: frontmatter.title || filename.replace('.md', ''),
            owner: frontmatter.owner || 'Unknown',
            status: frontmatter.status || 'pending',
            created: frontmatter.created || 'Unknown',
            description: this.extractDescription(content)
        };
    }

    extractFrontmatter(content) {
        const match = content.match(/^---\n([\s\S]*?)\n---/);
        if (!match) return {};
        
        const frontmatter = {};
        const lines = match[1].split('\n');
        
        for (const line of lines) {
            const [key, ...valueParts] = line.split(':');
            if (key && valueParts.length > 0) {
                frontmatter[key.trim()] = valueParts.join(':').trim();
            }
        }
        
        return frontmatter;
    }

    extractDescription(content) {
        const withoutFrontmatter = content.replace(/^---\n[\s\S]*?\n---\n/, '');
        const lines = withoutFrontmatter.split('\n');
        const description = [];
        
        for (const line of lines) {
            if (line.startsWith('##') || line.startsWith('---')) break;
            if (line.trim()) description.push(line.trim());
            if (description.length >= 3) break;
        }
        
        return description.join(' ').substring(0, 100) + '...';
    }

    formatTaskList(tasks) {
        let output = '';
        
        Object.entries(tasks).forEach(([status, taskList]) => {
            if (taskList.length === 0) return;
            
            const statusEmoji = {
                backlog: '📋',
                indev: '🔄',
                done: '✅'
            };
            
            output += `\n${statusEmoji[status]} ${status.toUpperCase()} (${taskList.length})\n`;
            output += '=' .repeat(40) + '\n';
            
            taskList.forEach((task, index) => {
                output += `${index + 1}. ${task.title}\n`;
                output += `   👤 ${task.owner} | 📁 ${task.filename}\n`;
                output += `   📅 ${task.created}\n`;
                output += `   📝 ${task.description}\n\n`;
            });
        });
        
        return output;
    }

    async moveTask(filename, fromStatus, toStatus) {
        const folders = {
            backlog: '55--backlog',
            indev: '33--in-dev',
            done: '77--done'
        };

        const sourcePath = path.join(this.tasksDir, folders[fromStatus], filename);
        const targetPath = path.join(this.tasksDir, folders[toStatus], filename);

        try {
            await fs.rename(sourcePath, targetPath);
            return { success: true, message: `Task moved from ${fromStatus} to ${toStatus}` };
        } catch (error) {
            return { success: false, message: error.message };
        }
    }

    async createTask(title, owner = 'USER') {
        const filename = `${owner.toLowerCase().replace(/\s+/g, '-')}-task-${Date.now()}.md`;
        const content = `---
title: "${title}"
owner: "${owner}"
status: "pending"
created: "${new Date().toISOString().split('T')[0]}"
---

## Objetivo
${title}

## Descrição
Tarefa criada via OpenHands Task Manager.

## Checklist
- [ ] Implementar funcionalidade
- [ ] Escrever testes
- [ ] Documentar changes

## Notas
Gerenciado pelo sistema OpenHands.
`;

        const targetPath = path.join(this.tasksDir, '55--backlog', filename);
        
        try {
            await fs.writeFile(targetPath, content);
            return { success: true, filename, message: `Task created: ${filename}` };
        } catch (error) {
            return { success: false, message: error.message };
        }
    }
}

// CLI Interface
async function main() {
    const args = process.argv.slice(2);
    const manager = new TaskManager();

    if (args.length === 0) {
        console.log(`
🤖 OpenHands Task Manager

Usage:
  node openhands-task.js list [backlog|indev|done|all]
  node openhands-task.js create "Task Title" [owner]
  node openhands-task.js move <filename> <from> <to>

Examples:
  node openhands-task.js list backlog
  node openhands-task.js create "Fix login bug" AI-JAY
  node openhands-task.js move task.md backlog indev
        `);
        return;
    }

    const command = args[0];

    switch (command) {
        case 'list':
            const status = args[1] || 'all';
            const tasks = await manager.listTasks(status);
            console.log(manager.formatTaskList(tasks));
            break;

        case 'create':
            const title = args[1];
            const owner = args[2] || 'USER';
            if (!title) {
                console.error('❌ Task title is required');
                return;
            }
            const createResult = await manager.createTask(title, owner);
            console.log(createResult.success ? '✅ ' : '❌ ', createResult.message);
            break;

        case 'move':
            const filename = args[1];
            const from = args[2];
            const to = args[3];
            if (!filename || !from || !to) {
                console.error('❌ Filename, from, and to are required');
                return;
            }
            const moveResult = await manager.moveTask(filename, from, to);
            console.log(moveResult.success ? '✅ ' : '❌ ', moveResult.message);
            break;

        default:
            console.error(`❌ Unknown command: ${command}`);
    }
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = TaskManager;
