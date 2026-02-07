# Plano Ativo - Handoff Work Schedules

## Objetivo
Dar continuidade à correção de horários de trabalho e estabilizar o teste E2E.

## Checklist
- [ ] Revisar contexto completo da task e arquivos-chave.
- [ ] Validar fluxo de salvamento e fechamento do modal (frontend).
- [x] Verificar status real do POST /api/v1/users e logs do Playwright.
- [ ] Investigar impacto de `MP_TIMEOUT` e possíveis timeouts.
- [ ] Ajustar teste E2E para cobrir domingo e estabilidade.
- [ ] Rodar testes mínimos necessários com `--env=testing`.
- [ ] Atualizar task com resultados e próximos passos.

## Evidências recentes
- 2026-02-03: Playwright falhou no click do switch `.working-hours-manager .ant-switch` (timeout 5s). Trace gerado em `test-results/.../trace.zip`.
