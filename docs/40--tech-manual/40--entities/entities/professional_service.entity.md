# Entidade: ProfessionalService (Pivot)

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > ProfessionalService

Tabela pivot (com Model explícito) que vincula Profissionais (`User`) aos Serviços (`Service`) que eles estão habilitados a realizar.

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  ProfessionalService }o--|| User : "profissional"
  ProfessionalService }o--|| Service : "serviço habilitado"

  ProfessionalService {
    bigint user_id PK/FK
    bigint service_id FK
    datetime created_at
  }
```

## 2. 📝 Regras de Negócio

*   **Habilitação**: Apenas serviços presentes nesta tabela podem ser agendados para o profissional.
*   **Chave Primária**: Atualmente definida como `user_id` no model, o que sugere uma relação 1:N ou uma chave composta implícita. *Nota: Verificar se a PK não deveria ser composta (user_id + service_id) para permitir múltiplos serviços por usuário.*

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\ProfessionalService`
*   **Observação**: É uma tabela pivot tratada como Model para permitir metadados adicionais (como `created_by`), embora atualmente seja simples.
*   **Timestamps**: `false` (gerencia apenas `created_at` manualmente ou via cast).
