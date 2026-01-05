const fs = require('fs');
const path = require('path');

function safeReadJson(filePath) {
    if (!fs.existsSync(filePath)) {
        return null;
    }

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(content);
    } catch (error) {
        console.error(`⚠️  Não foi possível ler JSON em ${filePath}:`, error.message);
        return null;
    }
}

function formatDateBR(date) {
    try {
        return date.toLocaleDateString('pt-BR');
    } catch (error) {
        return 'N/D';
    }
}

function formatTimeBR(date) {
    try {
        const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        return time.replace(':', 'h');
    } catch (error) {
        return '00h00';
    }
}

function getTimezone() {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch (error) {
        return 'UTC';
    }
}

function getResponseContext({ rootDir }) {
    const now = new Date();
    const presencePath = path.join(rootDir, '.ai-doc', 'data', 'live-state', 'presence.json');
    const manifestPath = path.join(rootDir, '.ai-doc', 'ai-package.json');

    const presence = safeReadJson(presencePath) || {};
    const manifest = safeReadJson(manifestPath) || {};

    const timezone = getTimezone();

    return {
        KERNEL_VERSION: manifest.system_version || process.env.AI_KERNEL_VERSION || 'N/D',
        PROJECT_HEALTH: process.env.AI_PROJECT_HEALTH || 'Desconhecido',
        ENVIRONMENT: process.env.AI_ENVIRONMENT || 'Trae Workspace',
        IDE_NAME: process.env.AI_IDE || 'Windsurf',
        CONTEXT_SOURCES: process.env.AI_CONTEXT_SOURCES || 'N/D',
        GLOBAL_CONTEXT: process.env.AI_GLOBAL_CONTEXT || 'Sem contexto global',
        DOC_SYNC_STATUS: process.env.AI_DOC_SYNC_STATUS || 'N/D',
        FOLLOWUP_FLAG: process.env.AI_FOLLOWUP_FLAG || 'Não',
        CHAT_SITUATION: process.env.AI_CHAT_SITUATION || 'Sem contexto',
        DATE_BR: formatDateBR(now),
        TIME_BR: formatTimeBR(now),
        TIMEZONE: timezone,
        ACTIVE_PERSONA: presence.current_identity || process.env.AI_PERSONA || 'AI-Agent',
        DEV_NAME: presence.current_dev || process.env.AI_DEV_NAME || 'Desconhecido',
        AUTO_EVOLUTION_STATUS: process.env.AI_AUTO_EVOLUTION_STATUS || 'Enabled',
        AI_AGENT_NAME: process.env.AI_AGENT_NAME || (presence.current_identity || 'AI-Agent'),
    };
}

module.exports = { getResponseContext };
