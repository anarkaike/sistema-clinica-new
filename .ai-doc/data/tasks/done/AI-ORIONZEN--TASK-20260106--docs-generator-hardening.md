---
type: task
status: done
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
---

# Fortalecer builder de documentação (generate-docs)

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Evoluir `generate-docs` e os scripts auxiliares para garantir modo teste/prod robusto, frontmatter consistente e limpeza de placeholders antes de publicar `/docs`.

## 🎯 Objetivo
Garantir que o pipeline `generate-docs` opere de forma segura nos modos teste/prod, validando configurações obrigatórias, adicionando metadados mínimos e eliminando placeholders antes de publicar a documentação.

## Contexto
O script atual copia a estrutura-modelo, mas não reforça metadados mínimos, não remove arquivos placeholder (0 B) e não injeta `last_updated`. Também não havia parâmetro explícito de modo, o que já começamos a resolver. Esta task consolida o fortalecimento completo: validar config obrigatória, acrescentar pós-processamento (frontmatter, timestamps), avisar sobre arquivos vazios e documentar o fluxo no README do módulo ___core.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [docs/README.md](../../docs/README.md) – descreve o processo de geração mas não cita modo teste/prod.
- [.ai-doc/ai-modules/___core/instruction.md](../../.ai-doc/ai-modules/___core/instruction.md) – referência ao tool `tool--sys-gen-structure`.
- [.ai-doc/kernel/scripts/docs/generate-docs.js](../../.ai-doc/kernel/scripts/docs/generate-docs.js) – alvo direto das melhorias.

### 🔬 Análises Prévias
- [AI-OrionZen Plan](../../docs/80--analyses-wip/AI-OrionZen--PLAN-20251229-bootstrap.md) – identifica fraquezas na geração automatizada.

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260106--docs-paths-ssot](./AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md) (Status: In-Dev) – Higienização de links depende de geração confiável.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/docs/generate-docs.js`
- `.ai-doc/kernel/scripts/config.json`
- `.ai-doc/ai-modules/___core/tools/tool--sys-gen-structure.md`
- `.ai-doc/structure-model/**`

## 📚 Contexto Herdado (Análise)
Sem análise exclusiva; itens levantados no plano AI-OrionZen.

## ✅ Checklist / Passo a Passo
- [x] Validar existência de `config.paths.doc_test` antes de rodar modo teste (mensagem amigável se ausente).
- [x] Adicionar pós-processamento: garantir frontmatter mínimo (`title`, `status`, `last_updated`) nos arquivos gerados que forem modelos.
- [x] Inserir passo para remover arquivos placeholders vazios ou marcá-los com TODO explícito.
- [x] Atualizar `tool--sys-gen-structure.md` com instruções de uso dos modos.
- [x] Documentar novo fluxo no README principal (`docs/README.md`, seção “Gerar Documentação”).
- [x] Rodar `npm run ai:lint` e anexar evidências.

## 📏 Definição de Pronto (DoD)
- [x] `generate-docs` aceita modos e aplica pós-processamento com logs claros.
- [x] README/Tool documentam passos e avisos.
- [x] Nenhum arquivo vazio permanece após geração; placeholders trazem mensagem visível.
- [x] Execução teste demonstrada em `/docs-new` com timestamp atualizado.

## 📢 Observações Finais
- 2026-01-06 22:48 UTC — `npm run ai:lint` executado; relatório limpo disponível em `.ai-doc/data/reports/lint-report.md`.
- 2026-01-06 22:50 UTC — `npm run ai:gen-docs -- --mode=test` gerou snapshot em `docs-new/` com pós-processamento registrado no console (ver log acima); README/tool atualizados descrevendo o fluxo.
- Aproveitar para revisar scripts auxiliares (`build-tech-stack-*`, `import-*`) e garantir que respeitam o modo selecionado.

## 📜 Histórico
| Data | Autor | Descrição |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Modos e pós-processamento adicionados ao `generate-docs`; README/tool atualizados. |
| 2026-01-07 | AI-ORIONZEN | Task documentada com Objetivo e Histórico seguindo template. |

## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).
