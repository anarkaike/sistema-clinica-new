#!/usr/bin/env node

/**
 * Sincroniza tasks locais (.ai-doc/data/tasks) com a lista de Sprint no ClickUp.
 *
 * Fluxo:
 * 1. Inventariar tasks locais (SSoT) e identificar quais precisam ser criadas/atualizadas.
 * 2. Consultar tasks da lista alvo no ClickUp.
 * 3. Criar tasks ausentes (sem clickup_id) e atualizar descrições das existentes.
 * 4. Registrar snapshot em `.ai-doc/data/clickup/tasks.json`.
 * 5. Gerar resumo no console e no `memory-log`.
 *
 * Requisitos:
 * - `CLICKUP_API_TOKEN` ou `CLICKUP_TOKEN` com permissão para a lista.
 * - `CLICKUP_LIST_ID` ou campo `listId` em `.ai-doc/kernel/scripts/system/clickup-sync.config.json`.
 */

import fs from 'fs';
import path from 'path';
import process from 'process';
import matter from 'gray-matter';
import { logAutoConscious } from './auto-conscious.js';

const root = process.cwd();
const tasksDir = path.join(root, '.ai-doc/data/tasks');
const cachePath = path.join(root, '.ai-doc/data/clickup/tasks.json');
const memoryLog = path.join(root, '.ai-doc/data/memory/memory-log.md');
const projectStatePath = path.join(root, '.ai-doc/data/memory/project-state.json');
const configPath = path.join(root, '.ai-doc/kernel/scripts/system/clickup-sync.config.json');

const TOKEN = process.env.CLICKUP_API_TOKEN || process.env.CLICKUP_TOKEN;
const SPACE_ID = process.env.CLICKUP_SPACE_ID || readConfigField('spaceId');
const DEFAULT_FOLDER_ID = process.env.CLICKUP_FOLDER_ID || readConfigField('folderId');
const DEFAULT_LIST_ID = process.env.CLICKUP_LIST_ID || readConfigField('listId');
const remoteSyncEnabled = Boolean(TOKEN && SPACE_ID);
const EXPECTED_RESPONSE_CODES = new Set([400]);
const identity = process.env.AI_IDENTITY || 'AI-ORIONZEN';
const developer = process.env.AI_DEVELOPER || 'Junio Vitorino';
const STATUS_MAP = buildStatusMap();

main().catch((error) => {
    console.error(`❌ Erro no clickup-sync: ${error.message}`);
    process.exit(1);
});

