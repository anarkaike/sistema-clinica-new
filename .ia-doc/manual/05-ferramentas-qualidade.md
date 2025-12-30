# 🛠️ Ferramentas de Qualidade e Métricas

Manter a documentação viva e atualizada é difícil. Para facilitar, criamos robôs que auditam e medem nosso progresso automaticamente.

---

## 📊 Dashboard de Métricas

O **Dashboard** é o "monitor cardíaco" do projeto. Ele lê todas as tasks e gera gráficos visuais para entendermos o ritmo e a saúde do desenvolvimento.

### O que ele mostra?
1.  **Resumo Geral**: Quantas tasks temos, quantas estão prontas, quantas em backlog.
2.  **Velocity**: Quantas tasks entregamos nos últimos 7 dias.
3.  **Workload**: Quem (qual Persona) está trabalhando mais.
4.  **Distribuição**: Gráfico de pizza dos status.

### Como Gerar
Você pode pedir para a IA: *"Gere o dashboard de métricas"* ou rodar manualmente:

```bash
node .ai-doc-smart/scripts/generate-dashboard.js
```

O resultado é salvo em: `docs/99--metrics/dashboard.md`.

---

## 🚨 Linter de Documentação

O **Linter** é o "inspetor de qualidade". Ele varre todos os arquivos Markdown procurando por violações das nossas regras de ouro (Docs First).

### Regras Verificadas
*   ✅ **Status**: Toda task deve ter um metadado `Status: ...`.
*   ✅ **Contexto**: Todo documento deve ter uma seção `## Contexto`.
*   ✅ **Objetivo**: Tasks devem dizer claramente o que precisa ser feito.
*   ✅ **Análise**: Docs de análise devem conter a seção de investigação.

### Como Rodar
Peça para a IA: *"Verifique a qualidade dos docs"* ou rode:

```bash
node .ai-doc-smart/scripts/lint-docs.js
```

O relatório é salvo em: `docs/99--metrics/lint-report.md`.

### Níveis de Alerta
*   🔴 **Erro (Error)**: Quebra o workflow (ex: falta de Status). Deve ser corrigido.
*   🟡 **Aviso (Warning)**: Boas práticas ignoradas (ex: falta de Contexto detalhado).

---

## 💡 Dica Pro
Use o Dashboard nas reuniões de **Daily** ou **Weekly** para mostrar progresso visual sem precisar criar slides manuais!
