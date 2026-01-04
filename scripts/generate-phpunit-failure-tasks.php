<?php

declare(strict_types=1);

$logPath = $argv[1] ?? null;
$typeLabel = $argv[2] ?? 'phpunit';

if (! $logPath || ! file_exists($logPath)) {
    fwrite(STDERR, "Usage: php scripts/generate-phpunit-failure-tasks.php <log_path> [type-label]\n");
    exit(1);
}

$tasksDir = __DIR__.'/../.ai-doc/data/tasks';
if (! is_dir($tasksDir)) {
    fwrite(STDERR, "Tasks directory not found: {$tasksDir}\n");
    exit(1);
}

$lines = file($logPath, FILE_IGNORE_NEW_LINES);
$failures = [];
$current = null;

$flushCurrent = function () use (&$current, &$failures) {
    if (! $current) {
        return;
    }

    $raw = trim(implode("\n", $current['raw']));
    $current['raw_text'] = $raw;
    $failures[] = $current;
    $current = null;
};

foreach ($lines as $line) {
    if (preg_match('/^\s*FAILED\s+(.*?)\s+>\s+(.*?)\s{2,}(.*)$/u', $line, $matches)) {
        $flushCurrent();
        $current = [
            'class' => trim($matches[1]),
            'method' => trim($matches[2]),
            'error' => trim($matches[3]),
            'raw' => [$line],
        ];
        continue;
    }

    if ($current) {
        if (preg_match('/^\s*FAIL(ED)?\b/u', $line)) {
            // next failure block begins
            $flushCurrent();
            // re-process this line in case it's another failure header
            if (preg_match('/^\s*FAILED\s+(.*?)\s+>\s+(.*?)\s{2,}(.*)$/u', $line, $matches)) {
                $current = [
                    'class' => trim($matches[1]),
                    'method' => trim($matches[2]),
                    'error' => trim($matches[3]),
                    'raw' => [$line],
                ];
            }
            continue;
        }

        if (preg_match('/^\s*Tests:\s+/u', $line)) {
            $current['raw'][] = $line;
            $flushCurrent();
            continue;
        }

        $current['raw'][] = $line;
    }
}

$flushCurrent();

if (empty($failures)) {
    fwrite(STDOUT, "No failures detected in log {$logPath}\n");
    exit(0);
}

$dateStamp = date('Ymd-His');
$counter = 1;
$sanitizedType = strtolower(preg_replace('/[^a-z0-9]+/', '-', $typeLabel));
$sanitizedType = trim($sanitizedType, '-') ?: 'phpunit';

foreach ($failures as $failure) {
    $baseSlug = strtolower(preg_replace('/[^a-z0-9]+/', '-', $failure['class'].'-'.$failure['method']));
    $baseSlug = trim($baseSlug, '-');
    if ($baseSlug === '') {
        $baseSlug = 'phpunit-failure';
    }

    $filename = sprintf('AI-HOKAGE--TASK-%s-%s-%03d-%s.md', date('Ymd'), $sanitizedType, $counter, $baseSlug);
    $filepath = $tasksDir.'/'.$filename;

    $title = sprintf('Task %s - Corrigir %s::%s', $dateStamp, $failure['class'], $failure['method']);
    $createdAt = date('Y-m-d');

    $rawLog = $failure['raw_text'] ?? '';
    $rawLog = str_replace('```', '`` `', $rawLog); // evitar fechamento acidental

    $relativeLog = ltrim(str_replace(getcwd().'/', '', realpath($logPath) ?: $logPath), '/');

    $content = <<<MD
---
type: task-test
title: {$title}
subtitle: Falha {$typeLabel} ({$failure['error']})
description: Corrigir falha detectada automaticamente na suíte completa de testes.
owner: AI-HOKAGE
status: in_progress
priority: high
start_date: {$createdAt}
tags:
  - auto-generated
  - {$sanitizedType}
  - phpunit
links:
  - label: Log {$typeLabel}
    url: {$relativeLog}
---

# ✅ Task: {$title}

**Corrigir o teste `{$failure['class']}::{$failure['method']}` que falhou durante a última execução completa do PHPUnit.**

> 📅 **Criado em**: {$createdAt} | 👤 **Assigned**: AI-HOKAGE
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Resumo da Falha
- **Classe**: `{$failure['class']}`
- **Método**: `{$failure['method']}`
- **Erro Reportado**: `{$failure['error']}`
- **Log Completo**: `{$relativeLog}`

## 🧪 Log Bruto
```text
{$rawLog}
```

## 🎯 Objetivos / Acceptance Criteria
- [ ] Reproduzir a falha localmente usando o mesmo comando (`php artisan test`).
- [ ] Identificar a causa raiz descrita no log acima.
- [ ] Implementar a correção necessária (código, seeds, configurações, etc.).
- [ ] Adicionar/ajustar testes garantindo que o cenário volte a passar.
- [ ] Reexecutar `php artisan test` para validar.

## 🛠 Plano Sugerido
1. Revisar o log bruto para entender contexto e stack trace.
2. Preparar ambiente (migrations/seeds) conforme necessidade do teste.
3. Corrigir implementação ou fixtures relacionadas.
4. Atualizar documentação se houver impacto em fluxo de sincronização ou APIs.

## ❓ Observações
- Task gerada automaticamente (tipo: {$sanitizedType}).
- Manter anotação de troubleshooting e solução ao avançar na fila única.

MD;

    file_put_contents($filepath, $content);
    $counter++;
}

fwrite(STDOUT, sprintf("Generated %d task files in %s\n", count($failures), realpath($tasksDir)).PHP_EOL);
