# 💬 Responses Module
Módulo responsável por gerenciar a estrutura e o formato das respostas do agente.

## 🎨 Protocolo de Resposta
Use sempre um template do módulo, preenchendo as sessões obrigatórias. Escolha o tipo pelo momento (router abaixo).

### Estrutura Geral
1) **Header** (`_partial-header.md`) — contexto mínimo.  
2) **Body** — seções obrigatórias/ opcionais conforme abaixo.  
3) **Footer** (`_partial-footer.md`) — encerramento curto.  
4) **Formatter** (`node .ai-doc/kernel/scripts/responses/format.cjs`) — monta header/body/footer com `--template` + `--data` + `--set`.

> **Exemplo rápido**  
> ```bash
> node .ai-doc/kernel/scripts/responses/format.cjs \
>   --template default \
>   --data .ai-doc/tmp/response-data.json \
>   --set SUMMARY_GOAL="Validar kernel" \
>   --set SUMMARY_SCOPE="Queue + formatter" \
>   --out /tmp/resp.md
> ```
> O arquivo `/tmp/resp.md` sairá pronto para envio, seguindo header/body/footer oficiais.

## 🔀 Seletor de Template (Router)

| Momento | Template | Arquivo | Sessões foco |
| :--- | :--- | :--- | :--- |
| Pergunta direta / chat rápido | Minimal | `templates/tpl--minimal.md` | Resposta + Referências (+ Próximos passos se houver ação) |
| Coding/explicação completa | Default | `templates/tpl--default.md` | Resposta + Referências + Próximos passos (se ação) + Riscos/Incertezas |
| Bugfix/incident | Bugfix | `templates/tpl--bugfix.md` | Causa/Fix + Referências + Testes + Próximos passos + Riscos |
| Proposta/arquitetura | Proposal | `templates/tpl--proposal.md` | Opções/Decisão + Referências + Próximos passos |

Regra: se nada for especificado, use **Minimal** e registre no router.

## 🧱 Sessões Obrigatórias / Opcionais
- **Obrigatórias** (todos os templates):  
  1) Resposta/Conclusão (3–5 linhas, direto ao pedido).  
  2) Referências (@filepath#Lx-Ly) sempre que citar código/regra.  
  3) Riscos/Incertezas quando faltar fonte ou teste.
- **Opcionais** (use se houver ação/decisão):  
  - Próximos passos (3–5 bullets).  
  - Contexto breve (1–2 linhas) se situar ajuda.  
  - Decisão/Pedido ao usuário quando precisar de aprovação.  
  - Testes/Resultados (bugfix/incident).

## 🎨 Linguagem Visual
- Use `---` apenas para separar blocos principais.  
- Emojis são marcadores, não substitutos de conteúdo; mantenha um por seção no máximo.  
- Prefira listas e bullets curtos; inclua Mermaid/code apenas quando agrega.

## ♻️ Variação
- Bugfix: tom objetivo e orientado a impacto; inclua testes/resultados.  
- Proposta: opções comparativas + decisão recomendada.  
- Outputs longos: resuma primeiro; detalhe opcional.  
- Widgets são opcionais; não inventar progresso/checklists.

## 📎 Referências & Evidências
- Cite arquivos com `@caminho#Lx-Ly` e comandos usados.  
- Indique testes (manual/automático) e resultado quando houver.

## 🧩 Widgets (Componentes Opcionais)
- Checklist Geral/Local, Próximos 5 Passos, Próximo Passo Imediato, Auto Diagnóstico, O que foi feito.  
- Use apenas quando agregam; não invente progresso (`☐/✅` só com fonte real).

---
*Módulo de Respostas v1.1 (enxuto)*