async function main() {
    const projectState = loadProjectState();
    const activeSprintName = determineActiveSprintName(projectState);
    const listsCache = remoteSyncEnabled ? await fetchSpaceLists(SPACE_ID) : [];

    const localTasks = loadLocalTasks(activeSprintName);
    const remoteDetailsCache = await hydrateRemoteDetails(localTasks);
    const tasksBySprint = groupBy(localTasks, (task) => task.targetSprint);
    const localSummary = buildLocalSummary(tasksBySprint);

    const operations = {
        created: [],
        updated: [],
        moved: [],
        skipped: [],
    };

    const snapshots = [];
    logAutoConscious({
        identity,
        developer,
        command: 'ai:clickup-sync',
        phase: 'start',
        mood: remoteSyncEnabled ? '📡 sincronizando' : '📝 inventário local',
        focus: 'MCP ↔ ClickUp',
        signals: [
            `Listas detectadas: ${Array.from(tasksBySprint.keys()).join(', ') || 'nenhuma'}`,
            remoteSyncEnabled ? 'ClickUp disponível' : 'ClickUp indisponível (modo local-only)',
        ],
        nextSteps: remoteSyncEnabled ? 'Inventariar tasks e alinhar listas remotas' : 'Gerar snapshot local e aguardar ClickUp',
    });

    if (!remoteSyncEnabled) {
        const localSignals = localSummary.length
            ? localSummary.slice(0, 5).map((summary) => `${summary.sprint}: ${summary.total} tasks (${summary.withoutClickup} sem ID)`)
            : ['Nenhuma task encontrada'];

        logAutoConscious({
            identity,
            developer,
            command: 'ai:clickup-sync',
            phase: 'mid',
            mood: '📁 local-only',
            focus: 'Inventário Local',
            signals: localSignals,
            nextSteps: 'Liberar ClickUp/token para sincronização remota',
        });

        await writeCache({
            remoteSnapshots: [],
            localSummary,
            mode: 'local-only',
        });
        appendMemoryLog({
            operations,
            remoteSnapshots: [],
            localSummary,
            mode: 'local-only',
        });
        printSummary({
            operations,
            remoteSnapshots: [],
            localSummary,
            mode: 'local-only',
        });
        logAutoConscious({
            identity,
            developer,
            command: 'ai:clickup-sync',
            phase: 'end',
            mood: '📄 aguardando ClickUp',
            focus: 'Inventário Local',
            signals: buildFinalSignals({
                operations,
                remoteSnapshots: [],
                localSummary,
                mode: 'local-only',
            }),
            nextSteps: 'Configurar token/lista ou executar upload manual',
        });
        return;
    }

    for (const [sprintName, tasks] of tasksBySprint.entries()) {
        const folderId = determineFolderIdForSprint(tasks, remoteDetailsCache, DEFAULT_FOLDER_ID);
        const listId =
            DEFAULT_LIST_ID ||
            (await ensureListExists({
                sprintName,
                listsCache,
                folderId,
            }));

        const remoteSnapshot = await fetchRemoteTasks(listId);
        snapshots.push({
            sprint: sprintName,
            ...remoteSnapshot,
        });

        const sprintSignals = [];

        for (const task of tasks) {
            if (!task.data.clickup_id) {
                const created = await createRemoteTask(task, listId);
                if (created?.id) {
                    operations.created.push(created.id);
                    task.data.clickup_id = created.id;
                    updateLocalTask(task);
                    sprintSignals.push(`Criada ${created.id}`);
                } else {
                    operations.skipped.push({
                        file: task.relativePath,
                        reason: 'Falha na criação (ver logs)',
                    });
                }
                continue;
            }

            const remoteDetails = remoteDetailsCache.get(task.data.clickup_id);
            if (!remoteDetails) {
                operations.skipped.push({
                    id: task.data.clickup_id,
                    reason: 'Task não encontrada via API',
                });
                continue;
            }

            if (remoteDetails.list?.id !== listId) {
                const moved = await moveTaskToList(task.data.clickup_id, listId);
                if (!moved) {
                    operations.skipped.push({
                        id: task.data.clickup_id,
                        reason: `Não foi possível mover para ${sprintName}`,
                    });
                    continue;
                }
                operations.moved.push(task.data.clickup_id);
                sprintSignals.push(`Movida ${task.data.clickup_id}`);
            }

            const updated = await updateRemoteTask(task);
            if (updated) {
                operations.updated.push(task.data.clickup_id);
                sprintSignals.push(`Atualizada ${task.data.clickup_id}`);
            } else {
                operations.skipped.push({
                    id: task.data.clickup_id,
                    reason: 'Falha ao atualizar (status HTTP 400/500)',
                });
            }
        }

        logAutoConscious({
            identity,
            developer,
            command: 'ai:clickup-sync',
            phase: 'mid',
            mood: '🗂️ alinhando listas',
            focus: `Sprint ${sprintName}`,
            signals: sprintSignals.length
                ? sprintSignals.slice(0, 5)
                : ['Nenhuma alteração aplicada nesta sprint'],
            nextSteps: 'Continuar com próximas sprints/listas',
        });
    }

    await writeCache({
        remoteSnapshots: snapshots,
        localSummary,
        mode: 'remote',
    });
    appendMemoryLog({
        operations,
        remoteSnapshots: snapshots,
        localSummary,
        mode: 'remote',
    });
    printSummary({
        operations,
        remoteSnapshots: snapshots,
        localSummary,
        mode: 'remote',
    });
    logAutoConscious({
        identity,
        developer,
        command: 'ai:clickup-sync',
        phase: operations.skipped.length ? 'alert' : 'end',
        mood: operations.skipped.length ? '⚠️ vigilante' : '✅ alinhado',
        focus: 'MCP ↔ ClickUp',
        signals: buildFinalSignals({
            operations,
            remoteSnapshots: snapshots,
            localSummary,
            mode: 'remote',
        }),
        nextSteps: operations.skipped.length
            ? 'Revisar itens ignorados/400 no ClickUp'
            : 'Seguir com próximos rituais',
    });
}

