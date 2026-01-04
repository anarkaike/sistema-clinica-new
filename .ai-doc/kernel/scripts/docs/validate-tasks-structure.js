import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

/**
 * Novo validador para o modelo "single folder" em .ai-doc/data/tasks
 *
 * Regras:
 *  - Apenas arquivos Markdown (tasks) + README.md na raiz.
 *  - Cada task representa um trabalho in-dev (não concluído ainda).
 *  - Frontmatter deve conter campos mínimos para rastreabilidade.
 */

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/data/tasks');

const REQUIRED_FILES = ['README.md'];

const ALLOWED_FILENAME_PATTERNS = [
    /^AI-[A-Z][A-Za-z0-9]+--TASK-\d{8}-.+\.md$/,     // AI-NARUTO--TASK-20260104-nova-feature.md
    /^DEV-[A-Z][A-Za-z0-9]+--TASK-\d{8}-.+\.md$/,    // DEV-JUNIO--TASK-20260104-fix.md
    /^AE--AI-[A-Z][A-Za-z0-9]+--TASK-\d{8}-.+\.md$/, // AE--AI-TRINITY--TASK-20260104-auto-evo.md
    /^AE--TASK-\d{8}-.+\.md$/,                      // AE global
    /^TASK-\d{8}-.+\.md$/                           // Legado
];

const REQUIRED_FRONTMATTER_FIELDS = ['type', 'status', 'owner', 'start_date'];
const STATUS_ALLOWLIST = ['in_progress', 'blocked', 'review', 'waiting', 'done'];

class StructureReport {
    constructor() {
        this.errors = [];
        this.warnings = [];
        this.info = [];
        this.stats = {
            total: 0,
            byStatus: {},
            missingOwner: 0,
            missingChecklist: 0
        };
    }

    addError(message) {
        this.errors.push(`❌ ${message}`);
    }

    addWarning(message) {
        this.warnings.push(`⚠️  ${message}`);
    }

    addInfo(message) {
        this.info.push(`ℹ️  ${message}`);
    }

    print() {
        console.log('\n🔍 Validação Estrutural (.ai-doc/data/tasks)\n');
        console.log(`📂 Raiz: ${TASKS_ROOT}\n`);

        if (this.errors.length > 0) {
            console.log('🚨 ERROS ESTRUTURAIS:\n');
            this.errors.forEach(err => console.log(`  ${err}`));
            console.log('');
        }

        if (this.warnings.length > 0) {
            console.log('⚠️  AVISOS:\n');
            this.warnings.forEach(warn => console.log(`  ${warn}`));
            console.log('');
        }

        if (this.info.length > 0) {
            console.log('ℹ️  INFORMAÇÕES:\n');
            this.info.forEach(info => console.log(`  ${info}`));
            console.log('');
        }

        console.log('📊 Estatísticas:\n');
        console.log(`  • Tasks ativas: ${this.stats.total}`);
        Object.entries(this.stats.byStatus).forEach(([status, count]) => {
            console.log(`    - ${status}: ${count}`);
        });
        console.log(`  • Tasks sem owner: ${this.stats.missingOwner}`);
        console.log(`  • Tasks sem checklist detectado: ${this.stats.missingChecklist}\n`);

        if (this.errors.length === 0 && this.warnings.length === 0) {
            console.log('✅ Estrutura de tasks validada com sucesso!\n');
            return true;
        }

        if (this.errors.length > 0) {
            console.log('❌ Validação FALHOU. Corrija os erros estruturais.\n');
            return false;
        }

        console.log('⚠️  Validação concluída com avisos. Revise quando possível.\n');
        return true;
    }

    hasErrors() {
        return this.errors.length > 0;
    }
}

function validateTasksStructure() {
    const report = new StructureReport();

    if (!fs.existsSync(TASKS_ROOT)) {
        report.addError(`Diretório tasks/ não encontrado: ${TASKS_ROOT}`);
        return report;
    }

    report.addInfo('Validando arquivos obrigatórios...');
    REQUIRED_FILES.forEach(file => {
        const fullPath = path.join(TASKS_ROOT, file);
        if (!fs.existsSync(fullPath)) {
            report.addError(`Arquivo obrigatório ausente: tasks/${file}`);
        }
    });

    const entries = fs.readdirSync(TASKS_ROOT, { withFileTypes: true });

    entries.forEach(entry => {
        if (entry.name.startsWith('.')) return; // ignorar artefatos ocultos

        const entryPath = path.join(TASKS_ROOT, entry.name);

        if (entry.isDirectory()) {
            report.addError(`Diretório inesperado encontrado: tasks/${entry.name} (modelo atual permite apenas arquivos).`);
            return;
        }

        if (entry.name === 'README.md') return;

        if (!entry.name.endsWith('.md')) {
            report.addWarning(`Arquivo não suportado ignorado: tasks/${entry.name}`);
            return;
        }

        const isValidName = ALLOWED_FILENAME_PATTERNS.some(pattern => pattern.test(entry.name));
        if (!isValidName) {
            report.addWarning(`Nomenclatura não padrão: ${entry.name}`);
        }

        const content = fs.readFileSync(entryPath, 'utf8');
        let frontmatter = {};

        try {
            const parsed = matter(content);
            frontmatter = parsed.data || {};
        } catch (error) {
            report.addError(`Frontmatter inválido em ${entry.name}: ${error.message}`);
            return;
        }

        REQUIRED_FRONTMATTER_FIELDS.forEach(field => {
            if (!frontmatter[field]) {
                report.addWarning(`Campo obrigatório ausente (${field}) em ${entry.name}`);
            }
        });

        if (frontmatter.status && !STATUS_ALLOWLIST.includes(frontmatter.status)) {
            report.addWarning(`Status inválido (${frontmatter.status}) em ${entry.name}`);
        }

        if (!frontmatter.owner) {
            report.stats.missingOwner += 1;
        }

        if (!content.includes('## Passo a Passo') && !content.includes('## Plano de Implementação')) {
            report.stats.missingChecklist += 1;
        }

        report.stats.total += 1;
        const statusKey = frontmatter.status || 'unknown';
        report.stats.byStatus[statusKey] = (report.stats.byStatus[statusKey] || 0) + 1;
    });

    return report;
}

// Executar validação
const report = validateTasksStructure();
const success = report.print();

process.exit(success && !report.hasErrors() ? 0 : 1);
