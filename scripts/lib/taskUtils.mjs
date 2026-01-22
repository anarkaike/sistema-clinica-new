import fs from 'fs';
import path from 'path';

const ROOT_DIR = process.cwd();
const TASKS_DIR = path.join(ROOT_DIR, '.ai-workspace/tasks');
const IDENTITIES_FILE = path.join(ROOT_DIR, '.ai-workspace/personas/identities.json');
const PROJECT_STATE_FILE = path.join(ROOT_DIR, '.ai-workspace/memory/project-state.json');

const DEFAULT_FALLBACK_LINE = '- Nenhuma referência declarada.';

export function ensureTasksDir() {
    if (!fs.existsSync(TASKS_DIR)) {
        fs.mkdirSync(TASKS_DIR, { recursive: true });
    }

    return TASKS_DIR;
}

export function listActivePersonas() {
    if (!fs.existsSync(IDENTITIES_FILE)) {
        return [];
    }

    const raw = fs.readFileSync(IDENTITIES_FILE, 'utf8');
    const data = JSON.parse(raw);
    return (data.active ?? []).map(entry => ({
        name: entry.persona,
        status: entry.state?.status ?? 'idle',
        dev: entry.dev ?? 'Desconhecido',
    }));
}

export function sanitizeSlug(value) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 80) || 'task';
}

export function normalizePersona(persona) {
    if (!persona) return 'JAY';
    return persona.replace(/^AI-/i, '').toUpperCase();
}

export function parseReferenceList(input) {
    if (!input?.trim()) {
        return [];
    }

    return input
        .split(/[\n;]+/u)
        .map(item => item.trim())
        .filter(Boolean)
        .map(entry => {
            const parts = entry.split('::').map(part => part.trim());
            return {
                path: parts[0] ?? '',
                note: parts[1] ?? '',
                extra: parts[2] ?? '',
            };
        });
}

export function parseChecklist(input) {
    if (!input?.trim()) {
        return [];
    }

    return input
        .split(/[\n;]+/u)
        .map(item => item.trim())
        .filter(Boolean);
}

export function formatDate(date = new Date()) {
    return date.toISOString().slice(0, 10);
}

export function getDefaultEpicId() {
    if (!fs.existsSync(PROJECT_STATE_FILE)) {
        return 'EPIC-??';
    }

    try {
        const raw = fs.readFileSync(PROJECT_STATE_FILE, 'utf8');
        const state = JSON.parse(raw);
        const epic = state.active_epics?.[0];
        return epic || 'EPIC-??';
    } catch {
        return 'EPIC-??';
    }
}

function ensureList(list, fallbackLine = DEFAULT_FALLBACK_LINE) {
    if (!list || list.length === 0) {
        return [fallbackLine];
    }
    return list;
}

function normalizeReferenceList(refList) {
    return ensureList(refList).map(item =>
        typeof item === 'string'
            ? { path: item, note: '', extra: '' }
            : item
    );
}

export function buildTaskContent({
    title,
    summary,
    requester,
    context,
    docs,
    analyses,
    relatedTasks,
    codeFiles,
    checklist,
    dod,
    persona,
    devName,
    priority,
    epicId,
    startDate,
}) {
    const owner = `AI-${persona}${devName ? ` (${devName})` : ''}`;
    const docList = normalizeReferenceList(docs);
    const analysisList = normalizeReferenceList(analyses);
    const relatedList = normalizeReferenceList(relatedTasks);
    const filesList = normalizeReferenceList(codeFiles);
    const formattedChecklist = ensureList(checklist, '- [ ] Definir plano detalhado').map(item =>
        item.startsWith('- [ ]') ? item : `- [ ] ${item}`
    );
    const formattedDod = ensureList(dod, '- [ ] Validar critérios funcionais e documentar evidências').map(item =>
        item.startsWith('- [ ]') ? item : `- [ ] ${item}`
    );

    return `---
type: task
status: in_progress
priority: ${priority}
owner: ${owner}
start_date: ${startDate}
epic_id: ${epicId || 'EPIC-??'}
---

# ${title}

> **Criado em**: ${startDate} | **Solicitante**: ${requester || 'N/D'}
> **Resumo**: ${summary || 'Descreva o objetivo desta task.'}

## Contexto
${context || 'Descreva o problema e referências principais.'}

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
${docList.map(item => `- [${item.path}](${item.path}) – ${item.note || 'Descrever relação'}`).join('\n')}

### 🔬 Análises Prévias
${analysisList.map(item => `- [${item.path}](${item.path}) – ${item.note || 'Insight aproveitado'}`).join('\n')}

### 📋 Tasks Relacionadas
${relatedList.map(item => `- [${item.path}](${item.path}) (Status: ${item.extra || 'N/D'}) – ${item.note || 'Descrever relação'}`).join('\n')}

### 💻 Arquivos de Código Principais
${filesList.map(item => `- \`${item.path}\` – ${item.note || 'Responsabilidade'}`).join('\n')}

## 📚 Contexto Herdado (Análise)
*(Preencha esta seção somente se existir análise prévia. Copie trechos essenciais e mantenha o link original.)*

## ✅ Checklist / Passo a Passo
${formattedChecklist.join('\n')}

## 📏 Definição de Pronto (DoD)
${formattedDod.join('\n')}

## 📢 Observações Finais
- Registrar logs e atualizações em memory-log/changelog conforme aplicável.
- Revisar documentação antes de mover para done.
`;
}
