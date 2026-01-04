import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuração de Caminhos para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../');
const SOURCE_DIR = path.join(PROJECT_ROOT, '.ai-doc');
const TARGET_DIR = path.join(PROJECT_ROOT, '.ai-doc--virgem');
const INSTALL_REMINDER_FILENAME = 'INSTALL-ME-FIRST.md';
const INSTALL_REMINDER_CONTENT = `# 🚀 Onboarding pendente

Esta cópia é um **kernel virgem** do .ai-doc. Antes de usar em um novo projeto, conclua o ritual de instalação:

1. Copie esta pasta para o projeto destino e renomeie-a para \`.ai-doc\`.
2. No projeto novo, confirme com o usuário que vamos instalar a .ai-doc.
3. Execute:
   \`\`\`bash
   node .ai-doc/scripts/system/install-system.js
   \`\`\`
4. Só depois prossiga com tasks/planos.

> Referência rápida: \`.ai-doc/actions/ACTION--INIT--bootstrap-system.md\`

Status: \`pending_installation\`
`;

// Configuração de Limpeza
const CONFIG = {
    dirsToEmpty: [
        'analysis',
        'reports',
        'tasks/33--in-dev',
        'tasks/55--new',
        'tasks/77--done',
        'contexts'
    ],
    filesToReset: {
        'memory/project-state.json': JSON.stringify({
            phase: "initialization",
            last_updated: new Date().toISOString().split('T')[0],
            features: [],
            active_sprints: [],
            health_status: "neutral"
        }, null, 2),
        'memory/tech-stack.json': JSON.stringify({
            languages: [],
            frameworks: [],
            infrastructure: [],
            tools: []
        }, null, 2),
        'memory/user-preferences.json': JSON.stringify({
            preferred_language: "pt-BR",
            communication_style: "concise",
            auto_fix_level: "conservative"
        }, null, 2),
        'memory/system-config.json': JSON.stringify({
            version: "1.0.0",
            last_config_check: new Date().toISOString().split('T')[0]
        }, null, 2),
        'changelog/changelog.json': JSON.stringify({
            entries: []
        }, null, 2),
        'ai-manifest.json': JSON.stringify({
            version: "1.0.0",
            project_name: "NOVO-PROJETO",
            description: "Descrição do projeto...",
            ai_version: "1.0.0",
            created_at: new Date().toISOString().split('T')[0],
            system: {
                name: "AI-Smart-Doc",
                codename: "AI-OS",
                root: ".ai-doc"
            },
            paths: {
                concepts: ".ai-doc/concepts",
                templates: ".ai-doc/templates",
                actions: ".ai-doc/actions",
                contexts: ".ai-doc/contexts",
                reports: ".ai-doc/reports",
                manual: ".ai-doc/manual",
                tasks: ".ai-doc/tasks",
                changelog: ".ai-doc/changelog",
                analysis: ".ai-doc/analysis",
                memory: ".ai-doc/memory",
                ai_scripts: ".ai-doc/scripts",
                src: "src"
            },
            naming_convention: {
                pattern: "TYPE--CONTEXT--NAME.status.variant.ext",
                separators: {
                    segment: "--",
                    metadata: "."
                },
                types: [
                    "ACTION",
                    "CONCEPT",
                    "TASK",
                    "TPL",
                    "DOC",
                    "SPACE"
                ],
                contexts: [
                    "SYSTEM",
                    "BACKEND",
                    "FRONTEND",
                    "USER",
                    "INIT",
                    "SPACE"
                ]
            },
            aliases: {
                "@root": ".",
                "@ai": ".ai-doc",
                "@smart": ".ai-doc",
                "@docs": ".ai-doc",
                "@src": "src"
            },
            action_spaces: {
                root: "ACTION--SPACE--root.md",
                scaffold: "ACTION--SPACE--scaffold.md",
                quality: "ACTION--SPACE--quality.md",
                knowledge: "ACTION--SPACE--knowledge.md"
            },
            scripts_registry: {
                analyze: "reports/analyze-project.js",
                fix_warnings: "docs/fix-docs-warnings.js",
                auto_fix: "docs/auto-fix-docs.js",
                gen_dashboard: "reports/generate-dashboard.js",
                gen_docs: "docs/generate-docs.js",
                lint: "docs/lint-docs.js",
                migrate_refs: "migrations/migrate-references.js",
                migrate_types: "migrations/migrate-template-type.js",
                read_memory: "system/read-memory.js",
                setup_windsurf: "system/setup-windsurf.js",
                update_rules: "update-ai-rules.js",
                init_project: "system/init-project.js",
                install: "system/install-system.js"
            }
        }, null, 2)
    },
    filesToDelete: [
        'humano--bem-vindo--conheca-me.md' // Arquivo de exemplo do usuário atual
    ],
    excludePatterns: [
        '.DS_Store',
        'node_modules',
        '.git'
    ]
};

