#!/usr/bin/env node

/**
 * Executa o “ritual automático” do kernel combinando queue, relatórios,
 * lint de documentação, sincronização de presença e registro no memory-log.
 * Cada etapa pode ser ignorada via flags (--skip-*), e todo o fluxo registra
 * auto-consciência em `.ai-doc/data/memory/memory-log.md`.
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { logAutoConscious } from './auto-conscious.js';
import schedulerUtils from '../_core/utils/scheduler.cjs';

const rootDir = process.cwd();
const cli = parseArgs(process.argv.slice(2));
const errors = [];
const executionResults = [];

const presenceDefaults = readPresenceDefaults();
const memoryDir = path.join(rootDir, '.ai-doc/data/memory');
const memoryLogFile = path.join(memoryDir, 'memory-log.md');
const { resolveQueuePaths, ensureQueueStructure } = schedulerUtils;
const queuePaths = resolveQueuePaths(rootDir);
const { queueDir, queueInboxDir } = queuePaths;

const identity =
  cli.identity ||
  presenceDefaults.identity ||
  process.env.AI_IDENTITY ||
  'AI-ORIONZEN';

const developer =
  cli.dev ||
  cli.developer ||
  presenceDefaults.dev ||
  process.env.AI_DEVELOPER ||
  process.env.AI_DEV ||
  presenceDefaults.devFallback ||
  'Junio Vitorino';

logAutoConscious({
  identity,
  developer,
  command: 'ai:auto-ritual',
  phase: 'start',
  mood: '🧘 focado',
  focus: 'Ritual Automático',
  signals: ['Queue → Dashboard → Lint → Presence → Memory Log'],
  nextSteps: 'Executar etapas sequenciais (use --skip-* para ignorar alguma).',
});

main();

function main() {
  runQueueSteps();
  runDashboard();
  runDocsLint();
  runSelfAudit();
  updatePresence();
  logMemoryEvent();
  runTelemetry();
  runOrchestrationHook();

  writeMemoryLog(executionResults);
  printSummary(executionResults);
  const hasFailures = errors.length > 0;

  logAutoConscious({
    identity,
    developer,
    command: 'ai:auto-ritual',
    phase: hasFailures ? 'alert' : 'end',
    mood: hasFailures ? '⚠️ alerta' : '✅ alinhado',
    focus: 'Ritual Automático',
    signals: buildSignals(executionResults),
    nextSteps: hasFailures ? 'Registrar alerta e revisar etapas falhas' : 'Seguir para próximos rituais',
  });

  if (hasFailures) {
    handleAlerts();
    console.error('\n❌ Ritual automático finalizado com erros.');
    process.exit(1);
  }

  console.log('\n✨ Ritual automático concluído com sucesso!');
}

function runQueueSteps() {
  if (cli.skipQueue) {
    console.log('⏭️  Passo de queue ignorado (--skip-queue).');
    recordSkip('Listar status da queue', 'Ignorado via --skip-queue');
    recordSkip('Processar próximo item da queue', 'Ignorado via --skip-queue');
    return;
  }

  safeStep('Listar status da queue', 'node', ['.ai-doc/kernel/scripts/queue/list.cjs']);
  safeStep('Processar próximo item da queue', 'node', ['.ai-doc/kernel/scripts/queue/process-next.cjs']);
}

function runDashboard() {
  if (cli.skipDashboard) {
    console.log('⏭️  Geração de dashboard ignorada (--skip-dashboard).');
    recordSkip('Gerar dashboard', 'Ignorado via --skip-dashboard');
    return;
  }

  safeStep('Gerar dashboard', 'node', ['.ai-doc/kernel/scripts/reports/generate-dashboard.js']);
}

function runDocsLint() {
  if (cli.skipLint) {
    console.log('⏭️  Lint de documentação ignorado (--skip-lint).');
    recordSkip('Executar lint de documentação', 'Ignorado via --skip-lint');
    return;
  }

  safeStep('Executar lint de documentação', 'node', ['.ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js']);
}

function runSelfAudit() {
  if (cli.skipSelfAudit) {
    console.log('⏭️  Self-audit ignorado (--skip-self-audit).');
    recordSkip('Executar self-audit', 'Ignorado via --skip-self-audit');
    return;
  }

  const args = [
    'run',
    'ai:self-audit',
    '--',
    '--identity',
    identity,
    '--dev',
    developer,
  ];

  safeStep('Executar self-audit', 'npm', args, { allowFailure: true });
}

function updatePresence() {
  if (cli.skipPresence) {
    console.log('⏭️  Atualização de presença ignorada (--skip-presence).');
    recordSkip('Atualizar presença', 'Ignorado via --skip-presence');
    return;
  }

  const presenceIdentity =
    cli.identity ||
    presenceDefaults.identity ||
    process.env.AI_IDENTITY;

  const presenceDev =
    cli.dev ||
    cli.developer ||
    presenceDefaults.dev ||
    process.env.AI_DEV ||
    presenceDefaults.devFallback;

  if (!presenceIdentity || !presenceDev) {
    const note = 'Credenciais de presença ausentes (use --identity e --dev ou configure presence.json).';
    console.log(`ℹ️  ${note}`);
    recordSkip('Atualizar presença', note);
    return;
  }

  const ide = cli.ide || process.env.AI_IDE || 'auto-ritual';
  const status = cli.status || presenceDefaults.status || 'focused';
  const task = cli.task || presenceDefaults.task || null;

  const args = [
    'run',
    'ai:presence',
    '--',
    'start',
    '--identity',
    presenceIdentity,
    '--dev',
    presenceDev,
    '--ide',
    ide,
    '--status',
    status,
  ];

  if (task) {
    args.push('--task', task);
  }

  const updated = safeStep('Atualizar presença', 'npm', args, { allowFailure: true });

  if (updated) {
    presenceDefaults.identity = presenceIdentity;
    presenceDefaults.dev = presenceDev;
  }
}

function logMemoryEvent() {
  if (cli.skipLog) {
    console.log('⏭️  Registro no memory-log ignorado (--skip-log).');
    recordSkip('Registrar memory-log', 'Ignorado via --skip-log');
    return;
  }

  const fallbackIdentity = presenceDefaults.identity || identity || 'AI-Agent';
  const message = cli.logMessage || `Auto-ritual executado por ${fallbackIdentity} (queue + dashboard + lint)`;
  safeStep('Registrar memory-log', 'node', ['.ai-doc/kernel/scripts/memory/log-event.cjs', message], { allowFailure: true });
}

function runTelemetry() {
  if (cli.skipTelemetry) {
    console.log('⏭️  Telemetria ignorada (--skip-telemetry).');
    recordSkip('Atualizar telemetria', 'Ignorado via --skip-telemetry');
    return;
  }

  safeStep('Atualizar telemetria', 'npm', ['run', 'ai:telemetry'], { allowFailure: true });
}

function runOrchestrationHook() {
  if (cli.skipOrchestrationHook) {
    console.log('⏭️  Hook de orquestração ignorado (--skip-orchestration-hook).');
    recordSkip('Atualizar painel de corações', 'Ignorado via --skip-orchestration-hook');
    return;
  }

  safeStep(
    'Atualizar painel de corações',
    'node',
    ['.ai-doc/kernel/scripts/system/orchestration-dashboard-update.mjs', '--reason=auto-ritual'],
    { allowFailure: false },
  );
}

function handleAlerts() {
  if (cli.skipAlerts) {
    console.log('⏭️  Alertas automáticos ignorados (--skip-alerts).');
    recordSkip('Criar alerta na queue', 'Ignorado via --skip-alerts');
    recordSkip('Postar alerta no Coffee-Break', 'Ignorado via --skip-alerts');
    return;
  }

  const failedSteps = executionResults.filter((step) => step.outcome === 'failure');
  if (failedSteps.length === 0) {
    return;
  }

  if (!cli.skipQueueAlert) {
    createQueueAlertEntry(failedSteps);
  } else {
    recordSkip('Criar alerta na queue', 'Ignorado via --skip-queue-alert');
  }

  if (!cli.skipCoffeeAlert) {
    postCoffeeBreakAlert(failedSteps);
  } else {
    recordSkip('Postar alerta no Coffee-Break', 'Ignorado via --skip-coffee-alert');
  }
}

function createQueueAlertEntry(failedSteps) {
  ensureQueueStructure(queuePaths);
  const timestamp = new Date().toISOString();
  const basename = `${timestamp.slice(0, 19).replace(/[:T]/g, '').replace(/-/g, '')}`;
  const fileName = `${timestamp.slice(0, 10)}--AUTO--ritual-alert-${basename}.md`;
  const filePath = path.join(queueInboxDir, fileName);

  const failuresMd = failedSteps
    .map(
      (step, index) =>
        `${index + 1}. **${step.name}**\n   - stderr: ${step.stderr || '—'}\n   - stdout: ${step.stdout || '—'}`,
    )
    .join('\n');

  const content = [
    '---',
    'type: queue-inbox',
    'source: ai:auto-ritual',
    `created_at: ${timestamp}`,
    `identity: ${identity}`,
    `developer: ${developer}`,
    '---',
    '',
    '# Ritual Automático — Falhas detectadas',
    '',
    '## Contexto',
    '- Script: `npm run ai:auto-ritual`',
    `- Persona: ${identity}`,
    `- Dev: ${developer}`,
    '',
    '## Etapas com erro',
    failuresMd,
    '',
    '## Próximas ações sugeridas',
    '- Revisar logs acima e executar correções.',
    '- Reprocessar queue/dashboard/lint após ajustes.',
  ].join('\n');

  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`📥 Alerta registrado em ${path.relative(rootDir, filePath)}`);
}

function postCoffeeBreakAlert(failedSteps) {
  const failedNames = failedSteps.map((step) => step.name).join(', ');
  const payload = JSON.stringify({
    agent: identity,
    mood: '⚠️ alerta',
    message: `Auto-ritual falhou em ${failedNames}. Abri alerta na queue.`,
    focus: 'Ritual Automático',
    task: cli.task || presenceDefaults.task || null,
    links: cli.coffeeLinks || [],
  });

  safeStep(
    'Postar alerta no Coffee-Break',
    'node',
    ['.ai-doc/kernel/scripts/social/post.js', '--json', payload],
    { allowFailure: true },
  );
}

function safeStep(label, command, args = [], options = {}) {
  console.log(`\n▶️  ${label}`);

  const startedAt = new Date();
  const result = spawnSync(command, args, {
    stdio: 'pipe',
    shell: false,
    cwd: rootDir,
    encoding: 'utf-8',
  });

  const rawSuccess = result.status === 0;
  const outcome = rawSuccess ? 'success' : options.allowFailure ? 'warning' : 'failure';

  if (outcome === 'failure') {
    errors.push(label);
    console.error(`❌ ${label} falhou (exit code ${result.status}).`);
  } else if (outcome === 'warning') {
    console.warn(`⚠️ ${label} apresentou aviso (exit code ${result.status}).`);
  } else {
    console.log(`✅ ${label} concluído`);
  }

  if (result.stdout?.trim()) {
    console.log(result.stdout.trim());
  }
  if (result.stderr?.trim() && outcome !== 'success') {
    console.log(`stderr: ${result.stderr.trim()}`);
  }

  const payload = {
    name: label,
    success: outcome !== 'failure',
    outcome,
    exitCode: result.status ?? null,
    stdout: result.stdout?.trim() || '',
    stderr: result.stderr?.trim() || '',
    startedAt: startedAt.toISOString(),
    finishedAt: new Date().toISOString(),
  };

  executionResults.push(payload);
  return payload.success;
}

function recordSkip(name, reason) {
  executionResults.push({
    name,
    success: true,
    outcome: 'skipped',
    exitCode: null,
    stdout: '',
    stderr: '',
    note: reason,
    startedAt: new Date().toISOString(),
    finishedAt: new Date().toISOString(),
    skipped: true,
  });
}

function writeMemoryLog(results) {
  if (!fs.existsSync(memoryDir)) {
    fs.mkdirSync(memoryDir, { recursive: true });
  }

  const timestamp = new Date().toISOString();
  const statusLine = results
    .map((r) => {
      if (r.skipped) {
        return `- ⏭️ ${r.name} — ${r.note || 'Ignorado via CLI'}`;
      }

      const icon = r.outcome === 'success' ? '✅' : r.outcome === 'warning' ? '⚠️' : '❌';
      const errorHint = r.stderr ? ` — ${r.stderr}` : '';
      return `- ${icon} ${r.name}${errorHint}`;
    })
    .join('\n');

  const entry = `\n## ${timestamp} — Ritual Automático\n${statusLine}\n`;

  fs.appendFileSync(memoryLogFile, entry, 'utf-8');
}

function printSummary(results) {
  console.log('\n🧾 Resumo do Ritual');
  results.forEach((r) => {
    let icon = '✅';
    if (r.outcome === 'warning') icon = '⚠️';
    if (r.outcome === 'failure') icon = '❌';
    if (r.skipped) icon = '⏭️';

    console.log(`${icon} ${r.name}`);
    if (r.note) {
      console.log(`   ${r.note}`);
    }
    if (r.stdout && !r.skipped) {
      console.log(`   ${r.stdout}`);
    }
    if (r.stderr && r.outcome !== 'success' && !r.skipped) {
      console.log(`   stderr: ${r.stderr}`);
    }
  });
}

function buildSignals(results) {
  const summary = results.reduce(
    (acc, result) => {
      if (result.skipped) {
        acc.skipped += 1;
        return acc;
      }
      if (result.outcome === 'success') acc.success += 1;
      else if (result.outcome === 'warning') acc.warning += 1;
      else acc.failure += 1;
      return acc;
    },
    { success: 0, warning: 0, failure: 0, skipped: 0 },
  );

  const messages = [
    `Etapas OK: ${summary.success}`,
    summary.warning ? `Avisos: ${summary.warning}` : null,
    summary.failure ? `Falhas: ${summary.failure}` : 'Nenhuma falha registrada',
    summary.skipped ? `Ignoradas: ${summary.skipped}` : null,
  ].filter(Boolean);

  if (summary.failure) {
    const failedNames = results.filter((r) => r.outcome === 'failure').map((r) => r.name).join(', ');
    messages.push(`Falhas registradas em: ${failedNames}`);
  }

  return messages;
}

function parseArgs(argv) {
  const parsed = {};

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) continue;

    const [rawKey, rawValue] = arg.slice(2).split('=');
    const key = toCamelCase(rawKey);

    if (rawValue !== undefined) {
      parsed[key] = coerceValue(rawValue);
      continue;
    }

    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      parsed[key] = coerceValue(next);
      i++;
    } else {
      parsed[key] = true;
    }
  }

  return parsed;
}

function coerceValue(value) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

function toCamelCase(value) {
  return value.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

function readPresenceDefaults() {
  const presencePath = path.join(rootDir, '.ai-doc/data/live-state/presence.json');

  if (!fs.existsSync(presencePath)) {
    return {};
  }

  try {
    const payload = JSON.parse(fs.readFileSync(presencePath, 'utf-8'));
    return {
      identity: payload.current_identity,
      dev: payload.current_dev,
      devFallback: payload.current_dev,
      task: Array.isArray(payload.active_tasks) ? payload.active_tasks[0] : null,
      status: payload.status,
    };
  } catch (error) {
    console.warn(`⚠️  Não foi possível ler presence.json: ${error.message}`);
    return {};
  }
}
