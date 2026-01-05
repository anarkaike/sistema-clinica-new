# 🔄 Scrum Module
Gerencia o processo ágil do projeto e agora mantém registros automáticos de daily/weekly/monthly para cada IA/Dev.

## 📅 Rituais Automáticos
1. **Daily Log (`ai:scrum:daily`)**
   - Gera arquivo em `.ai-doc/data/scrum/daily/YYYY/MM/DD.md`.
   - Preenche frontmatter com sprint atual, contagem de tasks e participantes detectados (identidades ativas, presence e owners das tasks recentes).
   - Deve ser executado no início do dia (Auto-Ritual pode chamar este comando antes de processar queue).
2. **Weekly Snapshot (`ai:scrum:weekly`)**
   - Consolida dailies da semana ISO, calcula sentimento (steady/watch/critical) e sugere próximos focos.
   - Publica em `.ai-doc/data/scrum/weekly/YYYY/week-XX.md`.
3. **Monthly Review (`ai:scrum:monthly`)**
   - Agrega dailies + weeklies + posts do blog para gerar visão mensal em `.ai-doc/data/scrum/monthly/YYYY/MM.md`.
   - Serve de insumo direto para relatórios executivos e posts híbridos.
4. **Epic Sync**
   - Continua obrigatório rodar `tool--epic-sync.md` ao menos uma vez por sprint para cada epic ativo.

> Todos os comandos acima aceitam `--date=YYYY-MM-DD` e `--force` para reprocessar períodos específicos.

## 📂 Estrutura Oficial
| Pasta | Conteúdo | Como gerar |
| --- | --- | --- |
| `.ai-doc/data/scrum/daily/<ano>/<mês>/<dia>.md` | Registro diário (template `tmp--scrum-daily`) | `npm run ai:scrum:daily` |
| `.ai-doc/data/scrum/weekly/<ano>/week-XX.md` | Semana ISO consolidada | `npm run ai:scrum:weekly` |
| `.ai-doc/data/scrum/monthly/<ano>/<mês>.md` | Resumo mensal | `npm run ai:scrum:monthly` |

Os templates residem em `.ai-doc/ai-modules/___templates/assets/` e são parametrizados automaticamente.

## ✍️ Blog Automatizado
- `npm run ai:blog:generate` cria posts híbridos em `.ai-doc/data/blog/YYYY/MM/DATE-slug.md`.
- Configurações globais (modo técnico/não técnico, persona padrão, prompt de revisão do dev) ficam em `system-config.json → blog_publisher`.
- Cada post já inclui seção “Revisão do Dev” e lista de fontes (tasks/dailies).

## 🚀 Workflow Operacional
1. Analise o requisito (`___analysis`) e quebre em tasks (`___tasks`).
2. Execute com sensores de qualidade (`ai:auto-ritual`).
3. Gere o daily obrigatório (`ai:scrum:daily`), mantendo o histórico durante o dia.
4. No fim de semana/sprint, rode `ai:scrum:weekly` e publique insights (pode linkar no Coffee Break).
5. Para visão executiva, dispare `ai:scrum:monthly` e cruze com `ai:blog:generate`.
6. Atualize o changelog (`___changelog`) e comunique via blog/coffe-break.

## ✅ Checklist Rápido
- [ ] Daily do dia registrado
- [ ] Weekly da semana ISO atual
- [ ] Monthly do mês corrente
- [ ] Blog atualizado (modo híbrido ou conforme configuração)
- [ ] Epic Sync executado
