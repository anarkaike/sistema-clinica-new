#!/usr/bin/env node

import path from 'node:path';
import {
    PATHS,
    loadHeartsFromManifest,
    loadWindows,
    readJson,
    loadManagerLog,
    loadQueueItems,
    statusBadge,
    summarizeHearts,
    writeFileEnsured,
    ensureDir,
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

    const summary = summarizeHearts(hearts);
    const timestamp = new Date().toISOString();
    const story = renderStory({ hearts, windows, presence, autoMode, managerLog, queueItems, summary, timestamp });

    await ensureDir(PATHS.journalDir);
    const fileName = `story-${timestamp.replace(/[:.]/g, '-')}.md`;
    const fullPath = path.join(PATHS.journalDir, fileName);
    await writeFileEnsured(fullPath, story);
    console.log(`📝 Storytelling salvo em ${path.relative(process.cwd(), fullPath)}`);
}

function renderStory({ hearts, windows, presence, autoMode, managerLog, queueItems, summary, timestamp }) {
    const activeHearts = hearts.filter((heart) => /🟢|active|ativo/i.test(heart.status || ''));
    const suspendedHearts = hearts.filter((heart) => /suspens|🔴/i.test(heart.status || ''));
    const presenceLine = presence
        ? `${presence.current_identity || 'N/A'} em ${presence.ide || 'n/a'} (${presence.status || 'n/a'})`
        : 'Sem presença ativa';
    const autoModeLine = autoMode
        ? `${autoMode.status || 'unknown'} (scope: ${autoMode.scope || 'n/a'}, until: ${autoMode.until || 'n/a'})`
        : 'Desativado';

    const heartHighlights = activeHearts
        .slice(0, 3)
        .map((heart) => `- ${heart.id}: ${heart.persona} ↔ ${heart.window} (${statusBadge(heart.status)})`)
        .join('\n') || '- Nenhum coração ativo no momento.';

    const alerts = [];
    if (suspendedHearts.length) {
        alerts.push(`- Corações suspensos: ${suspendedHearts.map((h) => h.id).join(', ')}`);
    }
    if (queueItems.length > 3) {
        alerts.push(`- Queue com ${queueItems.length} itens → revisar backlog.`);
    }
    if (!alerts.length) {
        alerts.push('- Nenhum alerta crítico registrado.');
    }

    const managerSection = managerLog.length ? managerLog.map((line) => `- ${line}`).join('\n') : '- Sem trocas registradas';
    const queueSection = queueItems.length ? queueItems.map((item) => `- ${item}`).join('\n') : '- Inbox vazia';

    const windowsSection = windows.length
        ? windows
            .map((entry) => {
                const persona = entry.active?.persona || 'vazio';
                const status = entry.active?.status || 'idle';
                return `- ${entry.windowId}: ${persona} (${status})`;
            })
            .join('\n')
        : '- Nenhuma janela monitorada.';

    return `# Batimento Diário — ${timestamp}

## Resumo rápido
- Corações ativos: ${summary.active}/${summary.total}
- Presence atual: ${presenceLine}
- Auto-mode: ${autoModeLine}

## Destaques dos Corações
${heartHighlights}

## Janelas/Workers
${windowsSection}

## Queue e Persona-manager
**Queue (top 10)**
${queueSection}

**Eventos recentes**
${managerSection}

## Alertas / Recomendações
${alerts.join('\n')}
`;
}

main().catch((error) => {
    console.error(`❌ Falha ao gerar storytelling: ${error.message}`);
    process.exit(1);
});
