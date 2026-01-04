import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(process.cwd(), '..', '..', '..');
const REPORTS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/reports');
const ARCHIVE_DIR = path.join(REPORTS_DIR, 'archive');
const DAYS_THRESHOLD = Number(process.env.AI_REPORTS_ARCHIVE_DAYS || 14);
const KEEP_FILES = new Set([
    'dashboard-report.md',
    'lint-report.md',
    'tasks-movement-report.md',
    'README.md'
]);

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function shouldArchive(filePath) {
    const stats = fs.statSync(filePath);
    const ageDays = (Date.now() - stats.mtimeMs) / (1000 * 60 * 60 * 24);
    return ageDays >= DAYS_THRESHOLD;
}

function archiveFile(filePath, name) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const targetName = `${name.replace(/\.md$/, '')}--${timestamp}.md`;
    const targetPath = path.join(ARCHIVE_DIR, targetName);
    fs.renameSync(filePath, targetPath);
    console.log(`📦 Movido para archive/: ${name} -> ${path.basename(targetPath)}`);
}

function cleanReports() {
    if (!fs.existsSync(REPORTS_DIR)) {
        console.log('⚠️ Diretório de relatórios não encontrado:', REPORTS_DIR);
        return;
    }

    ensureDir(ARCHIVE_DIR);

    const entries = fs.readdirSync(REPORTS_DIR, { withFileTypes: true });
    let archived = 0;

    entries.forEach(entry => {
        if (entry.isDirectory()) return;

        const name = entry.name;
        if (KEEP_FILES.has(name)) return;

        const fullPath = path.join(REPORTS_DIR, name);
        if (shouldArchive(fullPath)) {
            archiveFile(fullPath, name);
            archived += 1;
        }
    });

    if (archived === 0) {
        console.log(`✅ Nenhum relatório antigo para arquivar (limite ${DAYS_THRESHOLD} dias).`);
    } else {
        console.log(`✅ ${archived} arquivo(s) arquivado(s).`);
    }
}

cleanReports();
