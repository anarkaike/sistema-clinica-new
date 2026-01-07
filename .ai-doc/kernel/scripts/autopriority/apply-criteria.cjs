#!/usr/bin/env node
/**
 * Promove um critério pendente (draft) para criteria.json.
 */

import fs from 'fs';
import path from 'path';

const root = process.cwd();
const dataDir = path.join(root, '.ai-doc/data');
const autopriorityDir = path.join(dataDir, 'autopriority');
const pendingDir = path.join(autopriorityDir, 'pending');
const criteriaPath = path.join(autopriorityDir, 'criteria.json');

const args = parseArgs(process.argv.slice(2));
const draftFile = args.file || null;
const draftId = args.id || null;

if (!draftFile && !draftId) {
    console.error('Uso: npm run ai:auto-priority:apply -- --file <draft.json> | --id <draft_id>');
    process.exit(1);
}

main();

function main() {
    if (!fs.existsSync(criteriaPath)) {
        fs.writeFileSync(criteriaPath, '[]');
    }

    const criteria = JSON.parse(fs.readFileSync(criteriaPath, 'utf-8'));
    const draftPath = resolveDraftPath(pendingDir, draftFile, draftId);

    if (!draftPath) {
        console.error('❌ Draft não encontrado.');
        process.exit(1);
    }

    const draft = JSON.parse(fs.readFileSync(draftPath, 'utf-8'));
    draft.status = 'active';
    draft.history = draft.history || [];
    draft.history.push({
        timestamp: new Date().toISOString(),
        author: process.env.AI_IDENTITY || 'auto-priority:apply',
        note: 'Aprovado e incorporado ao sistema',
    });

    const existingIndex = criteria.findIndex((c) => c.id === draft.id);
    if (existingIndex >= 0) {
        criteria[existingIndex] = draft;
    } else {
        criteria.push(draft);
    }

    fs.writeFileSync(criteriaPath, JSON.stringify(criteria, null, 2));
    fs.unlinkSync(draftPath);

    console.log(`✅ Critério ${draft.id} promovido para criteria.json`);
}

function resolveDraftPath(dir, draftFile, draftId) {
    if (!fs.existsSync(dir)) return null;

    if (draftFile) {
        const filePath = path.isAbsolute(draftFile) ? draftFile : path.join(dir, draftFile);
        return fs.existsSync(filePath) ? filePath : null;
    }

    const files = fs.readdirSync(dir).filter((file) => file.endsWith('.json'));
    return files
        .map((file) => path.join(dir, file))
        .find((file) => {
            const content = JSON.parse(fs.readFileSync(file, 'utf-8'));
            return content.id === draftId;
        }) || null;
}

function parseArgs(argv) {
    const options = {};
    argv.forEach((arg) => {
        if (arg.startsWith('--')) {
            const [key, value] = arg.slice(2).split('=');
            options[key] = value ?? true;
        }
    });
    return options;
}
