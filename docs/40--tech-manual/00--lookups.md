---
title: Lookups (Tabelas Auxiliares)
subtitle: Arquitetura unificada para domínios de valores fixos
last_update: 2025-12-27
author: Sistema Clínica Team
status: stable
---

[⬅️ Voltar para Manual Técnico](README.md)

# 📋 Lookups (Tabelas Auxiliares)

## Conceito

O sistema utiliza uma abordagem unificada para tabelas auxiliares (lookups) para evitar a proliferação de pequenas tabelas de domínio. Em vez de criar uma tabela física para cada tipo de status ou categoria (ex: `status_agendamento`, `tipo_sanguineo`), utilizamos uma estrutura centralizada e otimizada.

!!! tip "Vantagens"
    *   **Performance:** Cache agressivo no backend e frontend.
    *   **Manutenção:** Adicionar um novo domínio não requer migration (apenas seeder).
    *   **Consistência:** Interface única para buscar opções em todo o sistema.

## 🔗 Integrações
*   **[Internacionalização (i18n)](i18n.md):** Os `labels` dos lookups são chaves de tradução.
*   **[Frontend Patterns](20--project-architecture-patterns/frontend/README.md):** Componentes `FieldSelect` consomem esta API automaticamente.

## Modelo de Dados
Tabela: `lookups`
- `lookup_id` (PK)
- `type` (até 100)
- `value` (até 100)
- `label` (até 255)
- `display_order` (int, default 0)
- `is_active` (boolean, default true)
- `metadata` (json, opcional)
- `color_hex` (string, opcional)
- `created_at`, `updated_at`

Índices e integridade:
- `UNIQUE (type, value)` garante unicidade dentro do tipo.
- `INDEX (type)` acelera filtros por tipo.

## Multi-Tenant
Lookups são globais. O controlador base aplica filtro por `business_id`, mas o `LookupController` desabilita esse filtro. Assim, lookups são compartilhados por todos os negócios.

## Semeadura e Convenções
- Semeadura inicial inclui tipos como `status`, `user_status`, `service_status`, `service_category_status`, `appointment_status`, `transaction_status`, `plan_status`, `module_status`, `notification_status`, `notification_category`, `notification_subcategory`, `patient_origin`, `schedule_status`, `package_status`, `item_status`, `sale_status`.
- Usar `display_order` para ordenação consistente em UI.
- `color_hex` pode sinalizar cores para badges/estados (ex.: status de agendamento).
- `metadata` pode registrar domínio/escopo (ex.: `{"domain":"sales"}`) ou relacionamentos (ex.: subcategoria ligada à categoria).

Guidelines de nomenclatura:
- `entity_status` para estados por entidade (ex.: `user_status`, `service_status`).
- `entity_category`/`entity_subcategory` quando aplicável.
- `entity_origin` para origens (ex.: `patient_origin`).

## API Backend
Endpoint: `/api/v1/lookups` (CRUD via Orion)
- Filtros:
  - `filter[type]=<tipo>` para filtrar por tipo.
  - `filter[is_active]=true|false` para atividade.
  - `search`, `page`, `limit` conforme convenção.
- Ordenação: `sort=display_order|label`.
- Validação (store/update): unicidade de `type` e `value`, tipos e tamanhos.
- Autorização: política permissiva (padrão: permitir operações administrativas).

## Relações e Uso por Outras Entidades
Lookups são referenciados via FKs nas entidades:
- `system_notifications`: `category_lookup_id`, `subcategory_lookup_id`, `status_lookup_id`.
- Outras tabelas com `*_status_lookup_id` ou campos análogos (ex.: `appointments.status_lookup_id`, `transactions.status_lookup_id`).
- `user_patients.origin_lookup_id` para origem do paciente.

Benefício: atualizar `label`/`color_hex` no catálogo reflete na UI onde o valor é usado.

## Padrão de Integração Frontend
Camada de dados:
- Funções genéricas por tipo:
  - `getLookupsByType(type, { onlyActive, sort })`
  - Hook `useLookupsByType(type, { idMode })`
- Mapeador para UI:
  - `toOptions(rows, idMode)` → `{ value, label, color? }`, onde `value` pode ser `lookup_id` (quando FK) ou o `value` textual.

Por entidade/campo:
- `getEntityFieldOptions(entity, field, idMode)` mapeia `entity+field` para um `type` (ex.: `users.status` → `user_status`).
- Hook `useEntityFieldOptions(entity, field, { idMode })` com cache por chave.

Wrappers específicos por entidade:
- Users: `getUserStatusOptions`/`useUserStatusOptions`.
- Services: `getServiceStatusOptions`/`useServiceStatusOptions`.
- Appointments: `getAppointmentStatusOptions`/`useAppointmentStatusOptions`.
- Notifications: `useNotificationCategoryOptions`/`useNotificationSubcategoryOptions`.

