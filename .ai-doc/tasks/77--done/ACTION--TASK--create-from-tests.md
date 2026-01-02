---
type: action
status: done
---

# 🧪 Protocolo: Nova Task de Testes Falhos

> **ID**: `NOVA-TASK-TESTES`
> **Objetivo**: Automatizar a criação de tasks de correção baseadas em falhas de testes automatizados.
> **Contexto**: O usuário quer corrigir bugs detectados pela suíte de testes.
> **Status**: Concluído e arquivado por AI-LUMINA

---

## 🤖 Instruções para o Agente de IA

### 1. 🔍 Definição de Escopo

1.  **Pergunta Inicial**: *"Deseja executar TODOS os tipos de testes?"* (Default sugerido: Sim).
2.  Se a resposta for "Não" ou o usuário especificar algo diferente, ofereça as opções:
    *   `Unitários (PHPUnit)`
    *   `Feature (PHPUnit)`
    *   `E2E (Playwright)`
    *   `Frontend (Vitest)`

### 2. ⚙️ Execução Controlada

1.  **Preparação**: Defina o arquivo de log como `storage/logs/ai-test-output.log`.
    *   *Ação Prévia*: Sempre execute `rm -f storage/logs/ai-test-output.log` antes de iniciar para garantir um log limpo.
2.  **Execução**: Rode os testes redirecionando a saída para este arquivo único. (Se rodar múltiplos tipos, use o agrupamento de comandos para concentrar tudo no mesmo log, facilitando sua análise).
    *   **Comandos de Referência**:
        *   *Todos (Sequencial)*: `rm -f storage/logs/ai-test-output.log && (php artisan test && npm run test && npx playwright test) > storage/logs/ai-test-output.log 2>&1`
        *   *PHPUnit*: `rm -f storage/logs/ai-test-output.log && php artisan test > storage/logs/ai-test-output.log 2>&1`
        *   *Vitest*: `rm -f storage/logs/ai-test-output.log && npm run test > storage/logs/ai-test-output.log 2>&1`
        *   *Playwright*: `rm -f storage/logs/ai-test-output.log && npx playwright test > storage/logs/ai-test-output.log 2>&1`
3.  **IMPORTANTE**: Não mostre o output gigante no chat. Apenas avise que está rodando e, ao finalizar, que está lendo o log em `storage/logs/ai-test-output.log`.

### 3. 📝 Análise e Criação de Tasks

1.  Leia o arquivo `storage/logs/ai-test-output.log`.
2.  Identifique cada falha única.
3.  Para cada falha (ou grupo de falhas relacionadas), execute o protocolo **[NOVA-TASK](ACTION--TASK--create-new.md)** com as seguintes definições:
    *   **Tipo (`{TIPO-TASK}`)**: Use obrigatoriamente `test`.
    *   **Título**: Descritivo da falha (ex: `Corrigir Falha em UserTest`).
    *   **Contexto**: Injete o trecho do log de erro correspondente no corpo da task.
    *   **Padrão de Nome**: Siga rigorosamente a definição de caminho do [ACTION--TASK--create-new.md](ACTION--TASK--create-new.md) (geralmente `.ai-doc/tasks/33--in-dev/`).### 5. 🧹 Limpeza

Pergunte ao usuário:
*"As tasks foram criadas. Posso apagar o arquivo de log temporário `TEMP-TEST-LOG.md`?"*


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

