#!/usr/bin/env node

/**
 * OpenHands Performance Monitor
 * Monitoramento avançado de performance e métricas
 */

const fs = require('fs').promises;
const path = require('path');
const { execSync } = require('child_process');
const { performance } = require('perf_hooks');

class PerformanceMonitor {
    constructor() {
        this.projectRoot = process.cwd();
        this.metricsFile = path.join(this.projectRoot, '.ai-workspace/performance-metrics.json');
        this.startTime = performance.now();
    }

    async collectMetrics() {
        const metrics = {
            timestamp: new Date().toISOString(),
            system: await this.getSystemMetrics(),
            performance: await this.getPerformanceMetrics(),
            tasks: await this.getTaskMetrics(),
            git: await this.getGitMetrics(),
            processes: await this.getProcessMetrics(),
            memory: await this.getMemoryMetrics()
        };

        await this.saveMetrics(metrics);
        return metrics;
    }

    async getSystemMetrics() {
        try {
            const uptime = execSync('uptime', { encoding: 'utf8' }).trim();
            const loadAvg = execSync('cat /proc/loadavg', { encoding: 'utf8' }).trim().split(' ').slice(0, 3);
            
            return {
                uptime,
                loadAverage: loadAvg,
                timestamp: Date.now()
            };
        } catch {
            return { error: 'Unable to get system metrics' };
        }
    }

    async getPerformanceMetrics() {
        const startTime = performance.now();
        
        // Simular operação de benchmark
        const operations = [];
        
        for (let i = 0; i < 1000; i++) {
            const start = performance.now();
            await fs.readFile(path.join(this.projectRoot, 'package.json'));
            const end = performance.now();
            operations.push(end - start);
        }
        
        const avgReadTime = operations.reduce((a, b) => a + b, 0) / operations.length;
        const totalTime = performance.now() - startTime;
        
        return {
            avgReadTime: Math.round(avgReadTime * 100) / 100,
            totalTime: Math.round(totalTime * 100) / 100,
            operationsPerSecond: Math.round(1000 / avgReadTime),
            memoryUsage: process.memoryUsage()
        };
    }

    async getTaskMetrics() {
        const tasksDir = path.join(this.projectRoot, '.ai-doc/data/tasks');
        const metrics = {
            total: 0,
            byStatus: {},
            byOwner: {},
            avgProcessingTime: 0
        };

        try {
            const folders = ['55--backlog', '33--in-dev', '77--done'];
            
            for (const folder of folders) {
                const folderPath = path.join(tasksDir, folder);
                const files = await fs.readdir(folderPath);
                const taskFiles = files.filter(f => f.endsWith('.md'));
                
                metrics.byStatus[folder] = taskFiles.length;
                metrics.total += taskFiles.length;
                
                // Analisar owners
                for (const file of taskFiles) {
                    try {
                        const content = await fs.readFile(path.join(folderPath, file), 'utf8');
                        const owner = this.extractOwner(content);
                        metrics.byOwner[owner] = (metrics.byOwner[owner] || 0) + 1;
                    } catch {
                        // Ignorar erros de leitura
                    }
                }
            }
            
            // Calcular tempo médio (simulado)
            metrics.avgProcessingTime = this.calculateAvgProcessingTime(metrics);
            
        } catch (error) {
            metrics.error = error.message;
        }
        
        return metrics;
    }

    extractOwner(content) {
        const match = content.match(/owner:\s*["']([^"']+)["']/);
        return match ? match[1] : 'Unknown';
    }

    calculateAvgProcessingTime(taskMetrics) {
        // Simulação baseada no número de tarefas
        const inDev = taskMetrics.byStatus['33--in-dev'] || 0;
        const done = taskMetrics.byStatus['77--done'] || 0;
        
        if (done === 0) return 0;
        
        // Estimativa: 2 horas por tarefa concluída
        return Math.round((done * 2) / done * 10) / 10;
    }

    async getGitMetrics() {
        try {
            const totalCommits = execSync('git rev-list --count HEAD', { encoding: 'utf8' }).trim();
            const branches = execSync('git branch -a', { encoding: 'utf8' }).trim().split('\n').length;
            const lastCommit = execSync('git log -1 --format=%cd', { encoding: 'utf8' }).trim();
            
            return {
                totalCommits: parseInt(totalCommits),
                branches,
                lastCommit,
                status: execSync('git status --porcelain', { encoding: 'utf8' }).trim().split('\n').length
            };
        } catch {
            return { error: 'Git metrics unavailable' };
        }
    }

    async getProcessMetrics() {
        const processes = {
            'openhands-bot': 'node scripts/openhands-bot.js',
            'telegram-webhook': 'node scripts/telegram-webhook.js'
        };

        const metrics = {};
        
        for (const [name, command] of Object.entries(processes)) {
            try {
                const pid = execSync(`pgrep -f "${command}"`, { encoding: 'utf8' }).trim();
                const cpu = execSync(`ps -p ${pid} -o %cpu --no-headers`, { encoding: 'utf8' }).trim();
                const mem = execSync(`ps -p ${pid} -o %mem --no-headers`, { encoding: 'utf8' }).trim();
                
                metrics[name] = {
                    pid: parseInt(pid),
                    cpu: parseFloat(cpu),
                    memory: parseFloat(mem),
                    status: 'running'
                };
            } catch {
                metrics[name] = { status: 'stopped' };
            }
        }
        
        return metrics;
    }

