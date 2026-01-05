import fs from 'fs';
import path from 'path';
import validateTaskFile from './validate-task.js'; // Updated import path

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
  const destPath = path.join(destFolder, path.basename(sourceFile));
  fs.renameSync(sourceFile, destPath); // Using fs.renameSync instead of execSync
  console.log(`✅ Task movida para: ${destPath}`);
} catch (error) {
  console.error(`❌ Erro movendo task: ${error.message}`);
  process.exit(1);
}