`idMode` e escolha de `value`:
- `id`: usar `lookup_id` quando o campo é FK.
- `value`: usar o `value` textual quando a entidade armazena enum string ou quando o filtro não referencia FK.

## Cache, Performance e Persistência
Backend:
- Cache de verificação de coluna no controlador base (evita chamadas repetidas ao `Schema::hasColumn`).

Frontend:
- Hooks com TanStack Query e chaves estáveis para reuso.
- ETag em `services/http.ts` para GET condicional.
- Fallbacks em UI para evitar regressões quando dados ainda não carregaram.

Invalidar cache:
- Após mutações em lookups, invalidar queries por `type` e por `entity/field`.

Evolução futura:
- Catálogo persistente de lookups por `type` (IndexedDB) com invalidação.

## Testes
Unidade:
- Mapeadores (`toOptions`) e escolha de `value` por `idMode`.

Integração (dados):
- `msw` simulando `/api/v1/lookups` com `filter[type]`.
- Hooks `useLookupsByType` e `useEntityFieldOptions` (validação de cache e resultado).

UI:
- Componentes que consomem opções de lookups (selects/filters) renderizam labels e aplicam contagens conforme estado atual.

## Exemplos de Uso
- Filtro de status de agenda: `appointment_status`, ordenado por `display_order`, aplica cor nos badges.
- Origem de pacientes: `patient_origin` em filtros e gráficos.
- Categorias/subcategorias de notificação: selects de configuração e validação de FKs.
- Status de usuários/serviços: selects em telas de cadastro/edição.

## Como Adicionar um Novo Lookup
1. Defina `type` e valores (`value`/`label`), com `display_order`, `is_active`, opcional `color_hex` e `metadata`.
2. Atualize seeders ou crie migração de dados conforme necessário.
3. Se houver relação, adicione coluna FK na entidade (`*_lookup_id`).
4. Crie wrapper/hook de entidade (ex.: `getXyzStatusOptions`/`useXyzStatusOptions`).
5. Integre a UI (selects/filtros) usando os hooks e mapeadores.
6. Adicione testes (dados e UI) garantindo ordenação, atividade, cores e labels.

## Boas Práticas
- Nomear `type` com clareza de domínio (entidade + conceito).
- Usar `display_order` para listas previsíveis.
- Preferir `lookup_id` quando houver FK; caso contrário, usar `value` textual.
- Aplicar cor via `color_hex` apenas onde faz sentido (estados/badges).
- Centralizar consumo via wrappers e hooks; evitar arrays estáticos.

## Referências
- Modelo: `app/Models/Lookup.php`
- Controller: `app/Http/Controllers/Api/LookupController.php`
- Request/Validação: `app/Http/Requests/LookupRequest.php`
- Migração: `database/migrations/2025_11_23_000180_create_utilities_tables.php`
- FKs: `database/migrations/2025_11_23_000185_add_fk_lookups_to_system_notifications.php`
- Seeders: `database/seeders/LookupSeeder.php`
- Frontend núcleo: `resources/js/modules/lookups/*`

---

## Fluxo (Arquitetura)

```
UI (Selects/Filtros)
  ↓
Hooks por entidade/campo
  useUserStatusOptions / useEntityFieldOptions
  ↓
Camada de dados (Lookups)
  getLookupsByType / toOptions
  ↓
API Backend (/api/v1/lookups)
  Orion Controller + Validações
  ↓
Banco (Tabela lookups)
  UNIQUE(type,value) + INDEX(type)
```

```mermaid
flowchart TD
  UI[UI: Selects/Filtros] --> Hooks[Hooks: useLookupsByType / useEntityFieldOptions]
  Hooks --> Data[Camada de dados: getLookupsByType + toOptions]
  Data --> API[/api/v1/lookups]
  API --> DB[(Tabela lookups)]
  DB --> API
  API --> Data
  Data --> Hooks
  Hooks --> UI
```

Observações:
- `idMode` controla se o select devolve `lookup_id` (FK) ou `value` textual.
- Fallbacks de UI evitam regressão quando Lookups ainda estão carregando.
- Invalidação de cache deve ocorrer após mutações de lookups.

## Tabela — Tipos Principais

| type                     | propósito/uso                           | ordenação | cor      |
|--------------------------|-----------------------------------------|-----------|----------|
| `user_status`            | status de usuários                      | `display_order` | opcional |
| `service_status`         | status de serviços                      | `display_order` | opcional |
| `service_category_status`| status de categorias de serviços        | `display_order` | opcional |
| `appointment_status`     | status de agendamentos                  | `display_order` | sim      |
| `transaction_status`     | status de transações                    | `display_order` | opcional |
| `notification_status`    | lida/não lida                           | `display_order` | opcional |
| `notification_category`  | categoria de notificações               | `display_order` | opcional |
| `notification_subcategory`| subcategoria de notificações           | `display_order` | opcional |
| `patient_origin`         | origem dos pacientes                    | `display_order` | opcional |
| `sale_status`            | status de vendas (metadata: domain)     | `display_order` | opcional |

