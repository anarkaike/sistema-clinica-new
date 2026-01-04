import fs from 'fs';
import path from 'path';

/**
 * Analisador de Distribuição de Tasks
 * 
 * Gera relatório completo sobre distribuição de tasks no sistema
 * Identifica gargalos, inconsistências e oportunidades de otimização
 */

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/tasks');

class TaskAnalyzer {
    constructor() {
        this.stats = {
            total: 0,
            byFolder: {},
            byAgent: {},
            byStatus: {},
            emptyFiles: 0,
            largeFiles: 0,
            inconsistent: 0
        };
    }

    analyze() {
        console.log('🔍 Analisando distribuição de tasks...\n');
        
        this.analyzeFolders();
        this.analyzeFiles();
        this.generateReport();
        this.generateRecommendations();
    }

    analyzeFolders() {
        const folders = ['11--coffe-break', '22--get-a-new-task', '33--in-dev', '55--backlog', '77--done'];
        
        folders.forEach(folder => {
            const folderPath = path.join(TASKS_ROOT, folder);
            if (fs.existsSync(folderPath)) {
                const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.md'));
                this.stats.byFolder[folder] = files.length;
                this.stats.total += files.length;
            }
        });
    }

    analyzeFiles() {
        const allFolders = ['11--coffe-break', '22--get-a-new-task', '33--in-dev', '55--backlog', '77--done'];
        
        allFolders.forEach(folder => {
            const folderPath = path.join(TASKS_ROOT, folder);
            if (!fs.existsSync(folderPath)) return;
            
            const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.md'));
            
            files.forEach(file => {
                const filePath = path.join(folderPath, file);
                const content = fs.readFileSync(filePath, 'utf8');
                const stats = fs.statSync(filePath);
                
                // Análise de conteúdo
                if (content.trim().length === 0) {
                    this.stats.emptyFiles++;
                }
                
                if (stats.size > 50000) { // 50KB+
                    this.stats.largeFiles++;
                }
                
                // Análise de agente
                const agentMatch = file.match(/^(AI-[A-Z-]+)/);
                if (agentMatch) {
                    const agent = agentMatch[1];
                    this.stats.byAgent[agent] = (this.stats.byAgent[agent] || 0) + 1;
                } else {
                    this.stats.inconsistent++;
                }
                
                // Análise de status
                if (content.includes('status: active')) {
                    this.stats.byStatus.active = (this.stats.byStatus.active || 0) + 1;
                } else if (content.includes('status: done')) {
                    this.stats.byStatus.done = (this.stats.byStatus.done || 0) + 1;
                }
            });
        });
    }

    generateReport() {
        console.log('📊 RELATÓRIO DE DISTRIBUIÇÃO DE TASKS\n');
        console.log(`📁 Total Geral: ${this.stats.total} arquivos\n`);
        
        // Distribuição por pasta
        console.log('📂 Distribuição por Pasta:');
        Object.entries(this.stats.byFolder).forEach(([folder, count]) => {
            const percentage = ((count / this.stats.total) * 100).toFixed(1);
            const status = this.getFolderStatus(folder, percentage);
            console.log(`  ${folder}: ${count} arquivos (${percentage}%) ${status}`);
        });
        
        console.log('\n🤖 Distribuição por Agente:');
        Object.entries(this.stats.byAgent)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .forEach(([agent, count]) => {
                console.log(`  ${agent}: ${count} tasks`);
            });
        
        if (this.stats.inconsistent > 0) {
            console.log(`\n⚠️  Tasks sem agente identificado: ${this.stats.inconsistent}`);
        }
        
        // Métricas de qualidade
        console.log('\n📈 Métricas de Qualidade:');
        console.log(`  📄 Arquivos vazios: ${this.stats.emptyFiles}`);
        console.log(`  📦 Arquivos grandes (>50KB): ${this.stats.largeFiles}`);
        console.log(`  🔄 Inconsistências: ${this.stats.inconsistent}`);
        
        // Status das tasks
        if (Object.keys(this.stats.byStatus).length > 0) {
            console.log('\n🎯 Status das Tasks:');
            Object.entries(this.stats.byStatus).forEach(([status, count]) => {
                console.log(`  ${status}: ${count}`);
            });
        }
    }

    getFolderStatus(folder, percentage) {
        if (folder === '55--backlog' && percentage > 50) return '🔴 CRÍTICO';
        if (folder === '33--in-dev' && percentage > 20) return '🟡 ATENÇÃO';
        if (percentage < 5) return '🟢 OK';
        return '⚪ NORMAL';
    }

    generateRecommendations() {
        console.log('\n💡 RECOMENDAÇÕES ESTRATÉGICAS\n');
        
        // Backlog analysis
        const backlogCount = this.stats.byFolder['55--backlog'] || 0;
        const backlogPercentage = ((backlogCount / this.stats.total) * 100);
        
        if (backlogPercentage > 50) {
            console.log('🚨 BACKLOG CRÍTICO:');
            console.log(`  • ${backlogCount} tasks paradas (${backlogPercentage.toFixed(1)}% do total)`);
            console.log('  • Recomendação: Priorizar redistribuição imediata');
            console.log('  • Ação: Mover tasks críticas para 33--in-dev');
        }
        
        // Inconsistências
        if (this.stats.inconsistent > 0) {
            console.log('\n🔧 INCONSISTÊNCIAS:');
            console.log(`  • ${this.stats.inconsistent} tasks sem prefixo AI-`);
            console.log('  • Recomendação: Padronizar nomenclatura');
            console.log('  • Ação: Adicionar prefixos adequados');
        }
        
        // Balanceamento
        const inDevCount = this.stats.byFolder['33--in-dev'] || 0;
        if (inDevCount < 10 && backlogCount > 50) {
            console.log('\n⚖️ BALANCEAMENTO:');
            console.log('  • Poucas tasks em desenvolvimento vs. muitas no backlog');
            console.log('  • Recomendação: Distribuir workload entre agentes');
            console.log('  • Ação: Mover 20-30 tasks do backlog para in-dev');
        }
        
        // Agentes sobrecarregados
        const agentEntries = Object.entries(this.stats.byAgent);
        if (agentEntries.length > 0) {
            const maxTasks = Math.max(...agentEntries.map(([, count]) => count));
            const overloadedAgents = agentEntries.filter(([, count]) => count > maxTasks * 0.8);
            
            if (overloadedAgents.length > 0) {
                console.log('\n👥 AGENTES SOBRECARREGADOS:');
                overloadedAgents.forEach(([agent, count]) => {
                    console.log(`  • ${agent}: ${count} tasks`);
                });
                console.log('  • Recomendação: Redistribuir workload');
            }
        }
        
        // Qualidade dos arquivos
        if (this.stats.emptyFiles > 0) {
            console.log('\n📝 QUALIDADE DOS ARQUIVOS:');
            console.log(`  • ${this.stats.emptyFiles} arquivos vazios encontrados`);
            console.log('  • Recomendação: Remover ou preencher arquivos vazios');
        }
        
        if (this.stats.largeFiles > 0) {
            console.log(`  • ${this.stats.largeFiles} arquivos muito grandes`);
            console.log('  • Recomendação: Dividir tasks grandes ou otimizar conteúdo');
        }
    }
}

// Executar análise
const analyzer = new TaskAnalyzer();
analyzer.analyze();
