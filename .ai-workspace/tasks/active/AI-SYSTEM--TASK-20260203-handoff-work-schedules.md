# 🛑 Handoff: Correção de Horários de Trabalho e Testes E2E

**Data**: 2026-02-03
**Status**: 🚧 Em Progresso (Handoff)
**Prioridade**: 🚨 Crítica
**Contexto Anterior**: [AI-SYSTEM--TASK-20260202-user-modal-complete-analysis.md](./AI-SYSTEM--TASK-20260202-user-modal-complete-analysis.md)

---

## 📌 Resumo Executivo

Estamos no meio de uma correção crítica no módulo de **Usuários**, especificamente na gestão de **Horários de Trabalho (Work Schedules)**.
O usuário relatou erros de validação (`day_of_week > 6`) e falhas intermitentes ao salvar.

### ✅ O que já foi feito (Soluções Implementadas)

1.  **Correção de Validação `day_of_week` (Frontend ↔ Backend Mismatch)**
    *   **Problema**: Frontend usava 1-7 (ISO), Backend esperava 0-6 (Cron).
    *   **Solução**: Implementado conversor bidirecional em `UserWorkingHoursContent.vue`.
    *   **Código**:
        ```typescript
        // Envio (Save)
        const backendDayOfWeek = day.value === 7 ? 0 : day.value
        
        // Leitura (Load)
        if (dayOfWeek === 0) dayOfWeek = 7
        ```
    *   **Arquivo**: [UserWorkingHoursContent.vue](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/resources/js/modules/users/ui/forms/UserWorkingHoursContent.vue)

2.  **Correção de Erro 404 na Criação (Membership Missing)**
    *   **Problema**: Ao criar usuário, a membership não era criada explicitamente, causando 404 em requests subsequentes que dependem de `TenantContext`.
    *   **Solução**: Sobrescrito método `performStore` no Controller para garantir criação da membership.
    *   **Arquivo**: [UserController.php](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/app/Http/Controllers/Api/UserController.php)

3.  **Melhoria nos Testes E2E (Playwright)**
    *   Adicionado logs granulares de Network (Request/Response).
    *   Adicionado verificação de persistência de IDs (`data-cy-schedule-id`).
    *   Implementado tratamento de "Modal Travado" (screenshot + escape).
    *   **Arquivo**: [users-schedule-edit.spec.ts](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/tests/playwright/users/users-schedule-edit.spec.ts)

---

## 🚧 Estado Atual e Bloqueios

### 1. Falha no Teste E2E (Timeout no Search)
O teste `users-schedule-edit.spec.ts` está falhando **após** o clique em Salvar.
*   **Comportamento**: O request `POST /api/v1/users` parece ocorrer (precisa confirmar se é 201), mas o teste falha ao tentar localizar o input de busca na listagem.
*   **Erro**: `Error: expect(locator).toBeVisible() failed ... locator('input[placeholder*="buscar"]')`
*   **Hipótese**: O modal não está fechando automaticamente, ou a notificação de sucesso não está aparecendo, impedindo o fluxo de seguir para a busca.

### 2. Instabilidade Intermitente ("As vezes carrega, as vezes não")
O usuário relatou instabilidade.
*   **Pista Importante**: O usuário abriu o arquivo `.env` na linha `MP_TIMEOUT=30`. Isso pode indicar timeouts em integrações (MercadoPago) ou no próprio banco de dados que afetam o save.
*   **Ação Necessária**: Investigar se o `MP_TIMEOUT` está afetando requests síncronos no `UserController`.

---

## 📋 Próximos Passos (Checklist para o Próximo Agente)

- [ ] **Verificar Status do POST**: Analisar os logs do último teste (ou rodar novamente) para confirmar se o `POST /api/v1/users` retornou **201 Created** ou se falhou silenciosamente.
- [ ] **Debugar Fechamento do Modal**:
    - Se o POST foi 201, por que o modal não fechou?
    - Verificar se há erros de JS no console do browser (os logs do Playwright capturam isso agora).
- [ ] **Investigar `.env` e Timeouts**:
    - Verificar se aumentar o timeout ou otimizar a query resolve a instabilidade.
- [ ] **Rodar Teste com Trace**:
    - `npx playwright test tests/playwright/users/users-schedule-edit.spec.ts --trace on`
- [ ] **Validar Correção do `day_of_week`**:
    - Garantir que o teste cubra o salvamento de um horário no **Domingo** para provar que o fix 7->0 funcionou.

## 🔗 Arquivos Chave

| Arquivo | Descrição |
|---------|-----------|
| [UserWorkingHoursContent.vue](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/resources/js/modules/users/ui/forms/UserWorkingHoursContent.vue) | Lógica de horários e conversão de dia da semana |
| [users-schedule-edit.spec.ts](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/tests/playwright/users/users-schedule-edit.spec.ts) | Teste E2E principal |
| [UserController.php](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/app/Http/Controllers/Api/UserController.php) | Backend Controller (performStore) |
| [UserService.php](file:///Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/app/Services/UserService.php) | Lógica de Sync de horários |

---

**Observação Final**: O código está funcional para a conversão de dados, mas a experiência de usuário (UX) no fechamento do modal e a estabilidade do teste precisam de atenção imediata.
