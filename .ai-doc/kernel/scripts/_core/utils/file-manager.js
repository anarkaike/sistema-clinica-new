import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../../..');
const backupsRoot = path.join(projectRoot, '.ai-doc', '.backups');
const systemConfigPath = path.join(projectRoot, '.ai-doc', 'data', 'memory', 'system-config.json');

/**
 * Gera um timestamp formatado para backups (YYYY-MM-DD--HH-MM-SS)
 */
export function getTimestamp() {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}--${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
}

/**
 * Garante que o diretório pai do arquivo exista
 */
export function ensureDirectory(filePath) {
    const dirname = path.dirname(filePath);
    if (!fs.existsSync(dirname)) {
        fs.mkdirSync(dirname, { recursive: true });
    }
}

/**
 * Cria um backup do arquivo se ele existir
 */
export function createBackup(filePath) {
    const config = readSystemConfig();
    if (config?.backup?.enabled === false) {
        return;
    }

    if (fs.existsSync(filePath)) {
        const timestamp = getTimestamp();
        const absolutePath = path.resolve(filePath);
        const relativePath = path.relative(projectRoot, absolutePath);
        const sourceDir = path.dirname(relativePath);
        const extension = path.extname(filePath);
        const baseName = path.basename(filePath, extension) || 'backup';
        const backupDir = path.join(backupsRoot, sourceDir);
        ensureDirectory(path.join(backupDir, `${baseName}.tmp`));

        const backupPath = path.join(backupDir, `${baseName}--${timestamp}${extension}`);
        ensureDirectory(backupPath);
        fs.copyFileSync(filePath, backupPath);
        console.log(`📦 Backup criado: ${path.relative(projectRoot, backupPath)}`);
    }
}

function readSystemConfig() {
    if (!fs.existsSync(systemConfigPath)) {
        return {};
    }

    try {
        const raw = fs.readFileSync(systemConfigPath, 'utf8');
        return JSON.parse(raw);
    } catch {
        return {};
    }
}

export function getBackupRetentionDays() {
    const config = readSystemConfig();
    if (config?.backup?.retention_days && Number.isInteger(config.backup.retention_days)) {
        return config.backup.retention_days;
    }

    return 7;
}

export function cleanOldBackups(retentionDays = getBackupRetentionDays()) {
    if (!fs.existsSync(backupsRoot)) return { removed: 0, retentionDays };

    const threshold = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
    let removed = 0;

    const walk = (dir) => {
        if (!fs.existsSync(dir)) return;

        const entries = fs.readdirSync(dir, { withFileTypes: true });

        entries.forEach((entry) => {
            const fullPath = path.join(dir, entry.name);

            if (entry.isDirectory()) {
                walk(fullPath);
                const remaining = fs.existsSync(fullPath) ? fs.readdirSync(fullPath) : [];
                if (remaining.length === 0) {
                    fs.rmdirSync(fullPath);
                }
                return;
            }

            const stats = fs.statSync(fullPath);
            if (stats.mtimeMs < threshold) {
                fs.unlinkSync(fullPath);
                removed += 1;
            }
        });
    };

    walk(backupsRoot);
    return { removed, retentionDays };
}

/**
 * Tenta escrever no arquivo lidando com erros de permissão (EACCES)
 */
export function safeWriteFile(filePath, content) {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
    } catch (error) {
        if (error.code === 'EACCES') {
            console.warn(`⚠️ Permissão negada em ${filePath}. Tentando recriar o arquivo...`);
            // Se falhar, tenta deletar e recriar (para resetar ownership)
            if (fs.existsSync(filePath)) {
                // Tenta ler para não perder nada se não leu antes
                const tempContent = fs.readFileSync(filePath, 'utf8');
                // Salva backup antes de deletar
                createBackup(filePath);
                fs.unlinkSync(filePath);
            }
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Arquivo recriado com sucesso: ${filePath}`);
        } else {
            throw error;
        }
    }
}

/**
 * Injeta ou substitui conteúdo entre marcadores em um arquivo.
 * Preserva todo conteúdo fora dos marcadores.
 * Suporta remoção de marcadores depreciados.
 *
 * @param {string} filePath Caminho do arquivo
 * @param {string} contentToInject Conteúdo a ser inserido
 * @param {string} startMarker Marcador de início
 * @param {string} endMarker Marcador de fim
 * @param {Array<{start: string, end: string}>} deprecatedMarkers Lista de pares de marcadores antigos para remover/substituir
 */
export function updateFileWithMarkers(filePath, contentToInject, startMarker, endMarker, deprecatedMarkers = []) {
    ensureDirectory(filePath);

    let fileContent = '';

    // Se arquivo não existe, cria novo
    if (!fs.existsSync(filePath)) {
        console.log(`📄 Criando novo arquivo: ${filePath}`);
        fileContent = '';
    } else {
        fileContent = fs.readFileSync(filePath, 'utf8');
        createBackup(filePath);
    }

    // 1. Limpeza de marcadores depreciados
    if (deprecatedMarkers && deprecatedMarkers.length > 0) {
        for (const oldMarker of deprecatedMarkers) {
            const oldRegex = new RegExp(`${escapeRegExp(oldMarker.start)}[\\s\\S]*?${escapeRegExp(oldMarker.end)}`, 'g');
            if (oldRegex.test(fileContent)) {
                console.log(`🧹 Removendo bloco depreciado em: ${path.basename(filePath)}`);
                // Remove o bloco antigo (poderíamos substituir, mas vamos remover e deixar o novo ser inserido/atualizado pela lógica principal)
                // Se quisermos substituir no lugar, teríamos que ter certeza que é isso que queremos.
                // A lógica mais segura é: remove o velho, e deixa o script adicionar o novo no final ou onde o novo já estiver.
                fileContent = fileContent.replace(oldRegex, '');
                // Remove linhas em branco extras que podem ter sobrado
                fileContent = fileContent.replace(/\n\n\n+/g, '\n\n');
            }
        }
    }

    const wrappedContent = `\n${startMarker}\n\n${contentToInject.trim()}\n\n${endMarker}\n`;
    const regex = new RegExp(`${escapeRegExp(startMarker)}[\\s\\S]*?${escapeRegExp(endMarker)}`, 'g');

    if (regex.test(fileContent)) {
        // Substitui bloco existente (preservando o resto do arquivo)
        console.log(`🔄 Atualizando bloco existente em: ${path.basename(filePath)}`);
        fileContent = fileContent.replace(regex, wrappedContent.trim());
    } else {
        // Adiciona ao final (preservando conteúdo anterior)
        console.log(`➕ Adicionando novo bloco em: ${path.basename(filePath)}`);
        fileContent = (fileContent.trim() + '\n\n' + wrappedContent).trim() + '\n';
    }

    safeWriteFile(filePath, fileContent);
}

/**
 * Utilitário para escapar strings para Regex
 */
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
