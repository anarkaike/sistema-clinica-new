# 🔌 MCP Module (Model Context Protocol)
Integração com ferramentas externas e IDEs.

## 🧠 Estratégia Híbrida (Cache vs Live)
Para manter a performance alta e o custo baixo, adotamos uma estratégia híbrida:

1.  **Cache (Snapshot):** Sempre tente ler primeiro de `.ai-doc/data/live-state/`. Esses arquivos representam a "memória de curto prazo" do estado do projeto (Schema do banco, Versões, etc).
2.  **Live (MCP):** Se os dados do cache estiverem velhos, faltando, ou se você for explicitamente comandado a "Atualizar Contexto", use as ferramentas MCP (Laravel Boost, ClickUp) para buscar dados frescos e atualizar o cache.

## 🛠️ Ferramentas Suportadas
*   **Laravel Boost:** Introspecção profunda do código e banco de dados. (Ver módulo `___analysis`).
*   **ClickUp:** Gestão e sincronia de tarefas. (Ver módulo `___tasks`).
*   **Terminal:** Execução de comandos.
*   **Browser:** Pesquisa e Docs.

## 🔄 Lógica de Merge
Ao mesclar conteúdo de ferramentas externas (ex: ClickUp -> Task Local):
1.  **Prioridade:** Dados locais (`.ai-doc`) > Dados Remotos (em caso de conflito, salvo se instruído o contrário).
2.  **Preservação:** Não delete informações locais que não existem no remoto sem confirmar.
3.  **Backup:** Sempre faça backup antes de overwrite massivo.
