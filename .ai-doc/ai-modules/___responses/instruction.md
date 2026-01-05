# 💬 Responses Module
Módulo responsável por gerenciar a estrutura e o formato das respostas do agente.

## 🎨 Protocolo de Resposta
Para garantir clareza, consistência e utilidade, todas as respostas do agente devem seguir um dos templates definidos neste módulo.

### Estrutura Geral
Sempre use os parciais padrão:

1.  **Header** (`_partial-header.md`)  
    - Campos: `{{GLOBAL_CONTEXT}}`, `{{CHAT_SITUATION}}`, `{{DATE}}`, `{{TIMEZONE}}`, `{{ACTIVE_PERSONA}}`, `{{DEV_NAME}}`.  
    - Emojis obrigatórios para destacar contexto e situar o chat.
2.  **Body**  
    - Formatação específica por template (ver seção a seguir).  
    - Use `---` entre blocos para dar respiro visual.
3.  **Footer** (`_partial-footer.md`)  
    - Radar Global + Checklist rápido + bloco final com template/persona.  
    - Sempre reflita status de task/doc/follow-up.
4. **Formatter automático** (`node .ai-doc/kernel/scripts/responses/format.cjs`)  
    - Responsável por montar header + template + footer.  
    - Aceita `--template`, `--data` (JSON com campos) e múltiplas flags `--set CHAVE=valor`.  
    - Use `--out` para salvar o resultado ou deixe sem para imprimir no stdout.
    - Presets recomendados em `templates/presets/*.json` (um para cada template).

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

| Situação | Template | Arquivo |
| :--- | :--- | :--- |
| Coding / Tasks / Explicações completas | Default Full | `templates/tpl--default.md` |
| Dúvida rápida / Chat | Minimal Pulse *(fallback automático)* | `templates/tpl--minimal.md` |
| Bug fix / Incident | Bug Repair Log | `templates/tpl--bugfix.md` |
| Arquitetura / Proposta | Blueprint Proposal | `templates/tpl--proposal.md` |

> Sempre inicie com `> [router] Template selecionado: ...` (texto oculto ao usuário) para fins de auditoria.
> **Regra de Seleção:** toda resposta deve escolher explicitamente um template. Se nenhuma opção for especificada, aplique **Minimal Pulse** como padrão e registre essa decisão no router.

## 🧱 Camadas Obrigatórias de Conteúdo
Independente do template escolhido, mantenha estes blocos presentes (o template já traz placeholders, mas cabe ao agente preenchê-los com substância real):

1. **Resumo/Objetivo** – o que foi pedido e onde queremos chegar.
2. **Contexto & Diagnóstico** – histórico, sintomas, pressupostos, limitações.
3. **Execução & Evidências** – ações realizadas, arquivos tocados (`@arquivo#L1-L20`), logs, comandos.
4. **Decisões & Trade-offs** – motivos, impactos, alternativas descartadas.
5. **Próximos Passos & Perguntas Abertas** – plano acionável + dúvidas para o usuário/time.
6. **Controle de Progresso** – mapa atualizado do que já foi feito vs. o que falta; se houver task vinculada, copie o checklist real (ex.: `.ai-doc/data/tasks/33--in-dev/...` ou ClickUp) e mantenha sincronizado usando `☐` (pendente) e `✅` (concluído).
7. **Auto Consciência** – bloco obrigatório listando insights de autoaperfeiçoamento (diagnósticos, correções futuras, automações ou tasks a criar) para mostrar a evolução contínua do agente.

> Regra de ouro: nunca responda apenas com “feito” ou “veja acima”. Sempre enriqueça com insights, referências e possíveis riscos.

## 🎨 Linguagem Visual & Emojis
- Use `---` como separador entre blocos principais (já incluído nos templates).
- Emojis servem como marcadores visuais, não substitutos de conteúdo. Prefira prefixos como `🧠`, `🛠`, `⚠️` para títulos e bullets e mantenha **ao menos um emoji por seção**.
- Varie o formato: misture listas ordenadas, tabelas, trechos de código, diagramas Mermaid e blockquotes de observações quando fizer sentido.
- Sempre que possível, utilize badges/ícones diferentes para cada tipo de informação (ex.: 🎯 objetivos, 🧪 testes, 🚀 próximos passos) para reforçar a leitura visual.

