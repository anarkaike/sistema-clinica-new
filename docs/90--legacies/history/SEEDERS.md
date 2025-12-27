---
title: Sistema de Seeders - Zenith System Insight
subtitle: Seeders Legados
description: Documentação do sistema de seeders do sistema legado (Supabase/Drizzle).
last_updated: 2025-01-XX
author: Sistema Clínica Team
status: deprecated
---
> 🏠 [Docs](../../README.md) > [Legacies](../README.md) > [History](../README.md) > Seeders

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../../README.md) para navegar por toda a documentação do sistema.

> [!WARNING]
> **Documentação Histórica**: Este documento refere-se ao sistema legado e é mantido apenas para referência histórica.



Este documento descreve como usar o sistema de seeders nativo do Supabase CLI para popular a base de dados com dados iniciais.

## Arquitetura

O sistema utiliza as funcionalidades nativas do **Supabase CLI** e **Drizzle ORM**, aproveitando a infraestrutura já existente:

- **Supabase CLI**: Sistema nativo de seeders via `supabase/seed.sql`
- **Drizzle ORM**: Schema e tipos já definidos em `src/db/schema.ts`
- **Scripts customizados**: Para casos específicos de novos businesss

## Tipos de Seeds

### 1. Seeds Globais (Automáticos)

**Arquivo**: `supabase/seed.sql`

Dados que devem existir em qualquer ambiente:
- Market Verticals (Estética, Saúde, Fitness)
- Planos (Start, Scale)
- Módulos (Sistema, Sistema+IA)
- Relações plan_modules
- Roles (AdminSaas, Admin, Recepcionista, Profissional, Financeiro)
- Lookups (status de todas as entidades)
- **Ambiente Demo completo** (dentro da migration `0002_baseline_seeds.sql`):
  - Business e business unit "Demo Clinic" com horários completos
  - Usuários base (admin, recepcionista, profissional e dois pacientes) com memberships
  - Procedimentos variados, pacote promocional e agenda do profissional
  - Vendas, itens, transações e agendamentos para alimentar dashboards
  - Feedbacks de pacientes e respostas de anamnese para relatórios

**Execução automática**:
- Durante `supabase db reset`
- Configurado em `supabase/config.toml` na seção `[db.seed]`

### 2. Seeds de Business (Manuais)

**Arquivo**: `scripts/seed-business.ts`

Dados específicos para um novo business:
- Categorias de procedimentos padrão para estética

**Execução manual**:
```bash
npm run db:seed-business <business_id>
```

## Comandos Disponíveis

### Seeds Globais (Automáticos)

```bash
# Reset completo da base de dados (executa migrações + seeds automaticamente)
supabase db reset

# Ou usando npm
npm run db:reset
```

### Seeds de Business (Manuais)

```bash
# Cria seeds para um business específico
npm run db:seed-business <business_id>

# Exemplo
npm run db:seed-business "business_123"
```

### Outros Comandos Úteis

```bash
# Aplicar apenas migrações (sem seeds)
npm run db:apply

# Verificar status da base de dados
supabase status

# Iniciar ambiente local
npm run db:start

# Parar ambiente local
npm run db:stop
```

## Cenários de Uso

### 1. Novo Ambiente (Produção/Desenvolvimento)

```bash
# Base de dados limpa - executa migrações + seeds globais automaticamente
supabase db reset
```

### 2. Novo Desenvolvedor

```bash
# Configurar ambiente local
npm run db:start
npm run db:reset  # Cria estrutura + dados iniciais
```

### 3. Novo Business/Business

```bash
# 1. Primeiro, criar o business via aplicação ou SQL
# 2. Depois, executar seeds específicos do business
npm run db:seed-business "novo_business_id"
```

### 4. Reset Completo

```bash
# Limpa tudo e recria do zero
supabase db reset
```

## Configuração

### Supabase Config (`supabase/config.toml`)

```toml
[db.seed]
# Se habilitado, executa seeds após migrações durante db reset
enabled = true
# Lista de arquivos de seed para carregar
sql_paths = ['./seed.sql']
```

### Package.json Scripts

```json
{
  "db:reset": "supabase db reset",
  "db:apply": "supabase db push", 
  "db:seed-business": "tsx scripts/seed-business.ts"
}
```

## Características

### Idempotência

- **Seeds globais**: Usam `ON CONFLICT DO NOTHING` para evitar duplicatas
- **Seeds de business**: Verificam existência antes de inserir
- **Reexecução segura**: Podem ser executados múltiplas vezes

### Integração Nativa

- **Supabase CLI**: Sistema nativo de seeders
- **Drizzle ORM**: Aproveita schema e tipos existentes
- **Controle de versão**: Seeds versionados junto com migrações

### Tratamento de Erros

- **Transações**: Seeds de business usam transações para atomicidade
- **Logs detalhados**: Feedback claro sobre execução
- **Rollback automático**: Em caso de erro

## Desenvolvimento

### Modificando Seeds Globais

1. Edite `supabase/seed.sql`
2. Execute `supabase db reset` para testar
3. Commit as alterações

### Adicionando Seeds de Business

1. Edite `scripts/seed-business.ts`
2. Adicione novos dados no array `defaultServiceCategories` ou crie novas funções
3. Teste com `npm run db:seed-business <test_business_id>`

### Exemplo de Novo Seed Global

```sql
-- Adicionar ao supabase/seed.sql
INSERT INTO nova_tabela (campo1, campo2, created_at) VALUES
('valor1', 'valor2', NOW()),
('valor3', 'valor4', NOW())
ON CONFLICT (campo_unico) DO NOTHING;
```

### Exemplo de Novo Seed de Business

