---
description: Protocolo de Logs e Debug
---

# tool--sys-logs 🪵

Guia operacional para coletar, filtrar e analisar logs (frontend, backend e banco) usando as ferramentas locais e o MCP.

---

## ✅ Pré-requisitos

1. `.env` configurado com:
   - `AI_ENABLED=true`
   - `APP_DEBUG=true` (ou `AI_LOG_PROCESSOR_ALLOW_PROD=true` se quiser rodar em produção)
   - `AI_LOG_PROCESSOR_TOKEN=<token>` para proteger os endpoints `_boost/browser-logs`.
2. Logs locais disponíveis em `storage/logs/`.
3. Opcional: navegador enviando logs via `_boost/browser-logs`.

---

## 🧰 Ferramentas Disponíveis

| Ferramenta | Quando usar |
| --- | --- |
| `php artisan ai:logs` | Inspeção rápida via terminal reaproveitando o `AiLogProcessor`. |
| `php artisan logs:prune` | Remove arquivos de log antigos segundo as variáveis `LOG_RETENTION_*`. |
| MCP `ai-log-processor` | Quando estiver no IDE/agent e precisar do resumo automático (observa limites de IA). |
| `storage/logs/*.log` | Consulta detalhada manual (tail, grep etc.). |

---

## 🕹️ Comando `php artisan ai:logs`

```
php artisan ai:logs \
  --source=backend \
  --levels=error,warning \
  --limit=300 \
  --messageContains="DB Health" \
  --startTime="2026-01-09 04:00:00" \
  --endTime="2026-01-09 05:00:00"
```

### Opções

| Flag | Descrição | Default |
| --- | --- | --- |
| `--source=` | `backend`, `frontend`, `database` ou lista separada por vírgulas (`all` para tudo). | `backend` |
| `--levels=` | Níveis normalizados (`error,warning,info,debug`). | `error,warning` |
| `--messageContains=` | Filtro de substring na mensagem. | vazio |
| `--startTime=`, `--endTime=` | Janela temporal (ISO8601 ou `YYYY-MM-DD HH:MM:SS`). | vazio |
| `--limit=` | Máximo de linhas por fonte. | `500` |

Saída: JSON bonito contendo `analysis`, `sources` e `meta`. Use `jq` para filtrar, ex.: `php artisan ai:logs | jq '.sources.backend.ai_processed'`.

---

## 📡 Endpoints `_boost/browser-logs`

- `POST /_boost/browser-logs`: recebe batch de logs do navegador e já dispara o `AiLogProcessor`.
- `GET /_boost/browser-logs/stream`: streaming SSE (analysis, sources, meta). Requer header `X-Boost-Token`.

> Antes de expor externamente, valide o token e limite com `throttle`.

---

## 🧽 Limpeza & Retenção

| Fonte | Keep days (env) | Serviço |
| --- | --- | --- |
| Frontend | `LOG_RETENTION_FRONTEND_HOURS` | `LogCleanupService::cleanBrowserLogs` |
| Backend | `LOG_RETENTION_BACKEND_HOURS` | `logs:prune` / `AiLogProcessor::cleanSourceLogs` |
| Database | `LOG_RETENTION_DATABASE_HOURS` | idem |

Execute periodicamente `php artisan ai:logs --source=backend --limit=50 | jq '.meta.global'` para ver se houve truncamento/deduplicação excessiva.

---

## 🆘 Checklist rápido

1. `php artisan ai:logs --source=backend --levels=error,warning`.
2. Se a IA responder `empty_ai_response`, revisar `storage/logs/laravel.log` manualmente.
3. Ajustar `.env` (`LOG_CHANNEL=daily`, `DB_URL` etc.) conforme insights.
4. Repetir comando e anexar JSON no ticket/changelog.

---

## ⚡ Exemplos rápidos

| Cenário | Comando |
| --- | --- |
| Falhas de autenticação backend | `php artisan ai:logs --source=backend --messageContains="AuthController" --limit=200 \| jq '.sources.backend.ai_processed'` |
| Erros de UI no navegador | `php artisan ai:logs --source=frontend --levels=error,warn --limit=150 \| jq '.sources.frontend.raw_logs[:10]'` |
| Diagnóstico de queries lentas | `php artisan ai:logs --source=database --levels=info --messageContains="[DB] Query" --startTime="$(date -u -v-15M '+%F %T')" \| jq '.sources.database.ai_processed.analysis'` |
| Varredura completa com resumo global | `php artisan ai:logs --source=all --levels=error,warning,info --limit=300 \| jq '.analysis'` |

> Use `$(date -u -v-15M '+%F %T')` (macOS) ou `$(date -u --date='-15 minutes' '+%F %T')` (Linux) para gerar janelas dinâmicas.

Use este tool antes de abrir incidentes para garantir trace preciso e completo. 🚀
