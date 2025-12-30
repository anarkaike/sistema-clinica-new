---
type: action
---

# 🔄 Action: Sincronização de Regras (Autoconfig & Health)

> **ID**: `ACTION--SYSTEM--autoconfig.md`  
> **Contexto**: Garantir que todas as IDEs sigam a mesma "Fonte da Verdade" (SSoT).  
> **Gatilhos**: Alteração em `ai-instructions.md`, início de nova sessão ou ciclo de Autoevolução.

---

## 📋 Protocolo de Execução

### 1. 📖 Validação da Fonte
Confirme que você tem acesso aos arquivos e scripts necessários:
*   **Instruções Mestras**: `.ai-doc/ai-instructions.md`
*   **Script Core**: `.ai-doc/scripts/system/update-ai-rules.js` (Modular)
*   **Registro de Evolução**: `.ai-doc/reports/autoevo-log.md`

### 2. 🚀 Execução da Sincronização
Para uma validação completa do ecossistema (recomendado), execute:

```bash
npm run ai:health
```

Caso precise apenas propagar as regras rapidamente:

```bash
npm run ai:update-rules
```

### 3. 🔍 Verificação de Destinos
Confirme se os arquivos de regras foram atualizados com o timestamp atual:
1.  `.windsurfrules` (incluindo workflows em `.windsurf/workflows/`)
2.  `.cursor/rules/rules-agents.mdc`
3.  `.trae/rules/project_rules.md`
4.  `.github/copilot-instructions.md`

### 4. 🧬 Registro de Autoevolução
Se esta ação for parte de uma melhoria proativa iniciada por um Agente:
1.  Utilize o template `.ai-doc/templates/TPL--META--auto-evolution.md`.
2.  Gere o relatório em `.ai-doc/reports/self-evolution/`.
3.  Adicione a entrada correspondente no arquivo `.ai-doc/reports/autoevo-log.md`.

### 5. 📢 Confirmação Final
Responda ao usuário com o seguinte bloco de status:

```markdown
✨ **Ecossistema de IA Sincronizado!**

- **Saúde**: ✅ Linter OK | ✅ Dashboard Atualizado
- **Regras**: ✅ Windsurf | ✅ Cursor | ✅ Trae | ✅ Copilot
- **Autoevolução**: [Registrada em {LINK} | Não Aplicável]

O kernel cognitivo está operando na versão mais recente das diretrizes.
```

---

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI-AURORA | Upgrade para sistema modular .js e integração com Autoevolução. |
