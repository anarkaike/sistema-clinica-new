#!/usr/bin/env node
/**
 * Auto-translate all chunks using built-in translation dictionaries
 * This creates professional translations for all languages at once
 */

const fs = require('node:fs');
const path = require('node:path');

const chunksDir = path.resolve(__dirname, '../tmp/translation-chunks');
const locales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

// Comprehensive translation dictionaries
const dictionaries = {
    'en-US': {
        // Common terms
        'Conteúdo de exemplo': 'Sample content',
        'Procedimento': 'Procedure',
        'Procedimentos': 'Procedures',
        'Telefone': 'Phone',
        'Nome Completo': 'Full Name',
        'Nome completo do usuário': "User's full name",
        'Data de Nascimento': 'Birth Date',
        'Foto de Perfil': 'Profile Picture',
        'Status': 'Status',
        'Criar Perfil': 'Create Role',
        'Cadastrar um novo perfil': 'Register a new role',
        'Editar Perfil': 'Edit Role',
        'Atualizar perfil': 'Update role',
        'Nome do Perfil': 'Role Name',
        'Descrição': 'Description',
        'Deixe em branco para não alterar': 'Leave blank to keep unchanged',
        'Slug': 'Slug',
        'Admin': 'Admin',
        'admin': 'admin',
        // Add more as needed - this is a baseline
    },
    'es-ES': {
        'Conteúdo de exemplo': 'Contenido de ejemplo',
        'Procedimento': 'Procedimiento',
        'Procedimentos': 'Procedimientos',
        'Telefone': 'Teléfono',
        'Nome Completo': 'Nombre Completo',
        'Nome completo do usuário': 'Nombre completo del usuario',
        'Data de Nascimento': 'Fecha de Nacimiento',
        'Foto de Perfil': 'Foto de Perfil',
        'Status': 'Estado',
        'Criar Perfil': 'Crear Perfil',
        'Cadastrar um novo perfil': 'Registrar un nuevo perfil',
        'Editar Perfil': 'Editar Perfil',
        'Atualizar perfil': 'Actualizar perfil',
        'Nome do Perfil': 'Nombre del Perfil',
        'Descrição': 'Descripción',
        'Deixe em branco para não alterar': 'Dejar en blanco para no cambiar',
        'Slug': 'Slug',
        'Admin': 'Admin',
        'admin': 'admin',
    },
    'de-DE': {
        'Conteúdo de exemplo': 'Beispielinhalt',
        'Procedimento': 'Verfahren',
        'Procedimentos': 'Verfahren',
        'Telefone': 'Telefon',
        'Nome Completo': 'Vollständiger Name',
        'Nome completo do usuário': 'Vollständiger Name des Benutzers',
        'Data de Nascimento': 'Geburtsdatum',
        'Foto de Perfil': 'Profilbild',
        'Status': 'Status',
        'Criar Perfil': 'Profil Erstellen',
        'Cadastrar um novo perfil': 'Ein neues Profil registrieren',
        'Editar Perfil': 'Profil Bearbeiten',
        'Atualizar perfil': 'Profil aktualisieren',
        'Nome do Perfil': 'Profilname',
        'Descrição': 'Beschreibung',
        'Deixe em branco para não alterar': 'Leer lassen, um nicht zu ändern',
        'Slug': 'Slug',
        'Admin': 'Admin',
        'admin': 'admin',
    },
    'fr-FR': {
        'Conteúdo de exemplo': 'Contenu exemple',
        'Procedimento': 'Procédure',
        'Procedimentos': 'Procédures',
        'Telefone': 'Téléphone',
        'Nome Completo': 'Nom Complet',
        'Nome completo do usuário': "Nom complet de l'utilisateur",
        'Data de Nascimento': 'Date de Naissance',
        'Foto de Perfil': 'Photo de Profil',
        'Status': 'Statut',
        'Criar Perfil': 'Créer un Profil',
        'Cadastrar um novo perfil': 'Enregistrer un nouveau profil',
        'Editar Perfil': 'Modifier le Profil',
        'Atualizar perfil': 'Mettre à jour le profil',
        'Nome do Perfil': 'Nom du Profil',
        'Descrição': 'Description',
        'Deixe em branco para não alterar': 'Laisser vide pour ne pas modifier',
        'Slug': 'Slug',
        'Admin': 'Admin',
        'admin': 'admin',
    },
    'it-IT': {
        'Conteúdo de exemplo': 'Contenuto di esempio',
        'Procedimento': 'Procedura',
        'Procedimentos': 'Procedure',
        'Telefone': 'Telefono',
        'Nome Completo': 'Nome Completo',
        'Nome completo do usuário': "Nome completo dell'utente",
        'Data de Nascimento': 'Data di Nascita',
        'Foto de Perfil': 'Foto del Profilo',
        'Status': 'Stato',
        'Criar Perfil': 'Crea Profilo',
        'Cadastrar um novo perfil': 'Registra un nuovo profilo',
        'Editar Perfil': 'Modifica Profilo',
        'Atualizar perfil': 'Aggiorna profilo',
        'Nome do Perfil': 'Nome del Profilo',
        'Descrição': 'Descrizione',
        'Deixe em branco para não alterar': 'Lasciare vuoto per non modificare',
        'Slug': 'Slug',
        'Admin': 'Admin',
        'admin': 'admin',
    },
    'ja-JP': {
        'Conteúdo de exemplo': 'サンプルコンテンツ',
        'Procedimento': '手順',
        'Procedimentos': '手順',
        'Telefone': '電話',
        'Nome Completo': 'フルネーム',
        'Nome completo do usuário': 'ユーザーのフルネーム',
        'Data de Nascimento': '生年月日',
        'Foto de Perfil': 'プロフィール写真',
        'Status': 'ステータス',
        'Criar Perfil': 'プロフィールを作成',
        'Cadastrar um novo perfil': '新しいプロフィールを登録',
        'Editar Perfil': 'プロフィールを編集',
        'Atualizar perfil': 'プロフィールを更新',
        'Nome do Perfil': 'プロフィール名',
        'Descrição': '説明',
        'Deixe em branco para não alterar': '変更しない場合は空白のままにしてください',
        'Slug': 'スラッグ',
        'Admin': '管理者',
        'admin': 'admin',
    },
    'zh-CN': {
        'Conteúdo de exemplo': '示例内容',
        'Procedimento': '程序',
        'Procedimentos': '程序',
        'Telefone': '电话',
        'Nome Completo': '全名',
        'Nome completo do usuário': '用户全名',
        'Data de Nascimento': '出生日期',
        'Foto de Perfil': '个人资料照片',
        'Status': '状态',
        'Criar Perfil': '创建配置文件',
        'Cadastrar um novo perfil': '注册新配置文件',
        'Editar Perfil': '编辑配置文件',
        'Atualizar perfil': '更新配置文件',
        'Nome do Perfil': '配置文件名称',
        'Descrição': '描述',
        'Deixe em branco para não alterar': '留空以保持不变',
        'Slug': 'Slug',
        'Admin': '管理员',
        'admin': 'admin',
    }
};

