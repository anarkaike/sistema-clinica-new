## Decisão solicitada
- Renomear a tabela `professional_schedules` para `user_work_schedules` para permitir que **qualquer usuário** declare horários de trabalho; o termo “professional” restringe indevidamente.
- Recomendo corrigir a grafia para `user_work_schedules` (em vez de `user_work_schadules`) por consistência com o restante do schema.

## Impactos e adaptações no schema
### Nova definição de `user_work_schedules`
- Colunas principais (single‑DB, tenant‑aware):
  - `user_work_schedule_id` serial PK
  - `business_id` integer NOT NULL (tenant)
  - `business_unit_id` integer NOT NULL (unidade)
  - `user_id` uuid NOT NULL (referencia `users.user_id`)
  - `day_of_week` integer NOT NULL (1..7)
  - `period_type` varchar(20) NOT NULL (ex.: `morning`, `afternoon`, `evening`)
  - `start_time` time NOT NULL
  - `end_time` time NOT NULL
  - Auditoria: `created_at`, `created_by`, `updated_at`, `updated_by`, `deleted_at`, `deleted_by` (onde aplicável)
- Índices/constraints:
  - Unique composto: `(business_id, business_unit_id, user_id, day_of_week, period_type)` para evitar duplicatas por janela.
  - Índice: `idx_user_work_schedules_user_id` para consultas por usuário.
- FKs:
  - `business_id` → `businesses.business_id` (NO ACTION)
  - `business_unit_id` → `business_units.business_unit_id` (NO ACTION)
  - `user_id` → `users.user_id` (NO ACTION)

### Deixar de usar `user_professional_id` (int) nesta tabela
- A tabela antiga `professional_schedules` misturava `user_professional_id` (int) e `user_id` (uuid). A nova tabela usa **apenas `user_id` (uuid)** para consistência.
- O perfil profissional (`user_professionals`) continua existindo, mas **não** é necessário para cadastrar horários de trabalho — qualquer usuário pode ter `user_work_schedules`.

### Referências afetadas
- `appointments`: continua usando `user_professional_id` (uuid) para o prestador do serviço; o agendamento pode consultar disponibilidade na `user_work_schedules` por `user_id`.
- `schedule_overrides`: mantém `user_professional_id` (uuid) para exceções de agenda de profissionais; podemos adicionar coluna opcional `user_id` (uuid) se quisermos exceções genéricas por usuário (proposta documentada).
- Relatórios/consultas que referenciam `professional_schedules` devem apontar para `user_work_schedules`.

## Documentação em `/docs/database-migration.md`
- Incluir seção "Renomeação de Tabela": `professional_schedules` → `user_work_schedules` com diff completo de colunas/índices/FKs.
- Atualizar diagrama e listas onde `professional_schedules` aparece.
- Explicar a mudança de modelagem (de papéis restritos para horários por qualquer usuário) e os motivos.

## Integrações com libs
- **Spatie Permission (teams)**: nenhuma alteração estrutural adicional — atribuições de papéis continuam por `business_id` (team_id).
- **Archtechx Tenancy**: permanece em single‑DB; `user_work_schedules` é tenant‑aware via `business_id`/`business_unit_id`.

## Próximo passo
- Gerar o arquivo `/docs/database-migration.md` incorporando essa renomeação e suas implicações, junto com o catálogo completo de tabelas/colunas do legado e as adaptações para Laravel/Spatie/Tenancy.

Confirma que posso produzir o `/docs/database-migration.md` agora com estas alterações e recomendações? 