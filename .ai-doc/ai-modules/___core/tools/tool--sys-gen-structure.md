---
type: action
---

# 🏗️ Action: Gerar Documentação

> **Objetivo**: Construir ou reconstruir a estrutura de documentação do projeto, garantindo que ela reflita a "Single Source of Truth" definida no Engine.

## 🤖 Instruções para o Agente

Siga rigorosamente este roteiro para executar esta ação:

### 1. 🛡️ Verificação de Segurança
Antes de rodar qualquer script, confirme com o usuário:
> "Deseja gerar a documentação em modo de teste (`--mode=test`, grava em `/docs-new`) ou em produção (`--mode=prod`, sobrescreve `/docs`)?"

*   Modo padrão: `test` (seguro). Só use `prod` com autorização explícita.
*   Sem `doc_test` configurado no `config.json`, o script aborta para evitar sobrescrever sem intenção.

### 2. ⚙️ Execução de Script
Execute o builder informando o modo (a flag `--mode=test` já valida se `doc_test` existe no `config.json` e aborta com instruções caso não esteja configurado):
```bash
# modo teste (default)
node .ai-doc/kernel/scripts/docs/generate-docs.js --mode=test

# modo produção (sobrescreve /docs)
node .ai-doc/kernel/scripts/docs/generate-docs.js --mode=prod
```

Durante a execução o script:
1. Copia a estrutura de `.ai-doc/structure-model`.
2. Sincroniza templates.
3. **Pós-processa** todos os `.md` garantindo frontmatter mínimo (`title`, `status`, `last_updated`), inserindo nota TODO em placeholders vazios e removendo arquivos não Markdown vazios. Ao final, imprime um resumo com contagem de arquivos ajustados/removidos.

### 3. ✅ Validação Pós-Execução
Após o script finalizar:

1. Liste o conteúdo da pasta gerada (ex: `ls -R docs-new | head -n 20`).
2. Verifique se a pasta `.ai-doc/ai-modules/___templates/assets` do destino recebeu os templates.
3. Cheque se não há arquivos vazios sem frontmatter (o pós-processador deve ter inserido placeholders).

### 4. 📤 Entrega Final
Informe ao usuário:

> **✅ Documentação Gerada com Sucesso**
>
> *   **Local**: destino determinado pelo modo (`/docs-new` para teste ou `/docs` em produção).
> *   **Templates**: Instalados e atualizados.
> *   **Pós-processamento**: Frontmatter e placeholders ajustados automaticamente.
> *   **Próximo Passo**: "Revise o conteúdo gerado. Se estiver correto, substitua `/docs` antigo ou promova o build de `/docs-new`."

---
## Como Funciona

O script `generate-docs.js` não usa mais um JSON de mapeamento. Ele utiliza uma abordagem **"Model Based"** (Baseada em Modelo).

1.  **Pasta Modelo**: Existe uma pasta física em `.ai-doc/structure-model` que contém exatamente a estrutura de pastas e arquivos vazios (ou com conteúdo padrão) que desejamos.
2.  **Clonagem**: O script percorre essa pasta modelo e replica a mesma estrutura para o destino (`/docs-new` por padrão).
3.  **Templates**: Se houver templates globais definidos em `.ai-doc/ai-modules/___templates/assets`, eles são copiados para a pasta `.ai-doc/ai-modules/___templates/assets` no destino.

## Como Alterar a Estrutura da Documentação

Para adicionar uma nova pasta ou arquivo padrão à documentação de todos:

1.  Navegue até `.ai-doc/structure-model`.
2.  Crie a pasta ou arquivo desejado exatamente onde ele deve aparecer na estrutura final.
3.  Pronto! Na próxima execução do script, essa nova estrutura será replicada.

> **Nota**: O script **não sobrescreve** arquivos existentes no destino, apenas cria o que estiver faltando. Isso garante que o trabalho manual não seja perdido.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

