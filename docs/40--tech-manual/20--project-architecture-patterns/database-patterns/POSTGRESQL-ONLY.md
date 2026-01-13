# 🚨 PostgreSQL ONLY - SQLite NÃO É SUPORTADO

## ⚠️ AVISO CRÍTICO

**Este projeto usa EXCLUSIVAMENTE PostgreSQL como banco de dados.**

**SQLite NÃO é suportado em NENHUMA hipótese - nem para desenvolvimento, nem para testes, nem para produção.**

## 🔴 Por que SQLite foi banido?

Após múltiplas tentativas e problemas recorrentes, a decisão foi tomada de **NUNCA** usar SQLite neste projeto devido a:

1. **Incompatibilidades de Schema**: SQLite tem comportamento diferente de PostgreSQL em:
   - Foreign keys
   - Transações aninhadas
   - Tipos de dados
   - Constraints

2. **Problemas em Testes**: SQLite `:memory:` causava falhas intermitentes e imprevisíveis nos testes

3. **Divergência de Comportamento**: Código que funciona em SQLite pode falhar em PostgreSQL e vice-versa

4. **Manutenção Duplicada**: Manter compatibilidade com ambos os bancos gera overhead desnecessário

## ✅ Configuração Correta

### phpunit.xml
```xml
<env name="DB_CONNECTION" value="pgsql"/>
<env name="DB_DATABASE" value="sistema_clinica_test"/>
<env name="DB_HOST" value="localhost"/>
<env name="DB_PORT" value="5432"/>
<env name="DB_USERNAME" value="postgres"/>
<env name="DB_PASSWORD" value=""/>
```

### .env.testing
```env
DB_CONNECTION=pgsql
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=sistema_clinica_test
DB_USERNAME=postgres
DB_PASSWORD=
```

### Testes Integration
```php
use Tests\Concerns\RefreshesPostgresDatabase;

class MeuTesteIntegration extends TestCase
{
    use RefreshesPostgresDatabase;
}
```

## 🚫 O que NÃO fazer

❌ **NUNCA** use `DB_CONNECTION=sqlite`
❌ **NUNCA** use `DB_DATABASE=:memory:`
❌ **NUNCA** use `RefreshDatabase` diretamente (use `RefreshesPostgresDatabase`)
❌ **NUNCA** crie migrations com lógica específica para SQLite
❌ **NUNCA** teste com SQLite "porque é mais rápido"

## 🛠️ Setup do Banco de Testes

```bash
# Criar banco de testes (uma vez)
createdb sistema_clinica_test

# Rodar migrations
php artisan migrate:fresh --env=testing

# Rodar testes
php artisan test
```

## 📋 Checklist para Novos Desenvolvedores

- [ ] PostgreSQL instalado e rodando
- [ ] Banco `sistema_clinica_test` criado
- [ ] `.env.testing` configurado com PostgreSQL
- [ ] `phpunit.xml` configurado com PostgreSQL
- [ ] Testes Integration usando `RefreshesPostgresDatabase`
- [ ] **NUNCA** mencionar ou usar SQLite

## 🔍 Como Verificar

```bash
# Verificar configuração do phpunit.xml
grep "DB_CONNECTION" phpunit.xml
# Deve retornar: <env name="DB_CONNECTION" value="pgsql"/>

# Verificar .env.testing
grep "DB_CONNECTION" .env.testing
# Deve retornar: DB_CONNECTION=pgsql

# Verificar testes
grep -r "RefreshDatabase" tests/Integration/
# NÃO deve encontrar uso direto, apenas RefreshesPostgresDatabase
```

## 📝 Histórico de Decisão

- **Data**: Janeiro 2026
- **Motivo**: Após múltiplas tentativas de fazer SQLite funcionar, a decisão foi tomada de usar APENAS PostgreSQL
- **Impacto**: Todos os testes devem rodar contra PostgreSQL real
- **Benefícios**: 
  - Consistência total entre dev/test/prod
  - Sem surpresas de comportamento diferente
  - Migrations mais simples
  - Menos bugs relacionados a banco

---

**Se você está pensando em usar SQLite: NÃO FAÇA. Use PostgreSQL.**