    async getMemoryMetrics() {
        try {
            const memInfo = execSync('free -m', { encoding: 'utf8' });
            const lines = memInfo.split('\n');
            const memLine = lines[1].split(/\s+/);
            
            return {
                total: parseInt(memLine[1]),
                used: parseInt(memLine[2]),
                free: parseInt(memLine[3]),
                available: parseInt(memLine[6]),
                usagePercent: Math.round((parseInt(memLine[2]) / parseInt(memLine[1])) * 100)
            };
        } catch {
            return { error: 'Memory metrics unavailable' };
        }
    }

    async saveMetrics(metrics) {
        try {
            // Ler métricas existentes
            let existingMetrics = [];
            try {
                const existing = await fs.readFile(this.metricsFile, 'utf8');
                existingMetrics = JSON.parse(existing);
            } catch {}
            
            // Adicionar métricas atuais
            existingMetrics.push(metrics);
            
            // Manter apenas últimas 24 horas de métricas
            const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
            const filteredMetrics = existingMetrics.filter(m => 
                new Date(m.timestamp).getTime() > oneDayAgo
            );
            
            await fs.writeFile(this.metricsFile, JSON.stringify(filteredMetrics, null, 2));
        } catch (error) {
            console.error('Error saving metrics:', error);
        }
    }

    async generateReport() {
        try {
            const metrics = JSON.parse(await fs.readFile(this.metricsFile, 'utf8'));
            
            if (metrics.length === 0) {
                return 'No performance data available';
            }
            
            const latest = metrics[metrics.length - 1];
            const report = this.formatReport(latest, metrics);
            
            return report;
        } catch {
            return 'Unable to generate performance report';
        }
    }

    formatReport(latest, allMetrics) {
        let report = `📊 OpenHands Performance Report\n`;
        report += `===============================\n`;
        report += `Generated: ${new Date().toLocaleString()}\n\n`;
        
        // System Performance
        report += `🖥️ System Performance:\n`;
        if (latest.system.loadAverage) {
            report += `  Load Average: ${latest.system.loadAverage.join(', ')}\n`;
        }
        if (latest.memory.total) {
            report += `  Memory Usage: ${latest.memory.used}MB / ${latest.memory.total}MB (${latest.memory.usagePercent}%)\n`;
        }
        report += `\n`;
        
        // Task Performance
        report += `📋 Task Performance:\n`;
        report += `  Total Tasks: ${latest.tasks.total}\n`;
        report += `  Backlog: ${latest.tasks.byStatus['55--backlog'] || 0}\n`;
        report += `  In Development: ${latest.tasks.byStatus['33--in-dev'] || 0}\n`;
        report += `  Completed: ${latest.tasks.byStatus['77--done'] || 0}\n`;
        if (latest.tasks.avgProcessingTime > 0) {
            report += `  Avg Processing Time: ${latest.tasks.avgProcessingTime}h\n`;
        }
        report += `\n`;
        
        // Process Performance
        report += `🔄 Process Performance:\n`;
        Object.entries(latest.processes).forEach(([name, proc]) => {
            const status = proc.status === 'running' ? '✅' : '❌';
            report += `  ${name}: ${status} ${proc.status}`;
            if (proc.status === 'running') {
                report += ` (CPU: ${proc.cpu}%, MEM: ${proc.memory}%)`;
            }
            report += `\n`;
        });
        report += `\n`;
        
        // Performance Trends
        if (allMetrics.length > 1) {
            report += `📈 Performance Trends:\n`;
            const oldest = allMetrics[0];
            const newest = allMetrics[allMetrics.length - 1];
            
            const taskGrowth = newest.tasks.total - oldest.tasks.total;
            report += `  Task Growth: ${taskGrowth > 0 ? '+' : ''}${taskGrowth} tasks\n`;
            
            if (newest.performance.avgReadTime && oldest.performance.avgReadTime) {
                const perfChange = ((newest.performance.avgReadTime - oldest.performance.avgReadTime) / oldest.performance.avgReadTime) * 100;
                report += `  Performance Change: ${perfChange > 0 ? '+' : ''}${Math.round(perfChange)}%\n`;
            }
        }
        
        return report;
    }
}

// CLI Interface
async function main() {
    const args = process.argv.slice(2);
    const monitor = new PerformanceMonitor();

    if (args.length === 0 || args[0] === 'collect') {
        const metrics = await monitor.collectMetrics();
        console.log('✅ Performance metrics collected');
        console.log(`📊 Tasks: ${metrics.tasks.total}, Memory: ${metrics.memory.usagePercent || 'N/A'}%`);
        return;
    }

    if (args[0] === 'report') {
        const report = await monitor.generateReport();
        console.log(report);
        return;
    }

    if (args[0] === 'watch') {
        console.log('👀 Watching performance metrics (Ctrl+C to stop)...');
        const interval = setInterval(async () => {
            await monitor.collectMetrics();
            const report = await monitor.generateReport();
            console.clear();
            console.log(report);
        }, 30000); // Atualizar a cada 30 segundos
        
        process.on('SIGINT', () => {
            clearInterval(interval);
            console.log('\n👋 Performance monitoring stopped');
        });
        return;
    }

    console.log(`
📊 OpenHands Performance Monitor

Usage:
  node openhands-performance.js collect    # Coletar métricas
  node openhands-performance.js report     # Gerar relatório
  node openhands-performance.js watch      # Monitorar em tempo real
    `);
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = PerformanceMonitor;
