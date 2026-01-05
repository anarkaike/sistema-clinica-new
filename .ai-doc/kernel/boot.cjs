const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

// Carrega o manifesto da raiz do .ai-doc
const manifestPath = path.resolve(__dirname, '../ai-package.json');
const manifest = require(manifestPath);

const rootDir = path.resolve(__dirname, '../../');
const aiDocDir = path.join(rootDir, '.ai-doc');
const dataDir = path.join(aiDocDir, 'data');
const queueDir = path.join(rootDir, '.ai-doc/data/queue');
const queueInboxDir = path.join(queueDir, 'inbox');
const queueArchiveDir = path.join(queueDir, 'archive');
const queueMdPath = path.join(queueDir, 'queue.md');

console.log('🔌 Booting AI Kernel v4.2 (NPM Style)...');

// Ensure Data Dirs
manifest.modules.forEach(mod => {
    const modName = mod.replace('___', '');
    const modDataPath = path.join(dataDir, modName);
    if (!fs.existsSync(modDataPath)) {
        console.log(`📦 Creating data store for ${mod}...`);
        fs.mkdirSync(modDataPath, { recursive: true });
    }
});

const createdArtifacts = ensureCriticalFiles();

ensureQueueDirs();
reportQueueStatus();
const validationOk = runValidation();

if (!validationOk) {
    console.error('❌ Kernel não inicializado devido a problemas na validação. Corrija e rode novamente.');
    process.exit(1);
}

if (createdArtifacts.length) {
    console.log('🛟 Data store estava incompleto, criei arquivos míninos:');
    createdArtifacts.forEach(file => console.log(`   • ${file}`));
    console.log('   ➤ Revise esses arquivos e rode `node .ai-doc/kernel/build.cjs` para recompilar o kernel.');
}

console.log('✅ Kernel Ready.');

function ensureQueueDirs() {
    [queueDir, queueInboxDir, queueArchiveDir].forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
            console.log(`📁 Criado diretório de queue: ${path.relative(rootDir, dir)}`);
        }
    });
}

function reportQueueStatus() {
    const playlistPending = countPlaylistPending();
    const inboxPending = countInboxPending();
    const total = playlistPending + inboxPending;

    if (total === 0) {
        console.log('📭 Queue vazia (playlist + inbox).');
        return;
    }

    console.log(`📥 Queue pendente: ${total} itens (playlist: ${playlistPending}, inbox: ${inboxPending}).`);
    console.log('   ➤ Rode `node .ai-doc/kernel/scripts/queue/list.js` ou peça "Processar queue" para iniciar.');
}

function countPlaylistPending() {
    if (!fs.existsSync(queueMdPath)) {
        return 0;
    }

    const content = fs.readFileSync(queueMdPath, 'utf-8');
    return content
        .split('\n')
        .filter(line => line.trim().startsWith('- [ ]'))
        .length;
}

function countInboxPending() {
    if (!fs.existsSync(queueInboxDir)) {
        return 0;
    }

    const files = fs.readdirSync(queueInboxDir)
        .filter(file => file.endsWith('.md'));
    return files.length;
}

function runValidation() {
    const validateScript = path.join(rootDir, '.ai-doc/kernel/scripts/memory/validate.cjs');
    if (!fs.existsSync(validateScript)) {
        console.warn('⚠️ Script de validação não encontrado, pulei esta etapa.');
        return true;
    }

    console.log('🔍 Executando validação do AI Kernel...');
    const result = spawnSync('node', [validateScript], { stdio: 'inherit' });
    if (result.status !== 0) {
        console.warn('⚠️ Validação reportou problemas. Revise os logs acima.');
        return false;
    }
    console.log('🧾 Validação concluída sem problemas.');
    return true;
}

