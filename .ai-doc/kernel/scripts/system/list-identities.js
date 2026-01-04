import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '../../../../');
const IDENTITIES_FILE = path.join(ROOT_DIR, '.ai-doc/data/identity/identities.json');
const PRESENCE_FILE = path.join(ROOT_DIR, '.ai-doc/data/live-state/presence.json');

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
        } else {
            console.log('ℹ️  No identities registered in database.');
        }
    } catch (e) {
        console.error(`❌ Error reading identities database: ${e.message}`);
    }
} else {
    console.log('❌ Identities database not found.');
}
