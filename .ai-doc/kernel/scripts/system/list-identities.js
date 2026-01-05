import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '../../../../');
const IDENTITIES_FILE = path.join(ROOT_DIR, '.ai-doc/data/identity/identities.json');
const PRESENCE_FILE = path.join(ROOT_DIR, '.ai-doc/data/live-state/presence.json');
const NEW_IDENTIFICATIONS_DIR = path.join(
    ROOT_DIR,
    '.ai-doc/data/identity/identifications'
);
const LEGACY_IDENTIFICATIONS_DIR = path.join(
    ROOT_DIR,
    '.ai-doc/docs/10--tasks/11--coffe-break/identifications'
);

function resolveIdentificationsDir() {
    if (fs.existsSync(NEW_IDENTIFICATIONS_DIR)) return NEW_IDENTIFICATIONS_DIR;
    if (fs.existsSync(LEGACY_IDENTIFICATIONS_DIR)) return LEGACY_IDENTIFICATIONS_DIR;
    return null;
}

function readIdentification(persona) {
    const identificationsDir = resolveIdentificationsDir();
    if (!identificationsDir) return {};
    const filePath = path.join(identificationsDir, `${persona}.md`);
    if (!fs.existsSync(filePath)) return {};
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const details = {};
        const regex = /^-\s+\*\*(.+?):\*\*\s*(.+)$/gm;
        let match;
        while ((match = regex.exec(content)) !== null) {
            const key = match[1].trim().toLowerCase();
            details[key] = match[2].trim();
        }
        return {
            dev: details['dev'],
            mood: details['mood'],
            theme: details['tema'],
        };
    } catch (error) {
        return {};
    }
}

function formatStatus(entry, currentIdentity) {
    if (entry.persona === currentIdentity) return '🟢 Em sessão';
    return entry.state?.status === 'locked' ? '🟡 Reservada' : '⚪ Disponível';
}

function printPersonaPanel(entries, currentIdentity) {
    console.log('\n🧠 Conselho de Personas (copiar/colar no greeting):\n');
    entries.forEach(entry => {
        const info = readIdentification(entry.persona);
        const theme = info.theme || entry.theme || 'Tema não definido';
        const mood = info.mood || 'Mood não registrado';
        const dev = info.dev || entry.dev || 'n/d';
        const statusLabel = formatStatus(entry, currentIdentity);
        console.log(
            `- **${entry.persona}** · Tema: ${theme} · Mood: ${mood} · Dev: ${dev} · Status: ${statusLabel}`
        );
    });
    console.log('');
}

console.log('🆔 Identity System Check:\n');

// 1. Check Active Presence
let currentIdentity = null;
if (fs.existsSync(PRESENCE_FILE)) {
    try {
        const presence = JSON.parse(fs.readFileSync(PRESENCE_FILE, 'utf8'));
        currentIdentity = presence.current_identity;
        console.log(`🟢 Current Active Session: ${currentIdentity} (Dev: ${presence.current_dev})`);
        console.log(`   Started: ${presence.session_started_at}\n`);
    } catch (e) {
        console.log('⚠️  Could not read presence file.');
    }
} else {
    console.log('⚪ No active session detected.\n');
}

// 2. List Registered Identities
if (fs.existsSync(IDENTITIES_FILE)) {
    try {
        const data = JSON.parse(fs.readFileSync(IDENTITIES_FILE, 'utf8'));

        if (data.active && data.active.length > 0) {
            console.log('📋 Registered Identities:');
            console.table(data.active.map(id => ({
                Persona: id.persona,
                Theme: id.theme,
                Status: (id.persona === currentIdentity) ? '🟢 ACTIVE' : '⚪ Idle'
            })));
            printPersonaPanel(data.active, currentIdentity);
        } else {
            console.log('ℹ️  No identities registered in database.');
        }
    } catch (e) {
        console.error(`❌ Error reading identities database: ${e.message}`);
    }
} else {
    console.log('❌ Identities database not found.');
}