function ensureCriticalFiles() {
    const filesCreated = [];
    const templateTechProfile = path.join(aiDocDir, 'ai-modules/___analysis/templates/tech-profile.json');

    const tasks = [
        {
            relativePath: 'data/memory/project-state.json',
            build: () => JSON.stringify({
                project_name: path.basename(rootDir),
                current_phase: 'Discovery',
                sprint: {
                    number: 0,
                    goal: 'Inicialização automática',
                    start_date: new Date().toISOString().split('T')[0],
                    end_date: null
                },
                active_task: null,
                active_epics: [],
                last_updated: new Date().toISOString().split('T')[0],
                last_boot: new Date().toISOString()
            }, null, 2) + '\n'
        },
        {
            relativePath: 'data/memory/tech-stack.md',
            build: () => [
                '# 🧠 Memória Técnica do Projeto',
                '',
                'Este arquivo foi criado automaticamente pelo boot do kernel. Atualize com a stack real do novo projeto.',
                '',
                '## 🛠️ Stack Principal',
                '- Backend: defina aqui',
                '- Frontend: defina aqui',
                '- Banco de Dados: defina aqui',
                '',
                '## ⚠️ Regras Críticas',
                '- Liste regras e restrições do time.',
                ''
            ].join('\n')
        },
        {
            relativePath: 'data/memory/user-preferences.md',
            build: () => [
                '# 👤 Preferências do Usuário',
                '',
                'Este arquivo está vazio. Registre o estilo de comunicação e o fluxo de trabalho preferido.',
                '',
                '## 💬 Estilo de Comunicação',
                '- Idioma:',
                '- Tom:',
                '',
                '## ⚡ Workflow Preferido',
                '1. ',
                '2. ',
                '',
                '## 🛑 O que NÃO fazer',
                '- ',
                ''
            ].join('\n')
        },
        {
            relativePath: 'data/memory/system-config.json',
            build: () => JSON.stringify({
                paths: {
                    doc: '.ai-doc',
                    modules: '.ai-doc/ai-modules',
                    data: '.ai-doc/data',
                    tasks: '.ai-doc/data/tasks',
                    analysis: '.ai-doc/data/analysis',
                    memory: '.ai-doc/data/memory',
                    changelog: '.ai-doc/data/changelog',
                    reports: '.ai-doc/data/reports'
                },
                report: {},
                notes: 'Arquivo criado automaticamente. Ajuste conforme a infraestrutura do projeto.'
            }, null, 2) + '\n'
        },
        {
            relativePath: 'data/memory/me.json',
            build: () => JSON.stringify({
                agent: 'AI Agent',
                version: manifest.system_version,
                created_at: new Date().toISOString()
            }, null, 2) + '\n'
        },
        {
            relativePath: 'data/memory/memory-log.md',
            build: () => [
                '# 🧾 Memory Log',
                '',
                '> Registre aqui eventos importantes (auditorias, mudanças de stack, decisões).',
                ''
            ].join('\n')
        },
        {
            relativePath: 'data/analysis/active-state.json',
            build: () => {
                if (fs.existsSync(templateTechProfile)) {
                    return fs.readFileSync(templateTechProfile, 'utf-8');
                }
                return JSON.stringify({
                    project_name: path.basename(rootDir),
                    summary: 'Cache técnico inicial. Atualize com scanners.',
                    generated_at: new Date().toISOString()
                }, null, 2) + '\n';
            }
        },
        {
            relativePath: 'data/identity/identities.json',
            build: () => JSON.stringify({ active: [], archived: [] }, null, 2) + '\n'
        },
        {
            relativePath: 'data/live-state/presence.json',
            build: () => JSON.stringify({
                current_identity: null,
                current_dev: null,
                last_session_started_at: null
            }, null, 2) + '\n'
        }
    ];

    tasks.forEach(task => {
        const absolutePath = path.join(aiDocDir, task.relativePath);
        if (!fs.existsSync(absolutePath)) {
            fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
            fs.writeFileSync(absolutePath, task.build(), 'utf-8');
            filesCreated.push(path.relative(rootDir, absolutePath));
        }
    });

    return filesCreated;
}
