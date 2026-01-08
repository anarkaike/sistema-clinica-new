const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Encontrar todos os arquivos PHP que usam RefreshDatabase
const files = execSync('find tests -name "*.php" -type f -exec grep -l "use RefreshDatabase;" {} \\;', { encoding: 'utf-8' })
    .trim()
    .split('\n')
    .filter(Boolean);

console.log(`Encontrados ${files.length} arquivos para atualizar`);

let updated = 0;
let errors = 0;

files.forEach(file => {
    try {
        let content = fs.readFileSync(file, 'utf-8');

        // Substituir o import
        const newContent = content.replace(
            /use Illuminate\\Foundation\\Testing\\RefreshDatabase;/g,
            'use Tests\\Concerns\\RefreshesPostgresDatabase;'
        ).replace(
            /use RefreshDatabase;/g,
            'use RefreshesPostgresDatabase;'
        );

        if (content !== newContent) {
            fs.writeFileSync(file, newContent, 'utf-8');
            updated++;
            console.log(`✓ ${file}`);
        }
    } catch (err) {
        console.error(`✗ ${file}: ${err.message}`);
        errors++;
    }
});

console.log(`\nResumo:`);
console.log(`- Atualizados: ${updated}`);
console.log(`- Erros: ${errors}`);
console.log(`- Total: ${files.length}`);
