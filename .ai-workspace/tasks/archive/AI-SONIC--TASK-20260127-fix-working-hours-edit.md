# Task: Corrigir Edição de Horários de Trabalho de Usuários

## Identificação
- **ID**: AI-SONIC--TASK-20260127-fix-working-hours-edit
- **Persona**: AI-SONIC
- **Status**: Concluído ✅
- **Data**: 2026-01-27

## Descrição
O usuário relatou que não está conseguindo editar os horários de trabalho de um usuário. O modal abre, mas parece que as alterações não persistem ou a interface não responde como esperado.

## Checklist
- [x] Investigar logs de erro via `AiLogProcessor` · 1⃣
- [x] Localizar componentes frontend relacionados (Working Hours) · 2⃣
- [x] Verificar backend (Request, Controller, Service) · 3⃣
- [x] Criar teste de reprodução (Feature/Pest) · 4⃣
- [x] Implementar correção · 5⃣
- [x] Validar correção e atualizar docs · 6⃣

## Notas
- A imagem mostra o toggle "Habilitar Horários de Trabalho" desativado.
- Provavelmente envolve o módulo de Usuários.
- CORREÇÃO: Implementado reset para defaults ao reabilitar e correção na inicialização `onMounted`. Testes unitários passando.
