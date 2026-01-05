#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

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

function parseFrontmatter(content) {
    const FRONTMATTER_REGEX = /^---\n([\s\S]+?)\n---/;
    const match = content.match(FRONTMATTER_REGEX);
    if (!match) return {};
    const lines = match[1].split('\n');
    return lines.reduce((acc, line) => {
        const [key, ...rest] = line.split(':');
        if (!key || rest.length === 0) return acc;
        acc[key.trim()] = rest.join(':').trim();
        return acc;
    }, {});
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

function buildGraph() {
    const nodes = [];
    const edges = [];
    const nodeMap = new Map();

    const projectState = loadProjectState();
    if (projectState) {
        const stateNode = {
            id: 'project-state',
            type: 'project_state',
            title: projectState.current?.sprint_name || 'Estado do Projeto',
            status: projectState.current?.phase || 'unknown',
            path: PROJECT_STATE_FILE.replace(`${PROJECT_ROOT}/`, '')
        };
        nodes.push(stateNode);
        nodeMap.set(stateNode.id, stateNode);
    }

    const taskFiles = listTaskFiles();

    taskFiles.forEach((filePath) => {
        const content = fs.readFileSync(filePath, 'utf8');
        const fm = parseFrontmatter(content);
        const relativePath = filePath.replace(`${PROJECT_ROOT}/`, '');
        const taskId = normalizeId('task', path.basename(filePath, '.md'));

        const taskNode = {
            id: taskId,
            type: 'task',
            title: fm?.title || path.basename(filePath),
            path: relativePath,
            status: fm?.status || 'unknown',
            owner: fm?.owner || null
        };

        nodes.push(taskNode);
        nodeMap.set(taskNode.id, taskNode);

        if (projectState) {
            edges.push({
                from: taskNode.id,
                to: 'project-state',
                relation: 'alinha_com',
                impact: projectState.current?.goal || 'Atualiza estado do projeto'
            });
        }

        const references = extractReferences(content);
        references.forEach((refPath) => {
            const refId = normalizeId('ref', refPath);
            if (!nodeMap.has(refId)) {
                const refNode = {
                    id: refId,
                    type: classifyType(refPath),
                    title: refPath.split('/').pop(),
                    path: refPath
                };
                nodes.push(refNode);
                nodeMap.set(refNode.id, refNode);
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
