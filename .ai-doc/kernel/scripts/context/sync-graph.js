#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECT_ROOT = path.resolve(__dirname, '../../../..');
const DATA_DIR = path.join(PROJECT_ROOT, '.ai-doc/data');
const TASKS_DIR = path.join(DATA_DIR, 'tasks');
const CONTEXT_DIR = path.join(DATA_DIR, 'context');
const CONTEXT_FILE = path.join(CONTEXT_DIR, 'context-graph.json');
const PROJECT_STATE_FILE = path.join(DATA_DIR, 'memory/project-state.json');

function ensureContextDir() {
    if (!fs.existsSync(CONTEXT_DIR)) {
        fs.mkdirSync(CONTEXT_DIR, { recursive: true });
    }
}

function loadProjectState() {
    try {
        const raw = fs.readFileSync(PROJECT_STATE_FILE, 'utf8');
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function listTaskFiles() {
    if (!fs.existsSync(TASKS_DIR)) return [];
    return fs
        .readdirSync(TASKS_DIR)
        .filter((file) => file.endsWith('.md'))
        .map((file) => path.join(TASKS_DIR, file));
}

function parseFrontmatter(fileContent) {
    try {
        const parsed = matter(fileContent);
        return {
            data: parsed.data ?? {},
            body: parsed.content ?? ''
        };
    } catch {
        return { data: {}, body: fileContent };
    }
}

function extractReferences(content) {
    const refs = new Set();
    const regex = /@([^\s#`]+)#L\d+-L\d+/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        refs.add(match[1]);
    }
    return Array.from(refs);
}

function extractLinkReferences(frontmatter) {
    const refs = [];
    const links = frontmatter?.links;
    if (!Array.isArray(links)) return refs;
    links.forEach((link) => {
        if (typeof link?.url === 'string' && !link.url.startsWith('http')) {
            refs.push(link.url.replace(/^\.\//, ''));
        }
    });
    return refs;
}

function classifyType(filePath) {
    if (filePath.startsWith('docs/')) return 'doc';
    if (filePath.startsWith('.ai-doc/')) return 'doc';
    if (filePath.startsWith('app/') || filePath.startsWith('resources/') || filePath.startsWith('routes/') || filePath.startsWith('database/')) {
        return 'code';
    }
    return 'doc';
}

function normalizeId(prefix, value) {
    return `${prefix}-${value.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase()}`;
}

function addNode(nodes, nodeMap, node) {
    if (nodeMap.has(node.id)) return nodeMap.get(node.id);
    nodes.push(node);
    nodeMap.set(node.id, node);
    return node;
}

function relativeToProject(absPath) {
    return absPath.replace(`${PROJECT_ROOT}/`, '');
}

function buildGraph() {
    const nodes = [];
    const edges = [];
    const nodeMap = new Map();

    const projectState = loadProjectState();
    if (projectState) {
        const stateNode = addNode(nodes, nodeMap, {
            id: 'project-state',
            type: 'project_state',
            title: projectState.project_name || 'Estado do Projeto',
            status: projectState.current_phase || 'unknown',
            path: relativeToProject(PROJECT_STATE_FILE)
        });

        if (projectState.sprint) {
            const sprintNode = addNode(nodes, nodeMap, {
                id: 'project-sprint',
                type: 'sprint',
                title: `Sprint ${projectState.sprint.number}`,
                status: `${projectState.sprint.start_date} → ${projectState.sprint.end_date}`,
                goal: projectState.sprint.goal,
                path: relativeToProject(PROJECT_STATE_FILE)
            });
            edges.push({
                from: sprintNode.id,
                to: stateNode.id,
                relation: 'pertence_a',
                impact: projectState.sprint.goal || 'Sprint corrente'
            });
        }

        (projectState.active_epics ?? []).forEach((epicId) => {
            const epicNode = addNode(nodes, nodeMap, {
                id: normalizeId('epic', epicId),
                type: 'epic',
                title: epicId,
                status: 'in_progress',
                path: '.ai-doc/ai-modules/___epics'
            });
            edges.push({
                from: epicNode.id,
                to: 'project-state',
                relation: 'guia',
                impact: 'Epic ativo'
            });
        });
    }

    const taskFiles = listTaskFiles();

    taskFiles.forEach((filePath) => {
        if (path.basename(filePath) === 'README.md') return;

        const raw = fs.readFileSync(filePath, 'utf8');
        const { data: fm, body } = parseFrontmatter(raw);
        const relativePath = relativeToProject(filePath);
        const taskId = normalizeId('task', path.basename(filePath, '.md'));

        const taskNode = addNode(nodes, nodeMap, {
            id: taskId,
            type: 'task',
            title: fm?.title || path.basename(filePath),
            path: relativePath,
            status: fm?.status || 'unknown',
            owner: fm?.owner || null,
            priority: fm?.priority || null,
            epic: fm?.epic_id || fm?.epic || null
        });

        if (nodeMap.has('project-state')) {
            edges.push({
                from: taskNode.id,
                to: 'project-state',
                relation: 'alinha_com',
                impact: projectState?.sprint?.goal || 'Atualiza estado do projeto'
            });
        }

        if (taskNode.epic) {
            const epicNodeId = normalizeId('epic', taskNode.epic);
            if (nodeMap.has(epicNodeId)) {
                edges.push({
                    from: taskNode.id,
                    to: epicNodeId,
                    relation: 'contribui_para',
                    impact: 'Task deste epic'
                });
            }
        }

        const references = [
            ...extractReferences(body),
            ...extractLinkReferences(fm)
        ];

        references.forEach((refPath) => {
            const normalizedPath = refPath.replace(/^\.\//, '');
            const refId = normalizeId('ref', normalizedPath);
            if (!nodeMap.has(refId)) {
                addNode(nodes, nodeMap, {
                    id: refId,
                    type: classifyType(normalizedPath),
                    title: normalizedPath.split('/').pop(),
                    path: normalizedPath
                });
            }

            edges.push({
                from: taskNode.id,
                to: refId,
                relation: 'referencia',
                impact: 'Contexto cruzado'
            });
        });
    });

    return {
        generated_at: new Date().toISOString(),
        nodes,
        edges
    };
}

function main() {
    ensureContextDir();
    const graph = buildGraph();
    fs.writeFileSync(CONTEXT_FILE, JSON.stringify(graph, null, 2));
    console.log('🧠 Context graph atualizado em', CONTEXT_FILE.replace(`${PROJECT_ROOT}/`, ''));
    console.log(`   Nodes: ${graph.nodes.length} | Edges: ${graph.edges.length}`);
}

main();
