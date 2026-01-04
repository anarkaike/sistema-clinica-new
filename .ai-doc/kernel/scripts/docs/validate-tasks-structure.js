import fs from 'fs';
import path from 'path';

/**
 * Validador de estrutura de diretórios em .ai-doc/tasks
 *
 * Detecta diretórios inesperados, ausência de pastas obrigatórias
 * e inconsistências estruturais no sistema Kanban de tasks.
 */

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/tasks');

// Diretórios obrigatórios (whitelist)
const REQUIRED_DIRS = [
    '11--coffe-break',
    '22--get-a-new-task',
    '33--in-dev',
    '55--backlog',
    '77--done'
];

// Padrões de subpastas permitidas (sprints ou NO-SPRINT)
const ALLOWED_SUBFOLDER_PATTERNS = [
    /^SPRINT-\d{4}-W\d{2}$/,  // SPRINT-2025-W01
    /^NO-SPRINT$/,              // Tasks sem sprint
    /^BACKLOG$/                 // Backlog (apenas em 55--backlog)
];

// Arquivos obrigatórios na raiz de tasks/
const REQUIRED_FILES = [
    'README.md'
];

// Padrões de nomenclatura permitidos para arquivos .md
const ALLOWED_TASK_PATTERNS = [
    /^AI-[A-Z][A-Za-z0-9]+-TASK-\d{8}-.+\.md$/,           // AI-NOME-TASK-YYYYMMDD-slug.md
    /^AE--AI-[A-Z][A-Za-z0-9]+-TASK-\d{8}-.+\.md$/,       // AE--AI-NOME-TASK-YYYYMMDD-slug.md
    /^DEV-[A-Z][A-Za-z0-9]+-TASK-\d{8}-.+\.md$/,          // DEV-NOME-TASK-YYYYMMDD-slug.md
    /^TASK-\d{8}-.+\.md$/,                                 // TASK-YYYYMMDD-slug.md (legado)
    /^README\.md$/                                         // README.md permitido
];

class StructureReport {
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
        console.log('\n🔍 Validação Estrutural de .ai-doc/tasks\n');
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

    // 1. Verificar se tasks/ existe
    if (!fs.existsSync(TASKS_ROOT)) {
        report.addError(`Diretório tasks/ não encontrado: ${TASKS_ROOT}`);
        return report;
    }

    // 2. Validar diretórios obrigatórios
    report.addInfo('Validando diretórios obrigatórios...');
    REQUIRED_DIRS.forEach(dir => {
        const fullPath = path.join(TASKS_ROOT, dir);
        if (!fs.existsSync(fullPath)) {
            report.addError(`Diretório obrigatório ausente: tasks/${dir}`);
        } else {
            // Verificar se tem README.md
            const readmePath = path.join(fullPath, 'README.md');
            if (!fs.existsSync(readmePath)) {
                report.addWarning(`README.md ausente em: tasks/${dir}`);
            }
        }
    });

    // 3. Validar arquivos obrigatórios na raiz
    report.addInfo('Validando arquivos obrigatórios...');
    REQUIRED_FILES.forEach(file => {
        const fullPath = path.join(TASKS_ROOT, file);
        if (!fs.existsSync(fullPath)) {
            report.addError(`Arquivo obrigatório ausente: tasks/${file}`);
        }
    });

    // 4. Detectar diretórios inesperados
    report.addInfo('Detectando diretórios inesperados...');
    const entries = fs.readdirSync(TASKS_ROOT, { withFileTypes: true });

    entries.forEach(entry => {
        if (entry.isDirectory()) {
            if (!REQUIRED_DIRS.includes(entry.name)) {
                report.addError(`Diretório inesperado encontrado: tasks/${entry.name}`);
                report.addInfo(`  → Diretórios permitidos: ${REQUIRED_DIRS.join(', ')}`);
            }
        }
    });