## Tabela — Mapeamento Entidade → Campo → Type

| entidade        | campo        | type                      | idMode padrão |
|-----------------|--------------|---------------------------|---------------|
| `users`         | `status`     | `user_status`             | `value`       |
| `services`      | `status`     | `service_status`          | `value`       |
| `appointments`  | `status`     | `appointment_status`      | `value`       |
| `patients`      | `origin`     | `patient_origin`          | `value`       |
| `notifications` | `category`   | `notification_category`   | `id` (FK)     |
| `notifications` | `subcategory`| `notification_subcategory`| `id` (FK)     |

Notas:
- Quando o campo é armazenado como FK (`*_lookup_id`), use `idMode: 'id'`.
- Em filtros e listas locais sem FK, use `idMode: 'value'` para simplicidade.

---

## Exemplos de Código

### Hook por tipo
```ts
import { useLookupsByType } from '@/modules/lookups/data/queries'

const appointmentStatus = useLookupsByType('appointment_status', { idMode: 'value' })
// options: appointmentStatus.data?.value => [{ value:'confirmed', label:'Confirmado', color:'#059669' }, ...]
```

### Hook por entidade/campo
```ts
import { useEntityFieldOptions } from '@/modules/lookups/data/entityQueries'

const userStatus = useEntityFieldOptions('users', 'status', { idMode: 'value' })
// options: userStatus.data?.value => [{ value:'active', label:'Ativo' }, ...]
```

### Uso em FiltersButton
```ts
import FiltersButton from '@components/ui/buttons/FiltersButton'
import { computed, ref } from 'vue'
import { useEntityFieldOptions } from '@/modules/lookups/data/entityQueries'

const filters = ref({})
const userStatus = useEntityFieldOptions('users', 'status', { idMode: 'value' })
const categories = computed(() => ([
  { key:'status', label:'Status', icon:'BadgeCheck', type:'options', selection:'single', options: userStatus.data?.value || [] }
]))
```

### Uso em FieldSelect
```vue
<template>
  <FieldSelect v-model:value="value" type="select" :options="options" placeholder="Selecione" />
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import FieldSelect from '@components/forms/FieldSelect.vue'
import { useLookupsByType } from '@/modules/lookups/data/queries'

const value = ref<string|number|null>(null)
const serviceStatus = useLookupsByType('service_status', { idMode: 'id' }) // FK
const options = computed(() => serviceStatus.data?.value || [])
</script>
```

## Valores por Entidade/Coluna (LookupSeeder)

### Users · status (`user_status`)
| key        | label     | order | active | color | metadata |
|------------|-----------|-------|--------|-------|----------|
| active     | Ativo     | 1     | true   |       |          |
| inactive   | Inativo   | 2     | true   |       |          |

### Roles · status (`role_status`)
| key        | label     | order | active | color | metadata |
|------------|-----------|-------|--------|-------|----------|
| active     | Ativo     | 1     | true   |       |          |
| inactive   | Inativo   | 2     | true   |       |          |

### Services · status (`service_status`)
| key        | label     | order | active | color | metadata |
|------------|-----------|-------|--------|-------|----------|
| active     | Ativo     | 1     | true   |       |          |
| inactive   | Inativo   | 2     | true   |       |          |

### Service Categories · status (`service_category_status`)
| key        | label     | order | active | color | metadata |
|------------|-----------|-------|--------|-------|----------|
| active     | Ativo     | 1     | true   |       |          |
| inactive   | Inativo   | 2     | true   |       |          |

### Appointments · status (`appointment_status`)
| key         | label       | order | active | color    | metadata |
|-------------|-------------|-------|--------|----------|----------|
| pending     | Pendente    | 1     | true   | #D97706  |          |
| confirmed   | Confirmado  | 2     | true   | #059669  |          |
| rescheduled | Reagendado  | 3     | true   | #2563EB  |          |
| completed   | Concluído   | 4     | true   | #16A34A  |          |
| canceled    | Cancelado   | 5     | true   | #DC2626  |          |
| no_show     | No-show     | 6     | true   | #6B7280  |          |

### Transactions · status (`transaction_status`)
| key       | label      | order | active | color | metadata |
|-----------|------------|-------|--------|-------|----------|
| pending   | Pendente   | 1     | true   |       |          |
| paid      | Pago       | 2     | true   |       |          |
| failed    | Falhou     | 3     | true   |       |          |
| refunded  | Estornado  | 4     | true   |       |          |

