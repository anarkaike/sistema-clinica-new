import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../../..');

const DOCS_ROOT = path.join(projectRoot, 'docs');
const REPORTS_ROOT = path.join(projectRoot, '.ai-doc', 'data', 'reports');
const JSON_REPORT = path.join(REPORTS_ROOT, 'docs-health.json');
const MD_REPORT = path.join(REPORTS_ROOT, 'docs-health.md');

const ISSUE_TYPES = {
    missingReadme: 'missing-readme',
    invalidLink: 'invalid-link',
    legacyPath: 'legacy-path',
    emptyDirectory: 'empty-directory'
};

function readSystemConfig() {
    const configPath = path.join(projectRoot, '.ai-doc', 'data', 'memory', 'system-config.json');
    if (!fs.existsSync(configPath)) {
        return {};
    }

    try {
        const raw = fs.readFileSync(configPath, 'utf8');
        return JSON.parse(raw);
    } catch (error) {
        console.warn('⚠️  Não foi possível ler system-config.json:', error.message);
        return {};
    }
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function listDirectories(root) {
    const stack = [root];
    const directories = [];

    while (stack.length) {
        const current = stack.pop();
        if (!fs.existsSync(current)) continue;

        const entries = fs.readdirSync(current, { withFileTypes: true });
        directories.push({ path: current, entries });

        entries.forEach((entry) => {
            if (entry.isDirectory()) {
                stack.push(path.join(current, entry.name));
            }
        });
    }

    return directories;
}

function hasMarkdownFiles(entries) {
    return entries.some(
        (entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md')
    );
}

function validateLinks(filePath, systemConfig, issues) {
    const content = fs.readFileSync(filePath, 'utf8');
    const dir = path.dirname(filePath);
    const lines = content.split('\n');

    const linkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
    lines.forEach((line, index) => {
        let match;
        while ((match = linkRegex.exec(line)) !== null) {
            const target = match[1];

            // Ignore external links and anchors only
            if (/^[a-z]+:\/\//i.test(target) || target.startsWith('#')) {
                continue;
            }

            const [relativePath] = target.split('#');
            if (!relativePath.trim()) continue;

            const resolvedPath = path.resolve(dir, relativePath);
            if (!fs.existsSync(resolvedPath)) {
                issues.push({
                    type: ISSUE_TYPES.invalidLink,
                    file: path.relative(projectRoot, filePath),
                    line: index + 1,
                    target
                });
            }

            checkLegacyPath(target, systemConfig, filePath, index + 1, issues);
        }
    });
}

function checkLegacyPath(target, systemConfig, filePath, line, issues) {
    const configuredPaths = systemConfig?.paths || {};
    const legacyMap = [
        { deprecated: '.ai-doc/data/tasks', replacement: configuredPaths.tasks },
        { deprecated: '.ai-doc/data/changelog', replacement: configuredPaths.changelog },
        { deprecated: '.ai-doc/data/reports', replacement: configuredPaths.reports },
        { deprecated: '.ai-doc/data/analysis', replacement: configuredPaths.analysis }
    ];

    legacyMap.forEach(({ deprecated, replacement }) => {
        if (target.includes(deprecated) && replacement && replacement !== deprecated) {
            issues.push({
                type: ISSUE_TYPES.legacyPath,
                file: path.relative(projectRoot, filePath),
                line,
                deprecated,
                replacement
            });
        }
    });
}

function scanDocs() {
    const systemConfig = readSystemConfig();
    const directories = listDirectories(DOCS_ROOT);
    const issues = [];
    const summary = {
        directories: directories.length,
        files: 0,
        issues: 0
    };

    directories.forEach(({ path: dirPath, entries }) => {
        // Ignore hidden directories like .gitkeep etc.
        const hasVisibleEntries = entries.some((entry) => !entry.name.startsWith('.'));
        const readmePath = path.join(dirPath, 'README.md');

        if (!fs.existsSync(readmePath) && hasMarkdownFiles(entries)) {
            issues.push({
                type: ISSUE_TYPES.missingReadme,
                path: path.relative(projectRoot, dirPath)
            });
        }

        if (!hasVisibleEntries) {
            issues.push({
                type: ISSUE_TYPES.emptyDirectory,
                path: path.relative(projectRoot, dirPath)
            });
        }

        entries.forEach((entry) => {
            if (entry.isFile() && entry.name.endsWith('.md')) {
                summary.files += 1;
                validateLinks(path.join(dirPath, entry.name), systemConfig, issues);
            }
        });
    });

    summary.issues = issues.length;
    const report = {
        scanned_at: new Date().toISOString(),
        summary,
        issues: issues.sort((a, b) => a.type.localeCompare(b.type))
    };

    ensureDir(REPORTS_ROOT);
    fs.writeFileSync(JSON_REPORT, JSON.stringify(report, null, 2), 'utf8');
    fs.writeFileSync(MD_REPORT, renderMarkdownReport(report), 'utf8');

    console.log('✅ Docs health check concluído.');
    console.table(report.summary);
    console.log(`📄 Relatórios salvos em:\n- ${path.relative(projectRoot, JSON_REPORT)}\n- ${path.relative(projectRoot, MD_REPORT)}`);
}

function renderMarkdownReport(report) {
    const rows = report.issues
        .map((issue) => {
            switch (issue.type) {
                case ISSUE_TYPES.missingReadme:
                    return `| ❌ README ausente | ${issue.path} | - |`;
                case ISSUE_TYPES.invalidLink:
                    return `| ⚠️ Link inválido | ${issue.file}:${issue.line} | ${issue.target} |`;
                case ISSUE_TYPES.legacyPath:
                    return `| ⚠️ Path legado | ${issue.file}:${issue.line} | ${issue.deprecated} → ${issue.replacement} |`;
                case ISSUE_TYPES.emptyDirectory:
                    return `| ⚠️ Diretório vazio | ${issue.path} | - |`;
                default:
                    return `| ℹ️ ${issue.type} | ${issue.file || issue.path} | - |`;
            }
        })
        .join('\n');

    return `# 📋 Docs Health Report

- Última execução: ${report.scanned_at}
- Diretórios escaneados: ${report.summary.directories}
- Arquivos analisados: ${report.summary.files}
- Issues detectadas: ${report.summary.issues}

| Severidade | Local | Detalhes |
| --- | --- | --- |
${rows || '| ✅ Sem issues | - | - |'}
`;
}

scanDocs();
