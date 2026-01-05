# 🧠 Governança de Análises (.ai-doc/data/analysis)

> Hub para armazenar documentação estrutural das análises (checklists, convenções e rotinas de arquivamento).  
> Fonte complementar aos arquivos vivos de `.ai-doc/data/analysis/`.

---

## 📁 Estrutura
- `README.md` (este arquivo) — descreve convenções e fluxo.
- `archive/` (opcional) — para materiais históricos convertidos em PDF/ZIP.

---

## 🔄 Fluxo Recomendado
1. **Diagnóstico**  
   - Criar ou atualizar arquivo em `.ai-doc/data/analysis/findings/`.
2. **Planejamento**  
   - Converter o diagnóstico em análise estruturada usando `tmp--global--doc-analysis-rfc.md`.
3. **Task**  
   - Movimentar o plano para `.ai-doc/data/tasks/33--in-dev/`.
4. **Arquivamento**  
   - Quando concluído, mover o arquivo finalizado para `./archive/` (se necessário) e registrar no changelog.

---

## ✅ Checklist de Saída para cada análise
- [ ] Contexto e objetivo claros.
- [ ] Cenários/testes definidos.
- [ ] Riscos ou decisões registrados.
- [ ] Referências (tasks, docs) linkadas.
- [ ] Resultados sincronizados com o changelog quando aplicável.

---

## 🔗 Referências
- Templates: `.ai-doc/ai-modules/___templates/assets/`
- Space Scaffold: `.ai-doc/ai-modules/___core/tools/tool--space-scaffold.md`
- Guia do Changelog: `.ai-doc/data/changelog/changelog-guide.md`
