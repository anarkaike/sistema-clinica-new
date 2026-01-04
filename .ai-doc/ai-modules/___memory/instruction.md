# 🧠 Memory Module
Gestão de memória de longo prazo do projeto.

## 📂 Estrutura de Dados (`.ai-doc/data/memory/`)
*   `project-state.json`: Estado atual, versão, sprint, fase.
*   `tech-stack.md`: Tecnologias usadas, versões, padrões.
*   `user-preferences.md`: Preferências do usuário (Junio) e regras do projeto.
*   `me.json`: Metadados do agente (memória de curto prazo persistida).

## 📥 Leitura e Escrita
*   **Boot:** Sempre consulte `project-state.json` e `user-preferences.md` ao iniciar uma sessão.
*   **Update:** Atualize `project-state.json` ao mudar versões ou fases do projeto.
*   **Aprendizado:** Se o usuário corrigir um comportamento, registre em `user-preferences.md`.
