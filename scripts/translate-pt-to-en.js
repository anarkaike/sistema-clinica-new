#!/usr/bin/env node

/**
 * Script de tradução automática PT-BR → EN-US
 * Traduz chaves simples e comuns automaticamente
 */

const fs = require('fs');
const path = require('path');

// Dicionário de traduções comuns PT → EN
const translations = {
    // Ações
    'salvar': 'save',
    'cancelar': 'cancel',
    'editar': 'edit',
    'excluir': 'delete',
    'criar': 'create',
    'adicionar': 'add',
    'remover': 'remove',
    'enviar': 'send',
    'aplicar': 'apply',
    'fechar': 'close',
    'ver': 'view',
    'visualizar': 'view',
    'analisar': 'analyze',
    'confirmar': 'confirm',
    'limpar': 'clear',
    'atualizar': 'update',
    'sincronizar': 'sync',
    'copiar': 'copy',
    'exportar': 'export',
    'importar': 'import',
    'restaurar': 'restore',
    'gerar': 'generate',

    // Status
    'ativo': 'active',
    'inativo': 'inactive',
    'pendente': 'pending',
    'confirmado': 'confirmed',
    'cancelado': 'cancelled',
    'concluído': 'completed',
    'em andamento': 'in progress',

    // Campos comuns
    'nome': 'name',
    'email': 'email',
    'e-mail': 'email',
    'telefone': 'phone',
    'endereço': 'address',
    'descrição': 'description',
    'título': 'title',
    'subtítulo': 'subtitle',
    'imagem': 'image',
    'cor': 'color',
    'ícone': 'icon',
    'data': 'date',
    'hora': 'time',
    'valor': 'value',
    'preço': 'price',
    'total': 'total',
    'quantidade': 'quantity',
    'status': 'status',

    // UI
    'carregando': 'loading',
    'carregando...': 'loading...',
    'buscar': 'search',
    'filtrar': 'filter',
    'filtros': 'filters',
    'ações': 'actions',
    'anterior': 'previous',
    'próximo': 'next',
    'página': 'page',
    'de': 'of',
    'todos': 'all',
    'nenhum': 'none',
    'sim': 'yes',
    'não': 'no',

    // Mensagens
    'sucesso': 'success',
    'erro': 'error',
    'aviso': 'warning',
    'informação': 'info',
    'nenhum resultado encontrado': 'no results found',
    'nenhum registro encontrado': 'no records found',
    'clique em criar para começar': 'click create to start',

    // Termos médicos/clínicos
    'paciente': 'patient',
    'pacientes': 'patients',
    'procedimento': 'procedure',
    'procedimentos': 'procedures',
    'consulta': 'appointment',
    'agendamento': 'appointment',
    'profissional': 'professional',
    'profissionais': 'professionals',

    // Financeiro
    'receita': 'revenue',
    'despesa': 'expense',
    'despesas': 'expenses',
    'saldo': 'balance',
    'pagamento': 'payment',
    'desconto': 'discount',

    // Tempo
    'hoje': 'today',
    'ontem': 'yesterday',
    'semana': 'week',
    'mês': 'month',
    'ano': 'year',
    'dia': 'day',
    'hora': 'hour',
    'minuto': 'minute',
    'segundo': 'second',

    // Outros
    'usuário': 'user',
    'usuários': 'users',
    'configurações': 'settings',
    'relatório': 'report',
    'relatórios': 'reports',
    'dashboard': 'dashboard',
    'menu': 'menu',
    'perfil': 'profile',
    'notificações': 'notifications',
    'ajuda': 'help',
    'documentação': 'documentation',
    'suporte': 'support'
};

/**
 * Traduz uma string simples PT → EN
 */
function translateSimple(text) {
    if (!text || typeof text !== 'string') return text;

    const lower = text.toLowerCase().trim();

    // Tradução direta
    if (translations[lower]) {
        // Preservar capitalização
        if (text[0] === text[0].toUpperCase()) {
            return translations[lower].charAt(0).toUpperCase() + translations[lower].slice(1);
        }
        return translations[lower];
    }

    // Tradução de frases compostas
    for (const [pt, en] of Object.entries(translations)) {
        if (lower.includes(pt)) {
            return text.replace(new RegExp(pt, 'gi'), en);
        }
    }

    return text;
}

