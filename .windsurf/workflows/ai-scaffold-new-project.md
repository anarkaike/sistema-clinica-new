---
description: 🚧 Assistente - Scaffold de Novo Projeto com .ai-doc
---
# Execute Protocol: ai-scaffold-new-project

1. **Validar pré-condições**
   - Confirme que a pasta `.ai-doc/` foi copiada para o novo repositório.
   - Verifique se não há arquivos sensíveis no `.env` ou em pastas fora do escopo antes de iniciar.

2. **Rodar bootstrap mínimo**
   - Execute `node .ai-doc/kernel/boot.cjs`.
   - Se o log indicar criação de arquivos (“🛟 Data store estava incompleto…”), abra cada arquivo citado e ajuste para o contexto real.

3. **Executar scaffolding guiado**
   - Rode `node .ai-doc/kernel/scripts/system/init-project.js`.
   - Preencha nome e descrição do projeto; revise o `project-state.json` gerado.

4. **Inicializar identidades e presence**
   - Abra `.ai-doc/data/identity/identities.json`; se estiver vazio, registre ao menos uma persona e seu arquivo em `data/identity/identifications/`.
   - Garanta que `data/live-state/presence.json` tenha `current_identity`/`current_dev` atualizados ou nulos com observação.

5. **Sincronizar stack e memória**
   - Atualize `data/memory/tech-stack.md`, `user-preferences.md`, `system-config.json` e `memory-log.md` com o contexto do novo time.
   - Para o cache técnico, rode `npm run ai:analysis:scan` (ou scanners específicos) e sobrescreva `data/analysis/active-state.json`.

6. **Recompilar instruções e IDEs**
   - Execute `node .ai-doc/kernel/build.cjs`.
   - Em seguida rode `node .ai-doc/kernel/scripts/system/update-ai-rules.js` para propagar para Windsurf/Cursor/Trae/Copilot.

7. **Checklist final**
   - Validar `node .ai-doc/kernel/scripts/memory/validate.cjs`.
   - Criar registro no `memory-log.md` descrevendo a instalação.
   - Informar ao usuário que o scaffold foi concluído e quais arquivos precisam de complementos manuais.
