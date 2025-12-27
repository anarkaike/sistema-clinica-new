# [Nome da Entidade] (Entity)

> **Tabela**: `[nome_tabela_bd]`
> **Model**: `App\Models\[NomeModel]`
> **Namespace**: `App\Domains\[Dominio]` (se aplicável)

## 📋 Visão Geral
[Descrição sucinta do que essa entidade representa no sistema e seu papel de negócio.]

## 🏗 Estrutura de Dados

### Colunas Principais
| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | uuid | ✅ | Identificador único |
| `business_id` | uuid | ✅ | FK para Business (Tenant) |
| `[campo]` | [tipo] | ❌ | [Descrição] |

### Relacionamentos
*   **BelongsTo**: `[OutraEntidade]`
*   **HasMany**: `[OutraEntidade]`
*   **Morphs**: `[Polimorfico]`

## 🔒 Regras de Negócio & Policies
*   **Create**: [Quem pode criar?]
*   **Update**: [Regras de edição]
*   **Delete**: [Regras de exclusão (soft delete?)]
*   **View**: [Quem pode ver?]

## 💻 Backend Implementation

### Controller
*   `[Nome]Controller`
*   Extends: `OrionController` ou Custom?
*   Endpoints principais:
    *   `GET /api/v1/[recurso]`
    *   `POST /api/v1/[recurso]`

### Observers & Events
*   `[Nome]Observer`: [O que ele observa?]
*   Events disparados: `[Evento]`

## 🖥 Frontend Implementation

### Componentes Chave
*   **Listagem**: `resources/js/Pages/[Modulo]/[Nome]Index.vue`
*   **Formulário**: `resources/js/Pages/[Modulo]/[Nome]Form.vue`
*   **Componentes UI**: `[ComponenteEspecifico].vue`

### Store / Query
*   Query Key: `['[recurso]']`
*   Service: `services/[recurso].service.ts`

## 🧪 Estratégia de Testes
*   [ ] Unit Test Model
*   [ ] Feature Test API (CRUD)
*   [ ] Policy Test
*   [ ] Frontend Component Test

## 📝 Notas Adicionais
[Qualquer outra informação relevante, edge cases ou débitos técnicos.]
