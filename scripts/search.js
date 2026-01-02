#!/usr/bin/env node

/**
 * Search CLI - Busca full-text no kernel
 *
 * Uso: node scripts/search.js "termo de busca"
 * Ou: npm run ai:search "termo"
 */

const fs = require('fs');
const path = require('path');
const Fuse = require('fuse.js');
const chalk = require('chalk');

function loadIndex() {
  const indexPath = path.join(process.cwd(), '.ai-doc', 'memory', 'search-index.json');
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
        const snippet = doc.content.slice(Math.max(0, match.indices[0][0] - 50), match.indices[0][1] + 50);
        console.log(chalk.white(`   Conteúdo: ...${highlightMatches(snippet, match)}...`));
      }
    }
  }

  console.log();
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log(chalk.red('❌ Uso: npm run ai:search "termo de busca"'));
    process.exit(1);
  }

  const query = args.join(' ');
  console.log(chalk.cyan(`🔍 Buscando por: "${query}"\n`));

  try {
    const results = search(query);

    if (results.length === 0) {
      console.log(chalk.yellow('Nenhum resultado encontrado.'));
    } else {
      console.log(chalk.green(`Encontrados ${results.length} resultados:\n`));
      results.forEach(result => formatResult(result, query));
    }
  } catch (error) {
    console.error(chalk.red('Erro na busca:', error.message));
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { search, loadIndex };
