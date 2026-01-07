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
Worker teardown timeout of 30000ms exceeded.
```

## ✅ Checklist inicial
- [ ] Garantir backend rodando antes dos testes (`php artisan serve --host=127.0.0.1 --port=8000` ou Sail equivalente).
- [ ] Adicionar health check no setup (`auth.setup.ts`) para abortar com mensagem “start backend” quando `/login` estiver indisponível.
- [ ] Ajustar helper `tests/playwright/utils/test-api.ts` para tratar `ECONNREFUSED/timeout` e imprimir instruções.
- [ ] Confirmar se `PLAYWRIGHT_SKIP_WEBSERVER=true` exige subir servidor manualmente e documentar no README do teste.
- [ ] Reexecutar `npm run test:changelog` e anexar saída verde + screenshots atualizados.

## DoD
- Testes `changelog-switches-isolation.spec.ts` passam localmente (sem intervenção manual).
- Logs do setup instruem claramente quando o backend não está ativo.
- Task movida para `done` com evidências (log OK, screenshots atualizados, README ajustado).
