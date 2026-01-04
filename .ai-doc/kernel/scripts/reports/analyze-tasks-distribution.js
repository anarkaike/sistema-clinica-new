import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

/**
 * Analisador de Distribuição de Tasks (Single Queue)
 *
 * Lê todos os arquivos ativos em `.ai-doc/data/tasks/` e gera métricas
 * para monitorar saúde da fila única (status, agentes, qualidade, WIP).
 */

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/data/tasks');
const REQUIRED_SECTIONS = ['## Contexto', '## Passo a Passo', '## DoD'];
const STATUS_ALLOWLIST = ['in_progress', 'blocked', 'waiting', 'review', 'done'];

class TaskAnalyzer {
    constructor() {
        this.stats = {
            total: 0,
            byStatus: {},
            byAgent: {},
            missingOwner: 0,
            missingSections: 0,
            missingLinks: 0,
            emptyFiles: 0,
            largeFiles: 0,
            staleTasks: 0,
            doneInsideQueue: 0
        };
        this.now = new Date();
    }

    analyze() {
        console.log('🔍 Analisando fila única de tasks...\n');

        const files = this.listTaskFiles();
        if (files.length === 0) {
            console.log('ℹ️  Nenhum arquivo ativo em .ai-doc/data/tasks/. Nada para analisar.');
            return;
        }

        files.forEach(file => this.inspectFile(file));
        this.generateReport();
        this.generateRecommendations();
    }

    listTaskFiles() {
        if (!fs.existsSync(TASKS_ROOT)) {
            console.error(`❌ Diretório de tasks não encontrado: ${TASKS_ROOT}`);
            return [];
        }

        return fs.readdirSync(TASKS_ROOT)
            .filter(name => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
            .map(name => ({
                name,
                fullPath: path.join(TASKS_ROOT, name),
                stats: fs.statSync(path.join(TASKS_ROOT, name))
            }));
    }

    inspectFile(file) {
        const content = fs.readFileSync(file.fullPath, 'utf8');
        const { data: frontmatter } = matter(content);

        this.stats.total += 1;

        // Conteúdo
        if (!content.trim()) {
            this.stats.emptyFiles += 1;
        }
        if (file.stats.size > 50 * 1024) {
            this.stats.largeFiles += 1;
        }

        // Agente via filename
        const agentMatch = file.name.match(/^(AI-[A-Z0-9-]+|DEV-[A-Z0-9-]+|AE--AI-[A-Z0-9-]+|AE--)/);
        const agent = agentMatch ? agentMatch[1] : 'UNKNOWN';
        this.stats.byAgent[agent] = (this.stats.byAgent[agent] || 0) + 1;

        if (agent === 'UNKNOWN') {
            this.stats.missingOwner += 1;
        } else if (!frontmatter.owner) {
            this.stats.missingOwner += 1;
        }

        // Status
        const status = frontmatter.status && STATUS_ALLOWLIST.includes(frontmatter.status)
            ? frontmatter.status
            : 'unknown';
        this.stats.byStatus[status] = (this.stats.byStatus[status] || 0) + 1;

        if (status === 'done') {
            this.stats.doneInsideQueue += 1;
        }

        // Seções obrigatórias
        const hasSections = REQUIRED_SECTIONS.every(section => content.includes(section));
        if (!hasSections) {
            this.stats.missingSections += 1;
        }

        if (!content.includes('## Entregas') && !content.includes('## Entregas & Links')) {
            this.stats.missingLinks += 1;
        }

        // Task parada (7 dias sem update e não done)
        const updatedAt = file.stats.mtime;
        const diffDays = (this.now - updatedAt) / (1000 * 60 * 60 * 24);
        if (diffDays >= 7 && status !== 'done') {
            this.stats.staleTasks += 1;
        }
    }

    generateReport() {
        console.log('📊 RELATÓRIO – FILA ÚNICA DE TASKS\n');
        console.log(`📁 Total de arquivos ativos: ${this.stats.total}\n`);

        console.log('🎯 Distribuição por Status:');
        Object.entries(this.stats.byStatus)
            .sort(([, a], [, b]) => b - a)
            .forEach(([status, count]) => {
                const percentage = ((count / this.stats.total) * 100).toFixed(1);
                console.log(`  • ${status.padEnd(11)} ${count} (${percentage}%)`);
            });

        console.log('\n🤖 Top Agentes na fila:');
        Object.entries(this.stats.byAgent)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 10)
            .forEach(([agent, count]) => {
                console.log(`  • ${agent}: ${count} tasks`);
            });

        console.log('\n📈 Métricas de Qualidade:');
        console.log(`  • Arquivos vazios: ${this.stats.emptyFiles}`);
        console.log(`  • Arquivos grandes (>50KB): ${this.stats.largeFiles}`);
        console.log(`  • Sem owner claro: ${this.stats.missingOwner}`);
        console.log(`  • Sem seções obrigatórias: ${this.stats.missingSections}`);
        console.log(`  • Sem bloco de entregas/links: ${this.stats.missingLinks}`);
        console.log(`  • Stale (≥7d sem update): ${this.stats.staleTasks}`);
        console.log(`  • Status 'done' ainda na fila: ${this.stats.doneInsideQueue}`);
    }

    generateRecommendations() {
        console.log('\n💡 RECOMENDAÇÕES\n');

        if (this.stats.doneInsideQueue > 0) {
            console.log('✅  Remover tasks com status `done` da fila e mover entregas para ClickUp/doc apropriada.');
        }

        if (this.stats.staleTasks > 0) {
            console.log(`⌛  ${this.stats.staleTasks} task(s) estagnadas há 7+ dias. Reavaliar prioridade ou desbloqueio.`);
        }

        if (this.stats.missingOwner > 0) {
            console.log('👤  Existem tasks sem owner registrado (frontmatter ou prefixo). Padronize para manter rastreabilidade.');
        }

        if (this.stats.missingSections > 0) {
            console.log('📝  Alguns arquivos não possuem as seções mínimas (Contexto / Passo a Passo / DoD). Atualize o template.');
        }

        if (this.stats.missingLinks > 0) {
            console.log('🔗  Adicione bloco “Entregas & Links” para facilitar integrações com ClickUp/PRs.');
        }

        if (this.stats.emptyFiles > 0) {
            console.log('⚠️  Há arquivos vazios na fila. Exclua ou preencha antes de continuar o trabalho.');
        }

        if (this.stats.largeFiles > 0) {
            console.log('📦  Tasks enormes (>50KB) podem indicar necessidade de fatiar entregas.');
        }
    }
}

const analyzer = new TaskAnalyzer();
analyzer.analyze();