function readConfigField(field) {
    if (!fs.existsSync(configPath)) return null;
    try {
        const content = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        return content?.[field] ?? null;
    } catch {
        return null;
    }
}

function readConfigObject(field) {
    if (!fs.existsSync(configPath)) return null;
    try {
        const content = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        if (content?.[field] && typeof content[field] === 'object') {
            return content[field];
        }
    } catch {
        // ignore
    }
    return null;
}

function buildStatusMap() {
    const baseMap = {
        backlog: 'BACKLOG',
        todo: 'BACKLOG',
        'to do': 'BACKLOG',
        scoping: 'SCOPING',
        design: 'IN DESIGN',
        'in design': 'IN DESIGN',
        ready: 'READY FOR DEVELOPMENT',
        'ready for development': 'READY FOR DEVELOPMENT',
        ready_for_development: 'READY FOR DEVELOPMENT',
        pending: 'READY FOR DEVELOPMENT',
        in_progress: 'IN DEVELOPMENT',
        'in development': 'IN DEVELOPMENT',
        development: 'IN DEVELOPMENT',
        testing: 'TESTING',
        qa: 'TESTING',
        review: 'IN REVIEW',
        'in review': 'IN REVIEW',
        done: 'SHIPPED',
        completed: 'SHIPPED',
        shipped: 'SHIPPED',
        cancelled: 'CANCELLED',
    };

    const overrides = readConfigObject('statusMap');
    if (overrides) {
        Object.entries(overrides).forEach(([key, value]) => {
            if (typeof value === 'string' && value.trim()) {
                baseMap[key.toLowerCase()] = value;
            }
        });
    }

    return baseMap;
}

function loadLocalTasks(defaultSprint) {
    const tasks = [];

    function walk(currentDir) {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });
        for (const entry of entries) {
            if (entry.isDirectory()) {
                walk(path.join(currentDir, entry.name));
                continue;
            }
            if (!entry.name.endsWith('.md') || entry.name === 'README.md') continue;

            const absolutePath = path.join(currentDir, entry.name);
            const raw = fs.readFileSync(absolutePath, 'utf-8');
            const parsed = matter(raw);
            const relativePath = path.relative(tasksDir, absolutePath);
            const firstSegment = relativePath.split(path.sep)[0];
            if (firstSegment === 'done' || firstSegment === 'archive' || firstSegment === 'archived') {
                continue;
            }
            const targetSprint = inferSprintFromPath(relativePath, defaultSprint);

            tasks.push({
                file: entry.name,
                absolutePath,
                relativePath,
                targetSprint,
                data: parsed.data || {},
                body: parsed.content || '',
            });
        }
    }

    walk(tasksDir);
    return tasks;
}

async function fetchRemoteTasks(listId) {
    const url = `https://api.clickup.com/api/v2/list/${listId}/task?archived=false`;
    const response = await fetch(url, {
        headers: {
            Authorization: TOKEN,
        },
    });
    if (!response.ok) {
        throw new Error(`Falha ao listar tasks no ClickUp (status ${response.status})`);
    }
    const payload = await response.json();
    return {
        fetched_at: new Date().toISOString(),
        list_id: listId,
        tasks: (payload.tasks || []).map((task) => ({
            id: task.id,
            name: task.name,
            status: task.status?.status,
            assignees: task.assignees?.map((user) => user.username || user.email || user.id) ?? [],
            updated_at: task.date_updated ? new Date(Number(task.date_updated)).toISOString() : null,
        })),
    };
}

