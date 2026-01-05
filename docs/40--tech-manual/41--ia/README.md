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
| _(vazio)_ | Adicione RFCs ou guias conforme surgirem projetos IA. |

### Sugestões de próximos documentos
1. `IA-ARCH--pipeline-classificacao.md`
2. `IA-GOVERNANCA--auditoria-modelos.md`
3. `IA-PLAYBOOK--deploy-modelos.md`

## 🤝 Convenções Locais
1. Cada arquivo deve seguir o template `tmp--global--doc-tech-pattern.md` ou `tmp--global--doc-analysis-rfc.md`.
2. Relacione sempre que possível com tasks ou epics no `.ai-doc/data`.
3. Ao concluir uma iniciativa, mova o material consolidado para o diretório correspondente (ex.: `40--tech-manual/20--project-architecture-patterns`).

---

## ⚙️ Procedimento Operacional · Ritual Automático da IA

| Item | Detalhe |
| --- | --- |
| **Comando** | `npm run ai:auto-ritual` |
| **Escopo** | Processa `.ai-doc/queue`, gera dashboard, publica lint e sincroniza presença em sequência única. |
| **Scripts envolvidos** | `queue/list.cjs`, `queue/process-next.cjs`, `reports/generate-dashboard.js`, `reports/publish-lint-report.js`, `system/presence.js`. |
| **Saída** | Resumo no terminal com ✅/⚠️ por etapa + registro automático em `.ai-doc/data/memory/memory-log.md`. |
| **Telemetria obrigatória** | Sempre anexar ao handoff o bloco: <br>```markdown<br>⚙️ **Execuções Automáticas**<br>- `npm run ai:auto-ritual` @YYYY-MM-DD HH:mm:ss (OK/FAIL)<br>``` |
| **Quando rodar** | 1×/dia ou sob pedido de “sincronizar rituais automáticos”. Repetir após correções se algum passo falhar. |
| **Relacionamentos** | Task `AI-ORIONZEN--TASK-20260105--autonomia-operacional` (ClickUp 868gxmmgf). |

> Use este procedimento como playbook oficial para manter queue, relatórios e presença alinhados antes de ciclos longos ou trocas de IA.
