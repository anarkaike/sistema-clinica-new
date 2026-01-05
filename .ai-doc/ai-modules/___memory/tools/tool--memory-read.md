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
node .ai-doc/kernel/scripts/system/read-memory.js
```

## Estrutura de Memória
A memória é composta por arquivos em `.ai-doc/data/memory`:
- `project-state.json`: Estado do projeto, sprint atual, tarefa ativa.
- `project-stack.md`: Tecnologias, versões e padrões.
- `user-preferences.md`: Preferências do usuário e configuração da IA.
- `me.json`: Metadados do agente (memória de curto prazo persistida).


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

