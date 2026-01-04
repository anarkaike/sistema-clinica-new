---
type: template
name: tmp--analytics--scanner
description: Template base para criação de scanners analíticos no kernel ___analysis.
---

# 🔬 Scanner: {{SCANNER_NAME}}
> **Objetivo**: {{RESUMO_CURTO}}  
> **Contexto**: {{QUANDO_USAR}}

---

## 🧩 Identificação
- **ID**: `scanner--{{slug}}.md`
- **Categoria**: {{categoria}} <!-- ex: laravel, frontend, infra -->
- **Dependências**:
  - Scripts: {{scripts_relevantes}}
  - Ferramentas MCP: {{ferramentas_mcp}}
  - Arquivos de cache: {{arquivos_cache}}

---

## ⚙️ Pré-Requisitos
1. {{pre_requisito_1}}
2. {{pre_requisito_2}}
3. (Opcional) {{pre_requisito_3}}

---

## 🛰️ Fluxo de Execução
1. **Fingerprint**  
   - `{{comando_1}}`  
   - Output esperado: {{output_fingerprint}}
2. **Coleta Primária**  
   - `{{comando_2}}`  
   - Validar: {{validacao_primaria}}
3. **Análise**  
   - Passos:
     1. {{passo_analise_1}}
     2. {{passo_analise_2}}
4. **Síntese & Ações**  
   - Atualize: {{arquivo_destino}}
   - Se houver problemas: criar task via `___tasks`.

> **Dica**: Sempre priorize dados live via MCP antes de confiar em caches antigos.

---

## 📤 Saídas Esperadas
- `{{path_relatorio}}`
- `{{path_cache}}`
- Logs relevantes anotados em {{path_task_breakroom}}

---

## ✅ DoD (Definition of Done)
1. {{criterio_1}}
2. {{criterio_2}}
3. {{criterio_3}}

---

## 🧪 Troubleshooting
| Sintoma | Causa comum | Correção |
| :--- | :--- | :--- |
| {{erro_1}} | {{causa_1}} | {{correcao_1}} |
| {{erro_2}} | {{causa_2}} | {{correcao_2}} |

---

## 📚 Referências
- [{{doc_1_nome}}]({{doc_1_path}})
- [{{doc_2_nome}}]({{doc_2_path}})

---

## 📜 Histórico
| Data | Autor | Mudança |
| :--- | :--- | :--- |
| 2026-01-04 | AI Agent | Criação do template base. |
| 2026-01-05 | AI Agent | Adição de objetivos do scanner. |

## 🎯 Objetivos do Scanner
1. `Objetivo 1`: explique o que deve ser respondido ao final.
2. `Objetivo 2`: detalhe métricas que precisam ser levantadas.
3. `Objetivo 3`: conecte com decisões aguardando evidência.

## ⚙️ Trigger / Quando rodar
- [ ] Descreva o arquivo/regra que ativa o scanner (ex.: `composer.json` contém `laravel/framework`).
- [ ] Liste pré-condições adicionais (branch, ambiente, feature-flag).

## 📋 Checklist de Preparação
1. Confirmar contexto atualizado em `.ai-doc/data/analysis/active-state.json`.
2. Verificar se existe relatório prévio relacionado em `.ai-doc/data/analysis/findings/`.
3. (Opcional) Conferir tasks abertas vinculadas (linkar IDs).

## 🔬 Pontos de Análise
### 1. Pilar / Área principal
- [ ] Pergunta 1.
- [ ] Pergunta 2.

### 2. Pilar / Área secundária
- [ ] Pergunta 3.
- [ ] Pergunta 4.

### 3. Métricas rápidas (se aplicável)
- [ ] Quantidade de arquivos impactados?
- [ ] Última atualização (commit/date)?

> Dica: adapte a quantidade de pilares conforme necessário.

## 🧪 Evidências Necessárias
| Fonte | Comando/Arquivo | O que coletar |
| --- | --- | --- |
| Código | `resources/js/...` | Exemplos concretos |
| Config | `config/*.php` | Flags/feature toggles |
| Docs | `docs/**` | Divergências registradas |

## 🧠 Conexões com outros kernels
- **Docs**: atualizar se encontrar discrepâncias.
- **Tasks**: abrir task usando `___tasks/template.md` se achar bugs/dívidas.
- **Reports**: gerar resumo executivo se foi pedido health-check.

## 📝 Saída Esperada (JSON Fragment)
```json
{
  "{{slug-do-topico}}": {
    "metric_a": "valor",
    "metric_b": true,
    "notes": "Resumo curto baseado nas evidências"
  }
}
```

> Garanta consistência com os exemplos existentes (`scanner--project-id.md`, `scanner--laravel.md`, `scanner--vue.md`).

## ✅ Pós-execução
1. Atualize o arquivo em `.ai-doc/data/analysis/findings/analysis--{{slug}}--{{YYYYMMDD}}.md`.
2. Caso tenha atualizado estado perene, sincronize `active-state.json`.
3. Informe stakeholders (task/comment) com principais achados.
