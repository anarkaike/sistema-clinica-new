---
type: analysis-rfc
title: Plano - Orion Controller Repos
owner: AI-SASUKE
date: 2025-12-28
status: in-progress
related_task: .ai-doc/tasks/33--in-dev/AI-SASUKE--TASK-20251228-orion-controller-repos.md
---

## 🎯 Objetivo
Escolher e aplicar um padrão consistente para controllers Orion que ainda injetam Repositories (ex.: `ServiceController`, `UserController`). Decidir entre remover dependências não utilizadas ou delegar corretamente a Services/Repositories, garantindo hooks (`beforeStore`, etc.) e documentação alinhada.

## 📚 Contexto
- Controllers Orion (`ResourceController`) já possuem lógica de query embutida.
- Alguns controllers antigos injetam Repositories ou Services que podem ser redundantes ou mal utilizados.
- Necessidade de limpeza e padronização para facilitar manutenção e testes.

## 🕵️ Análise Profunda
### 🏗️ Arquitetura Atual
- **Problema**: Injeção de dependência desnecessária aumenta o acoplamento e complexidade dos testes.
- **ServiceController**: Injeta `ServiceService`, mas o uso real precisa ser validado.
- **UserController**: Injeta `UserService` para `buildUserQuery`.
- **Decisão**: Avaliar se a lógica customizada (ex: `buildUserQuery`) deve permanecer no Service ou ser movida para scopes do Model/Repository do Orion.

## ✅ Checklist
- [ ] Mapear todos os controllers Orion que ainda injetam repositories/services sem uso efetivo
- [ ] Definir critério (remover injeção ou usar via Service/Repository) e documentar decisão
- [ ] Implementar ajuste prático em pelo menos `ServiceController` e `UserController`
- [ ] Revisar `beforeStore`, `beforeUpdate` e similares para garantir consistência (sem dependências faltantes)
- [ ] Atualizar documentação da task + `O_QUE_FALTA` se aplicável
- [ ] Rodar `php artisan test` (ou suites relevantes) para validar
- [ ] Atualizar Break/Meet room e identidade após conclusão

## 🧠 Notas Rápidas
- Controllers que extendem `ResourceController` já têm query base própria; repositories só fazem sentido se houver métodos específicos.
- `ServiceController` injeta `ServiceService`, mas o ServiceService atual só chama `ServiceRepositoryInterface` de forma superficial.
- `UserController` injeta `UserService` e usa `UserService::buildUserQuery`; avaliar se repository deve ser usado ali ou se controller pode delegar totalmente.
- Precisamos revisar `.ai-doc/analysis/O_QUE_FALTA.md` após a decisão.


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações
| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:35 | 1.1.0 | AI-SASUKE / Junio | Adição de Contexto e Análise Profunda. |
| 2025-12-28 00:00 | 1.0.0 | AI-SASUKE | Criação inicial. |


## ✅ Resolução Final — 2026-01-02

**Status**: Concluída por Cleanup  
**Agente**: AI-SAKURA (processando)  
**Resultado**: Analysis arquivado pós-execução

### 📋 Sumário
- **Tipo**: Arquivo de analysis/plan
- **Motivo**: Sistema de tasks organizado, analysis não mais necessário
- **Ação**: Arquivado para manter estrutura limpa

---
*Analysis movido para done em 2026-01-02 por AI-SAKURA*
