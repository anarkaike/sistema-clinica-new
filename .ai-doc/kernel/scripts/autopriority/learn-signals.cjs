#!/usr/bin/env node
/**
 * Analisa histórico e gera critérios sugeridos (drafts) para aprovação humana.
 */

import fs from 'fs';
import path from 'path';

const root = process.cwd();
const dataDir = path.join(root, '.ai-doc/data');
const autopriorityDir = path.join(dataDir, 'autopriority');
const signalsLogPath = path.join(autopriorityDir, 'signals-log.json');
const pendingDir = path.join(autopriorityDir, 'pending');
const criteriaPath = path.join(autopriorityDir, 'criteria.json');

main();

function main() {
    if (!fs.existsSync(signalsLogPath)) {
        console.log('⚠️ Nenhum histórico em signals-log.json para aprender.');
        process.exit(0);
    }

    const history = JSON.parse(fs.readFileSync(signalsLogPath, 'utf-8'));
    const criteria = fs.existsSync(criteriaPath)
        ? JSON.parse(fs.readFileSync(criteriaPath, 'utf-8'))
        : [];

    const suggestions = detectStalePatterns(history, criteria);

    if (!suggestions.length) {
        console.log('ℹ️ Nenhum novo critério sugerido no momento.');
        return;
    }

    if (!fs.existsSync(pendingDir)) fs.mkdirSync(pendingDir, { recursive: true });

    suggestions.forEach((draft) => {
        const file = path.join(pendingDir, `draft-${draft.id}.json`);
        fs.writeFileSync(file, JSON.stringify(draft, null, 2));
        console.log(`📄 Sugestão criada: ${path.relative(root, file)}`);
    });
}

function detectStalePatterns(history, criteria) {
    const existingIds = new Set(criteria.map((c) => c.id));
    const drafts = [];

    history.forEach((entry) => {
        entry.results.forEach((result) => {
            // Exemplo inicial: tasks com age > 48h e score baixo (sem critérios aplicados)
            if (result.age_hours > 48 && result.score < 2) {
                const id = `stale_task_${Math.round(result.age_hours)}h`; // e.g. stale_task_72h
                if (existingIds.has(id)) return;

                const draft = {
                    id,
                    description: `Tasks com mais de ${Math.round(result.age_hours)}h sem conclusão devem subir na prioridade`,
                    condition: { field: 'age_hours', operator: '>', value: Math.round(result.age_hours) },
                    weight: 3,
                    status: 'pending',
                    history: [
                        {
                            timestamp: new Date().toISOString(),
                            author: 'auto-priority:learn',
                            note: `Detectado pelo log em ${entry.timestamp}`,
                        },
                    ],
                };

                drafts.push(draft);
                existingIds.add(id);
            }
        });
    });

    return drafts;
}
