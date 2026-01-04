import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(process.cwd(), '..', '..', '..');
const SOURCE = path.join(PROJECT_ROOT, '.ai-doc/data/reports/lint-report.md');
const TARGET = path.join(PROJECT_ROOT, 'docs/99--metrics/lint-report.md');

function main() {
    if (!fs.existsSync(SOURCE)) {
        console.log('⚠️ Nenhum lint-report encontrado em', SOURCE);
        process.exit(0);
    }

    const content = fs.readFileSync(SOURCE, 'utf8');
    fs.mkdirSync(path.dirname(TARGET), { recursive: true });
    fs.writeFileSync(TARGET, content, 'utf8');

    console.log('✅ Lint report publicado em', TARGET);
}

main();
