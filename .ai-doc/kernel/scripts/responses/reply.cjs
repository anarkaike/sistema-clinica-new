#!/usr/bin/env node

/**
 * Wrapper oficial para montar respostas do kernel.
 * Garante sincronização de personas/contexto antes de delegar ao formatter.
 *
 * Uso: node reply.cjs --template default --data ... --set SUMMARY_GOAL="..."
 */

const { spawnSync } = require('child_process');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '../../../..');
const FORMATTER = path.resolve(__dirname, 'format.cjs');

function runOrExit(command, args) {
    const result = spawnSync(command, args, {
        cwd: ROOT_DIR,
        stdio: 'inherit',
        env: process.env
    });

    if (result.status !== 0) {
        process.exit(result.status || 1);
    }
}

const forwardedArgs = process.argv.slice(2);

// Garante sincronização automática sem depender do usuário lembrar das etapas.
const argsWithContextFlag = [...forwardedArgs, '--ensure-context-sync'];

runOrExit(process.execPath, [FORMATTER, ...argsWithContextFlag]);
