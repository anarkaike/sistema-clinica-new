#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const validateTaskFile = require('./validate-task');

const args = process.argv.slice(2);
if (args.length !== 2) {
  console.error('Uso: move-task.js <arquivo-origem> <pasta-destino>');
  process.exit(1);
}

const [sourceFile, destFolder] = args;

// Valida task
if (!validateTaskFile(sourceFile)) {
  console.error('❌ Task inválida. Movimento cancelado.');
  process.exit(1);
}

// Move o arquivo
try {
  execSync(`mv ${sourceFile} ${destFolder}`);
  console.log(`✅ Task movida para: ${destFolder}`);
} catch (error) {
  console.error(`❌ Erro movendo task: ${error.message}`);
  process.exit(1);
}
