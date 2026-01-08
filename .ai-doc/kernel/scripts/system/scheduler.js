#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import schedulerUtils from '../_core/utils/scheduler.cjs';

const PROJECT_ROOT = process.cwd();
const { resolveQueuePaths, readSystemConfig } = schedulerUtils;
const SELF_AUDIT_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/self-audit');
const IDENTITIES_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');
const queuePaths = resolveQueuePaths(PROJECT_ROOT);

main();

function main() {
    const args = parseArgs(process.argv.slice(2));
    const config = loadConfig();
    const schedulerCfg = config.scheduler;

    if (!schedulerCfg) {
        console.error('Config scheduler não encontrada em system-config.json');
        process.exit(1);
    }

    const queueDir = queuePaths.queueDir;
    ensureDir(queueDir);

    const reports = [];

    const selfAuditReport = checkSelfAuditRecency(schedulerCfg.hypotheses?.self_audit_recency_hours || 24);
    if (selfAuditReport) {
        enqueue(queueDir, 'scheduler-self-audit', 'Reativar self-audit diário', buildSelfAuditBody(selfAuditReport), args.force);
        reports.push(selfAuditReport.message);
    }

    const personaReports = checkPersonaLocks(schedulerCfg.hypotheses?.persona_lock_hours || 8);
    personaReports.forEach((report, index) => {
        enqueue(
            queueDir,
            `scheduler-persona-${report.persona.toLowerCase()}`,
            `Liberar/rotacionar persona ${report.persona}`,
            buildPersonaBody(report),
            args.force,
            index,
        );
        reports.push(report.message);
    });

    // Auto-unlock personas detectadas (stale locks) – Nova lógica 2026-01-07
    if (personaReports.length) {
        try {
            const identities = JSON.parse(fs.readFileSync(IDENTITIES_FILE, 'utf-8'));
            const nowIso = new Date().toISOString();
            let changed = false;
            personaReports.forEach((rep) => {
                const entry = identities.active?.find((e) => e.persona === rep.persona);
                if (entry && entry.state?.status === 'locked') {
                    entry.state = {
                        status: 'idle',
                        window_id: null,
                        session_id: null,
                        assigned_at: null,
                        last_seen: nowIso,
                        last_session: entry.state.session_id
                            ? { window_id: entry.state.window_id, session_id: entry.state.session_id, released_at: nowIso }
                            : entry.state.last_session || null,
                    };
                    changed = true;
                    console.log(`🔓 Persona ${rep.persona} desbloqueada automaticamente.`);
                }
            });
            if (changed) {
                fs.writeFileSync(IDENTITIES_FILE, `${JSON.stringify(identities, null, 2)}\n`);
            }
        } catch (err) {
            console.warn(`⚠️ Falha ao auto-unlock personas: ${err.message}`);
        }
    }

    if (!reports.length) {
        console.log('✅ Scheduler: nenhuma hipótese gerou ação.');
        return;
    }

    console.log('📬 Scheduler registrou hipóteses:');
    reports.forEach((line) => console.log(`- ${line}`));
}

function parseArgs(argv) {
    const opts = { force: false };
    argv.forEach((arg) => {
        if (arg === '--force') {
            opts.force = true;
        }
    });
    return opts;
}

function loadConfig() {
    const config = readSystemConfig(PROJECT_ROOT);
    if (!Object.keys(config).length) {
        throw new Error('system-config.json não encontrado.');
    }
    return config;
}

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function checkSelfAuditRecency(thresholdHours) {
    const lastFile = findLatestFile(SELF_AUDIT_DIR);
    if (!lastFile) {
        return {
            message: `Nenhum self-audit encontrado (threshold ${thresholdHours}h).`,
            reason: 'Nenhum registro encontrado',
        };
    }
    const lastMtime = fs.statSync(lastFile).mtime;
    const diffHours = (Date.now() - lastMtime.getTime()) / (1000 * 60 * 60);
    if (diffHours > thresholdHours) {
        return {
            message: `Último self-audit com ${diffHours.toFixed(1)}h (limite ${thresholdHours}h).`,
            reason: `Último self-audit executado em ${lastMtime.toISOString()}`,
            lastFile,
            diffHours,
        };
    }
    return null;
}

function findLatestFile(dir) {
    if (!fs.existsSync(dir)) return null;
    const entries = [];
    walk(dir, (filePath) => entries.push(filePath));
    if (!entries.length) return null;
    return entries.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
}

function walk(dir, callback) {
    if (!fs.existsSync(dir)) return;
    fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walk(full, callback);
        } else {
            callback(full);
        }
    });
}

function checkPersonaLocks(thresholdHours) {
    if (!fs.existsSync(IDENTITIES_FILE)) return [];
    const identities = JSON.parse(fs.readFileSync(IDENTITIES_FILE, 'utf-8'));
    const now = Date.now();
    return (identities.active || [])
        .filter((entry) => entry.state?.status === 'locked')
        .map((entry) => {
            const lastSeen = entry.state.last_seen ? Date.parse(entry.state.last_seen) : null;
            return {
                persona: entry.persona,
                window: entry.state.window_id || '-',
                lastSeen,
                hours: lastSeen ? (now - lastSeen) / (1000 * 60 * 60) : null,
            };
        })
        .filter((item) => item.hours !== null && item.hours > thresholdHours)
        .map((item) => ({
            ...item,
            message: `Persona ${item.persona} está ativa há ${item.hours.toFixed(1)}h (limite ${thresholdHours}h).`,
        }));
}

function enqueue(queueDir, slug, title, body, force = false, suffix = 0) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const extra = suffix ? `-${suffix}` : '';
    const fileName = `${timestamp}--AUTO--${slug}${extra}.md`;
    const filePath = path.join(queueDir, fileName);

    if (fs.existsSync(filePath) && !force) {
        console.log(`ℹ️  Item ${fileName} já existe, pulando.`);
        return;
    }

    const content = [
        '---',
        'type: queue-inbox',
        'source: ai:scheduler',
        `created_at: ${new Date().toISOString()}`,
        `slug: ${slug}`,
        '---',
        '',
        `# ${title}`,
        '',
        body.trim(),
        '',
    ].join('\n');

    fs.writeFileSync(filePath, content, 'utf-8');
}

function buildSelfAuditBody(report) {
    return [
        '- Hipótese: Self-audit desatualizado.',
        `- Detalhe: ${report.reason || 'Sem detalhes'}`,
        '- Ação sugerida: `npm run ai:self-audit -- --force`',
    ].join('\n');
}

function buildPersonaBody(report) {
    return [
        `- Hipótese: Persona ${report.persona} está travada há ${report.hours?.toFixed(1)}h.`,
        `- Janela: ${report.window}`,
        '- Ação sugerida: `npm run ai:sessions -- unlock --window-id ' + report.window + '` ou reatribuir persona.`',
    ].join('\n');
}
