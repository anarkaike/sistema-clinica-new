import fs from 'fs';
import path from 'path';

/**
 * Validador de estrutura do kernel .ai-doc
 *
 * Garante que após `npm run ai:export-kernel`, a pasta `.ai-doc--virgem`
 * contenha apenas os diretórios e arquivos fundamentais.
 */

const KERNEL_ROOT = path.resolve(process.cwd(), '.ai-doc--virgem');

// Estrutura obrigatória
const REQUIRED_STRUCTURE = {
    dirs: [
        'actions',
        'analysis',
        'changelog',
        'concepts',
        'contexts',
        'contexts/presence',
        'ids',
        'ids/IAs',
        'ids/DEVs',
        'manual',
        'memory',
        'reports',
        'reports/self-evolution',
        'rpg',
        'scripts',
        'scripts/system',
        'scripts/reports',
        'scripts/docs',
        'scripts/_core',
        'tasks',
        'tasks/11--coffe-break',
        'tasks/33--in-dev',
        'tasks/55--new',
        'tasks/77--done',
        'templates'
    ],
    files: [
        'ai-instructions.md',
        'ai-manifest.json',
        'INSTALL-ME-FIRST.md',
        'memory/project-state.json',
        'memory/system-config.json',
        'memory/tech-stack.json',
        'memory/user-preferences.json',
        'changelog/changelog.json',
        'tasks/README.md',
        'tasks/11--coffe-break/README.md',
        'tasks/33--in-dev/README.md',
        'tasks/55--new/README.md',
        'tasks/77--done/README.md'
    ]
};

// Diretórios proibidos (não devem existir)
const FORBIDDEN_DIRS = [
    'tasks/99--done',
    'tasks/88--archived',
    'node_modules',
    '.git'
];

// Arquivos específicos do projeto que não devem estar no kernel virgem
const FORBIDDEN_FILES = [
    'humano--bem-vindo--conheca-me.md'
];

class ValidationReport {
    constructor() {
        this.errors = [];
        this.warnings = [];
        this.info = [];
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
        console.log('\n🔍 Validação da Estrutura do Kernel .ai-doc\n');
        console.log(`📂 Raiz: ${KERNEL_ROOT}\n`);

        if (this.errors.length > 0) {
            console.log('🚨 ERROS:\n');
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

        if (this.errors.length === 0 && this.warnings.length === 0) {
            console.log('✅ Estrutura do kernel validada com sucesso!\n');
            return true;
        }

        if (this.errors.length > 0) {
            console.log('❌ Validação FALHOU. Corrija os erros antes de prosseguir.\n');
            return false;
        }

        console.log('⚠️  Validação concluída com avisos. Revise antes de usar.\n');
        return true;
    }

    hasErrors() {
        return this.errors.length > 0;
    }
}

function validateKernelStructure() {
    const report = new ValidationReport();

    // 1. Verificar se o kernel existe
    if (!fs.existsSync(KERNEL_ROOT)) {
        report.addError(`Kernel não encontrado em: ${KERNEL_ROOT}`);
        report.addInfo('Execute `npm run ai:export-kernel` primeiro.');
        return report;
    }

    // 2. Validar diretórios obrigatórios
    report.addInfo('Validando diretórios obrigatórios...');
    REQUIRED_STRUCTURE.dirs.forEach(dir => {
        const fullPath = path.join(KERNEL_ROOT, dir);
        if (!fs.existsSync(fullPath)) {
            report.addError(`Diretório obrigatório ausente: ${dir}`);
        }
    });

    // 3. Validar arquivos obrigatórios
    report.addInfo('Validando arquivos obrigatórios...');
    REQUIRED_STRUCTURE.files.forEach(file => {
        const fullPath = path.join(KERNEL_ROOT, file);
        if (!fs.existsSync(fullPath)) {
            report.addError(`Arquivo obrigatório ausente: ${file}`);
        }
    });

    // 4. Verificar diretórios proibidos
    report.addInfo('Verificando diretórios proibidos...');
    FORBIDDEN_DIRS.forEach(dir => {
        const fullPath = path.join(KERNEL_ROOT, dir);
        if (fs.existsSync(fullPath)) {
            report.addError(`Diretório proibido encontrado: ${dir}`);
        }
    });

    // 5. Verificar arquivos proibidos
    report.addInfo('Verificando arquivos específicos do projeto...');
    FORBIDDEN_FILES.forEach(file => {
        const fullPath = path.join(KERNEL_ROOT, file);
        if (fs.existsSync(fullPath)) {
            report.addWarning(`Arquivo específico do projeto encontrado: ${file}`);
        }
    });

    // 6. Validar que pastas de tasks estão vazias (exceto READMEs)
    report.addInfo('Validando limpeza de pastas de tasks...');
    const taskDirs = ['tasks/33--in-dev', 'tasks/55--new', 'tasks/77--done'];
    taskDirs.forEach(dir => {
        const fullPath = path.join(KERNEL_ROOT, dir);
        if (fs.existsSync(fullPath)) {
            const files = fs.readdirSync(fullPath).filter(f => {
                return f !== 'README.md' && !f.startsWith('.') && f.endsWith('.md');
            });
            if (files.length > 0) {
                report.addWarning(`Pasta ${dir} contém ${files.length} arquivo(s) .md além do README`);
            }
        }
    });

    // 7. Validar estrutura de IDs
    report.addInfo('Validando estrutura de identidades...');
    const idsDir = path.join(KERNEL_ROOT, 'ids');
    if (fs.existsSync(idsDir)) {
        const idsFiles = fs.readdirSync(idsDir);
        const humanFiles = idsFiles.filter(f => f.startsWith('HUMAN-') && f.endsWith('.md'));
        const aiFiles = idsFiles.filter(f => f.startsWith('AI-') && f.endsWith('.md'));

        if (humanFiles.length > 1) {
            report.addWarning(`Encontrados ${humanFiles.length} arquivos HUMAN-*.md na raiz de ids/`);
        }

        if (aiFiles.length > 0) {
            report.addInfo(`Encontrados ${aiFiles.length} arquivos AI-*.md (templates ou exemplos)`);
        }
    }

    // 8. Validar presença do lembrete de instalação
    const installReminder = path.join(KERNEL_ROOT, 'INSTALL-ME-FIRST.md');
    if (!fs.existsSync(installReminder)) {
        report.addError('Arquivo INSTALL-ME-FIRST.md ausente (obrigatório para kernel virgem)');
    }

    return report;
}

// Executar validação
const report = validateKernelStructure();
const success = report.print();

process.exit(success && !report.hasErrors() ? 0 : 1);