async function createRemoteTask(task, listId) {
    try {
        const payload = {
            name: task.data.title || extractTitle(task) || task.file,
            description: task.body || '(sem descrição)',
            tags: task.data.tags || [],
        };
        const mappedStatus = mapStatus(task.data.status);
        if (mappedStatus) {
            payload.status = mappedStatus;
        }
        const url = `https://api.clickup.com/api/v2/list/${listId}/task`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                Authorization: TOKEN,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            const detail = await readResponseDetail(response);
            if (isExpectedResponse(response)) {
                console.warn(
                    `⚠️ [esperado] Não foi possível criar task ${task.file} (status ${response.status}). ${detail}`
                );
                return {
                    success: false,
                    expected: true,
                    meta: buildSkipMeta({
                        ref: task.file,
                        status: response.status,
                        detail,
                        phase: 'create',
                    }),
                };
            }
            throw new Error(`Falha ao criar task ${task.file} no ClickUp (status ${response.status}): ${detail}`);
        }

        const data = await response.json();
        return {
            success: true,
            id: data.id,
        };
    } catch (error) {
        console.error(`Falha ao criar task ${task.file}: ${error.message}`);
        return null;
    }
}

async function updateRemoteTask(task) {
    const payload = {
        name: task.data.title || extractTitle(task) || task.file,
        description: task.body || '(sem descrição)',
    };
    const mappedStatus = mapStatus(task.data.status);
    if (mappedStatus) {
        payload.status = mappedStatus;
    }
    const url = `https://api.clickup.com/api/v2/task/${task.data.clickup_id}`;

    const response = await fetch(url, {
        method: 'PUT',
        headers: {
            Authorization: TOKEN,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const detail = await readResponseDetail(response);
        if (isExpectedResponse(response)) {
            console.warn(
                `⚠️ [esperado] Falha ao atualizar ${task.data.clickup_id} (status ${response.status}). ${detail}`
            );
            return {
                success: false,
                expected: true,
                meta: buildSkipMeta({
                    ref: task.data.clickup_id,
                    status: response.status,
                    detail,
                    phase: 'update',
                }),
            };
        }
        throw new Error(`Falha ao atualizar ${task.data.clickup_id} (status ${response.status}): ${detail}`);
    }

    return { success: true };
}

function updateLocalTask(task) {
    const updated = matter.stringify(task.body, task.data);
    fs.writeFileSync(task.absolutePath, updated, 'utf-8');
}

async function writeCache(payload) {
    const dir = path.dirname(cachePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    const normalized = {
        fetched_at: new Date().toISOString(),
        mode: payload.mode || 'remote',
        remoteSnapshots: payload.remoteSnapshots || payload.snapshots || [],
        localSummary: payload.localSummary || [],
    };
    fs.writeFileSync(cachePath, JSON.stringify(normalized, null, 2), 'utf-8');
}

function appendMemoryLog({ operations, remoteSnapshots, localSummary, mode }) {
    const totalRemote = (remoteSnapshots || []).reduce((acc, snap) => acc + (snap.tasks?.length ?? 0), 0);
    const lines = ['', `## ${new Date().toISOString()} — ClickUp Sync (${mode || 'remote'})`];
    if (remoteSnapshots?.length) {
        lines.push(`- Listas sincronizadas: ${remoteSnapshots.map((snap) => snap.sprint).join(', ')}`);
        lines.push(`- Remotas (snapshot): ${totalRemote}`);
    }
    if (localSummary?.length) {
        lines.push(`- Inventário local: ${localSummary.map((row) => `${row.sprint}=${row.total}`).join(', ')}`);
    }
    lines.push(`- Criadas: ${operations.created.length}`);
    lines.push(`- Atualizadas: ${operations.updated.length}`);
    lines.push(`- Movidas: ${operations.moved.length}`);
    if (!fs.existsSync(path.dirname(memoryLog))) {
        fs.mkdirSync(path.dirname(memoryLog), { recursive: true });
    }
    fs.appendFileSync(memoryLog, lines.join('\n'), 'utf-8');
}

function printSummary({ operations, remoteSnapshots, localSummary, mode }) {
    console.log('\n🧾 Resumo ClickUp Sync');
    console.log(`Modo: ${mode || 'remote'}`);
    console.log(`✅ Criadas: ${operations.created.length}`);
    console.log(`♻️ Atualizadas: ${operations.updated.length}`);
    console.log(`🚚 Movidas: ${operations.moved.length}`);
    console.log(
        operations.skipped.length
            ? `⚠️ Skipped: ${operations.skipped.length} (ver logs)`
            : '✅ Nenhuma task foi pulada.'
    );
    if (operations.created.length) {
        console.log(`IDs criados: ${operations.created.join(', ')}`);
    }
    if (operations.moved.length) {
        console.log(`IDs movidos: ${operations.moved.join(', ')}`);
    }
    if (remoteSnapshots?.length) {
        console.log(`📦 Listas sincronizadas: ${remoteSnapshots.map((snap) => snap.sprint).join(', ')}`);
    } else {
        console.log(`📁 Inventário local: ${localSummary?.map((row) => `${row.sprint}=${row.total}`).join(', ') || 'vazio'}`);
    }
}

function buildFinalSignals({ operations, remoteSnapshots, localSummary, mode }) {
    return [
        `Criadas: ${operations.created.length}`,
        `Atualizadas: ${operations.updated.length}`,
        `Movidas: ${operations.moved.length}`,
        operations.skipped.length ? `Ignoradas/esperadas: ${operations.skipped.length}` : 'Nenhuma ignorada',
        remoteSnapshots?.length
            ? `Listas: ${remoteSnapshots.map((snap) => snap.sprint).join(', ')}`
            : `Inventário: ${localSummary?.map((row) => row.sprint).join(', ') || 'sem sprint'}`,
        `Modo: ${mode || 'remote'}`,
    ];
}

function buildLocalSummary(tasksBySprint) {
    const summary = [];
    for (const [sprint, tasks] of tasksBySprint.entries()) {
        summary.push({
            sprint: sprint || 'default',
            total: tasks.length,
            withoutClickup: tasks.filter((task) => !task.data.clickup_id).length,
        });
    }
    return summary;
}

function extractTitle(task) {
    if (task.data?.title) return task.data.title;
    const firstHeading = task.body?.split('\n').find((line) => line.trim().startsWith('# '));
    return firstHeading ? firstHeading.replace(/^#\s*/, '').trim() : null;
}

function mapStatus(status) {
    if (!status) return undefined;
    const normalized = status.toLowerCase();
    return STATUS_MAP[normalized] || status;
}

function loadProjectState() {
    if (!fs.existsSync(projectStatePath)) return null;
    try {
        const raw = fs.readFileSync(projectStatePath, 'utf-8');
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function determineActiveSprintName(projectState) {
    if (!projectState?.sprint) return null;
    const sprintNumber = projectState.sprint.number ?? 1;
    const sprintYear = projectState.sprint.start_date
        ? new Date(projectState.sprint.start_date).getUTCFullYear()
        : new Date().getUTCFullYear();
    const padded = String(sprintNumber).padStart(2, '0');
    return `SPRINT-${sprintYear}-W${padded}`;
}

function inferSprintFromPath(relativePath, defaultSprint) {
    const segments = relativePath.split(path.sep);
    const sprintSegment = segments.find((segment) => /^SPRINT-\d{4}-W\d{2}$/i.test(segment));
    return sprintSegment || defaultSprint;
}

function groupBy(items, getter) {
    const map = new Map();
    for (const item of items) {
        const key = getter(item) || 'default';
        if (!map.has(key)) {
            map.set(key, []);
        }
        map.get(key).push(item);
    }
    return map;
}

async function fetchSpaceLists(spaceId) {
    const url = `https://api.clickup.com/api/v2/space/${spaceId}/list`;
    const response = await fetch(url, {
        headers: {
            Authorization: TOKEN,
        },
    });
    if (!response.ok) {
        throw new Error(`Falha ao listar listas do space ${spaceId} (status ${response.status})`);
    }
    const payload = await response.json();
    return payload.lists || [];
}

async function ensureListExists({ sprintName, listsCache, folderId }) {
    const cacheKey = `${folderId || 'space'}:${sprintName}`;
    if (!listsCache.__map) {
        listsCache.__map = new Map();
        for (const list of listsCache) {
            listsCache.__map.set(`${list.folder?.id || 'space'}:${list.name}`, list);
        }
    }

    if (listsCache.__map.has(cacheKey)) {
        return listsCache.__map.get(cacheKey).id;
    }

    const fallback = listsCache.find?.((list) => list.name === sprintName);
    if (fallback && (!folderId || fallback.folder?.id === folderId)) {
        listsCache.__map.set(cacheKey, fallback);
        return fallback.id;
    }

    const created = folderId ? await createListInFolder(folderId, sprintName) : await createListInSpace(sprintName);
    listsCache.push(created);
    listsCache.__map.set(cacheKey, created);
    return created.id;
}

async function createListInSpace(name) {
    const url = `https://api.clickup.com/api/v2/space/${SPACE_ID}/list`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            Authorization: TOKEN,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
    });
    if (!response.ok) {
        throw new Error(`Não foi possível criar a lista ${name} (status ${response.status})`);
    }
    return response.json();
}

async function createListInFolder(folderId, name) {
    const url = `https://api.clickup.com/api/v2/folder/${folderId}/list`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            Authorization: TOKEN,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
    });
    if (!response.ok) {
        if (response.status === 400) {
            console.warn(
                `⚠️ Falha ao criar a lista ${name} no folder ${folderId} (status 400). Tentando criar no espaço padrão.`
            );
            return createListInSpace(name);
        }
        throw new Error(`Não foi possível criar a lista ${name} no folder ${folderId} (status ${response.status})`);
    }
    const payload = await response.json();
    return {
        ...payload,
        folder: { id: folderId },
    };
}

async function fetchRemoteTaskDetails(taskId) {
    const url = `https://api.clickup.com/api/v2/task/${taskId}`;
    const response = await fetch(url, {
        headers: {
            Authorization: TOKEN,
        },
    });
    if (!response.ok) {
        console.warn(`⚠️ Não foi possível obter detalhes da task ${taskId} (status ${response.status}).`);
        return null;
    }
    return response.json();
}

async function moveTaskToList(taskId, listId) {
    const url = `https://api.clickup.com/api/v2/task/${taskId}/move`;
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            Authorization: TOKEN,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ list_id: listId }),
    });
    if (!response.ok) {
        console.warn(`⚠️ Falha ao mover ${taskId} para a lista ${listId} (status ${response.status}).`);
        return false;
    }
    return true;
}

