---
type: action
---

# ACTION: Read Memory State

## Contexto
Esta ação permite que a IA leia o estado atual da memória do projeto, que serve como a "Single Source of Truth" (Fonte da Verdade) para decisões estruturadas, stack tecnológico, estado da sprint e preferências.

## Quando usar
- Ao iniciar uma nova sessão para entender o contexto.
- Antes de tomar decisões arquiteturais para verificar padrões definidos.
- Para consultar o estado atual da sprint ou tarefa ativa.

## Execução
Execute o script abaixo para obter o dump completo da memória em JSON.

```bash
node .ai-doc/scripts/read-memory.js
```

## Estrutura de Memória
A memória é composta por arquivos JSON em `.ai-doc/memory`:
- `project-state.json`: Estado do projeto, sprint atual, tarefa ativa.
- `tech-stack.json`: Tecnologias, versões e padrões.
- `user-preferences.json`: Preferências do usuário e configuração da IA.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

