#!/usr/bin/env node

/**
 * OpenHands Health Monitor
 * Monitoramento contínuo da saúde do sistema OpenHands
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');

class HealthMonitor {
    constructor() {
        this.projectRoot = process.cwd();
        this.healthFile = path.join(this.projectRoot, '.ai-workspace/health-status.json');
        this.alertsFile = path.join(this.projectRoot, '.ai-workspace/alerts.json');
    }

    async checkSystemHealth() {
        const health = {
            timestamp: new Date().toISOString(),
            status: 'healthy',
            checks: {},
            alerts: []
        };

        try {
            // 1. Verificar estrutura de diretórios
            health.checks.directories = await this.checkDirectories();
            
            // 2. Verificar processos
            health.checks.processes = await this.checkProcesses();
            
            // 3. Verificar tarefas
            health.checks.tasks = await this.checkTasks();
            
            // 4. Verificar Git
            health.checks.git = await this.checkGitStatus();
            
            // 5. Verificar logs
            health.checks.logs = await this.checkLogs();
            
            // 6. Calcular status geral
            health.status = this.calculateOverallStatus(health.checks);
            
            // 7. Gerar alertas
            health.alerts = this.generateAlerts(health.checks);
            
            // 8. Salvar status
            await this.saveHealthStatus(health);
            
            return health;
            
        } catch (error) {
            health.status = 'error';
            health.error = error.message;
            await this.saveHealthStatus(health);
            return health;
        }
    }

    async checkDirectories() {
        const requiredDirs = [
            '.ai-doc/data/tasks/55--backlog',
            '.ai-doc/data/tasks/33--in-dev',
            '.ai-doc/data/tasks/77--done',
            '.ai-workspace/logs',
            '.ai-workspace/backups'
        ];

        const results = {};
        
        for (const dir of requiredDirs) {
            try {
                await fs.access(path.join(this.projectRoot, dir));
                results[dir] = { status: 'ok', message: 'Directory exists' };
            } catch {
                results[dir] = { status: 'error', message: 'Directory missing' };
            }
        }
        
        return results;
    }

    async checkProcesses() {
        const processes = {
            'openhands-bot': 'node scripts/openhands-bot.js',
            'telegram-webhook': 'node scripts/telegram-webhook.js'
        };

        const results = {};
        
        for (const [name, command] of Object.entries(processes)) {
            try {
                const pid = execSync(`pgrep -f "${command}"`, { encoding: 'utf8' }).trim();
                results[name] = { status: 'running', pid: parseInt(pid) };
            } catch {
                results[name] = { status: 'stopped', pid: null };
            }
        }
        
        return results;
    }

    async checkTasks() {
        const tasksDir = path.join(this.projectRoot, '.ai-doc/data/tasks');
        const results = {};

        try {
            const folders = ['55--backlog', '33--in-dev', '77--done'];
            
            for (const folder of folders) {
                const folderPath = path.join(tasksDir, folder);
                const files = await fs.readdir(folderPath);
                results[folder] = {
                    count: files.filter(f => f.endsWith('.md')).length,
                    files: files.filter(f => f.endsWith('.md'))
                };
            }
            
            results.total = Object.values(results).reduce((sum, r) => sum + r.count, 0);
            
        } catch (error) {
            results.error = error.message;
        }
        
        return results;
    }

    async checkGitStatus() {
        try {
            const branch = execSync('git branch --show-current', { encoding: 'utf8' }).trim();
            const status = execSync('git status --porcelain', { encoding: 'utf8' }).trim();
            const hasChanges = status.length > 0;
            
            return {
                branch,
                hasChanges,
                changesCount: status.split('\n').length,
                status: hasChanges ? 'dirty' : 'clean'
            };
        } catch (error) {
            return { status: 'error', error: error.message };
        }
    }

    async checkLogs() {
        const logFile = path.join(this.projectRoot, '.ai-workspace/logs/openhands-cron.log');
        
        try {
            const stats = await fs.stat(logFile);
            const content = await fs.readFile(logFile, 'utf8');
            const lines = content.split('\n').filter(l => l.trim());
            
            return {
                exists: true,
                size: stats.size,
                lines: lines.length,
                lastModified: stats.mtime.toISOString(),
                lastLines: lines.slice(-5)
            };
        } catch {
            return { exists: false };
        }
    }

    calculateOverallStatus(checks) {
        const errors = [];
        const warnings = [];

        // Verificar diretórios
        Object.values(checks.directories || {}).forEach(dir => {
            if (dir.status === 'error') errors.push('Directory missing');
        });

        // Verificar processos
        Object.values(checks.processes || {}).forEach(proc => {
            if (proc.status === 'stopped') warnings.push('Process stopped');
        });

        // Verificar Git
        if (checks.git?.status === 'dirty') warnings.push('Git has uncommitted changes');

        if (errors.length > 0) return 'error';
        if (warnings.length > 0) return 'warning';
        return 'healthy';
    }

    generateAlerts(checks) {
        const alerts = [];

        // Alertas de processos parados
        Object.entries(checks.processes || {}).forEach(([name, proc]) => {
            if (proc.status === 'stopped') {
                alerts.push({
                    type: 'process_stopped',
                    severity: 'warning',
                    message: `Process ${name} is not running`,
                    timestamp: new Date().toISOString()
                });
            }
        });

        // Alertas de muitas tarefas em desenvolvimento
        const inDevCount = checks.tasks?.['33--in-dev']?.count || 0;
        if (inDevCount > 5) {
            alerts.push({
                type: 'too_many_in_dev',
                severity: 'warning',
                message: `Too many tasks in development (${inDevCount})`,
                timestamp: new Date().toISOString()
            });
        }

        // Alertas de diretórios faltando
        Object.entries(checks.directories || {}).forEach(([dir, check]) => {
            if (check.status === 'error') {
                alerts.push({
                    type: 'directory_missing',
                    severity: 'error',
                    message: `Directory ${dir} is missing`,
                    timestamp: new Date().toISOString()
                });
            }
        });

        return alerts;
    }

    async saveHealthStatus(health) {
        try {
            await fs.writeFile(this.healthFile, JSON.stringify(health, null, 2));
            
            // Manter apenas últimos 10 alertas
            if (health.alerts.length > 0) {
                let existingAlerts = [];
                try {
                    const existing = await fs.readFile(this.alertsFile, 'utf8');
                    existingAlerts = JSON.parse(existing);
                } catch {}
                
                const allAlerts = [...existingAlerts, ...health.alerts];
                const recentAlerts = allAlerts.slice(-10);
                
                await fs.writeFile(this.alertsFile, JSON.stringify(recentAlerts, null, 2));
            }
        } catch (error) {
            console.error('Error saving health status:', error);
        }
    }

    async getHealthReport() {
        try {
            const health = JSON.parse(await fs.readFile(this.healthFile, 'utf8'));
            return this.formatHealthReport(health);
        } catch {
            return 'No health data available';
        }
    }

    formatHealthReport(health) {
        const statusEmoji = {
            healthy: '✅',
            warning: '⚠️',
            error: '❌'
        };

        let report = `🤖 OpenHands Health Report\n`;
        report += `========================\n`;
        report += `Status: ${statusEmoji[health.status]} ${health.status.toUpperCase()}\n`;
        report += `Timestamp: ${new Date(health.timestamp).toLocaleString()}\n\n`;

        // Tasks
        if (health.checks.tasks) {
            report += `📊 Tasks Status:\n`;
            Object.entries(health.checks.tasks).forEach(([folder, data]) => {
                if (typeof data === 'object' && data.count !== undefined) {
                    report += `  ${folder}: ${data.count} files\n`;
                }
            });
            report += `\n`;
        }

        // Processes
        if (health.checks.processes) {
            report += `🔄 Processes:\n`;
            Object.entries(health.checks.processes).forEach(([name, proc]) => {
                const emoji = proc.status === 'running' ? '✅' : '❌';
                report += `  ${name}: ${emoji} ${proc.status}\n`;
            });
            report += `\n`;
        }

        // Alerts
        if (health.alerts.length > 0) {
            report += `🚨 Alerts:\n`;
            health.alerts.forEach(alert => {
                const emoji = alert.severity === 'error' ? '❌' : '⚠️';
                report += `  ${emoji} ${alert.message}\n`;
            });
        }

        return report;
    }
}

// Executar se chamado diretamente
if (require.main === module) {
    const monitor = new HealthMonitor();
    monitor.checkSystemHealth()
        .then(health => {
            console.log('Health check completed');
            console.log(`Status: ${health.status}`);
            if (health.alerts.length > 0) {
                console.log(`Alerts: ${health.alerts.length}`);
            }
        })
        .catch(console.error);
}

module.exports = HealthMonitor;
