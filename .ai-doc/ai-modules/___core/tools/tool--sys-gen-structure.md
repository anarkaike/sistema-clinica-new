---
type: action
---

# 🏗️ Action: Gerar Documentação

> **Objetivo**: Construir ou reconstruir a estrutura de documentação do projeto, garantindo que ela reflita a "Single Source of Truth" definida no Engine.

## 🤖 Instruções para o Agente

Siga rigorosamente este roteiro para executar esta ação:

### 1. 🛡️ Verificação de Segurança
Antes de rodar qualquer script, pergunte ao usuário:
> "Deseja gerar a documentação em modo de teste (`/docs-new`) ou sobrescrever a produção (`/docs`)?"

*   Se o usuário disser "teste" ou não especificar -> Use o padrão (seguro).
*   Se o usuário disser "produção" ou "sobrescrever" -> Você precisará editar o script ou passar um argumento (se suportado futuramente). Por enquanto, assuma o modo seguro e instrua o usuário a renomear a pasta manualmente depois.

### 2. ⚙️ Execução de Script
Execute o script de geração (Builder):

```bash
node .ai-doc/kernel/scripts/docs/generate-docs.js
```

### 3. ✅ Validação Pós-Execução
Após o script finalizar:

1.  Liste o conteúdo da pasta gerada (ex: `ls -R docs-new | head -n 20`).
2.  Verifique se a pasta `.ai-doc/ai-modules/___templates/assets` foi populada corretamente.

### 4. 📤 Entrega Final
Informe ao usuário:

> **✅ Documentação Gerada com Sucesso**
>
> *   **Local**: `/docs-new` (ou o local configurado)
> *   **Templates**: Instalados e atualizados.
> *   **Próximo Passo**: "Por favor, revise o conteúdo gerado. Se estiver correto, você pode substituir a pasta `/docs` antiga."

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

