# Comparação de Pacotes de Auditoria para Laravel

## 📋 Visão Geral

Existem três principais pacotes open-source de auditoria para Laravel, cada um com foco e características distintas:

1. **owen-it/laravel-auditing** - Auditoria de mudanças em modelos
2. **spatie/laravel-activitylog** - Log de atividades de usuários
3. **Laravel Telescope** (nativo) - Debugging e monitoramento de aplicação

---

## 🔍 Comparação Detalhada

### 1. owen-it/laravel-auditing

**GitHub**: https://github.com/owen-it/laravel-auditing  
**Documentação**: https://laravel-auditing.com  
**Instalações**: ~3.5M downloads  
**Última versão**: v13.x (Laravel 10+)

#### Foco Principal
Rastreamento **granular de mudanças em modelos Eloquent** (antes/depois de cada alteração).

#### Características
- ✅ Registra old/new values de cada atributo modificado
- ✅ Rastreia CRUD completo (create, update, delete, restore)
- ✅ Captura metadados: user_id, IP, user_agent, URL
- ✅ Suporta múltiplos drivers (database, elasticsearch, mongodb)
- ✅ Customização de atributos auditados (whitelist/blacklist)
- ✅ Redação de dados sensíveis (ex: passwords)
- ✅ Eventos customizáveis (AuditingEvent)
- ✅ Suporte a multi-tenancy (via traits)

#### Casos de Uso Ideais
- **Compliance**: LGPD, HIPAA, SOX (rastreabilidade de dados sensíveis)
- **Histórico de Dados**: "Quem mudou o preço do produto X de R$100 para R$50?"
- **Debugging de Dados**: Investigar corrupção ou alterações indevidas
- **Auditoria Médica**: Rastrear mudanças em prontuários

#### Exemplo de Uso
```php
use OwenIt\Auditing\Contracts\Auditable;

class Patient extends Model implements Auditable
{
    use \OwenIt\Auditing\Auditable;
    
    protected $auditInclude = ['name', 'cpf', 'medical_record'];
    protected $auditExclude = ['updated_at'];
}

// Consultar histórico
$patient = Patient::find(1);
$audits = $patient->audits;

foreach ($audits as $audit) {
    echo "User {$audit->user_id} changed:";
    foreach ($audit->getModified() as $attribute => $modified) {
        echo "{$attribute}: {$modified['old']} → {$modified['new']}";
    }
}
```

#### Prós
- 🟢 Auditoria automática e transparente (basta adicionar trait)
- 🟢 Histórico completo de mudanças com diff
- 🟢 Excelente para compliance regulatório
- 🟢 Suporte a soft deletes e restores
- 🟢 Drivers múltiplos (escala para Elasticsearch)

#### Contras
- 🔴 **Performance**: Pode gerar MUITOS registros em apps com alto tráfego
- 🔴 Banco de dados cresce rapidamente (necessita estratégia de pruning)
- 🔴 Overhead em cada save() de modelo auditado
- 🔴 Complexidade inicial de configuração

---

### 2. spatie/laravel-activitylog

**GitHub**: https://github.com/spatie/laravel-activitylog  
**Documentação**: https://spatie.be/docs/laravel-activitylog  
**Instalações**: ~10M downloads  
**Última versão**: v4.x (Laravel 10+)

#### Foco Principal
Log de **ações e eventos de usuários** na aplicação (quem fez o quê e quando).

#### Características
- ✅ API simples e flexível
- ✅ Log de qualquer ação customizada (não apenas modelos)
- ✅ Suporta "subject" (o que foi afetado) e "causer" (quem fez)
- ✅ Propriedades customizadas (JSON extra)
- ✅ Descrições legíveis por humanos
- ✅ Batch logging (múltiplas ações em uma transação)
- ✅ Limpeza automática de logs antigos

#### Casos de Uso Ideais
- **Monitoramento de Usuários**: "João fez login às 14:30"
- **Auditoria de Ações**: "Maria exportou relatório de vendas"
- **Analytics**: Rastrear comportamento de usuários
- **Segurança**: Detectar ações suspeitas

