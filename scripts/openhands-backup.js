#!/usr/bin/env node

/**
 * OpenHands Backup Manager
 * Sistema automatizado de backup e recuperação
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

class BackupManager {
    constructor() {
        this.projectRoot = process.cwd();
        this.backupDir = path.join(this.projectRoot, '.ai-workspace/backups');
        this.maxBackups = 10;
    }

    async createBackup(type = 'full') {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupName = `openhands-${type}-${timestamp}`;
        const backupPath = path.join(this.backupDir, backupName);
        
        console.log(`🔄 Creating ${type} backup: ${backupName}`);
        
        try {
            await fs.mkdir(backupPath, { recursive: true });
            
            switch (type) {
                case 'tasks':
                    await this.backupTasks(backupPath);
                    break;
                case 'config':
                    await this.backupConfig(backupPath);
                    break;
                case 'full':
                default:
                    await this.backupFull(backupPath);
                    break;
            }
            
            await this.createBackupManifest(backupPath, type);
            await this.cleanupOldBackups();
            
            console.log(`✅ Backup completed: ${backupName}`);
            return { success: true, backupName, backupPath };
            
        } catch (error) {
            console.error(`❌ Backup failed: ${error.message}`);
            return { success: false, error: error.message };
        }
    }

    async backupTasks(backupPath) {
        const tasksSource = path.join(this.projectRoot, '.ai-doc/data/tasks');
        const tasksDest = path.join(backupPath, 'tasks');
        
        await fs.mkdir(tasksDest, { recursive: true });
        await this.copyDirectory(tasksSource, tasksDest);
        
        // Adicionar metadados das tarefas
        const tasksMeta = await this.generateTasksMetadata();
        await fs.writeFile(
            path.join(backupPath, 'tasks-metadata.json'),
            JSON.stringify(tasksMeta, null, 2)
        );
    }

    async backupConfig(backupPath) {
        const configFiles = [
            '.env',
            '.env.example',
            '.env.production-openhands',
            'package.json',
            'composer.json'
        ];
        
        for (const file of configFiles) {
            const sourcePath = path.join(this.projectRoot, file);
            try {
                await fs.access(sourcePath);
                const destPath = path.join(backupPath, file);
                await fs.copyFile(sourcePath, destPath);
            } catch {
                // Arquivo não existe, ignorar
            }
        }
        
        // Backup de scripts OpenHands
        const scriptsDir = path.join(backupPath, 'scripts');
        await fs.mkdir(scriptsDir, { recursive: true });
        
        const openhandsScripts = [
            'openhands-bot.js',
            'openhands-webhook.js',
            'openhands-cron.sh',
            'openhands-setup.sh',
            'openhands-status.sh',
            'openhands-health.js',
            'openhands-task.js',
            'openhands-performance.js'
        ];
        
        for (const script of openhandsScripts) {
            const sourcePath = path.join(this.projectRoot, 'scripts', script);
            try {
                await fs.access(sourcePath);
                const destPath = path.join(scriptsDir, script);
                await fs.copyFile(sourcePath, destPath);
            } catch {
                // Script não existe, ignorar
            }
        }
    }

    async backupFull(backupPath) {
        // Backup de tarefas
        await this.backupTasks(backupPath);
        
        // Backup de configuração
        await this.backupConfig(backupPath);
        
        // Backup de logs
        await this.backupLogs(backupPath);
        
        // Backup de workspace
        await this.backupWorkspace(backupPath);
        
        // Backup Git state
        await this.backupGitState(backupPath);
    }

    async backupLogs(backupPath) {
        const logsSource = path.join(this.projectRoot, '.ai-workspace/logs');
        const logsDest = path.join(backupPath, 'logs');
        
        try {
            await fs.mkdir(logsDest, { recursive: true });
            await this.copyDirectory(logsSource, logsDest);
        } catch {
            // Diretório de logs não existe
        }
    }

    async backupWorkspace(backupPath) {
        const workspaceSource = path.join(this.projectRoot, '.ai-workspace');
        const workspaceDest = path.join(backupPath, 'workspace');
        
        // Excluir backups da cópia
        const excludeDirs = ['backups'];
        
        await fs.mkdir(workspaceDest, { recursive: true });
        await this.copyDirectory(workspaceSource, workspaceDest, excludeDirs);
    }

    async backupGitState(backupPath) {
        try {
            const gitInfo = {
                branch: execSync('git branch --show-current', { encoding: 'utf8' }).trim(),
                commit: execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim(),
                status: execSync('git status --porcelain', { encoding: 'utf8' }).trim(),
                remote: execSync('git remote get-url origin', { encoding: 'utf8' }).trim(),
                timestamp: new Date().toISOString()
            };
            
            await fs.writeFile(
                path.join(backupPath, 'git-state.json'),
                JSON.stringify(gitInfo, null, 2)
            );
        } catch {
            // Não está em um repositório Git
        }
    }

    async copyDirectory(source, dest, exclude = []) {
        const entries = await fs.readdir(source, { withFileTypes: true });
        
        for (const entry of entries) {
            if (exclude.includes(entry.name)) continue;
            
            const sourcePath = path.join(source, entry.name);
            const destPath = path.join(dest, entry.name);
            
            if (entry.isDirectory()) {
                await fs.mkdir(destPath, { recursive: true });
                await this.copyDirectory(sourcePath, destPath, exclude);
            } else {
                await fs.copyFile(sourcePath, destPath);
            }
        }
    }

    async generateTasksMetadata() {
        const tasksDir = path.join(this.projectRoot, '.ai-doc/data/tasks');
        const metadata = {
            timestamp: new Date().toISOString(),
            summary: {
                total: 0,
                byStatus: {},
                byOwner: {}
            },
            tasks: []
        };
        
        try {
            const folders = ['55--backlog', '33--in-dev', '77--done'];
            
            for (const folder of folders) {
                const folderPath = path.join(tasksDir, folder);
                const files = await fs.readdir(folderPath);
                const taskFiles = files.filter(f => f.endsWith('.md'));
                
                metadata.summary.byStatus[folder] = taskFiles.length;
                metadata.summary.total += taskFiles.length;
                
                for (const file of taskFiles) {
                    try {
                        const content = await fs.readFile(path.join(folderPath, file), 'utf8');
                        const task = this.parseTask(file, content, folder);
                        metadata.tasks.push(task);
                        
                        const owner = task.owner || 'Unknown';
                        metadata.summary.byOwner[owner] = (metadata.summary.byOwner[owner] || 0) + 1;
                    } catch {
                        // Ignorar erros de leitura
                    }
                }
            }
        } catch (error) {
            metadata.error = error.message;
        }
        
        return metadata;
    }

    parseTask(filename, content, folder) {
        const frontmatter = this.extractFrontmatter(content);
        
        return {
            filename,
            folder,
            title: frontmatter.title || filename.replace('.md', ''),
            owner: frontmatter.owner || 'Unknown',
            status: frontmatter.status || 'pending',
            created: frontmatter.created || 'Unknown',
            size: content.length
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

    async createBackupManifest(backupPath, type) {
        const manifest = {
            backupName: path.basename(backupPath),
            type,
            createdAt: new Date().toISOString(),
            size: await this.getDirectorySize(backupPath),
            files: await this.getFileCount(backupPath),
            version: '1.0.0'
        };
        
        await fs.writeFile(
            path.join(backupPath, 'backup-manifest.json'),
            JSON.stringify(manifest, null, 2)
        );
    }

    async getDirectorySize(dirPath) {
        let totalSize = 0;
        
        try {
            const entries = await fs.readdir(dirPath, { withFileTypes: true });
            
            for (const entry of entries) {
                const fullPath = path.join(dirPath, entry.name);
                
                if (entry.isDirectory()) {
                    totalSize += await this.getDirectorySize(fullPath);
                } else {
                    const stats = await fs.stat(fullPath);
                    totalSize += stats.size;
                }
            }
        } catch {
            // Diretório não acessível
        }
        
        return totalSize;
    }

    async getFileCount(dirPath) {
        let count = 0;
        
        try {
            const entries = await fs.readdir(dirPath, { withFileTypes: true });
            
            for (const entry of entries) {
                const fullPath = path.join(dirPath, entry.name);
                
                if (entry.isDirectory()) {
                    count += await this.getFileCount(fullPath);
                } else {
                    count++;
                }
            }
        } catch {
            // Diretório não acessível
        }
        
        return count;
    }

    async cleanupOldBackups() {
        try {
            const backups = await fs.readdir(this.backupDir);
            const backupInfos = [];
            
            for (const backup of backups) {
                const backupPath = path.join(this.backupDir, backup);
                const stats = await fs.stat(backupPath);
                
                if (stats.isDirectory()) {
                    backupInfos.push({
                        name: backup,
                        path: backupPath,
                        createdAt: stats.mtime
                    });
                }
            }
            
            // Ordenar por data (mais antigo primeiro)
            backupInfos.sort((a, b) => a.createdAt - b.createdAt);
            
            // Manter apenas os mais recentes
            if (backupInfos.length > this.maxBackups) {
                const toDelete = backupInfos.slice(0, backupInfos.length - this.maxBackups);
                
                for (const backup of toDelete) {
                    await this.removeDirectory(backup.path);
                    console.log(`🗑️ Removed old backup: ${backup.name}`);
                }
            }
        } catch (error) {
            console.error('Error cleaning up old backups:', error.message);
        }
    }

    async removeDirectory(dirPath) {
        try {
            await fs.rm(dirPath, { recursive: true, force: true });
        } catch {
            // Ignorar erros na remoção
        }
    }

    async listBackups() {
        try {
            const backups = await fs.readdir(this.backupDir);
            const backupList = [];
            
            for (const backup of backups) {
                const backupPath = path.join(this.backupDir, backup);
                const manifestPath = path.join(backupPath, 'backup-manifest.json');
                
                try {
                    const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
                    backupList.push({
                        name: backup,
                        type: manifest.type,
                        createdAt: manifest.createdAt,
                        size: manifest.size,
                        files: manifest.files
                    });
                } catch {
                    // Backup sem manifesto, ignorar
                }
            }
            
            return backupList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } catch {
            return [];
        }
    }

    formatBackupList(backups) {
        if (backups.length === 0) {
            return 'No backups found';
        }
        
        let output = `📦 OpenHands Backups (${backups.length})\n`;
        output += '=' .repeat(50) + '\n';
        
        backups.forEach((backup, index) => {
            const sizeMB = Math.round(backup.size / (1024 * 1024) * 100) / 100;
            const date = new Date(backup.createdAt).toLocaleString();
            
            output += `${index + 1}. ${backup.name}\n`;
            output += `   Type: ${backup.type} | Size: ${sizeMB}MB | Files: ${backup.files}\n`;
            output += `   Created: ${date}\n\n`;
        });
        
        return output;
    }
}

// CLI Interface
async function main() {
    const args = process.argv.slice(2);
    const backupManager = new BackupManager();

    if (args.length === 0) {
        console.log(`
📦 OpenHands Backup Manager

Usage:
  node openhands-backup.js create [type]    # Create backup (full|tasks|config)
  node openhands-backup.js list             # List all backups
  node openhands-backup.js restore <name>   # Restore backup (TODO)

Backup Types:
  full    - Complete backup (default)
  tasks   - Tasks and metadata only
  config  - Configuration files only

Examples:
  node openhands-backup.js create full
  node openhands-backup.js create tasks
  node openhands-backup.js list
        `);
        return;
    }

    const command = args[0];

    switch (command) {
        case 'create':
            const type = args[1] || 'full';
            const result = await backupManager.createBackup(type);
            if (!result.success) {
                process.exit(1);
            }
            break;

        case 'list':
            const backups = await backupManager.listBackups();
            console.log(backupManager.formatBackupList(backups));
            break;

        default:
            console.error(`❌ Unknown command: ${command}`);
            process.exit(1);
    }
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = BackupManager;
