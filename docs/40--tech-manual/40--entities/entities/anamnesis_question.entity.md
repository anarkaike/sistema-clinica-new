# Entidade: AnamnesisQuestion

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > AnamnesisQuestion

Representa uma pergunta configurável para formulários de anamnese. Permite criar questionários dinâmicos que podem ser respondidos pelos pacientes.

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  AnamnesisQuestion ||--o{ AnamnesisQuestionScope : "tem escopos"
  AnamnesisQuestion ||--o{ AnamnesisAnswer : "tem respostas"
  AnamnesisQuestion }o--|| MarketVertical : "pertence (opcional)"
  AnamnesisQuestion }o--|| Business : "criado por (opcional)"
  AnamnesisQuestion }o--|| BusinessUnit : "criado por (opcional)"

  AnamnesisQuestion {
    bigint anamnesis_question_id PK
    bigint market_vertical_id FK "Nullable"
    bigint created_by_business_id FK "Nullable"
    bigint created_by_business_unit_id FK "Nullable"
    string question_text
    string question_type "text, boolean, single_choice, multiple_choice"
    json options "Opções de resposta (se aplicável)"
    integer display_order
    boolean is_required
    boolean is_active
  }
```

## 2. 📝 Regras de Negócio

*   **Configuração Dinâmica**: Suporta diferentes tipos de perguntas (`text`, `boolean`, `single_choice`, `multiple_choice`) via coluna `question_type`.
*   **Escopo de Uso**: Pode ser vinculada a um nicho de mercado (`market_vertical_id`) ou ser específica de uma clínica (`created_by_business_id`).
*   **Ordenação**: O campo `display_order` define a ordem de apresentação no formulário.
*   **Obrigatoriedade**: O campo `is_required` define se a resposta é mandatória.

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\AnamnesisQuestion`
*   **Traits**:
    *   `SoftDeletes`: Permite recuperação de perguntas excluídas.
    *   `SyncScopes`: Suporte a sincronização offline-first.
*   **Casts**:
    *   `options`: `array` (JSON no banco).
    *   `is_required`, `is_active`: `boolean`.