function isExpectedResponse(response) {
    return EXPECTED_RESPONSE_CODES.has(response.status);
}

async function readResponseDetail(response) {
    try {
        const text = await response.text();
        if (!text) return '';
        try {
            const json = JSON.parse(text);
            return json?.err ?? json?.message ?? text;
        } catch {
            return text;
        }
    } catch {
        return '';
    }
}

function buildSkipMeta({ ref, status, detail, phase }) {
    return {
        ref,
        status,
        detail: detail || '',
        phase,
    };
}

async function hydrateRemoteDetails(tasks) {
    const map = new Map();
    for (const task of tasks) {
        if (!task.data.clickup_id || map.has(task.data.clickup_id)) continue;
        const details = await fetchRemoteTaskDetails(task.data.clickup_id);
        if (details) {
            map.set(task.data.clickup_id, details);
        }
    }
    return map;
}

function determineFolderIdForSprint(tasks, remoteDetailsCache, fallbackFolderId) {
    if (fallbackFolderId) {
        return fallbackFolderId;
    }
    for (const task of tasks) {
        if (!task.data.clickup_id) continue;
        const remote = remoteDetailsCache.get(task.data.clickup_id);
        if (remote?.folder?.id) {
            return remote.folder.id;
        }
    }
    return null;
}
