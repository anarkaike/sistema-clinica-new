# 🧠 .ai-doc (Kernel)

> **Caminho**: [Raiz](../README.md) > [.ai-doc](./README.md)  
> **Status**: 🟢 | **Versão**: 4.2.0

## 🌟 Visão Geral (curta)

`.ai-doc` é o kernel de instruções do agente. Ele carrega módulos, scripts e regras para responder com contexto do projeto.

---

## Estrutura de Diretórios

* **`kernel/`**: scripts de boot/build.  
* **`ai-modules/`**: sub-kernels (`___analysis`, `___scrum`, etc.).  
* **`data/`**: estado persistente e cache.  
* **`templates/`**: modelos brutos.  
* **`ai-instructions.md`**: artefato compilado que a IA lê primeiro.  
* **`ai-package.json`**: manifesto dos módulos ativos.  
* **`data/core/structure-map.md`**: fonte única de pastas e fluxos.

---

## Módulos do Sistema (ativos via `ai-package.json`)

| Módulo | Função |
| :--- | :--- |
| **___identity** | Persona, tom, ética. |
| **___core** | Boot/manutenção (`ai:build`, `ai:health`). |
| **___memory** | Regras de projeto e contexto. |
| **___scrum** | Processo ágil. |
| **___tasks** | Motor de tasks, ClickUp. |
| **___analysis** | Scanners Laravel/Vue, logs. |
| **___laravel** | Playbooks de backend. |
| **___changelog** | Histórico e semântica. |
| **___reports** | Relatórios. |
| **___responses** | Formato de respostas. |
| **___queue** | Fila/async. |
| **___mcp** | Integrações MCP. |

---

## Uso Rápido

1) Leia `ai-instructions.md` (artefato compilado).  
2) Só rode scripts se precisar (ver abaixo).  
3) **Sempre gere respostas via `npm run ai:reply`** — ele sincroniza personas/contexto automaticamente e chama o formatter oficial. Nunca responda manualmente.

### Scripts principais (quando usar)
* `npm run ai:bootstrap` — apenas se estrutura/caches quebrados ou pedido do usuário.  
* `npm run ai:build` — após editar módulos/ai-instructions.  
* `node .ai-doc/kernel/scripts/system/reset-kernel.js` — limpa tasks/caches/credenciais ao replantar a `.ai-doc` em novo projeto.  
* `npm run ai:reply` — wrapper oficial (força formatter + sync).  
* `npm run ai:response:<template>` — uso interno/avançado (já incluso no wrapper).  
* `npm run ai:health` — checar kernel/identidades.

> 💡 **Watcher automático (Tempo Real)**  
> - Ao rodar `composer dev`, além de `php artisan serve`, `queue:listen` e `npm run dev`, o comando agora sobe `npm run ai:watch`.  
> - Esse watcher executa `node .ai-doc/kernel/watch.cjs` + `npm run ai:insights:watch`, recompilando `ai-instructions.md` sempre que algum módulo muda e atualizando os dashboards de insights em tempo real.  
> - Se precisar apenas do watcher (sem servidor), rode `npm run ai:watch` manualmente em outro terminal.

### Quando NÃO rodar scripts
* Se o usuário só pediu leitura/análise textual.  
* Se `ai-package.json` existe e não há erro estrutural.  
* Se caches não estão desatualizados (>48h) e não houve pedido expresso.  
* Evite análises pesadas sem confirmação.

### Menu Dinâmico (opcional)
Use apenas se o usuário pedir navegação/ajuda:
1) Status do Kernel  
2) Navegar Tasks  
3) Scanners & Análises  
4) Integrações MCP  
5) Queue & Batch  
6) Logs & Relatórios

### Ritual de Boot (condicional)

* `node .ai-doc/kernel/boot.cjs` — só se estrutura ausente/quebrada.  
* `npm run ai:bootstrap` — encadeia boot + scanners se necessário.  
* `npm run ai:analyze` — análise completa, só com aval do usuário.  
* `npm run ai:update-rules` — para replicar instruções nas IDEs.

---

## Auto-Evolução & Satélites

O Kernel possui capacidade de **Auto-Replicação**. Ao rodar `npm run ai:build`, o sistema:
1.  Lê todos os módulos em `ai-modules/`.
2.  Compila um arquivo mestre `ai-instructions.md`.
3.  Propaga (copia) este conhecimento para os **Arquivos Satélite** das IDEs suportadas:
    *   `.cursorrules` (Cursor)
    *   `.windsurfrules` (Windsurf)
    *   `.github/copilot-instructions.md` (Copilot)
    *   `.trae/instructions.md` (Trae - *Simulado*)

Isso garante que, não importa qual IDE você use, o Agente sempre terá a versão mais atualizada da "consciência" do projeto.

---

## 🔌 Integrações MCP (Nível 5.0)

Este Kernel está preparado para **Hyper-Connected Intelligence**:

*   **Laravel Boost**: O módulo `___analysis` sabe consultar o banco de dados e logs da aplicação via MCP.
*   **ClickUp**: O módulo `___tasks` sabe ler e escrever tarefas diretamente no ClickUp via MCP.

> *Este sistema é mantido pela própria Inteligência Artificial sob supervisão humana.*
