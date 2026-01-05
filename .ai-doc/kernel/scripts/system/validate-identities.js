import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = process.cwd();
const IDENTITIES_DB = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');
const WINDOWS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/windows');
const DOC_IDENTIFICATIONS_DIR = path.join(
    PROJECT_ROOT,
    '.ai-doc/docs/10--tasks/11--coffe-break/identifications'
);
const LEGACY_IDENTIFICATIONS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identifications');

const COLORS = {
    red: str => `\u001b[31m${str}\u001b[0m`,
    green: str => `\u001b[32m${str}\u001b[0m`,
    yellow: str => `\u001b[33m${str}\u001b[0m`,
    cyan: str => `\u001b[36m${str}\u001b[0m`
};

function safeReadJson(filePath) {
    if (!existsSync(filePath)) return null;
    try {
        return JSON.parse(readFileSync(filePath, 'utf-8'));
    } catch {
        return null;
    }
}

function validateIdentityDbEntry(entry) {
    const errors = [];
    if (!entry || typeof entry !== 'object') {
        return ['Entrada inválida (não é objeto).'];
    }
    if (!entry.persona) errors.push('Campo obrigatório ausente: persona');
    if (!entry.dev) errors.push('Campo obrigatório ausente: dev');
    if (!entry.theme) errors.push('Campo obrigatório ausente: theme');
    if (!entry.registered_at) errors.push('Campo obrigatório ausente: registered_at');
    return errors;
}

function readWindowStates() {
    if (!existsSync(WINDOWS_DIR)) return {};
    const states = {};
    readdirSync(WINDOWS_DIR).forEach(entry => {
        if (!entry.endsWith('.json')) return;
        const filePath = path.join(WINDOWS_DIR, entry);
        const windowId = entry.replace(/\.json$/, '');
        const content = safeReadJson(filePath);
        if (content) {
            states[windowId] = content;
        }
    });
    return states;
}

function validateWindowBackrefs(active, windows) {
    const report = [];
    Object.entries(windows).forEach(([windowId, state]) => {
        const persona = state?.active_session?.persona;
        if (!persona) return;
        const personaEntry = active.find(entry => entry.persona === persona);
        if (!personaEntry) {
            report.push({
                persona: persona,
                errors: [`Janela ${windowId} aponta para persona inexistente.`]
            });
            return;
        }
        const personaState = personaEntry.state || {};
        if (personaState.window_id !== windowId || personaState.status !== 'locked') {
            report.push({
                persona: personaEntry.persona,
                errors: [
                    `Janela ${windowId} declara sessão ativa, mas identities.json não está marcado como locked/window_id=${windowId}.`
                ]
            });
        }
    });
    return report;
}

function resolveIdentificationsDir() {
    if (existsSync(DOC_IDENTIFICATIONS_DIR)) {
        return DOC_IDENTIFICATIONS_DIR;
    }
    if (existsSync(LEGACY_IDENTIFICATIONS_DIR)) {
        return LEGACY_IDENTIFICATIONS_DIR;
    }
    return null;
}

function main() {
    const IDENTIFICATIONS_DIR = resolveIdentificationsDir();

    if (!existsSync(IDENTITIES_DB)) {
        console.log(COLORS.red('⚠️  Base de identidades não encontrada.'));
        console.log(COLORS.yellow(`Esperado: ${IDENTITIES_DB}`));
        process.exitCode = 1;
        return;
    }

    const db = safeReadJson(IDENTITIES_DB);
    if (!db) {
        console.log(COLORS.red('⚠️  Não foi possível ler o JSON de identidades.'));
        console.log(COLORS.yellow(`Verifique o arquivo: ${IDENTITIES_DB}`));
        process.exitCode = 1;
        return;
    }

    const active = Array.isArray(db.active) ? db.active : [];
    if (active.length === 0) {
        console.log(COLORS.red('⚠️  Nenhuma identidade ativa registrada em .ai-doc/data/identity/identities.json.'));
        process.exitCode = 1;
        return;
    }

    const windows = readWindowStates();

    const report = [];
    active.forEach(entry => {
        const errors = validateIdentityDbEntry(entry);
        const state = entry.state || {};
        if (!state.status) {
            errors.push('Campo obrigatório ausente em state: status');
        } else if (!['idle', 'locked'].includes(state.status)) {
            errors.push(`state.status inválido: ${state.status}`);
        }

        if (state.status === 'locked') {
            if (!state.window_id) errors.push('state.window_id ausente para status locked');
            if (!state.session_id) errors.push('state.session_id ausente para status locked');
            if (!state.assigned_at) errors.push('state.assigned_at ausente para status locked');
            if (state.window_id) {
                const windowState = windows[state.window_id];
                if (!windowState) {
                    errors.push(`Janela ${state.window_id} não possui arquivo em live-state/windows.`);
                } else if (windowState.active_session?.persona !== entry.persona) {
                    errors.push(
                        `Janela ${state.window_id} não está ativa com ${entry.persona} (active_session atual: ${windowState.active_session?.persona ?? 'nenhum'}).`
                    );
                }
            }
        }

        if (state.status === 'idle') {
            if (state.window_id) errors.push('state.window_id deve ser null quando status=idle');
            if (state.session_id) errors.push('state.session_id deve ser null quando status=idle');
        }

        if (errors.length > 0) {
            report.push({ persona: entry.persona || 'UNKNOWN', errors });
        }
    });

    const presence = safeReadJson(PRESENCE_FILE);
    if (presence?.current_identity) {
        const known = active.some(e => e.persona === presence.current_identity);
        if (!known) {
            report.push({
                persona: presence.current_identity,
                errors: ['current_identity não existe na lista active do identities.json']
            });
        }
    }

    active.forEach(entry => {
        if (!entry.persona) return;
        if (!IDENTIFICATIONS_DIR) {
            report.push({
                persona: entry.persona,
                errors: ['Diretório oficial de identifications não encontrado.']
            });
            return;
        }
        const expected = path.join(IDENTIFICATIONS_DIR, `${entry.persona}.md`);
        if (!existsSync(expected)) {
            report.push({ persona: entry.persona, errors: [`Arquivo de identificação ausente: ${expected}`] });
        }
    });

    const windowReports = validateWindowBackrefs(active, windows);
    if (windowReports.length > 0) {
        report.push(...windowReports);
    }

    if (report.length === 0) {
        console.log(COLORS.green('✅ Identidades válidas (data-first) e consistentes com presence.json.'));
        process.exitCode = 0;
        return;
    }

    console.log(COLORS.yellow('⚠️  Algumas identidades precisam de atenção:\n'));
    report.forEach(entry => {
        console.log(COLORS.cyan(`• ${entry.persona}`));
        entry.errors.forEach(err => console.log(`  - ${err}`));
        console.log('');
    });

    console.log(COLORS.red('❌ Ajuste as identidades acima para manter o painel “Conselho de Personas” consistente.'));
    process.exitCode = 1;
}

main();
