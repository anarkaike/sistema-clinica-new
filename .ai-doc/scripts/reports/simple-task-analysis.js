import fs from 'fs';
import path from 'path';

const TASKS_ROOT = path.resolve('.ai-doc/tasks');

console.log('🔍 Analisando distribuição de tasks...\n');

const folders = ['11--coffe-break', '22--get-a-new-task', '33--in-dev', '55--backlog', '77--done'];
let total = 0;

console.log('📂 Distribuição por Pasta:');
folders.forEach(folder => {
    const folderPath = path.join(TASKS_ROOT, folder);
    if (fs.existsSync(folderPath)) {
        const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.md'));
        const count = files.length;
        total += count;
        const percentage = total > 0 ? ((count / total) * 100).toFixed(1) : '0.0';
        const status = folder === '55--backlog' && count > 100 ? '🔴 CRÍTICO' : '🟢 OK';
        console.log(`  ${folder}: ${count} arquivos (${percentage}%) ${status}`);
    }
});

console.log(`\n📊 Total Geral: ${total} arquivos`);

if (total > 0) {
    const backlogCount = folders.includes('55--backlog') ? 
        fs.readdirSync(path.join(TASKS_ROOT, '55--backlog')).filter(f => f.endsWith('.md')).length : 0;
    const backlogPercentage = ((backlogCount / total) * 100).toFixed(1);
    
    if (backlogPercentage > 50) {
        console.log('\n🚨 BACKLOG CRÍTICO:');
        console.log(`  • ${backlogCount} tasks paradas (${backlogPercentage}% do total)`);
        console.log('  • Recomendação: Priorizar redistribuição imediata');
    }
}

console.log('\n✅ Análise concluída!');
