#!/usr/bin/env node

/**
 * Search CLI - Busca full-text no kernel
 *
 * Uso: node scripts/search.js "termo de busca"
 * Ou: npm run ai:search "termo"
 */

import fs from 'fs';
import path from 'path';
import Fuse from 'fuse.js';
import chalk from 'chalk';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

function loadIndex() {
  const indexPath = path.join(projectRoot, '.ai-doc', 'data', 'memory', 'search-index.json');
  if (!fs.existsSync(indexPath)) {
    console.error(chalk.red('❌ Índice de busca não encontrado. Execute primeiro: npm run ai:build-search-index'));
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  const index = Fuse.parseIndex(data.index);
  return { documents: data.documents, index };
}

function search(query, options = {}) {
  const { documents, index } = loadIndex();

  // Configuração da busca
  const searchOptions = {
    keys: [
      { name: 'title', weight: 0.4 },
      { name: 'content', weight: 0.3 },
      { name: 'tags', weight: 0.2 },
      { name: 'author', weight: 0.1 }
    ],
    threshold: 0.3,
    includeScore: true,
    includeMatches: true,
    ...options
  };

  const fuse = new Fuse(documents, searchOptions, index);

  return fuse.search(query, { limit: 20 });
}

function highlightMatches(text, matches) {
  if (!matches || !Array.isArray(matches)) return text;

  let result = text;
  matches.sort((a, b) => b.indices[0][0] - a.indices[0][0]); // Sort by start index descending

  for (const match of matches) {
    if (!match.indices || !match.indices[0]) continue;
    const [start, end] = match.indices[0];
    const before = result.slice(0, start);
    const matched = result.slice(start, end + 1);
    const after = result.slice(end + 1);
    result = before + chalk.yellow.bold(matched) + after;
  }

  return result;
}

function formatResult(result, query) {
  const doc = result.item;
  const score = (1 - result.score).toFixed(2);

  console.log(chalk.blue(`📄 ${doc.title || doc.path}`));
  console.log(chalk.gray(`   Caminho: ${doc.path}`));
  console.log(chalk.gray(`   Tipo: ${doc.type} | Autor: ${doc.author || 'N/A'} | Status: ${doc.status || 'N/A'}`));
  console.log(chalk.gray(`   Relevância: ${score}`));

  if (result.matches) {
    for (const match of result.matches) {
      if (match.key === 'title' && doc.title) {
        console.log(chalk.green(`   Título: ${highlightMatches(doc.title, match)}`));
      } else if (match.key === 'content') {
        const snippet = doc.content.slice(Math.max(0, match.indices[0][0] - 50), match.indices[0][1] + 50).replace(/\n/g, ' ');
        console.log(chalk.white(`   Trecho: ...${highlightMatches(snippet, match)}...`));
      }
    }
  }
  console.log('');
}

// Executar CLI se chamado diretamente
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const query = process.argv.slice(2).join(' ');
  if (!query) {
    console.log(chalk.yellow('⚠️  Forneça um termo de busca.'));
    console.log('Exemplo: npm run ai:search "deploy"');
    process.exit(0);
  }

  console.log(chalk.bold(`🔍 Buscando por: "${query}"...`));
  const results = search(query);

  if (results.length === 0) {
    console.log(chalk.red('❌ Nenhum resultado encontrado.'));
  } else {
    console.log(chalk.green(`✅ ${results.length} resultados encontrados:`));
    console.log('');
    results.forEach(r => formatResult(r, query));
  }
}

export { search, loadIndex };
