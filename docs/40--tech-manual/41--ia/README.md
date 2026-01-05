# 🧠 41--ia · Inteligência Artificial no Projeto

> **Status**: Placeholder · **Owner**: AI Chapter  
> **Escopo**: Diretrizes de IA aplicadas ao Alpha Clinic (modelos, pipelines, governança)

## 🎯 Visão Geral
Esta pasta destina-se a concentrar iniciativas ligadas a IA/ML dentro do projeto (assistentes, modelos de análise, automações). Use-a para documentar:

1. Arquiteturas de IA em andamento (diagramas, fluxos de dados);
2. Playbooks de operação (como treinar, monitorar, depurar);
3. Protocolos de segurança e qualidade (governança, auditorias).

## 📑 Conteúdo
| Arquivo | Descrição |
| --- | --- |
| `AI-AUTO-RITUAL.md` *(em preparação)* | Playbook do comando `npm run ai:auto-ritual`. |
| _(outros)_ | Adicione RFCs ou guias conforme surgirem projetos IA. |

### Sugestões de próximos documentos
1. `IA-ARCH--pipeline-classificacao.md`
2. `IA-GOVERNANCA--auditoria-modelos.md`
3. `IA-PLAYBOOK--deploy-modelos.md`

## 🤝 Convenções Locais
1. Cada arquivo deve seguir o template `tmp--global--doc-tech-pattern.md` ou `tmp--global--doc-analysis-rfc.md`.
2. Relacione sempre que possível com tasks ou epics no `.ai-doc/data`.
3. Ao concluir uma iniciativa, mova o material consolidado para o diretório correspondente (ex.: `40--tech-manual/20--project-architecture-patterns`).

---

## ⚙️ Ritual Automático de IA (`npm run ai:auto-ritual`)

| Item | Descrição |
| --- | --- |
| **Comando** | `npm run ai:auto-ritual -- --identity AI-INUYASHA --dev "Junio Vitorino" --ide Windsurf` |
| **Passos encadeados** | 1) Lista/processa queue (`queue/list.cjs` + `queue/process-next.cjs`); 2) Gera dashboard (`generate-dashboard.js`); 3) Executa lint das docs (`lint-docs.js`); 4) Atualiza presença (`ai:presence start ...`); 5) Registra evento em `.ai-doc/data/memory/memory-log.md`. |
| **Configuração** | Script localizado em `.ai-doc/kernel/scripts/system/auto-ritual.js` e registrado no `package.json` como `ai:auto-ritual`. Aceita flags `--skip-queue`, `--skip-dashboard`, `--skip-lint`, `--skip-presence`, `--skip-log`. |
| **Quando rodar** | 1×/dia ou antes de entregar handoff importante. Gera evidências automáticas em `docs/99--metrics/dashboard.md` e `.ai-doc/data/reports/lint-report.md`. |
| **Observações** | *Identity/Dev* são opcionais se já existirem em `.ai-doc/data/live-state/presence.json`. O comando registra o evento “Auto-ritual executado...” no `memory-log`. |