    // 5. Validar subpastas e nomenclatura de arquivos .md
    report.addInfo('Validando estrutura de sprints e nomenclatura de tasks...');
    REQUIRED_DIRS.forEach(dir => {
        const fullPath = path.join(TASKS_ROOT, dir);
        if (!fs.existsSync(fullPath)) return;

        const entries = fs.readdirSync(fullPath, { withFileTypes: true });
        
        entries.forEach(entry => {
            if (entry.isDirectory()) {
                // Validar nome da subpasta
                const isValidSubfolder = ALLOWED_SUBFOLDER_PATTERNS.some(pattern => pattern.test(entry.name));
                if (!isValidSubfolder) {
                    report.addWarning(`Subpasta não-padrão em tasks/${dir}/${entry.name}`);
                    report.addInfo(`  → Padrões aceitos: SPRINT-YYYY-WXX, NO-SPRINT, BACKLOG`);
                }
                
                // Validar tasks dentro da subpasta
                const subfolderPath = path.join(fullPath, entry.name);
                const files = fs.readdirSync(subfolderPath).filter(f => f.endsWith('.md'));
                
                files.forEach(file => {
                    const isValid = ALLOWED_TASK_PATTERNS.some(pattern => pattern.test(file));
                    if (!isValid) {
                        report.addWarning(`Nomenclatura não-padrão em tasks/${dir}/${entry.name}/${file}`);
                        report.addInfo(`  → Padrões aceitos: AI-NOME-TASK-YYYYMMDD-slug.md, AE--AI-NOME-TASK-YYYYMMDD-slug.md, etc.`);
                    }
                });
            } else if (entry.name.endsWith('.md') && entry.name !== 'README.md') {
                // Tasks na raiz (legado - permitido temporariamente)
                const isValid = ALLOWED_TASK_PATTERNS.some(pattern => pattern.test(entry.name));
                if (!isValid) {
                    report.addWarning(`Nomenclatura não-padrão em tasks/${dir}/${entry.name}`);
                    report.addInfo(`  → Padrões aceitos: AI-NOME-TASK-YYYYMMDD-slug.md, AE--AI-NOME-TASK-YYYYMMDD-slug.md, etc.`);
                }
                report.addInfo(`  → Task na raiz (legado): tasks/${dir}/${entry.name} - considere mover para subpasta de sprint`);
            }
        });
    });

    // 6. Estatísticas (recursivo para incluir subpastas)
    report.addInfo('Gerando estatísticas...');
    const stats = {
        coffeeBreak: 0,
        getNewTask: 0,
        inDev: 0,
        backlog: 0,
        done: 0
    };

    function countTasksRecursive(dirPath) {
        let count = 0;
        const entries = fs.readdirSync(dirPath, { withFileTypes: true });
        
        entries.forEach(entry => {
            if (entry.isDirectory()) {
                count += countTasksRecursive(path.join(dirPath, entry.name));
            } else if (entry.name.endsWith('.md') && entry.name !== 'README.md') {
                count++;
            }
        });
        
        return count;
    }

    REQUIRED_DIRS.forEach(dir => {
        const fullPath = path.join(TASKS_ROOT, dir);
        if (!fs.existsSync(fullPath)) return;

        const count = countTasksRecursive(fullPath);

        if (dir === '11--coffe-break') stats.coffeeBreak = count;
        if (dir === '22--get-a-new-task') stats.getNewTask = count;
        if (dir === '33--in-dev') stats.inDev = count;
        if (dir === '55--backlog') stats.backlog = count;
        if (dir === '77--done') stats.done = count;
    });

    console.log('\n📊 Estatísticas de Tasks:\n');
    console.log(`  🍞 Coffee Break: ${stats.coffeeBreak} tasks`);
    console.log(`  🎯 Get New Task: ${stats.getNewTask} tasks`);
    console.log(`  🚧 In Dev: ${stats.inDev} tasks`);
    console.log(`  📦 Backlog: ${stats.backlog} tasks`);
    console.log(`  ✅ Done: ${stats.done} tasks`);
    console.log('');

    return report;
}

// Executar validação
const report = validateTasksStructure();
const success = report.print();

process.exit(success && !report.hasErrors() ? 0 : 1);
