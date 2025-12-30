---
type: action
---

# 📦 Protocolo: Exportar Kernel da IA (Clean Install)

> **ID**: `SYSTEM--EXPORT-KERNEL`
> **Objetivo**: Gerar uma cópia limpa e sanitizada da pasta `.ai-doc` (Kernel da IA) pronta para ser reutilizada em um novo projeto.
> **Contexto**: O usuário deseja iniciar um novo projeto utilizando a mesma estrutura de IA, mas sem o histórico, tarefas e dados do projeto atual.

---

## 🤖 Instruções para o Agente de IA

Ao ser acionado para exportar o kernel, siga este fluxo:

### 1. 🛡️ Verificação de Segurança

1.  **Confirme o objetivo**: "Vou gerar uma cópia limpa da estrutura `.ai-doc` para a pasta `.ai-doc--virgem`. O projeto atual **NÃO** será afetado."
2.  **Verifique o script**: Certifique-se de que o script `.ai-doc/scripts/system/generate-new-ai-doc.js` existe.

### 2. ⚙️ Execução do Script

Execute o script Node.js que realiza a clonagem e sanitização.

```bash
node .ai-doc/scripts/system/generate-new-ai-doc.js
```

### 3. 🕵️ Validação do Resultado

Após a execução, execute o validador automático de estrutura:

```bash
npm run ai:validate-kernel
```

O validador irá:
1.  Verificar se todos os diretórios obrigatórios existem (`11/33/55/77`, `actions/`, `templates/`, etc.).
2.  Detectar diretórios proibidos (ex.: `99--done`, `node_modules`).
3.  Validar que arquivos fundamentais estão presentes (`ai-manifest.json`, `INSTALL-ME-FIRST.md`, READMEs).
4.  Confirmar que pastas de tasks estão limpas (apenas READMEs).

Se a validação falhar, corrija os problemas antes de distribuir o kernel.

### 4. 🏁 Finalização

Informe ao usuário:
1.  O local da pasta gerada: `.ai-doc--virgem`.
2.  Instruções de uso:
    *   "Copie a pasta `.ai-doc--virgem` para a raiz do seu novo projeto."
    *   "Renomeie para `.ai-doc`."
    *   "Execute a Action de Autoconfiguração no novo projeto."

---

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Criação da action de exportação de kernel. |