#### Exemplo de Uso
```php
use Spatie\Activitylog\Traits\LogsActivity;

class User extends Model
{
    use LogsActivity;
    
    protected static $logAttributes = ['name', 'email'];
    protected static $logOnlyDirty = true;
}

// Log manual de ação customizada
activity()
    ->performedOn($patient)
    ->causedBy(auth()->user())
    ->withProperties(['ip' => request()->ip()])
    ->log('Visualizou prontuário médico');

// Log automático de mudanças
activity()
    ->causedBy($user)
    ->log('Atualizou configurações de privacidade');

// Consultar logs
$activities = Activity::forSubject($patient)
    ->causedBy($user)
    ->get();
```

#### Prós
- 🟢 **Leve e performático** (não rastreia todos os atributos)
- 🟢 API extremamente flexível
- 🟢 Fácil de configurar e usar
- 🟢 Ideal para logs de eventos de negócio
- 🟢 Suporta qualquer tipo de ação (não só modelos)

#### Contras
- 🔴 Não rastreia old/new values automaticamente (precisa configurar)
- 🔴 Menos granular que owen-it para compliance
- 🔴 Requer mais código manual para logs detalhados

---

### 3. Laravel Telescope (Nativo)

**GitHub**: https://github.com/laravel/telescope  
**Documentação**: https://laravel.com/docs/telescope  
**Instalações**: ~8M downloads  

#### Foco Principal
**Debugging e monitoramento** de aplicação em desenvolvimento/staging.

#### Características
- ✅ Dashboard visual elegante
- ✅ Rastreia requests, queries, jobs, exceptions, logs
- ✅ Profiling de performance
- ✅ Monitoramento de cache, redis, mail
- ✅ Filtros e busca avançada
- ✅ **NÃO recomendado para produção** (overhead alto)

#### Casos de Uso Ideais
- **Debugging**: Investigar queries N+1, slow queries
- **Desenvolvimento**: Monitorar requests durante desenvolvimento
- **Staging**: Validar performance antes de deploy

#### Prós
- 🟢 Interface visual linda
- 🟢 Debugging completo de toda aplicação
- 🟢 Nativo do Laravel (zero config)

#### Contras
- 🔴 **NÃO é ferramenta de auditoria** (é para debugging)
- 🔴 Overhead muito alto para produção
- 🔴 Não rastreia "quem fez o quê" de forma estruturada

---

## 📊 Tabela Comparativa

| Característica | owen-it/laravel-auditing | spatie/activitylog | Laravel Telescope |
|----------------|--------------------------|--------------------|--------------------|
| **Foco** | Mudanças em dados | Ações de usuários | Debugging de app |
| **Old/New Values** | ✅ Automático | ⚠️ Manual | ❌ |
| **Performance** | 🔴 Pesado | 🟢 Leve | 🔴 Muito pesado |
| **Compliance** | ✅ Excelente | ⚠️ Bom | ❌ |
| **Facilidade** | ⚠️ Média | ✅ Fácil | ✅ Fácil |
| **Produção** | ✅ Sim | ✅ Sim | ❌ Não |
| **Dashboard** | ❌ | ❌ | ✅ |
| **Multi-tenant** | ✅ | ✅ | ⚠️ |
| **Customização** | ✅ Alta | ✅ Muito Alta | ⚠️ Média |

---

## 🎯 Recomendação para Alpha Clinic

### Cenário 1: Compliance Médico (LGPD/HIPAA)
**Recomendação**: `owen-it/laravel-auditing`

**Por quê?**
- Necessidade de rastrear **quem alterou dados sensíveis** de pacientes
- Histórico completo de mudanças em prontuários
- Compliance regulatório exige prova de auditoria

**Configuração Sugerida**:
```php
// Auditar apenas modelos críticos
class Patient extends Model implements Auditable
{
    use \OwenIt\Auditing\Auditable;
    
    // Auditar apenas campos sensíveis
    protected $auditInclude = [
        'name', 'cpf', 'medical_record', 'diagnosis'
    ];
}

// Configurar pruning automático (manter 2 anos)
// config/audit.php
'threshold' => 730, // dias
```