/**
 * Função principal para clonar e sanitizar
 */
async function generateNewAiDoc() {
    console.log(`🚀 Iniciando geração do Kernel IA...`);
    console.log(`📂 Origem: ${SOURCE_DIR}`);
    console.log(`📂 Destino: ${TARGET_DIR}`);

    try {
        // 1. Limpar destino se existir
        if (fs.existsSync(TARGET_DIR)) {
            console.log('🗑️  Removendo diretório de destino existente...');
            fs.rmSync(TARGET_DIR, { recursive: true, force: true });
        }

        // 2. Copiar estrutura completa
        console.log('📋 Copiando arquivos...');
        copyRecursiveSync(SOURCE_DIR, TARGET_DIR);

        // 3. Sanitizar Diretórios (Manter READMEs, apagar o resto)
        console.log('🧹 Limpando pastas de tarefas e análises...');
        CONFIG.dirsToEmpty.forEach(dir => {
            const targetPath = path.join(TARGET_DIR, dir);
            if (fs.existsSync(targetPath)) {
                cleanDirectory(targetPath);
            }
        });

        // 4. Resetar Memória e Configurações
        console.log('🧠 Resetando memória da IA...');
        Object.entries(CONFIG.filesToReset).forEach(([file, content]) => {
            const targetPath = path.join(TARGET_DIR, file);
            if (fs.existsSync(path.dirname(targetPath))) {
                fs.writeFileSync(targetPath, content);
            }
        });

        // 5. Deletar Arquivos Específicos
        console.log('🚫 Removendo arquivos específicos do projeto atual...');
        CONFIG.filesToDelete.forEach(file => {
            const targetPath = path.join(TARGET_DIR, file);
            if (fs.existsSync(targetPath)) {
                fs.unlinkSync(targetPath);
            }
        });

        // 6. Sanitizar IDs
        console.log('bust Limpando e resetando identidades...');
        cleanIds(path.join(TARGET_DIR, 'ids'));

        // 7. Sanitizar READMEs
        console.log('📝 Sanitizando READMEs...');
        sanitizeReadmes(TARGET_DIR);

        // 8. Criar lembrete obrigatório de instalação
        console.log('📣 Inserindo lembrete de instalação pendente...');
        writeInstallReminder(TARGET_DIR);

        console.log(`\n✅ Sucesso! O kernel da IA foi exportado para: ${TARGET_DIR}`);
        console.log(`📦 Agora você pode copiar essa pasta para um novo projeto e renomeá-la para .ai-doc`);

    } catch (error) {
        console.error('❌ Erro durante a geração:', error);
        process.exit(1);
    }
}

/**
 * Sanitiza recursivamente arquivos README.md removendo referências ao projeto atual
 */
function sanitizeReadmes(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            sanitizeReadmes(filePath);
        } else if (file === 'README.md') {
            let content = fs.readFileSync(filePath, 'utf8');

            // Remove/Substitui seções específicas do projeto
            // Exemplo: Substituir nome do projeto, links hardcoded, etc.
            // Aqui estamos aplicando uma limpeza genérica

            // 1. Remover seções de "Status do Projeto" muito específicas se houver padrão
            // (Neste caso, vamos manter simples e focar em limpar nomes de projeto se aparecerem)

            // Se houver referências explícitas ao sistema atual, substituir
            content = content.replace(/sistema-clinica/g, 'NOVO-PROJETO');
            content = content.replace(/Sistema Clínica/g, 'NOVO PROJETO');

            fs.writeFileSync(filePath, content);
        }
    });
}

/**
 * Cria arquivo de lembrete para execução obrigatória do instalador no projeto destino
 */
function writeInstallReminder(dir) {
    const targetFile = path.join(dir, INSTALL_REMINDER_FILENAME);
    fs.writeFileSync(targetFile, INSTALL_REMINDER_CONTENT.trim() + '\n');
}