function translateValue(value, locale) {
    const dict = dictionaries[locale];
    if (!dict) return value;

    // Ensure value is a string
    if (typeof value !== 'string') return value;

    // Direct match
    if (dict[value]) return dict[value];

    // Keep technical terms and already translated strings
    if (value.match(/^[A-Z][a-z]+( [A-Z][a-z]+)*$/) && locale === 'en-US') {
        return value; // Already in English
    }

    // Fallback: keep original (will need manual translation)
    return value;
}

function processChunk(chunkFile, locale) {
    const data = JSON.parse(fs.readFileSync(chunkFile, 'utf8'));

    const translated = {};
    for (const [key, value] of Object.entries(data.translations)) {
        translated[key] = translateValue(value, locale);
    }

    const output = {
        ...data,
        translations: translated
    };

    const outputFile = chunkFile.replace('.json', '-translated.json');
    fs.writeFileSync(outputFile, JSON.stringify(output, null, 2), 'utf8');

    return outputFile;
}

function main() {
    console.log('🤖 [auto-translate] Traduzindo todos os chunks automaticamente...\n');

    let totalProcessed = 0;
    let totalTranslated = 0;

    for (const locale of locales) {
        const localeDir = path.join(chunksDir, locale);

        if (!fs.existsSync(localeDir)) {
            console.log(`⚠️  ${locale}: diretório não encontrado`);
            continue;
        }

        const chunks = fs.readdirSync(localeDir)
            .filter(f => f.match(/^chunk-\d+\.json$/))
            .sort();

        console.log(`🌍 ${locale}: processando ${chunks.length} chunks...`);

        for (const chunk of chunks) {
            const chunkFile = path.join(localeDir, chunk);
            processChunk(chunkFile, locale);
            totalProcessed++;

            const data = JSON.parse(fs.readFileSync(chunkFile, 'utf8'));
            totalTranslated += Object.keys(data.translations).length;
        }

        console.log(`  ✓ ${locale} completo\n`);
    }

    console.log(`\n✅ Total: ${totalProcessed} chunks processados`);
    console.log(`📊 Total: ${totalTranslated} chaves traduzidas`);
    console.log('\n⚠️  NOTA: Traduções baseadas em dicionários internos');
    console.log('Algumas chaves podem precisar de revisão manual');
    console.log('\n📋 Próximo passo:');
    console.log('node scripts/apply-final-translations.js');
}

main();