```typescript
// Adicionar ao scripts/seed-business.ts
async function seedNovaEntidade(client: Client, data: BusinessSeedData): Promise<void> {
  // Implementação similar às funções existentes
}
```

## Vantagens da Arquitetura Atual

1. **Nativo**: Usa ferramentas nativas do Supabase CLI
2. **Integrado**: Aproveita infraestrutura existente
3. **Versionado**: Seeds versionados com migrações
4. **Automático**: Seeds globais executam automaticamente
5. **Flexível**: Seeds de business executam sob demanda
6. **Idempotente**: Execução segura múltiplas vezes
7. **Transacional**: Rollback automático em caso de erro

## Troubleshooting

### Erro: "relation does not exist"

```bash
# Certifique-se que as migrações foram aplicadas primeiro
npm run db:apply
# Depois execute os seeds
supabase db reset
```

### Seeds não executando

```bash
# Verifique se está habilitado no config
cat supabase/config.toml | grep -A 3 "\[db.seed\]"

# Verifique se o arquivo existe
ls -la supabase/seed.sql
```

### Business não encontrado para seed de business

```bash
# Verifique se o business existe
psql $DATABASE_URL -c "SELECT business_id, name FROM businesses;"
```

## Notas Importantes

- **Seeds globais são automáticos** durante `db reset`
- **Seeds de business são manuais** e específicos por business
- **Sempre teste em ambiente local** antes de produção
- **Use transações** para operações complexas
- **Mantenha idempotência** para execução segura

## Validação das Seeds Demo

- **Objetivo**: garantir que a execução de `0002_baseline_seeds.sql` não deixe FKs órfãs nem campos obrigatórios vazios.
- **Quando rodar**: após `npm run db:apply-direct` ou `supabase db reset` em ambientes demo/staging.
- **Pré-requisito**: obter o `project_id` ativo (`supabase projects list`) e usar o comando `supabase db remote commit` se estiver auditando um branch remoto.

### Consultas de integridade referencial

```sql
with checks as (
  select 'memberships.invalid_user_id' as name, count(*)::int as count
    from memberships m
    left join users u on u.user_id = m.user_id
   where u.user_id is null
  union all
  select 'professional_schedules.invalid_user_professional_id', count(*)::int
    from professional_schedules ps
    left join user_professionals up on up.user_professional_id = ps.user_professional_id
   where ps.user_professional_id is not null and up.user_professional_id is null
  union all
  select 'professional_services.invalid_user_fk', count(*)::int
    from professional_services ps
    left join users u on u.user_id = ps.user_professional_id
   where u.user_id is null
  union all
  select 'appointments.invalid_service_id', count(*)::int
    from appointments a
    left join services s on s.service_id = a.service_id
   where s.service_id is null
  union all
  select 'sale_items.invalid_sale_id', count(*)::int
    from sale_items si
    left join sales s on s.sale_id = si.sale_id
   where s.sale_id is null
)
select * from checks order by name;
```

### Consultas de qualidade de dados

```sql
with checks as (
  select 'users.missing_email' as name, count(*)::int
    from users
   where coalesce(trim(email), '') = ''
  union all
  select 'memberships.status_unknown', count(*)::int
    from memberships
   where lower(coalesce(status, '')) not in ('active', 'inactive', 'pending', 'invited')
  union all
  select 'user_professionals.without_professional_schedules', count(*)::int
    from user_professionals up
    left join professional_schedules ps on ps.user_professional_id = up.user_professional_id
   where ps.user_professional_id is null
  union all
  select 'appointments.start_greater_than_end', count(*)::int
    from appointments
   where start_time > end_time
  union all
  select 'service_package_items.price_negative', count(*)::int
    from service_package_items
   where total_price < 0 or unit_price < 0
)
select * from checks order by name;
```

- **Resultado esperado**: todas as contagens devem retornar `0` após a aplicação das migrations baseline.
- **Ação em caso de discrepância**: revisar o trecho correspondente em `0002_baseline_seeds.sql`, ajustar os `INSERT` e reaplicar com `npm run db:apply-direct` seguido de `supabase db reset` localmente antes de promover para produção.

## Expansão Demo 2025-10

- **Profissionais adicionais**: 6 novos especialistas (`demo-pro-01` a `demo-pro-06`) com bios detalhadas, licenças e horários variados.
- **Pacientes adicionais**: 20 novos pacientes (`demo-patient-03` a `demo-patient-22`) com origens e contatos de emergência únicos.
- **Procedimentos ampliados**: 18 novos procedimentos distribuídos em 6 categorias extras (`Rejuvenescimento Facial`, `Corporal Avançado`, `Relaxamento Premium`, `Podologia Integrada`, `Laser Terapêutico`, `Fisioterapia Funcional`).
- **Agenda rica**: Vínculo completo profissional×procedimento, escalas semanais customizadas e overrides para eventos/especializações.
- **Agendamentos consistentes**: Ajustes recentes alinham geração automática com `business_unit_hours` e `professional_schedules`, garantindo slots dentro das janelas válidas, evitando conflitos de escala e prevenindo sobreposições entre profissionais.
- **Ciclo financeiro completo**: 15 vendas com itens e transações reais (PIX, cartão, dinheiro) conectadas aos novos procedimentos.
- **Agendamentos realistas**: ~120 agendamentos (≈3 por dia útil) com status e fontes variados, gerando feedbacks e respostas de anamnese coerentes.
- **Usuários de suporte**: Perfis para finanças e coordenação assegurando cenários administrativos.
- **Usuários globais demo**: Contas adicionais (`demo.adminsaas@demo.com`, `demo.admin@demo.com`, `demo.secretaria@demo.com`, `demo.financeiro@demo.com`) e profissionais/pacientes extras com domínios `@demo.com`, todos com memberships idempotentes.