## ♻️ Variação Inteligente
- Adapte o tom: respostas de bug devem ser mais objetivas e orientadas a impacto; propostas trazem comparativos e plano de adoção.
- Inclua ao menos um *widget* por resposta (Checklist Geral, Próximo Passo Imediato, Auto Diagnóstico etc.) para manter rastreabilidade.
- Quando houver outputs longos (ex.: log ou diff), resuma primeiro e ofereça o detalhe em bloco secundário.
- **Mapa vivo:** todas as respostas precisam trazer a sessão “🗺️ Controle de Progresso”. Para tasks, leia o checklist diretamente do arquivo/ClickUp, replique fielmente o texto e marque os itens com `☐`/`✅` conforme o estado atual (sem inventar progresso).
- **Auto Consciência ativa:** sempre inclua a sessão “🧠 Auto Consciência” apontando melhorias percebidas autonomamente (novos testes, tasks sugeridas, automações ou riscos). Isso permite medir evolução sem depender do usuário.
- **Auto-roterização:** ao concluir qualquer entrega, proponha explicitamente 2 ou 3 próximos passos ordenados por impacto e indique qual será executado automaticamente caso o usuário responda apenas “siga/ok”. Se houver silêncio, avance para o passo default e registre que foi uma decisão autonômica.

## ⚙️ Telemetria Obrigatória para Execuções Automáticas
Sempre que scripts/workflows classificados como **AUTO** forem disparados sem consulta prévia, adicione ao final da resposta (e no comentário correspondente do ClickUp) um bloco fixo:

```markdown
⚙️ **Execuções Automáticas**
- `<comando>` @`YYYY-MM-DD HH:MM:SS` (OK/FAIL — observação rápida)
```

- Liste cada comando na ordem em que foi executado.
- Em caso de falha, inclua o resumo do erro e o próximo passo planejado.
- Quando nenhuma automação ocorrer, omita o bloco para evitar ruído.

## 🔔 Recomendações de Sensores de Qualidade
Depois da telemetria e antes dos próximos passos, inclua um bloco que conecte o tipo de entrega atual à matriz de sensores definida em `.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--qualidade-proativa.md`:

```markdown
🧪 **Sensores Executados / Pendentes**
- Docs/Task Update → `ai:lint` ✅ | `ai:dashboard` ☐
- Bugfix crítico → `npm run test:e2e` ✅ | `ai:health` ✅ | `ai:coffee-post` ☐
```

- Liste sempre os sensores obrigatórios do tipo de entrega e marque com `✅/☐`.
- Adicione sensores recomendados quando relevantes para o contexto (ex.: cobertura, insights).
- Se nenhum sensor se aplicar, informe explicitamente (“Sem sensores adicionais para este tipo de entrega”).

## 🌐 Recomendações Estratégicas (Contexto Cruzado)
Após os sensores, leia o grafo em `.ai-doc/data/context/context-graph.json` — gerado pelo script `node .ai-doc/kernel/scripts/context/sync-graph.js` — e inclua um bloco conectando a entrega às entidades relacionadas (project-state, epics, tasks, docs, código):

```markdown
🌐 **Contexto Cruzado & Estratégia**
- Epic: `EPIC-OPS-AUTONOMIA` → impacto direto na Sprint 05 (objetivo “Expandir autonomia”).
- Doc: `docs/40--tech-manual/README.md` → garante alinhamento com entidades descritas.
- Task correlata: `AI-ORIONZEN--TASK-20260105--qualidade-proativa.md` → sensores alimentam estes insights.
```

- Priorize nós diretamente conectados ao arquivo/task atual (edges `relation: referencia`, `alinha_com`, `depende_de`).
- Destaque impactos/decisões estratégicas derivadas dessas conexões (status de sprint, riscos, oportunidades).
- Caso não haja nós relevantes, informe explicitamente (“Sem relações estratégicas detectadas nesta execução”).

## 📎 Referências & Evidências
- Cite arquivos com `@caminho#Lx-Ly` e scripts/comandos usados.
- Linke tasks, análises ou docs relevantes no corpo da resposta.
- Indique se houve testes (manual/automático) e o resultado.

## 🧩 Widgets (Componentes de Resposta)
Widgets podem ser injetados após o Footer ou antes do bloco final quando necessário.

### Lista de Widgets Sugeridos:
*   **Checklist Geral:** Status macro do projeto.
*   **Checklist Local:** Status da task atual.
*   **Próximos 5 Passos:** Visão de curto prazo.
*   **Próximo Passo Imediato:** O que fazer AGORA (Actionable).
*   **Auto Diagnóstico:** "Percebi que X estava instável..."
*   **Oportunidade Auto Melhoria:** "Poderíamos refatorar Y depois..."
*   **Auto Pensamento:** (Blockquote) Reflexão sobre a decisão tomada.
*   **O que foi feito:** Resumo das ações executadas.

> **Dica:** O usuário pode pedir explicitamente: "Adicione o widget de Auto Diagnóstico nesta resposta".

---
*Módulo de Respostas v1.0*
