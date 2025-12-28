#!/usr/bin/env node
import { existsSync, mkdirSync, rmSync } from 'fs';
import { dirname, resolve } from 'path';
import { spawn } from 'child_process';

const authStatePath = resolve(process.cwd(), 'tests/playwright/.auth/user.json');
const authDir = dirname(authStatePath);

function removeExistingState() {
  if (existsSync(authStatePath)) {
    rmSync(authStatePath);
    console.log(`[playwright-auth] Removido storageState antigo em ${authStatePath}`);
  }
}

function ensureAuthDir() {
  if (!existsSync(authDir)) {
    mkdirSync(authDir, { recursive: true });
  }
}

function runSetupProject() {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(
      'npx',
      ['playwright', 'test', '--project=setup'],
      { stdio: 'inherit', shell: process.platform === 'win32' }
    );

    child.on('exit', (code) => {
      if (code === 0) {
        resolvePromise(code);
      } else {
        rejectPromise(new Error(`playwright setup falhou com código ${code}`));
      }
    });
  });
}

async function main() {
  try {
    ensureAuthDir();
    removeExistingState();
    await runSetupProject();
    console.log('[playwright-auth] storageState regenerado com sucesso.');
  } catch (error) {
    console.error('[playwright-auth] Erro ao regenerar storageState:', error.message || error);
    process.exitCode = 1;
  }
}

main();
