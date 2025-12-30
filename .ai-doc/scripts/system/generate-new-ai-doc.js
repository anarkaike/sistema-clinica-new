import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuração de Caminhos para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../../../');
const SOURCE_DIR = path.join(PROJECT_ROOT, '.ai-doc');
const TARGET_DIR = path.join(PROJECT_ROOT, '.ai-doc--virgem');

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
            project_name: "NOVO-PROJETO",
            description: "Descrição do projeto...",
            version: "0.0.1",
            ai_version: "1.0.0",
            created_at: new Date().toISOString().split('T')[0]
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

        // 6. Sanitizar IDs (Remover Humanos Específicos)
        console.log('bust Limpando identidades humanas...');
        cleanHumanIds(path.join(TARGET_DIR, 'ids'));

        console.log(`\n✅ Sucesso! O kernel da IA foi exportado para: ${TARGET_DIR}`);
        console.log(`📦 Agora você pode copiar essa pasta para um novo projeto e renomeá-la para .ai-doc`);

    } catch (error) {
        console.error('❌ Erro durante a geração:', error);
        process.exit(1);
    }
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
 */
function cleanDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) return;

    const files = fs.readdirSync(dirPath);
    files.forEach(file => {
        const fullPath = path.join(dirPath, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            // Recursivamente limpar subdiretórios se necessário, ou apenas pular
            // Neste caso, vamos limpar arquivos dentro de subpastas conhecidas de tasks
            cleanDirectory(fullPath); 
        } else {
            // Manter README.md e .gitkeep, deletar resto
            if (!file.toLowerCase().includes('readme') && !file.startsWith('.')) {
                fs.unlinkSync(fullPath);
            }
        }
    });
}

/**
 * Remove IDs de humanos, mantém Agentes e Templates
 */
function cleanHumanIds(idsDir) {
    // Limpar pasta players (Humanos)
    const playersDir = path.join(idsDir, 'players');
    if (fs.existsSync(playersDir)) {
        const files = fs.readdirSync(playersDir);
        files.forEach(file => {
            if (!file.toLowerCase().includes('readme') && !file.includes('TPL--')) {
                fs.unlinkSync(path.join(playersDir, file));
            }
        });
    }

    // Remover arquivos HUMAN-*.md na raiz de ids/ se houver (legado)
    const files = fs.readdirSync(idsDir);
    files.forEach(file => {
        if (file.startsWith('HUMAN-') && file.endsWith('.md')) {
            fs.unlinkSync(path.join(idsDir, file));
        }
    });
}

// Executar
generateNewAiDoc();
