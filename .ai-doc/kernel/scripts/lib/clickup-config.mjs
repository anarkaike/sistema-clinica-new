import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..', '..', '..');
const AI_DOC_ROOT = path.join(PROJECT_ROOT, '.ai-doc');
const CONFIG_FILE = path.join(AI_DOC_ROOT, 'kernel', 'scripts', 'system', 'clickup-sync.config.json');

export function getProjectRoot() {
    return PROJECT_ROOT;
}

export function getClickupToken() {
    return process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN || null;
}

export function loadClickupConfig() {
    try {
        if (!fs.existsSync(CONFIG_FILE)) {
            return {};
        }
        const raw = fs.readFileSync(CONFIG_FILE, 'utf-8');
        return JSON.parse(raw);
    } catch (error) {
        console.warn(`⚠️ Não foi possível ler ${path.relative(PROJECT_ROOT, CONFIG_FILE)}: ${error.message}`);
        return {};
    }
}

export function saveClickupConfig(nextConfig) {
    try {
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(nextConfig, null, 4));
        console.log(`📝 Config ClickUp atualizada em ${path.relative(PROJECT_ROOT, CONFIG_FILE)}`);
    } catch (error) {
        console.warn(`⚠️ Falha ao persistir config ClickUp: ${error.message}`);
    }
}

async function fetchJson(url, token) {
    const response = await fetch(url, {
        headers: {
            Authorization: token,
        },
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Falha ao consultar ClickUp (${response.status}) → ${text}`);
    }
    return response.json();
}

function pickListId(lists = []) {
    if (!Array.isArray(lists) || !lists.length) {
        return null;
    }
    const insightMatch = lists.find((list) => /insight/i.test(list.name || ''));
    return (insightMatch || lists[0])?.id ?? null;
}

async function resolveListFromFolder(folderId, token) {
    if (!folderId) {
        return null;
    }
    try {
        const response = await fetchJson(`https://api.clickup.com/api/v2/folder/${folderId}/list`, token);
        return pickListId(response.lists);
    } catch (error) {
        console.warn(`⚠️ Falha ao consultar listas do folder ${folderId}: ${error.message}`);
        return null;
    }
}

async function resolveListFromSpace(spaceId, token) {
    if (!spaceId) {
        return null;
    }
    try {
        const response = await fetchJson(`https://api.clickup.com/api/v2/space/${spaceId}/list`, token);
        return pickListId(response.lists);
    } catch (error) {
        console.warn(`⚠️ Falha ao consultar listas do space ${spaceId}: ${error.message}`);
        return null;
    }
}

export async function resolveListId({ token = getClickupToken(), preferEnv = true } = {}) {
    if (!token) {
        throw new Error('Defina CLICKUP_API_TOKEN ou CLICKUP_TOKEN para sincronizar com ClickUp.');
    }
    if (preferEnv && process.env.CLICKUP_LIST_INSIGHTS) {
        return process.env.CLICKUP_LIST_INSIGHTS;
    }

    const config = loadClickupConfig();
    if (config.listId) {
        return config.listId;
    }

    const viaFolder = await resolveListFromFolder(config.folderId, token);
    const viaSpace = viaFolder || (await resolveListFromSpace(config.spaceId, token));
    const listId = viaFolder || viaSpace;

    if (listId) {
        if (config.listId !== listId) {
            saveClickupConfig({ ...config, listId });
        }
        return listId;
    }

    throw new Error('Não foi possível resolver automaticamente o ID da lista ClickUp. Configure CLICKUP_LIST_INSIGHTS ou clickup-sync.config.json.');
}
