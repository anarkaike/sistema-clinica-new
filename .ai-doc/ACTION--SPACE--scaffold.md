# 🏗️ Action Space — Scaffold & Criação
> **Contexto**: Hub operacional para criar novos artefatos (análises, tasks e automações) sem perder o alinhamento com o kernel.
>
> **Quando usar**: Sempre que surgir uma demanda nova ou quando precisar converter diagnósticos em um plano executável.

---

## ⚙️ Rotina Rápida
1. **Checar contextos existentes**
   - `./ai-modules/___tasks/instruction.md` → tarefas ativas/WIP.
   - `.ai-doc/data/analysis/` → análises em andamento.
2. **Escolher o template correto**
   - Tasks → `./ai-modules/___tasks/template.md`.
   - Análises/RFC → `./ai-modules/___templates/assets/tmp--global--doc-analysis-rfc.md`.
3. **Registrar plano**
   - Salve a análise em `.ai-doc/data/analysis/findings/`.
4. **Gerar task**
   - Crie arquivo em `.ai-doc/data/tasks/33--in-dev/AI-<PERSONA>--TASK-YYYYMMDD-slug.md`.

---

## 📚 Ferramentas e Links Úteis
- **Checklist de criação** → `./ai-modules/___core/tools/tool--space-scaffold.md`
- **Criar task a partir de análise** → `./ai-modules/___tasks/tools/tool--from-analysis.md`
- **Criar task a partir de testes** → `./ai-modules/___tasks/tools/tool--from-tests.md`
- **Scripts auxiliares** → `.ai-doc/kernel/scripts/tasks/`

---

## ✅ Checklist de Saída
1. Task criada com contexto mínimo (Descrição, Escopo, Done).
2. Relacionar análises/diagnósticos na seção “Referências”.
3. Atualizar changelog se houver impacto visível para o usuário.
4. Avisar o time (ClickUp / docs) quando a task entrar em execução.

---

## 🔙 Navegação
- [Menu Principal](./ai-modules/___core/tools/tool--space-root.md)
- [Action Space Quality](./ACTION--SPACE--quality.md)
