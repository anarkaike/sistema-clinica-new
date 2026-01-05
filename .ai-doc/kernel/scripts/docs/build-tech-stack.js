import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../..');

const TECH_STACK_SOURCE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/tech-stack.md');
const TARGET_README = path.join(PROJECT_ROOT, 'docs/55--tech-stack/README.md');
const SYSTEM_CONFIG_PATH = path.join(PROJECT_ROOT, '.ai-doc/data/memory/system-config.json');

const SECTION_MAP = [
    {
        outputHeading: '## 🛠️ Stack Principal',
        candidates: ['🛠️ Stack Principal', 'Stack Principal'],
        fallback: 'Fonte ausente em `.ai-doc/data/memory/tech-stack.md`.',
    },
    {
        outputHeading: '## 📐 Padrões de Arquitetura (Backend)',
        candidates: ['📐 Padrões de Arquitetura (Backend)', 'Padrões de Arquitetura (Backend)'],
        fallback: 'Nenhum padrão backend descrito no SSoT.',
    },
    {
        outputHeading: '## 🎨 Padrões de Arquitetura (Frontend)',
        candidates: ['🎨 Padrões de Arquitetura (Frontend)', 'Padrões de Arquitetura (Frontend)'],
        fallback: 'Nenhum padrão frontend descrito no SSoT.',
    },
    {
        outputHeading: '## ⚠️ Regras Críticas',
        candidates: ['⚠️ Regras Críticas', 'Regras Críticas'],
        fallback: 'Nenhuma regra crítica registrada no SSoT.',
    },
];

function readFileOrThrow(filePath, label) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`Arquivo não encontrado (${label}): ${filePath}`);
    }

    return fs.readFileSync(filePath, 'utf8');
}

function buildSectionIndex(markdown) {
    const lines = markdown.split('\n');
    const sections = {};
    let currentKey = null;

    for (const line of lines) {
        const headingMatch = line.match(/^##\s+(.*)$/);
        if (headingMatch) {
            currentKey = headingMatch[1].trim();
            sections[currentKey] = [];
            continue;
        }

        if (currentKey) {
            sections[currentKey].push(line);
        }
    }

    return Object.fromEntries(
        Object.entries(sections).map(([key, value]) => [key, value.join('\n').trim()])
    );
}

function resolveSectionContent(index, candidates, fallback) {
    for (const candidate of candidates) {
        if (index[candidate]) {
            return index[candidate];
        }
    }

    return fallback;
}

function injectMarkers(content, generatedBlock, markers) {
    const { start, end } = markers;
    const block = `${start}\n${generatedBlock.trim()}\n${end}`;

    if (content.includes(start) && content.includes(end)) {
        const regex = new RegExp(`${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}`, 'm');
        return content.replace(regex, block);
    }

    return `${content.trim()}\n\n${block}\n`;
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function ensureDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function main() {
    console.log('🧱 Gerando documentação de stack técnica a partir do SSoT...');
    const techStackContent = readFileOrThrow(TECH_STACK_SOURCE, 'tech-stack');
    const systemConfigRaw = readFileOrThrow(SYSTEM_CONFIG_PATH, 'system-config');
    const systemConfig = JSON.parse(systemConfigRaw);
    const markers = systemConfig.markers ?? {
        start: '<!-- AUTO-GENERATED START -->',
        end: '<!-- AUTO-GENERATED END -->',
    };

    const sectionIndex = buildSectionIndex(techStackContent);

    const generatedSections = SECTION_MAP.map(({ outputHeading, candidates, fallback }) => {
        const body = resolveSectionContent(sectionIndex, candidates, fallback);
        return `${outputHeading}\n\n${body}`;
    }).join('\n\n');

    const header = [
        '# 📚 Stack Tecnológica',
        '',
        '> Documento sincronizado automaticamente a partir de `.ai-doc/data/memory/tech-stack.md`.',
        `> Última geração: ${new Date().toISOString()}`,
        '',
        '_Não edite manualmente: utilize o SSoT ou ajuste o builder em `.ai-doc/kernel/scripts/docs/build-tech-stack.js`._',
        '',
    ].join('\n');

    const baseContent = `${header}`;
    const finalContent = injectMarkers(baseContent, generatedSections, markers);

    ensureDirectory(path.dirname(TARGET_README));
    fs.writeFileSync(TARGET_README, `${finalContent.trim()}\n`, 'utf8');

    console.log(`✅ Stack documentada em: ${TARGET_README}`);
}

try {
    main();
} catch (error) {
    console.error('❌ Falha ao gerar documentação da stack:', error.message);
    process.exit(1);
}
