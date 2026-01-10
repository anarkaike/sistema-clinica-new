#!/usr/bin/env node
/**
 * Translate English placeholders to Portuguese in pt-BR.ts
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const ptBRFile = path.join(messagesDir, 'pt-BR.ts');

// Translation dictionary for common terms
const translations = {
    // Actions
    'Create': 'Criar',
    'Edit': 'Editar',
    'Update': 'Atualizar',
    'Delete': 'Excluir',
    'Save': 'Salvar',
    'Cancel': 'Cancelar',
    'New': 'Novo',
    'Add': 'Adicionar',
    'Remove': 'Remover',
    'Search': 'Buscar',
    'Filter': 'Filtrar',
    'Upload': 'Enviar',
    'Download': 'Baixar',
    'Copy': 'Copiar',
    'Yes': 'Sim',
    'No': 'Não',
    'Error': 'Erro',
    'Loading': 'Carregando',
    'Preview': 'Visualizar',

    // Nouns
    'Title': 'Título',
    'Subtitle': 'Subtítulo',
    'Description': 'Descrição',
    'Status': 'Status',
    'Price': 'Preço',
    'Duration': 'Duração',
    'Active': 'Ativo',
    'Inactive': 'Inativo',
    'Categories': 'Categorias',
    'Category': 'Categoria',
    'Count': 'Contagem',
    'Actions': 'Ações',
    'Procedures': 'Procedimentos',
    'Examples': 'Exemplos',
    'Standard': 'Padrão',
    'Custom': 'Personalizado',
    'Phone': 'Telefone',

    // Compound terms
    'Create title': 'Criar título',
    'Create subtitle': 'Criar subtítulo',
    'Edit title': 'Editar título',
    'Edit subtitle': 'Editar subtítulo',
    'New sale': 'Nova venda',
    'Edit sale': 'Editar venda',
    'Save failed': 'Falha ao salvar',
    'Search placeholder': 'Digite para buscar',
    'New api key': 'Nova chave API',
    'Edit api key': 'Editar chave API',
    'Copy secret': 'Copiar segredo',
    'Secret warning': 'Aviso de segredo',
    'Channel email': 'Canal e-mail',
    'Channel whatsapp': 'Canal WhatsApp',
    'Channel push': 'Canal push',
    'Price promotional': 'Preço promocional',
    'Package only': 'Apenas pacote',
    'Enter phone': 'Digite o telefone',

    // Specific translations
    'Start time': 'Hora de início',
    'End time': 'Hora de término',
    'User patient id': 'ID do paciente',
    'User id': 'ID do usuário',
    'Service id': 'ID do serviço',
    'Notes public': 'Observações públicas',
    'Notes private': 'Observações privadas',
    'Created': 'Criado',
    'Updated': 'Atualizado',
    'Created at': 'Criado em',
    'Created period': 'Período de criação',
    'Badge active': 'Emblema ativo',
    'Badge inactive': 'Emblema inativo',
    'Notification matrix': 'Matriz de notificações',
    'Notification event': 'Evento de notificação',
    'Specialization': 'Especialização',
    'License number': 'Número de registro',
    'Bio': 'Biografia',
    'Save changes': 'Salvar alterações',

    // Sales specific
    'Creating new sale': 'Criando nova venda',
    'Editing sale': 'Editando venda',
    'Itens da venda': 'Itens da venda',

    // API Keys
    'Editing api key': 'Editando chave API',
    'Creating new api key': 'Criando nova chave API',
    'Secret created': 'Segredo criado',
    'Secret created description': 'Guarde este segredo em local seguro. Ele não será exibido novamente.',

    // Form fields
    'Quantidade': 'Quantidade',
    'Preco unitario': 'Preço unitário',
    'Valor': 'Valor',

    // Components
    'Conteudo do card': 'Conteúdo do card',
    'Soft subtitle': 'Subtítulo suave',
    'Header vs body': 'Cabeçalho vs corpo',
    'Header vs body subtitle': 'Subtítulo cabeçalho vs corpo',
    'Title header': 'Título do cabeçalho',
    'Subtitle header': 'Subtítulo do cabeçalho',
    'Multiple open': 'Múltiplos abertos',
    'Accordion header': 'Cabeçalho do acordeão',
    'Only one open': 'Apenas um aberto',
    'Nested': 'Aninhado',
    'Nested inside': 'Aninhado dentro',
    'No border': 'Sem borda',
    'Custom icon': 'Ícone personalizado',
    'Dynamic': 'Dinâmico',
    'Ten panels': 'Dez painéis',
    'Actives': 'Ativos',
    'Custom style': 'Estilo personalizado',
    'Two layers': 'Duas camadas',
    'Double nested': 'Duplamente aninhado',
    'Appearance soft': 'Aparência suave',
    'Appearance solid': 'Aparência sólida',
    'Appearance outline': 'Aparência contorno',
    'Appearance ghost': 'Aparência fantasma',
    'Erro simples': 'Erro simples',
    'Erro multiplo': 'Erro múltiplo',
    'Simulacao de progresso': 'Simulação de progresso',
    'Progresso com multiple': 'Progresso com múltiplos'
};

function loadTsModule(filePath) {
    const source = fs.readFileSync(filePath, 'utf8');
    const transpiled = ts.transpileModule(source, {
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ES2019,
            jsx: ts.JsxEmit.Preserve,
            esModuleInterop: true,
        },
        fileName: path.basename(filePath),
    }).outputText;

    const script = new vm.Script(transpiled, { filename: filePath });
    const module = { exports: {} };
    const sandbox = { module, exports: module.exports, require };
    script.runInNewContext(sandbox);
    return module.exports && module.exports.default ? module.exports.default : module.exports;
}

function flattenObject(obj, prefix = '', result = {}) {
    for (const [key, value] of Object.entries(obj)) {
        const newKey = prefix ? `${prefix}.${key}` : key;
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            flattenObject(value, newKey, result);
        } else {
            result[newKey] = value;
        }
    }
    return result;
}

function unflattenObject(flat) {
    const result = {};
    for (const [key, value] of Object.entries(flat)) {
        const parts = key.split('.');
        let current = result;
        for (let i = 0; i < parts.length - 1; i++) {
            if (!(parts[i] in current)) {
                current[parts[i]] = {};
            }
            current = current[parts[i]];
        }
        current[parts[parts.length - 1]] = value;
    }
    return result;
}

function objectToTypeScript(obj, indent = 0) {
    const spaces = '  '.repeat(indent);
    const innerSpaces = '  '.repeat(indent + 1);

    if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
        if (Array.isArray(obj)) return JSON.stringify(obj);
        if (typeof obj === 'string') {
            return `'${obj.replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
        }
        return JSON.stringify(obj);
    }

    const entries = Object.entries(obj);
    if (entries.length === 0) return '{}';

    const lines = entries.map(([key, value]) => {
        const needsQuotes = /[^a-zA-Z0-9_$]/.test(key) || /^\d/.test(key);
        const keyStr = needsQuotes ? `'${key}'` : key;

        if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
            return `${innerSpaces}${keyStr}: ${objectToTypeScript(value, indent + 1)}`;
        } else {
            return `${innerSpaces}${keyStr}: ${objectToTypeScript(value, indent + 1)}`;
        }
    });

    return `{\n${lines.join(',\n')}\n${spaces}}`;
}

function translateValue(value) {
    if (typeof value !== 'string') return value;

    // Direct match
    if (translations[value]) {
        return translations[value];
    }

    // Try case-insensitive match
    const lowerValue = value.toLowerCase();
    for (const [en, pt] of Object.entries(translations)) {
        if (en.toLowerCase() === lowerValue) {
            return pt;
        }
    }

    // Keep if already in Portuguese or technical term
    return value;
}

function main() {
    console.log('🌍 [translate-pt] Traduzindo placeholders para português...\n');

    const ptBRObj = loadTsModule(ptBRFile);
    const ptBRFlat = flattenObject(ptBRObj);

    let translated = 0;
    const changes = [];

    for (const [key, value] of Object.entries(ptBRFlat)) {
        const newValue = translateValue(value);
        if (newValue !== value) {
            changes.push({ key, old: value, new: newValue });
            ptBRFlat[key] = newValue;
            translated++;
        }
    }

    if (translated === 0) {
        console.log('✅ Nenhuma tradução necessária!');
        return;
    }

    console.log(`📊 ${translated} valores traduzidos:\n`);

    for (const { key, old, new: newVal } of changes.slice(0, 20)) {
        console.log(`  ${key}`);
        console.log(`    "${old}" → "${newVal}"`);
    }

    if (changes.length > 20) {
        console.log(`  ... e mais ${changes.length - 20} traduções`);
    }

    // Save
    const ptBRUnflattened = unflattenObject(ptBRFlat);
    const ptBRContent = `import { MessageSchema } from '../index';

const ptBR: MessageSchema = ${objectToTypeScript(ptBRUnflattened)};

export default ptBR;
`;

    // Backup
    const backupFile = ptBRFile.replace('.ts', '.pre-translate.backup.ts');
    if (!fs.existsSync(backupFile)) {
        fs.copyFileSync(ptBRFile, backupFile);
    }

    fs.writeFileSync(ptBRFile, ptBRContent, 'utf8');

    console.log(`\n✅ Arquivo atualizado: pt-BR.ts`);
    console.log('🔄 Execute: node scripts/complete-translations.js');
}

main();