/**
 * Copia recursiva excluindo padrões
 */
function copyRecursiveSync(src, dest) {
    const exists = fs.existsSync(src);
    const stats = exists && fs.statSync(src);
    const isDirectory = exists && stats.isDirectory();

    if (isDirectory) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest);
        }

        fs.readdirSync(src).forEach(childItemName => {
            // Verificar exclusões
            if (CONFIG.excludePatterns.includes(childItemName)) return;

            copyRecursiveSync(
                path.join(src, childItemName),
                path.join(dest, childItemName)
            );
        });
    } else {
        fs.copyFileSync(src, dest);
    }
}

/**
 * Limpa diretório mantendo apenas README.md e subpastas estruturais
 * Para a pasta '77--done', garante que arquivos .md soltos sejam removidos e README exista
 */
function cleanDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) return;

    const files = fs.readdirSync(dirPath);
    files.forEach(file => {
        const fullPath = path.join(dirPath, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            cleanDirectory(fullPath);
        } else {
            // Manter README.md e .gitkeep
            if (!file.toLowerCase().includes('readme') && !file.startsWith('.')) {
                fs.unlinkSync(fullPath);
            }
        }
    });

    // Se for 77--done e não tiver README, criar um
    if (dirPath.includes('77--done') && !fs.existsSync(path.join(dirPath, 'README.md'))) {
         fs.writeFileSync(path.join(dirPath, 'README.md'), '# 🏁 Tasks Concluídas\n\nTodas as tarefas finalizadas são arquivadas aqui.\n');
    }
}

/**
 * Limpa e reseta IDs de Agentes e Humanos
 */
function cleanIds(idsDir) {
    // 1. Limpar e resetar Agentes (AI-*.md)
    const agentsDir = path.join(idsDir, 'agents');
    if (fs.existsSync(agentsDir)) {
         resetAgentFiles(agentsDir);
    }
    // Também verificar na raiz de ids/ para retrocompatibilidade
    resetAgentFiles(idsDir);

    // 2. Limpar Humanos (players)
    const playersDir = path.join(idsDir, 'players');
    if (fs.existsSync(playersDir)) {
        const files = fs.readdirSync(playersDir);
        files.forEach(file => {
            const filePath = path.join(playersDir, file);
            // Se for template, mantém
            if (file.includes('TPL--')) return;

            // Se for arquivo de humano, deleta (para o usuário criar o dele limpo)
            // OU: Podemos criar um arquivo placeholder "HUMAN-EXAMPLE.md"
            fs.unlinkSync(filePath);
        });

        // Criar um placeholder para humano
        const placeholderContent = `---
type: player
id: HUMAN-EXAMPLE
role: owner
name: [Seu Nome Aqui]
---

# 👤 [Seu Nome]

> **Role**: Owner / Tech Lead
> **Estilo**: [Descreva seu estilo de trabalho]

## 🎯 Foco Atual
- Configuração inicial do projeto.
`;
        fs.writeFileSync(path.join(playersDir, 'HUMAN-EXAMPLE.md'), placeholderContent);
    }

    // Remover arquivos HUMAN-*.md soltos na raiz ids/
    const files = fs.readdirSync(idsDir);
    files.forEach(file => {
        if (file.startsWith('HUMAN-') && file.endsWith('.md')) {
            fs.unlinkSync(path.join(idsDir, file));
        }
    });
}

/**
 * Reseta o conteúdo dos arquivos de Agentes para o padrão limpo
 */
function resetAgentFiles(dir) {
    if (!fs.existsSync(dir)) return;

    const files = fs.readdirSync(dir);
    files.forEach(file => {
        if (!file.startsWith('AI-') || !file.endsWith('.md')) return;

        const filePath = path.join(dir, file);
        const agentName = file.replace('AI-', '').replace('.md', '');

        // Conteúdo limpo/placeholder para o Agente
        const cleanContent = `---
type: agent
id: AI-${agentName}
role: [Role do Agente]
---

# 🤖 ${agentName}

> **Core**: [Descrição da Personalidade/Função]
> **Especialidade**: [Áreas de foco]

## 🧠 Memória
- (Vazio)
`;
        fs.writeFileSync(filePath, cleanContent);
    });
}


// Executar
generateNewAiDoc();
