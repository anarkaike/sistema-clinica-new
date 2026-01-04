# 🏗️ Build & Recompile Kernel (Auto-Evolution)
Instrução para regenerar o contexto do agente (`ai-instructions.md`) e propagar para os arquivos satélites (IDEs).

## 🎯 Quando usar?
*   **SEMPRE que você modificar, criar ou deletar qualquer arquivo dentro de `.ai-doc/ai-modules/`.** (Regra de Auto-Evolução)
*   Quando o usuário pedir "Atualize suas regras" ou "Recompile o kernel".
*   Quando o usuário disser "Instalei um novo cartucho".

## 🚀 Como executar?
Execute o comando abaixo no terminal. Ele irá ler o manifesto, compilar os módulos, gerar o novo `ai-instructions.md` e sincronizar com `.cursorrules`, `.windsurfrules`, etc.

```bash
node .ai-doc/kernel/build.cjs
```

## 🔍 O que acontece?
1.  **Compilação:** Lê `.ai-doc/ai-package.json` e unifica todos os módulos.
2.  **Geração:** Cria o novo `ai-instructions.md` com o Catálogo de Tools atualizado.
3.  **Propagação (Satellites):**
    *   Copia o conteúdo para `.cursorrules` (se módulo `___cursor` ativo).
    *   Copia o conteúdo para `.windsurfrules` (se módulo `___windsurf` ativo).
    *   Copia o conteúdo para `.github/copilot-instructions.md` (se módulo `___copilot` ativo).

> **Nota:** Isso garante que sua "mente" esteja sincronizada em todas as janelas e IDEs que compartilham este projeto.
