# Entidade: Anamnesis (Ficha de Anamnese)

> **Descrição Técnica**: Sistema dinâmico de perguntas (`AnamnesisQuestion`) e respostas (`AnamnesisAnswer`) para criar fichas médicas personalizáveis. Permite diferentes tipos de campos (texto, múltipla escolha, sim/não).

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabelas DB** | `anamnesis_questions`, `anamnesis_answers` |
| **Models** | `AnamnesisQuestion`, `AnamnesisAnswer` |
| **Tenant Aware?** | ✅ Sim (Perguntas e Respostas pertencem ao Business) |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  AnamnesisQuestion ||--o{ AnamnesisAnswer : "recebe"
  AnamnesisQuestion }o--|| Business : "pertence"
  AnamnesisAnswer }o--|| Appointment : "vinculada a (opcional)"
  AnamnesisAnswer }o--|| UserPatient : "responde"
  
  AnamnesisQuestion {
    bigint id PK
    string text
    string type "text, boolean, choice"
    json options "se choice"
    boolean is_active
    integer order
  }

  AnamnesisAnswer {
    bigint id PK
    bigint question_id FK
    bigint patient_id FK
    bigint appointment_id FK
    text value_text
    json value_json
  }
```

## 3. Regras de Negócio

### 3.1. Versionamento
- Alterar uma pergunta **não** deve invalidar respostas antigas. Recomenda-se "desativar" (`is_active=false`) a pergunta antiga e criar uma nova se a mudança for semântica.

### 3.2. Escopo
- Perguntas podem ser globais da clínica ou específicas de uma especialidade (`MarketVertical` ou `Taxonomy`).

## 4. Implementação Frontend

### 4.1. Renderização Dinâmica
- O frontend itera sobre a lista de `AnamnesisQuestion` ativa e renderiza o componente correto (`<InputText>`, `<RadioGroup>`) baseado no `type`.