/**
 * Extrai valor de uma chave no objeto pt-BR
 */
function getValueFromPath(obj, path) {
    const keys = path.split('.');
    let current = obj;

    for (const key of keys) {
        if (current && typeof current === 'object' && key in current) {
            current = current[key];
        } else {
            return undefined;
        }
    }

    return current;
}

/**
 * Define valor em um caminho no objeto en-US
 */
function setValueAtPath(obj, path, value) {
    const keys = path.split('.');
    let current = obj;

    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!(key in current)) {
            current[key] = {};
        }
        current = current[key];
    }

    current[keys[keys.length - 1]] = value;
}

// Main
console.log('🤖 Iniciando tradução automática PT-BR → EN-US...\n');

const messagesDir = path.join(__dirname, '../resources/js/i18n/messages');
const missingKeysFile = path.join(__dirname, '../storage/app/private/reports/missing-keys-en-US.txt');

// Ler chaves faltantes
const missingKeys = fs.readFileSync(missingKeysFile, 'utf-8')
    .split('\n')
    .filter(k => k.trim());

console.log(`📝 Total de chaves faltantes: ${missingKeys.length}\n`);

// Ler pt-BR
const ptBRContent = fs.readFileSync(path.join(messagesDir, 'pt-BR.ts'), 'utf-8');
const ptBRMatch = ptBRContent.match(/const\s+\w+:\s*\w+\s*=\s*(\{[\s\S]*\});?\s*export/);

if (!ptBRMatch) {
    console.error('❌ Não foi possível extrair objeto pt-BR');
    process.exit(1);
}

// Avaliar objeto pt-BR (usando eval é seguro aqui pois é nosso próprio código)
const ptBR = eval(`(${ptBRMatch[1]})`);

// Ler en-US
const enUSContent = fs.readFileSync(path.join(messagesDir, 'en-US.ts'), 'utf-8');
const enUSMatch = enUSContent.match(/const\s+\w+:\s*\w+\s*=\s*(\{[\s\S]*\});?\s*export/);

if (!enUSMatch) {
    console.error('❌ Não foi possível extrair objeto en-US');
    process.exit(1);
}

const enUS = eval(`(${enUSMatch[1]})`);

// Traduzir chaves simples
let translated = 0;
let skipped = 0;

for (const key of missingKeys) {
    const ptValue = getValueFromPath(ptBR, key);

    if (ptValue === undefined) {
        console.log(`⚠️  Chave não encontrada em pt-BR: ${key}`);
        skipped++;
        continue;
    }

    // Traduzir apenas strings simples (não objetos ou arrays)
    if (typeof ptValue === 'string') {
        const enValue = translateSimple(ptValue);
        setValueAtPath(enUS, key, enValue);

        if (enValue !== ptValue) {
            console.log(`✅ ${key}: "${ptValue}" → "${enValue}"`);
            translated++;
        } else {
            console.log(`⏭️  ${key}: "${ptValue}" (sem tradução)`);
            skipped++;
        }
    } else if (typeof ptValue === 'boolean' || typeof ptValue === 'number') {
        // Copiar valores booleanos e numéricos diretamente
        setValueAtPath(enUS, key, ptValue);
        console.log(`📋 ${key}: ${ptValue} (copiado)`);
        translated++;
    } else {
        console.log(`⏭️  ${key}: [${typeof ptValue}] (complexo, pular)`);
        skipped++;
    }
}

// Salvar en-US atualizado
const newEnUSContent = enUSContent.replace(
    /const\s+\w+:\s*\w+\s*=\s*\{[\s\S]*\};?\s*export/,
    `const enUS: MessageSchema = ${JSON.stringify(enUS, null, 2)};\n\nexport`
);

fs.writeFileSync(path.join(messagesDir, 'en-US.ts'), newEnUSContent);

console.log(`\n📊 Resumo:`);
console.log(`✅ Traduzidas: ${translated}`);
console.log(`⏭️  Puladas: ${skipped}`);
console.log(`📝 Total: ${missingKeys.length}`);

console.log(`\n💾 Arquivo en-US.ts atualizado!`);
