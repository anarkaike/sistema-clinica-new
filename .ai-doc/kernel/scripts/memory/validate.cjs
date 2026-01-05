#!/usr/bin/env node
/**
 * Valida se arquivos essenciais do módulo de memória existem
 * e se os caminhos configurados no system-config.json apontam para diretórios reais.
 */

const fs = require('fs');
const path = require('path');
const schedulerUtils = require('../_core/utils/scheduler.cjs');

const root = path.resolve(__dirname, '../../../..');
const memoryDir = path.join(root, '.ai-doc/data/memory');
const { resolveQueuePaths } = schedulerUtils;
const queuePaths = resolveQueuePaths(root);

let hasError = false;

validateMemoryModule();
validateConfiguredPaths();
validateAdditionalModules();

if (hasError) {
    console.error('⚠️ Validação encontrou problemas. Consulte mensagens acima.');
    process.exit(1);
}

console.log('🎉 Todos os módulos verificados estão íntegros.');

function validateMemoryModule() {
    const requiredFiles = [
        'project-state.json',
        'tech-stack.md',
        'user-preferences.md',
        'system-config.json',
        'me.json',
        'memory-log.md'
    ];

    requiredFiles.forEach(file => {
        const filePath = path.join(memoryDir, file);
        if (!fs.existsSync(filePath)) {
            hasError = true;
            console.error(`❌ Arquivo ausente: ${filePath}`);
        } else {
            console.log(`✅ ${filePath}`);
        }
    });
}

function validateConfiguredPaths() {
    const systemConfigPath = path.join(memoryDir, 'system-config.json');
    if (!fs.existsSync(systemConfigPath)) {
        hasError = true;
        console.error('❌ system-config.json não encontrado; impossivel validar paths globais.');
        return;
    }

    const config = JSON.parse(fs.readFileSync(systemConfigPath, 'utf-8'));
    if (!config.paths) {
        hasError = true;
        console.error('❌ Campo "paths" ausente no system-config.json.');
        return;
    }

    Object.entries(config.paths).forEach(([key, relativePath]) => {
        checkPath(`Path (${key})`, relativePath);
    });
}

function validateAdditionalModules() {
    const modulesToCheck = [
        {
            name: '___queue',
            requirements: [
                { path: path.relative(root, queuePaths.queueDir), type: 'dir' },
                { path: '.ai-doc/data/queue/README.md', type: 'file' },
                { path: path.relative(root, queuePaths.queueInboxDir), type: 'dir' },
                { path: '.ai-doc/data/queue/inbox/README.md', type: 'file' },
                { path: path.relative(root, path.join(queuePaths.queueDir, 'archive')), type: 'dir' },
                { path: '.ai-doc/ai-modules/___templates/assets/tmp--queue--playlist.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___templates/assets/tmp--queue--inbox.md', type: 'file' },
                { path: '.ai-doc/kernel/scripts/queue/list.cjs', type: 'file' },
                { path: '.ai-doc/kernel/scripts/queue/process-next.cjs', type: 'file' }
            ]
        },
        {
            name: '___responses',
            requirements: [
                { path: '.ai-doc/ai-modules/___responses/_partial-header.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___responses/_partial-footer.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___responses/templates/tpl--default.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___responses/templates/tpl--minimal.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___responses/templates/tpl--bugfix.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___responses/templates/tpl--proposal.md', type: 'file' }
            ]
        },
        {
            name: '___tasks',
            requirements: [
                { path: '.ai-doc/data/tasks', type: 'dir' }
            ]
        },
        {
            name: '___reports',
            requirements: [
                { path: '.ai-doc/data/reports', type: 'dir' },
                { path: '.ai-doc/data/reports/README.md', type: 'file' },
                { path: '.ai-doc/data/reports/dashboard-report.md', type: 'file' },
                { path: '.ai-doc/data/reports/lint-report.md', type: 'file' },
                { path: '.ai-doc/data/reports/tasks-movement-report.md', type: 'file' },
                { path: '.ai-doc/data/reports/self-evolution', type: 'dir' }
            ]
        },
        {
            name: '___changelog',
            requirements: [
                { path: '.ai-doc/data/changelog', type: 'dir' },
                { path: '.ai-doc/data/changelog/changelog.json', type: 'file' }
            ]
        },
        {
            name: '___analysis',
            requirements: [
                { path: '.ai-doc/ai-modules/___analysis', type: 'dir' },
                { path: '.ai-doc/ai-modules/___analysis/instruction.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___analysis/scanners', type: 'dir' },
                { path: '.ai-doc/ai-modules/___analysis/scanners/scanner--project-id.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___analysis/scanners/scanner--laravel.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___analysis/scanners/scanner--vue.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___analysis/templates', type: 'dir' },
                { path: '.ai-doc/ai-modules/___analysis/templates/tmp--analytics--scanner.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___analysis/templates/tech-profile.json', type: 'file' },
                { path: '.ai-doc/ai-modules/___analysis/tools', type: 'dir' }
            ]
        },
        {
            name: '___laravel',
            requirements: [
                { path: '.ai-doc/ai-modules/___laravel', type: 'dir' },
                { path: '.ai-doc/ai-modules/___laravel/instruction.md', type: 'file' },
                { path: '.ai-doc/ai-modules/___laravel/tools', type: 'dir' }
            ]
        },
        {
            name: '___templates',
            requirements: [
                { path: '.ai-doc/ai-modules/___templates/assets', type: 'dir' },
                { path: '.ai-doc/ai-modules/___templates/assets/README.md', type: 'file' }
            ]
        },
        {
            name: '___reports (scripts)',
            requirements: [
                { path: '.ai-doc/kernel/scripts/reports', type: 'dir' },
                { path: '.ai-doc/kernel/scripts/reports/generate-dashboard.js', type: 'file' },
                { path: '.ai-doc/kernel/scripts/reports/analyze-project.js', type: 'file' },
                { path: '.ai-doc/kernel/scripts/reports/tasks-movement-report.js', type: 'file' },
                { path: '.ai-doc/kernel/scripts/reports/clean-reports.js', type: 'file' },
                { path: '.ai-doc/kernel/scripts/reports/publish-lint-report.js', type: 'file' }
            ]
        }
    ];

    modulesToCheck.forEach(module => {
        console.log(`---\n📁 Validando ${module.name}`);
        module.requirements.forEach(req => {
            checkPath(`${module.name}`, req.path, req.type);
        });
    });
}

function checkPath(label, relativePath, type = 'path') {
    const absolute = path.join(root, relativePath);
    if (!fs.existsSync(absolute)) {
        hasError = true;
        console.error(`❌ ${label}: ${relativePath} não encontrado.`);
        return;
    }

    if (type === 'dir' && !fs.statSync(absolute).isDirectory()) {
        hasError = true;
        console.error(`❌ ${label}: ${relativePath} existe mas não é um diretório.`);
        return;
    }

    if (type === 'file' && !fs.statSync(absolute).isFile()) {
        hasError = true;
        console.error(`❌ ${label}: ${relativePath} existe mas não é um arquivo.`);
        return;
    }

    console.log(`✅ ${label}: ${relativePath}`);
}
