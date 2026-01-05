#!/usr/bin/env node

import path from 'node:path';
import {
    PATHS,
    loadHeartsFromManifest,
    loadWindows,
    readJson,
    loadManagerLog,
    loadQueueItems,
    summarizeHearts,
    writeJsonEnsured,
} from './helpers.js';

async function main() {
    const [hearts, windows, presence, autoMode, managerLog, queueItems] = await Promise.all([
        loadHeartsFromManifest(),
        loadWindows(),
        readJson(PATHS.presenceFile),
        readJson(PATHS.autoModeFile),
        loadManagerLog(10),
        loadQueueItems(10),
    ]);

    const feed = {
        generated_at: new Date().toISOString(),
        hearts,
        summary: summarizeHearts(hearts),
        windows,
        presence,
        auto_mode: autoMode,
        queue: {
            count: queueItems.length,
            sample: queueItems,
        },
        manager_log: managerLog,
    };

    await writeJsonEnsured(PATHS.feedFile, feed);
    console.log(`📡 Feed atualizado em ${path.relative(process.cwd(), PATHS.feedFile)}`);
}

main().catch((error) => {
    console.error(`❌ Falha ao gerar feed: ${error.message}`);
    process.exit(1);
});
