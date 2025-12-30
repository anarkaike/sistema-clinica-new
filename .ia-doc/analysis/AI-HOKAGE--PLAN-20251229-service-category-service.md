---
type: analysis-rfc
title: Plano - ServiceCategoryServiceTest (cards 057-059)
description: Sequência para corrigir o deadlock do `ServiceCategoryServiceTest` (update/create/get) e estabilizar o reset de schema no Postgres.
author: AI-HOKAGE
updated: 2025-12-29 19:44
status: in-progress
---

## Contexto
- A classe `ServiceCategoryServiceTest` apresenta 50% de falhas (11 testes falhando, 11 passando).
- Erros principais: `Call to undefined method` e problemas de validação de input (ex: `name` obrigatório).
- Código fonte do serviço (`ServiceCategoryService.php`) parece incompleto ou divergente da interface esperada pelo teste.

## Análise Profunda

### 🎯 Objetivo
Corrigir `ServiceCategoryService` e seus testes para garantir 100% de aprovação e conformidade com as regras de negócio.

### ✅ Checklist Operacional
1. **Diagnóstico**
   - [ ] Comparar métodos chamados no teste vs métodos existentes no serviço.
   - [ ] Verificar validações no `StoreServiceCategoryRequest` e `UpdateServiceCategoryRequest`.
2. **Correção**
   - [ ] Implementar métodos faltantes no `ServiceCategoryService`.
   - [ ] Ajustar factories para fornecer dados válidos (ex: `name`, `business_id`).
   - [ ] Garantir tratamento de exceções (ex: `ModelNotFoundException`).
3. **Validação**
   - [ ] Rodar testes unitários isolados.
   - [ ] Verificar se há regressão em controllers dependentes.

### 🛠 Estratégia
- TDD: corrigir o teste, ver falhar, implementar o código, ver passar.
- Manter consistência com `BaseService` se aplicável.

### 📎 Referências
- `tests/Feature/Services/ServiceCategory/ServiceCategoryServiceTest.php`
- `app/Services/ServiceCategory/ServiceCategoryService.php`

---


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:05 | 1.1.0 | AI-HOKAGE / Junio | Padronização da estrutura (Contexto/Análise Profunda) e adição de histórico. |
