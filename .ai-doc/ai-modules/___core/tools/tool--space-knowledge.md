# 📚 Action Space: Conhecimento & Memória
> **ID**: `tool--space-knowledge.md`
> **Contexto**: Acesso à base de conhecimento, regras, manuais e conceitos do sistema.
> **Tipo**: `SPACE` (Sub-Menu)

---

## 🧠 Base de Conhecimento (Knowledge Base)

> Use este espaço para localizar rapidamente a “fonte da verdade” antes de responder ao usuário. Se algo não estiver claro, pare e leia o documento correspondente.

### 📜 Protocolos & Regras
1. **Protocolo de Identidade** → `../___identity/tool--identity.md`
2. **Estratégia e Regras de IA** → `../../ai-instructions.md`
3. **Checklist de Execução** → `../___tasks/tools/tool--execute.md`
4. **Protocolo de Nomes** → `../../../docs/40--tech-manual/00--nomenclatura.md`

### 📘 Manuais & Guias Essenciais
- **Visão Geral do Kernel (.ai-doc)** → `../../README.md`
- **Guia de UI/Frontend** → `../../../docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md`
- **Service Layer & Backend Patterns** → `../../../docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md`

### 🧩 Templates & Actions
- **Templates Disponíveis** → `../___templates/assets/tmp--global--doc-folder-readme.md`
- **Menu de Ações (Root)** → `tool--space-root.md`
- **Scripts e Automação** → `../../kernel/scripts/README.md`

---

## 🧭 Fluxo para Encontrar Informações
1. **Precisa responder algo?**  
   - Leia `ai-instructions.md` e sua identidade em `.ai-doc/data/identity/identities.json`.
2. **Vai alterar código ou docs?**  
   - Consulte o template correspondente em `.ai-doc/ai-modules/___templates/assets/`.
3. **Precisa de contexto técnico?**  
   - Abra `docs/40--tech-manual/README.md` e navegue pelas seções do domínio.
4. **Não encontrou?**  
   - Use `.ai-doc/data/analysis/` para ver investigações em andamento.

---

## 🛠️ Ferramentas de Consulta
- `tool--init-understand.md` → gera resumo rápido do projeto.
- `.ai-doc/kernel/scripts/system/read-memory.js` → audita memória compartilhada.
- `../___memory/tools/tool--memory-read.md` → protocolo para ler estado atual do sistema.

---

## 🔙 Navegação
*   [🏠 Voltar ao Menu Principal](tool--space-root.md)
