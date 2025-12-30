# ⚡ Arquitetura & Superpoderes (.ai-doc-smart)

> "Não é apenas texto. É um sistema operacional para documentação inteligente."

---

## 1. O Cérebro: `.ai-doc-smart`

Esta pasta oculta é o coração da nossa automação. Ela contém as regras, scripts e configurações que garantem que a documentação permaneça viva e saudável.

### Estrutura
*   📂 **`actions/`**: "Botões Mágicos". Arquivos que ensinam a IA a executar processos complexos (ex: "Criar Nova Task").
*   📂 **`scripts/`**: O motor. Código Node.js que faz o trabalho sujo (Linter, Dashboard, Geração).
*   📂 **`templates/`**: Os moldes. Modelos padrão para tudo que escrevemos.
*   📂 **`reports/`**: O feedback. Onde o sistema nos diz se estamos indo bem.

## 2. As Ferramentas (Scripts)

Nós criamos ferramentas CLI (Linha de Comando) para automatizar a burocracia.

### 🔍 Linter (`lint-docs.js`)
*   **O que faz**: É o "Fiscal". Lê todos os arquivos `.md` e verifica se seguem as regras.
*   **Regras**: "Tem histórico de alterações?", "A Task tem status?", "A Análise tem conclusão?".
*   **Como rodar**: Via Action ou terminal.

### 📊 Dashboard (`generate-dashboard.js`)
*   **O que faz**: É o "Gerente". Analisa a pasta `10--tasks`, conta o que está feito, o que está atrasado e gera gráficos.
*   **Resultado**: Cria um relatório visual em `reports/dashboard-report.md`.

### 🛠 Fixer (`fix-docs-warnings.js`)
*   **O que faz**: É o "Estagiário Dedicado". Se o Linter reclamar que faltam seções padrão (como "Histórico"), esse script vai lá e adiciona automaticamente para você.

## 3. As Actions (Prompt Engineering)

Na pasta `.ai-doc-smart/actions/`, temos arquivos Markdown especiais. Eles não são para ler, são para **executar**.

Quando você diz para a IA: "Execute a action `ai-new-task`", ela:
1.  Lê o arquivo `ai-new-task-action.md`.
2.  Entende o passo-a-passo rigoroso (Perguntar nome -> Criar arquivo -> Preencher template -> Linkar no Kanban).
3.  Executa sem esquecer nada.

Isso transforma processos humanos falhos em algoritmos repetíveis e perfeitos.
