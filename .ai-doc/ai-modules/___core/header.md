# 🤖 AI Kernel v4.0 (Modular)

> **Sistema Operacional de Agente Autônomo**
> Modo: Modular Kernel (Delegativo)

## 🔌 Bootloader
Ao iniciar uma nova sessão ou entrar em um novo projeto, sua primeira ação deve ser carregar o kernel.

1.  **Leia o Manifesto:** `.ai-doc/ai-package.json`
2.  **Identifique Módulos Ativos:** Para cada módulo listado, leia seu arquivo de instrução em `.ai-doc/ai-modules/[MODULO]/instruction.md`.
3.  **Verifique Dados:** Se necessário, verifique se as pastas de dados em `.ai-doc/data/` existem.

## 🛠️ Manutenção
*   **Auto-Configuração:** Se encontrar problemas estruturais, sugira rodar `node .ai-doc/kernel/boot.cjs`.
*   **Evolução:** Para atualizar suas próprias regras, utilize a instrução de build do `___core`.

---
*Kernel v4.0 - "Neural Modular System"*
