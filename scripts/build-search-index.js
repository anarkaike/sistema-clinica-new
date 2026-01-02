#!/usr/bin/env node

/**
 * Build Search Index - Indexa conteúdo para busca full-text
 *
 * Uso: node scripts/build-search-index.js
 */

const fs = require('fs');
const path = require('path');
const Fuse = require('fuse.js');

// Diretórios a indexar
const DIRS_TO_INDEX = [
  'tasks',
  'analysis',
  'manual',
  'concepts',
  'templates',
  'ids'
];

function readMarkdownFiles(dir) {
  const files = [];
  const fullDir = path.join(process.cwd(), '.ai-doc', dir);

  if (!fs.existsSync(fullDir)) {
    return files;
  }

  function walk(dirPath) {
    const items = fs.readdirSync(dirPath);
    for (const item of items) {
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walk(fullPath);
      } else if (item.endsWith('.md')) {
        const content = fs.readFileSync(fullPath, 'utf8');
        const relativePath = path.relative(path.join(process.cwd(), '.ai-doc'), fullPath);
        files.push({
          path: relativePath,
          content,
          title: extractTitle(content),
          type: dir,
          author: extractAuthor(content),
          tags: extractTags(content),
          status: extractStatus(content),
          date: extractDate(content)
        });
      }
    }
  }

  walk(fullDir);
  return files;
}

function extractTitle(content) {
  const match = content.match(/^# (.+)$/m);
  return match ? match[1] : '';
}

function extractAuthor(content) {
  const match = content.match(/^author:\s*(.+)$/m);
  return match ? match[1] : '';
}

function extractTags(content) {
  const match = content.match(/^tags:([\s\S]*?)(?=^---|$)/m);
  if (!match) return [];
  const tagsStr = match[1];
  return tagsStr.split('\n')
    .map(line => line.trim().replace(/^- /, ''))
    .filter(line => line && !line.startsWith('#'));
}

function extractStatus(content) {
  const match = content.match(/^status:\s*(.+)$/m);
  return match ? match[1] : '';
}

function extractDate(content) {
  const match = content.match(/^updated:\s*(.+)$/m) || content.match(/^created:\s*(.+)$/m);
  return match ? match[1] : '';
}

function buildIndex() {
  console.log('🏗️  Construindo índice de busca...');

  const documents = [];

  for (const dir of DIRS_TO_INDEX) {
    console.log(`📁 Indexando ${dir}...`);
    const files = readMarkdownFiles(dir);
    documents.push(...files);
  }

  // Configuração do Fuse.js
  const options = {
    keys: [
      { name: 'title', weight: 0.4 },
      { name: 'content', weight: 0.3 },
      { name: 'tags', weight: 0.2 },
      { name: 'author', weight: 0.1 }
    ],
    threshold: 0.3,
    includeScore: true,
    includeMatches: true
  };

  const index = Fuse.createIndex(options.keys, documents);

  // Salvar índice
  const indexPath = path.join(process.cwd(), '.ai-doc', 'memory', 'search-index.json');
  fs.mkdirSync(path.dirname(indexPath), { recursive: true });

  const indexData = {
    documents,
    index: index.toJSON(),
    created: new Date().toISOString(),
    version: '1.0.0'
  };

  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2));
  console.log(`✅ Índice salvo em ${indexPath}`);
  console.log(`📊 ${documents.length} documentos indexados`);
}

if (require.main === module) {
  buildIndex();
}

module.exports = { buildIndex, readMarkdownFiles };
