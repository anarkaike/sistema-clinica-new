---
type: task
status: in_progress
priority: high
owner: AI-JAY (Junio Vitorino)
start_date: 2026-01-07
epic_id: EPIC-2026-WAVE-1-AI-GAARA
---

# Stabilizar testes Playwright de Changelog

> **Criada em**: 2026-01-07 · **Solicitante**: Junio Vitorino  
> **Resumo**: `npm run test:changelog` falha por timeouts ao acessar `/login` e chamar `/api/test/changelog/reset`. Precisamos garantir servidor ativo e ajustar helpers para detectar/recuperar automaticamente, gerando checklist e correção definitiva.

## 🎯 Objetivo
Assegurar que a suíte Playwright `test:changelog` execute de ponta a ponta sem intervenção manual, fornecendo verificações automáticas de disponibilidade do backend, mensagens de diagnóstico claras e helpers resilientes para o endpoint `/api/test/changelog/reset`.

## Contexto
- Comando: `PLAYWRIGHT_BASE_URL=http://127.0.0.1:8000 PLAYWRIGHT_SKIP_WEBSERVER=true npm run test:changelog`.
- Falhas registradas:
  1. `page.goto('http://127.0.0.1:8000/login')` → `net::ERR_CONNECTION_REFUSED`.
  2. `apiRequestContext.post('/api/test/changelog/reset')` → timeouts e `ECONNREFUSED`.
  3. Workers excedem teardown (30s) e abortam.
- Artefatos:  
  - `tests/playwright/.artifacts/login-goto-failure-2026-01-07T03-18-15-539Z.{png,html}`  
  - `tests/playwright/.artifacts/login-goto-failure-2026-01-07T03-18-19-371Z.{png,html}`

## 🧪 Logs relevantes
```
[AUTH] Goto failed: page.goto: net::ERR_CONNECTION_REFUSED at http://127.0.0.1:8000/login
[test-api] resetChangelogViews tentativa #3 ignorada: apiRequestContext.post: Timeout 10000ms exceeded.
[test-api] resetChangelogViews falhou após todas as tentativas
Worker teardown timeout of 30000ms exceded.
```

## 🛠️ Plano de Implementação
1. Adicionar pré-checagem de disponibilidade do backend (`/login`) no setup global, abortando com instruções claras quando o host não estiver acessível.
2. Revisar `tests/playwright/utils/test-api.ts` para tratar `ECONNREFUSED/timeout`, aplicando retries exponenciais e logs orientando a subir o backend.
3. Documentar no README da suíte o requisito de iniciar `php artisan serve` (ou Sail) quando `PLAYWRIGHT_SKIP_WEBSERVER=true`.
4. Reexecutar `npm run test:changelog`, salvar o log verde e anexar novas evidências (`.artifacts`).

## ✅ Checklist inicial
- [x] Garantir backend rodando antes dos testes (`php artisan serve --host=127.0.0.1 --port=8000` ou Sail equivalente).
- [x] Adicionar health check no setup (`auth.setup.ts`) para abortar com mensagem "start backend" quando `/login` estiver indisponível. *(já implementado via `assertBackendAvailable`)*
- [x] Ajustar helper `tests/playwright/utils/test-api.ts` para tratar `ECONNREFUSED/timeout` e imprimir instruções. *(já implementado com retries e mensagens claras)*
- [x] Confirmar se `PLAYWRIGHT_SKIP_WEBSERVER=true` exige subir servidor manualmente e documentar no README do teste. *(seção adicionada em `tests/playwright/README.md`)*
- [ ] Reexecutar `npm run test:changelog` e anexar saída verde + screenshots atualizados.

## ⚠️ Bloqueios Identificados (2026-01-08)

### 1. Erro de Sintaxe Vue (CORRIGIDO ✅)
- **Arquivo**: `NotificationsSettingsTab.vue`
- **Problema**: `<script setup>` sem `lang="ts"` mas usando sintaxe TypeScript
- **Correção**: Adicionado `lang="ts"` ao script tag

### 2. Vite Dev Server Necessário (DOCUMENTADO ✅)
- **Problema**: Frontend requer Vite dev server para renderizar
- **Solução**: Rodar `npm run dev` em paralelo com `php artisan serve`

### 3. Performance sob Carga Paralela (PENDENTE)
- **Problema**: Múltiplos workers Playwright sobrecarregam o servidor
- **Sintoma**: Timeouts em `/api/test/changelog/reset` e `/login`
- **Sugestão**: Reduzir workers (`--workers=1`) ou usar servidor mais robusto

## DoD
- Testes `changelog-switches-isolation.spec.ts` passam localmente (sem intervenção manual).
- Logs do setup instruem claramente quando o backend não está ativo.
- Task movida para `done` com evidências (log OK, screenshots atualizados, README ajustado).

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-07 | AI-JAY | Task criada após detecção de falhas na suíte `test:changelog`. |
| 2026-01-07 | AI-JAY | Objetivo/Plano/Checklist formalizados para atender o template oficial. |
| 2026-01-07 | AI-JAY | Verificado que health check e tratamento de erros já estão implementados. Documentação atualizada em `tests/playwright/README.md`. |