### Cenário 2: Monitoramento de Ações de Usuários
**Recomendação**: `spatie/laravel-activitylog`

**Por quê?**
- Rastrear "João visualizou prontuário de Maria"
- Log de exportações de relatórios
- Monitorar ações administrativas

**Configuração Sugerida**:
```php
// Logar visualização de prontuários
activity()
    ->performedOn($patient)
    ->causedBy(auth()->user())
    ->withProperties([
        'ip' => request()->ip(),
        'action' => 'view_medical_record'
    ])
    ->log('Visualizou prontuário');
```

### Cenário 3: Abordagem Híbrida (Recomendado)
**Usar AMBOS os pacotes**:

- **owen-it/laravel-auditing**: Para modelos críticos (Patient, MedicalRecord, Sale)
- **spatie/laravel-activitylog**: Para ações de usuários (login, export, view)

**Vantagens**:
- ✅ Compliance completo (mudanças de dados)
- ✅ Rastreabilidade de ações (quem fez o quê)
- ✅ Flexibilidade para diferentes casos de uso

**Desvantagens**:
- ⚠️ Duas tabelas de auditoria (complexidade)
- ⚠️ Overhead de performance (mitigável com pruning)

---

## 🚀 Implementação Recomendada

### Passo 1: Instalar Pacotes
```bash
composer require owen-it/laravel-auditing
composer require spatie/laravel-activitylog
```

### Passo 2: Publicar Configurações
```bash
php artisan vendor:publish --provider="OwenIt\Auditing\AuditingServiceProvider"
php artisan vendor:publish --provider="Spatie\Activitylog\ActivitylogServiceProvider"
php artisan migrate
```

### Passo 3: Configurar Modelos Críticos
```php
// app/Models/Patient.php
use OwenIt\Auditing\Contracts\Auditable;

class Patient extends Model implements Auditable
{
    use \OwenIt\Auditing\Auditable;
    use TenantOwned; // Multi-tenancy
    
    protected $auditInclude = ['name', 'cpf', 'birth_date', 'medical_record'];
    protected $auditTimestamps = true;
}
```

### Passo 4: Logar Ações Customizadas
```php
// app/Http/Controllers/PatientController.php
public function show(Patient $patient)
{
    // Log de visualização
    activity()
        ->performedOn($patient)
        ->causedBy(auth()->user())
        ->withProperties(['ip' => request()->ip()])
        ->log('Visualizou prontuário');
    
    return Inertia::render('Patients/Show', compact('patient'));
}
```

### Passo 5: Configurar Pruning Automático
```php
// app/Console/Kernel.php
protected function schedule(Schedule $schedule)
{
    // Limpar audits com mais de 2 anos
    $schedule->command('audit:clean --days=730')->daily();
    
    // Limpar activity logs com mais de 1 ano
    $schedule->command('activitylog:clean --days=365')->daily();
}
```

---

## 📈 Estimativa de Impacto

### Armazenamento
**owen-it/laravel-auditing**:
- ~500 bytes por audit
- 1000 mudanças/dia = ~15MB/mês
- 2 anos = ~360MB

**spatie/laravel-activitylog**:
- ~300 bytes por log
- 5000 ações/dia = ~45MB/mês
- 1 ano = ~540MB

### Performance
- **owen-it**: +5-10ms por save() de modelo auditado
- **spatie**: +1-2ms por log manual

---

## 🔗 Recursos Adicionais

- [owen-it/laravel-auditing Docs](https://laravel-auditing.com)
- [spatie/laravel-activitylog Docs](https://spatie.be/docs/laravel-activitylog)
- [Comparação Detalhada (Reddit)](https://www.reddit.com/r/laravel/comments/auditing)
- [LGPD e Auditoria de Dados](https://www.gov.br/lgpd)

---

**Conclusão**: Para o Alpha Clinic, recomendo a **abordagem híbrida** usando ambos os pacotes, com `owen-it/laravel-auditing` para compliance de dados sensíveis e `spatie/laravel-activitylog` para rastreamento de ações de usuários.
