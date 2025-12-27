# Entidade: UserChangelogView

> **Caminho**: [Home](../../../../README.md) > [Docs](../../../README.md) > [Entidades](../README.md) > UserChangelogView

Rastreia a interação do usuário com as atualizações do sistema (changelogs). Registra se o usuário viu, abriu ou testou novas funcionalidades anunciadas.

---

## 1. 🗺️ Estrutura de Dados (ERD)

```mermaid
erDiagram
  UserChangelogView }o--|| User : "usuário"
  UserChangelogView }o--|| Business : "contexto"

  UserChangelogView {
    bigint user_changelog_view_id PK
    bigint user_id FK
    bigint business_id FK
    string version "Versão do sistema"
    datetime viewed_at
    boolean is_opened
    boolean is_viewed
    boolean is_tested
    boolean is_readed
    integer open_count
    json feedback
  }
```

## 2. 📝 Regras de Negócio

*   **Engajamento**: Permite medir a adoção de novas features.
*   **Feedback**: O campo `feedback` (JSON) pode armazenar respostas de enquetes sobre a atualização.
*   **Persistência**: Garante que o modal de "O que há de novo" não apareça repetidamente para quem já viu.

## 3. 💻 Implementação Laravel

*   **Model**: `App\Models\UserChangelogView`
*   **Traits**:
    *   `SyncScopes`: Suporte a sincronização offline-first.
    *   `SoftDeletes`: Permite histórico.
*   **Casts**:
    *   `is_viewed`, `is_tested`, `is_readed`: `boolean`.
    *   `feedback`: `array` (JSON).