### Plans · status (`plan_status`)
| key       | label    | order | active | color | metadata |
|-----------|----------|-------|--------|-------|----------|
| active    | Ativo    | 1     | true   |       |          |
| inactive  | Inativo  | 2     | true   |       |          |

### Modules · status (`module_status`)
| key       | label    | order | active | color | metadata |
|-----------|----------|-------|--------|-------|----------|
| active    | Ativo    | 1     | true   |       |          |
| inactive  | Inativo  | 2     | true   |       |          |

### Notifications · status (`notification_status`)
| key     | label     | order | active | color | metadata |
|---------|-----------|-------|--------|-------|----------|
| unread  | Não lida  | 1     | true   |       |          |
| read    | Lida      | 2     | true   |       |          |

### Notifications · category (`notification_category`)
| key         | label       | order | active | color | metadata                                |
|-------------|-------------|-------|--------|-------|-----------------------------------------|
| appointments| Agenda      | 1     | true   |       | {"description":"Eventos de agenda"}     |
| financial   | Financeiro  | 2     | true   |       | {"description":"Eventos financeiros"}   |
| system      | Sistema     | 3     | true   |       | {"description":"Alertas do sistema"}    |
| compliance  | Compliance  | 4     | true   |       | {"description":"Avisos de segurança/compliance"} |

### Notifications · subcategory (`notification_subcategory`)
| key               | label                    | order | active | color | metadata                          |
|-------------------|--------------------------|-------|--------|-------|-----------------------------------|
| generic           | Genérica                 | 1     | true   |       | {"category":"system"}           |
| booking-created   | Agendamento criado       | 2     | true   |       | {"category":"appointments"}     |
| booking-updated   | Agendamento atualizado   | 3     | true   |       | {"category":"appointments"}     |
| booking-cancelled | Agendamento cancelado    | 4     | true   |       | {"category":"appointments"}     |
| payment-received  | Pagamento recebido       | 5     | true   |       | {"category":"financial"}        |
| invoice-overdue   | Fatura em atraso         | 6     | true   |       | {"category":"financial"}        |
| system-alert      | Alerta do sistema        | 7     | true   |       | {"category":"system"}           |
| security-warning  | Aviso de segurança       | 8     | true   |       | {"category":"compliance"}       |

### Patients · origin (`patient_origin`)
| key           | label            | order | active | color | metadata |
|---------------|------------------|-------|--------|-------|----------|
| indication    | Indicação        | 1     | true   |       |          |
| google_ads    | Google Ads       | 2     | true   |       |          |
| google_search | Google/Busca     | 3     | true   |       |          |
| social_media  | Redes Sociais    | 4     | true   |       |          |
| instagram     | Instagram        | 5     | true   |       |          |
| facebook      | Facebook         | 6     | true   |       |          |
| whatsapp      | WhatsApp         | 7     | true   |       |          |
| events        | Eventos          | 8     | true   |       |          |
| partnerships  | Parcerias        | 9     | true   |       |          |
| website       | Website          | 10    | true   |       |          |
| others        | Outros           | 99    | true   |       |          |

### Schedules · status (`schedule_status`)
| key         | label        | order | active | color | metadata |
|-------------|--------------|-------|--------|-------|----------|
| available   | Disponível   | 1     | true   |       |          |
| unavailable | Indisponível | 2     | true   |       |          |

### Packages · status (`package_status`)
| key       | label    | order | active | color | metadata |
|-----------|----------|-------|--------|-------|----------|
| active    | Ativo    | 1     | true   |       |          |
| inactive  | Inativo  | 2     | true   |       |          |

### Items · status (`item_status`)
| key       | label    | order | active | color | metadata |
|-----------|----------|-------|--------|-------|----------|
| active    | Ativo    | 1     | true   |       |          |
| inactive  | Inativo  | 2     | true   |       |          |

### Sales · status (`sale_status`)
| key             | label              | order | active | color    | metadata                 |
|-----------------|--------------------|-------|--------|----------|--------------------------|
| open            | Aberta             | 1     | true   | #3B82F6  | {"domain":"sales"}     |
| quotation       | Orçamento          | 2     | true   | #8B5CF6  | {"domain":"sales"}     |
| pre_evaluation  | Pré-avaliação      | 3     | true   | #6366F1  | {"domain":"sales"}     |
| pending         | Pendente           | 4     | true   | #F97316  | {"domain":"sales"}     |
| partially_paid  | Parcialmente Pago  | 5     | true   | #FACC15  | {"domain":"sales"}     |
| paid            | Pago               | 6     | true   | #10B981  | {"domain":"sales"}     |
| cancelled       | Cancelada          | 7     | true   | #EF4444  | {"domain":"sales"}     |
