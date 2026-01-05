# 🌀 Epics Registry

> Fonte oficial dos epics/ondas do projeto.

---

## 📂 Estrutura
- `EPIC-<slug>.md` → epic ativo.
- `archive/` → epics encerrados (opcional).
- `templates` → usar `tmp--epic.md` do módulo `___epics`.

---

## 🧧 Convenções
| Campo | Regra |
| --- | --- |
| Nome do arquivo | `EPIC-{YYYY}-{slug}.md` ou `EPIC-{slug}.md` |
| Frontmatter | `type`, `status`, `epic_id`, `owner`, `start_date`, `target_date`, `kpis` |
| Seções mínimas | Objetivos, Linha do tempo, Backlog, KPIs, Riscos, Decisões, Ritual de atualização |

---

## 🔁 Fluxo
1. Criar arquivo usando `tmp--epic.md`.
2. Relacionar tasks/análises no corpo.
3. Rodar `tool--epic-sync.md` periodicamente.
4. Ao encerrar, seguir `tool--epic-report.md`, registrar no changelog e mover para `archive/`.

---

## 🔗 Integrações
- `project-state.json` → atualizar `active_epics`.
- `tasks` → referenciar epic no corpo/frontmatter (`epic_id`).
- `changelog` → cada epic encerrado gera uma entrada.
