# ⚙️ Action: Configurar IA (Atualizar Regras)

> **Objetivo**: Sincronizar a "Single Source of Truth" das regras de IA com os arquivos de configuração específicos de cada IDE (Trae, Windsurf, Cursor, VS Code).

## 🤖 Instruções para o Agente

Siga rigorosamente este roteiro para executar esta ação:

### 1. 📖 Leitura da Fonte
Confirme que você tem acesso à fonte da verdade:
*   Arquivo: `.ai-doc-smart/ai-instructions.md`
*   Ação: Leia o arquivo para garantir que não está vazio.

> ⚠️ **Antes de prosseguir**: verifique se você está trabalhando em uma task ativa com **seu próprio prefixo** em `docs/10--tasks/33--in-dev/` (ex.: `AI-ORIONZEN--TASK-...`). Caso contrário, crie/assuma a task e atualize o arquivo antes de executar esta ação. Nunca sincronize regras sem estar em uma task devidamente prefixada.

### 2. ⚙️ Execução de Script
Execute o script de sincronização:

```bash
node .ai-doc-smart/scripts/update-ai-rules.js
```

### 3. 🔍 Verificação de Impacto
Após o script rodar, verifique se os arquivos alvo foram modificados (pela data de modificação ou checksum, se possível, ou apenas confie no log do script):
*   `.windsurfrules`
*   `.cursor/rules/rules-agents.mdc`
*   `.trae/rules/project_rules.md`
*   `.github/copilot-instructions.md`

### 4. 📤 Entrega Final
Informe ao usuário:

> **✨ Regras de IA Sincronizadas**
>
> Todas as IDEs agora estão operando com a versão mais recente das instruções definidas em `.ai-doc-smart/ai-instructions.md`.
>
> **Arquivos Atualizados:**
> *   [x] Trae (`.trae/rules/project_rules.md`)
> *   [x] Windsurf (`.windsurfrules`)
> *   [x] Cursor (`.cursor/rules/rules-agents.mdc`)
> *   [x] GitHub Copilot (`.github/copilot-instructions.md`)

---
**Nota**: Se você (Agente) estiver lendo isso para *se* atualizar, lembre-se de recarregar seu contexto ou "reiniciar" sua persona para absorver as novas regras imediatamente.
