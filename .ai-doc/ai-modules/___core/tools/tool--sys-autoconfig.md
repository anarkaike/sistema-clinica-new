
### 3. 🧷 Auto-Recovery (locks + formatter + dashboard)
Execute a rotina automática sempre que `validate-identities` acusar divergências ou quando o formatter não refletir os blocos oficiais:

```bash
npm run ai:auto-recovery
```

Este comando:
- libera personas travadas em `live-state/windows/*.json`;
- reroda `ai:validate-identities`;
- executa o formatter (`format.cjs --template default --dry-run`) para garantir que o router esteja alinhado;
- atualiza `dashboard.md`/journal via `orchestration-dashboard-update.mjs`.

---
type: action
---

# 🔄 Action: Sincronização de Regras (Autoconfig & Health)

> **ID**: `tool--sys-autoconfig.md`  
> **Contexto**: Garantir que todas as IDEs sigam a mesma "Fonte da Verdade" (SSoT).  
> **Gatilhos**: Alteração em `ai-instructions.md`, início de nova sessão ou ciclo de Autoevolução.

---

## 📋 Protocolo de Execução

### 1. 📖 Validação da Fonte
Confirme que você tem acesso aos arquivos e scripts necessários:
*   **Instruções Mestras**: `.ai-doc/ai-instructions.md`
*   **Script Core**: `.ai-doc/kernel/scripts/system/update-ai-rules.js` (Modular)
*   **Registro de Evolução**: `.ai-doc/data/reports/self-evolution/autoevo-log.md`

### 2. 🚀 Execução da Sincronização
Para uma validação completa do ecossistema (recomendado), execute:

```bash
npm run ai:health
```

Caso precise apenas propagar as regras rapidamente:

```bash
npm run ai:update-rules
```

> 🔁 **Checklist de Respostas (obrigatório)**  
> Após rodar `ai:health`/`ai:update-rules`, valide se o módulo ___responses está alinhado:  
> 1. Rode `node .ai-doc/kernel/scripts/responses/format.cjs --template default --dry-run` para garantir que header/body/footer gerados batem com as instruções atuais.  
> 2. Se detectar divergência (campos faltando, blocos ausentes), rode novamente a sincronização e registre a correção nesta action.  
> 3. Antes de responder qualquer usuário, confirme que o template selecionado aparece no log do router (`> [router] Template...`). Sem isso, não responda.

### 3. 🔍 Verificação de Destinos
Confirme se os arquivos de regras foram atualizados com o timestamp atual:
1.  `.windsurfrules` (incluindo workflows em `.windsurf/workflows/`)
2.  `.cursor/rules/rules-agents.mdc`
3.  `.trae/rules/project_rules.md`
4.  `.github/copilot-instructions.md`

### 4. 🧬 Autoevolução e Changelog (Mandatório)

O kernel deve ser proativo, mas seguro.

1.  **Changelog Vivo**:
    - **Sempre** que uma task for concluída, o changelog diário em `.ai-doc/data/changelog/` deve ser atualizado ou criado.
2.  **Protocolo de Consentimento (Mudanças Nucleares)**:
    - Qualquer alteração na essência, funcionamento, estratégia ou padrões do `.ai-doc` exige aprovação prévia.
    - Você deve perguntar explicitamente: "Deseja que eu inicie a execução do protocolo de manutenção tool--sys-autoconfig.md?".
    - Somente após a confirmação, execute as mudanças e finalize rodando este protocolo.
3.  **Auto-Correção (Pequena Escala)**:
    - Para correções menores (typos, links quebrados), atue imediatamente e registre.
3.  **Registro**:
    - Use o template `.ai-doc/ai-modules/___templates/assets/TPL--META--auto-evolution.md` para mudanças estruturais.
    - Adicione a entrada correspondente no arquivo `.ai-doc/data/reports/self-evolution/autoevo-log.md`.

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
