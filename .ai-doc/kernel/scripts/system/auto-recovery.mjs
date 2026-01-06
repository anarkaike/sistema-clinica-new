#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../../');

const IDENTITIES_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');
const WINDOWS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/windows');
const RELEASE_SCRIPT = path.join(PROJECT_ROOT, '.ai-doc/kernel/scripts/system/release-persona.js');
const FORMATTER_SCRIPT = path.join(PROJECT_ROOT, '.ai-doc/kernel/scripts/responses/format.cjs');
const DASHBOARD_SCRIPT = path.join(PROJECT_ROOT, '.ai-doc/kernel/scripts/system/orchestration-dashboard-update.mjs');

async function main() {
    console.log('🛠️  Iniciando auto-recovery do kernel...');
    const identities = readJson(IDENTITIES_FILE)?.active ?? [];
    const windows = readWindows();

    const issues = detectIssues(identities, windows);
    if (issues.length === 0) {
        console.log('✅ Nenhuma divergência encontrada entre windows e identities.');
    } else {
        console.log(`⚠️  Encontradas ${issues.length} divergências. Aplicando correções...`);
        await fixIssues(issues);
    }

    runOrThrow('npm', ['run', 'ai:validate-identities'], {
        cwd: PROJECT_ROOT,
        label: 'Validando identidades',
    });

    runOrThrow(
        'node',
        [FORMATTER_SCRIPT, '--template', 'default', '--dry-run', '--set', 'SUMMARY_GOAL=Auto recovery validation'],
        { cwd: PROJECT_ROOT, label: 'Validando formatter' },
    );

    runOrThrow(
        'node',
        [DASHBOARD_SCRIPT, '--reason=auto-recovery'],
        { cwd: PROJECT_ROOT, label: 'Atualizando dashboard/telemetria' },
    );

    console.log('✅ Auto-recovery concluído com sucesso.');
}

function readJson(filePath) {
    if (!fs.existsSync(filePath)) return null;
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
        console.error(`⚠️  Falha ao ler ${filePath}: ${error.message}`);
        return null;
    }
}

function readWindows() {
    if (!fs.existsSync(WINDOWS_DIR)) return {};
    const payload = {};
    fs.readdirSync(WINDOWS_DIR)
        .filter((entry) => entry.endsWith('.json'))
        .forEach((entry) => {
            const windowId = entry.replace(/\.json$/, '');
            payload[windowId] = readJson(path.join(WINDOWS_DIR, entry));
        });
    return payload;
}

function detectIssues(identities, windows) {
    const issues = [];

    Object.entries(windows).forEach(([windowId, data]) => {
        const persona = data?.active_session?.persona;
        if (!persona) return;
        const identity = identities.find((entry) => entry.persona === persona);
        if (!identity) {
            issues.push({ type: 'windowOrphan', windowId, persona });
            return;
        }
        const state = identity.state || {};
        if (state.window_id !== windowId || state.status !== 'locked') {
            issues.push({ type: 'windowMismatch', windowId, persona });
        }
    });

    identities.forEach((identity) => {
        const state = identity.state || {};
        if (state.status !== 'locked') return;
        const windowState = windows[state.window_id];
        if (!windowState || windowState?.active_session?.persona !== identity.persona) {
            issues.push({ type: 'identityMismatch', windowId: state.window_id, persona: identity.persona });
        }
    });

    const unique = new Map();
    issues.forEach((issue) => {
        const key = `${issue.type}-${issue.windowId ?? 'none'}-${issue.persona ?? 'none'}`;
        unique.set(key, issue);
    });
    return Array.from(unique.values());
}

async function fixIssues(issues) {
    for (const issue of issues) {
        switch (issue.type) {
            case 'windowOrphan':
            case 'windowMismatch':
                release({ windowId: issue.windowId, persona: issue.persona });
                break;
            case 'identityMismatch':
                if (issue.persona) {
                    release({ persona: issue.persona });
                } else if (issue.windowId) {
                    release({ windowId: issue.windowId });
                }
                break;
            default:
                console.log(`ℹ️  Sem handler explícito para ${issue.type}; ignorando.`);
        }
    }
}

function release({ windowId, persona }) {
    const args = [];
    if (windowId) args.push('--window', windowId);
    if (persona) args.push('--persona', persona);
    console.log(`🔓 Liberando persona (${persona ?? 'n/a'}) / janela (${windowId ?? 'n/a'})...`);
    runOrThrow('node', [RELEASE_SCRIPT, ...args], { cwd: PROJECT_ROOT, label: 'release-persona' });
}

function runOrThrow(command, args, { cwd, label }) {
    const result = spawnSync(command, args, {
        cwd,
        stdio: 'inherit',
        env: process.env,
        shell: false,
    });
    if (result.status !== 0) {
        console.error(`❌ Falha ao executar ${label ?? command}.`);
        process.exit(result.status ?? 1);
    }
}

await main().catch((error) => {
    console.error(`❌ Auto-recovery falhou: ${error.message}`);
    process.exit(1);
});
