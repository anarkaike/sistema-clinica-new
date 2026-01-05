const fs = require('fs');
const path = require('path');

function readSystemConfig(rootDir) {
    const configPath = path.join(rootDir, '.ai-doc/data/memory/system-config.json');
    if (!fs.existsSync(configPath)) {
        return {};
    }

    try {
        return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    } catch (error) {
        console.warn(`⚠️  Falha ao ler system-config.json: ${error.message}`);
        return {};
    }
}

function resolveQueuePaths(rootDir) {
    const config = readSystemConfig(rootDir);
    const configuredInbox = config?.scheduler?.queue_inbox;

    const fallbackInbox = path.join(rootDir, '.ai-doc/data/queue/inbox');
    const queueInboxDir = configuredInbox
        ? path.isAbsolute(configuredInbox)
            ? configuredInbox
            : path.join(rootDir, configuredInbox)
        : fallbackInbox;

    const queueDir = path.dirname(queueInboxDir);
    const queueArchiveDir = path.join(queueDir, 'archive');
    const queuePlaylistPath = path.join(queueDir, 'queue.md');

    return {
        queueDir,
        queueInboxDir,
        queueArchiveDir,
        queuePlaylistPath,
    };
}

function ensureQueueStructure(queuePaths) {
    const { queueDir, queueInboxDir, queueArchiveDir } = queuePaths;
    [queueDir, queueInboxDir, queueArchiveDir].forEach((dir) => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
}

module.exports = {
    readSystemConfig,
    resolveQueuePaths,
    ensureQueueStructure,
};
