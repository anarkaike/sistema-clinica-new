# 🧪 Testes do Sistema Clínica

## 📋 Estrutura

```
tests/
├── Unit/           # Testes unitários (não usam banco de dados)
├── Feature/        # Testes de integração (usam banco de dados PostgreSQL)
├── Integration/    # Testes de integração específicos
└── Concerns/       # Traits compartilhados
```

## ⚡ Executando os Testes

### Testes Unitários (Recomendado para desenvolvimento rápido)
```bash
php artisan test --testsuite=Unit
```

### Testes Feature (Requer banco PostgreSQL configurado)
```bash
# IMPORTANTE: Execute as migrações ANTES de rodar testes Feature
php artisan migrate --env=testing

# Depois, execute os testes
php artisan test --testsuite=Feature
```

### Suite Completa
```bash
php artisan test
```

## 🔧 Configuração Importante

### Banco de Dados de Teste
O projeto usa **PostgreSQL** para testes. SQLite **NÃO** é suportado.

Configure em `phpunit.xml`:
```xml
<env name="DB_CONNECTION" value="pgsql"/>
<env name="DB_DATABASE" value="sistema_clinica_test"/>
```

### Observers Desabilitados em Testes
Os observers de modelos são **automaticamente desabilitados** em ambiente de teste para evitar:
- Cascatas de eventos síncronos
- Travamentos causados por `SerializesModels` com chaves primárias customizadas
- Deadlocks no PostgreSQL

Isso é configurado em `AppServiceProvider.php`:
```php
if ($this->app->environment('testing')) {
    return; // Pular registro de TODOS os observers em testes
}
```

### Trait `RefreshesPostgresDatabase`
Use este trait em testes que precisam de banco de dados:

```php
use Tests\Concerns\RefreshesPostgresDatabase;

class MeuTest extends TestCase
{
    use RefreshesPostgresDatabase;
}
```

Este trait usa `DatabaseTransactions` internamente, que:
- ✅ Inicia uma transação antes de cada teste
- ✅ Faz rollback após cada teste
- ✅ **NÃO** executa `migrate:fresh` (evita travamentos)
- ✅ É muito mais rápido que `RefreshDatabase`

## 🚨 Solução de Problemas

### Testes Travando
Se os testes travarem, verifique conexões órfãs no PostgreSQL:

```bash
# Ver conexões ativas
psql -U postgres -d sistema_clinica_test -c "SELECT pid, state, query FROM pg_stat_activity WHERE datname = 'sistema_clinica_test';"

# Matar todas as conexões órfãs
psql -U postgres -d postgres -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'sistema_clinica_test' AND pid <> pg_backend_pid();"
```

### Banco de Dados Desatualizado
Se os testes falharem por tabelas/colunas faltando:

```bash
php artisan migrate:fresh --env=testing
```

## 📊 Cobertura

Para gerar relatório de cobertura:
```bash
php artisan test --coverage
```

---
*Última atualização: Janeiro 2026*
