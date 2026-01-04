import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const TASKS_ROOT = path.resolve(process.cwd(), '.ai-doc/data/tasks');
const STATUS_ALLOWLIST = ['in_progress', 'blocked', 'waiting', 'review', 'done'];
const STALE_THRESHOLD_DAYS = 3;

console.log('🔍 Snapshot rápido da fila única de tasks...\n');

if (!fs.existsSync(TASKS_ROOT)) {
    console.log(`❌ Diretório não encontrado: ${TASKS_ROOT}`);
    process.exit(1);
}

const files = fs.readdirSync(TASKS_ROOT)
    .filter(name => name.endsWith('.md') && name.toLowerCase() !== 'readme.md');

if (files.length === 0) {
    console.log('ℹ️  Nenhuma task ativa registrada no momento.');
    process.exit(0);
}

const stats = {
    total: 0,
    byStatus: {},
    stale: 0,
    doneInsideQueue: 0
};

const now = Date.now();

files.forEach(filename => {
    const fullPath = path.join(TASKS_ROOT, filename);
    const content = fs.readFileSync(fullPath, 'utf8');
    const { data: frontmatter } = matter(content);

    stats.total += 1;

    const status = frontmatter.status && STATUS_ALLOWLIST.includes(frontmatter.status)
        ? frontmatter.status
        : 'unknown';
    stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;

    if (status === 'done') {
        stats.doneInsideQueue += 1;
    }

    const lastUpdate = fs.statSync(fullPath).mtime.getTime();
    const diffDays = (now - lastUpdate) / (1000 * 60 * 60 * 24);
    if (diffDays >= STALE_THRESHOLD_DAYS && status !== 'done') {
        stats.stale += 1;
    }
});

console.log(`📊 Total de tasks ativas: ${stats.total}\n`);

console.log('🎯 Status atuais:');
Object.entries(stats.byStatus)
    .sort(([, a], [, b]) => b - a)
    .forEach(([status, count]) => {
        const percentage = ((count / stats.total) * 100).toFixed(1);
        console.log(`  • ${status.padEnd(11)} ${count} (${percentage}%)`);
    });

console.log('\n⏱️  Saúde da fila:');
console.log(`  • Tasks estagnadas (≥${STALE_THRESHOLD_DAYS}d): ${stats.stale}`);
console.log(`  • Tasks com status done ainda na pasta: ${stats.doneInsideQueue}`);

console.log('\n✅ Análise concluída!');
