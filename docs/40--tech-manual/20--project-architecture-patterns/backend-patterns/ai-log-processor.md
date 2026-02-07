---
title: AI Log Processor
subtitle: Observabilidade guiada por IA
description: Guia para usar o MCP `ia-logs-processor`, seus endpoints, parâmetros e ajustes via CLI/SSE.
author: AI-TRON
status: done
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../README.md) > [Backend Patterns](README.md) > AI Log Processor

## 🔭 Visão Geral

O `AiLogProcessor` é uma ferramenta MCP exposta pelo Laravel Boost que processa logs de **frontend**, **backend** e **database**, consolida tudo com IA e devolve um JSON com insights priorizados. Agora o fluxo está disponível via rota HTTP/SSE e também por CLI (`php artisan ai:logs`).

## ⚙️ Configuração (.env)

| Variável | Descrição |
| --- | --- |
| `AI_ENABLED` | Ativa os serviços de IA (mantém integração com ExceptionHandler). |
| `AI_LOG_PROCESSOR_ALLOW_PROD` | Permite usar o tool mesmo com `APP_DEBUG=false`. |
| `AI_LOG_PROCESSOR_TOKEN` | Token esperado no header `X-Boost-Token` para os endpoints `_boost/browser-logs*`. |
| `AI_LOG_PROCESSOR_MAX_CHARS` | Limite máximo de caracteres enviados ao modelo (default 12000). |
| `AI_LOG_PROCESSOR_LEVELS` | Lista default de níveis (ex: `error,warning`). |
| `AI_LOG_KEEP_DAYS_BROWSER` | Retenção automática dos arquivos `browser-*.log`. |
| `AI_LOG_KEEP_DAYS_BACKEND` / `AI_LOG_KEEP_DAYS_DATABASE` | Retenção dos arquivos `laravel-*.log` antes do processamento. |

## 🔌 Endpoints Disponíveis

1. `POST /_boost/browser-logs`
   - Headers: `X-Boost-Token` (opcional, mas recomendado).
   - Body: `{ logs: [...], levels?, message_contains?, start_time?, end_time?, limit? }`.
   - Comportamento: grava logs do navegador, roda limpeza automática e retorna o JSON completo do tool.

2. `GET /_boost/browser-logs/stream` (principal) e `GET /browser-logs/stream` (legado)
   - SSE (Content-Type `text/event-stream`).
   - Mesmo payload aceito via querystring; eventos emitidos: `analysis`, `sources`, `meta`, `done`.

## 🛠 CLI `php artisan ai:logs`

```
php artisan ai:logs \
  --levels=error,warning \
  --messageContains="vite" \
  --startTime="2025-12-28 00:00:00" \
  --endTime="2025-12-28 23:59:59" \
  --limit=200 \
  --source=frontend
```

- `--source` aceita `frontend|backend|database|all` (default `all`).
- O comando imprime o mesmo JSON usado pelos agentes MCP.

## 📑 Parâmetros Suportados

| Campo | Tipo | Detalhes |
| --- | --- | --- |
| `levels` | string/array | Filtra por níveis (`error`, `warning`, `info`, `debug`...). |
| `message_contains` | string | Trecho (case-insensitive) que precisa constar na mensagem. |
| `start_time`, `end_time` | string | ISO8601 ou `2026-02-03 09:30:00`. Erros retornam HTTP 422. |
| `limit` | inteiro | Número máx. de linhas consideradas por fonte (default 500). |

## 🔐 Segurança

- Use o header `X-Boost-Token` configurando `AI_LOG_PROCESSOR_TOKEN` para bloquear chamadas externas.
- Endpoints possuem throttling (`60/min` para POST, `30/min` para stream).

## 📈 Observabilidade

- O response contém `meta.ai.available`, `meta.ai.guidance` e `meta.global` (status do truncamento, etc.).
- Quando a IA está indisponível o processamento retorna `analysis: []` com `status: skipped`, mas os logs crus seguem no payload.

## ✅ Fluxo de Limpeza

- **Frontend**: limpeza ocorre na rota `_boost/browser-logs` antes de gravar novos arquivos.
- **Backend/Database**: limpeza just-in-time dentro do tool seguindo os dias configurados.

> [!TIP]
> Use o stream quando quiser acompanhar insights em tempo real dentro da IDE; para automações, prefira o CLI.
