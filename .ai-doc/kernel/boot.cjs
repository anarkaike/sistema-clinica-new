const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

// Carrega o manifesto da raiz do .ai-doc
const manifestPath = path.resolve(__dirname, '../ai-package.json');
const manifest = require(manifestPath);

const rootDir = path.resolve(__dirname, '../../');
const dataDir = path.join(rootDir, '.ai-doc/data');
const queueDir = path.join(rootDir, '.ai-doc/queue');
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

ensureQueueDirs();
reportQueueStatus();
const validationOk = runValidation();

if (!validationOk) {
    console.error('❌ Kernel não inicializado devido a problemas na validação. Corrija e rode novamente.');
    process.exit(1);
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
