---
type: guide
name: memory-module
description: Governança do estado perene do projeto (memória longa) e suas integrações.
---

# 🧠 Memory Module
Responsável por armazenar e sincronizar o “DNA” do projeto: estado, preferências, stack e eventos históricos.

## ✅ Checklist de Boot / Sessão
1. Ler `project-state.json`, `user-preferences.md`, `tech-stack.md` e `system-config.json`.
2. Verificar divergências de versão (`ai-package.json` vs docs) e registrar em `memory-log` ou abrir task.
3. Atualizar `last_boot` em `project-state.json` (script sugerido).
4. Confirmar se há instruções pendentes em `memory-log` (ex.: auditorias para aplicar).

## 📂 Estrutura Oficial (`.ai-doc/data/memory/`)
| Arquivo | Função |
| --- | --- |
| `project-state.json` | Estado operativo (fase, sprint, active_task, timestamps) |
| `tech-stack.md` | Stack técnica e padrões (SSoT) |
| `user-preferences.md` | Estilo do usuário, workflow, restrições |
| `system-config.json` | Paths reais, integrações MCP, versões |
| `me.json` | Metadados do agente (ex.: canais de notificação) |
| `memory-log.md` *(proposto)* | Linha do tempo de eventos relevantes |

## 🔄 Fluxos / Atualizações
- **Mudança de sprint/fase:** executar script `memory/sync-state` → atualiza `project-state`, registra no log.  
- **Alteração de stack/padrão:** atualizar `tech-stack.md` e criar entrada no `memory-log`.  
- **Preferências do usuário:** sempre que houver correção de comportamento, registrar em `user-preferences.md`.  
- **Integração com Analysis:** scanners que detectarem mudanças importantes devem atualizar `tech-stack` ou abrir task para review.  
- **Integração com Tasks/Scrum:** tasks estratégicas devem referenciar seções do memory (SSoT).

## 🛠️ Scripts / Ferramentas (sugeridos)
- `node .ai-doc/kernel/scripts/memory/sync-state.js` — atualiza campos padrão (last_boot, data de sprint).  
- `node .ai-doc/kernel/scripts/memory/validate.js` — verifica existência de arquivos e paths corretos (`system-config`).  
- `node .ai-doc/kernel/scripts/memory/log-event.js "descrição"` — adiciona entrada em `memory-log.md`.

## 🧪 Troubleshooting
| Sintoma | Causa comum | Ação |
| --- | --- | --- |
| Datas defasadas em `project-state` | Falta de rotina de sync | Rodar script de sincronização e registrar no log. |
| Stack divergente entre docs e código | Scanner não aplicou atualização | Rodar scanners (`___analysis`) e alinhar `project-stack`. |
| Paths incorretos (ex.: `.ai-doc/tasks/`) | Docs antigos ou scripts legados | Atualizar `system-config.json` e instruções usando SSoT (`.ai-doc/data/...`). |

## 📜 Histórico
| Data | Autor | Mudança |
| :--- | :--- | :--- |
| 2026-01-05 | AI Agent | Guia expandido com checklist, fluxos e integrações. |
