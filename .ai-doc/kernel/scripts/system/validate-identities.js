import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = process.cwd();
const IDENTITIES_DB = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');
const IDENTIFICATIONS_DIR = path.join(PROJECT_ROOT, '.ai-doc/docs/10--tasks/11--coffe-break/identifications');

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

function main() {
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

    const report = [];
    active.forEach(entry => {
        const errors = validateIdentityDbEntry(entry);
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
        const expected = path.join(IDENTIFICATIONS_DIR, `${entry.persona}.md`);
        if (existsSync(IDENTIFICATIONS_DIR) && !existsSync(expected)) {
            report.push({ persona: entry.persona, errors: [`Arquivo de identificação ausente: ${expected}`] });
        }
    });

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
