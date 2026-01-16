# API de Auditoria - Documentação Técnica

## 📋 Visão Geral

A API de Auditoria fornece endpoints para consulta e exportação de histórico de mudanças em modelos auditados, essencial para compliance LGPD e rastreamento de ações de usuários.

**Base URL**: `/api/v1/audits`  
**Autenticação**: Bearer Token (Sanctum)

---

## 🔐 Endpoints Disponíveis

### 1. Listar Audits
**GET** `/api/v1/audits`

Lista audits com filtros avançados e paginação.

#### Query Parameters
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `auditable_type` | string | Não | Tipo do modelo (ex: `App\Models\User`) |
| `auditable_id` | integer | Não | ID do modelo auditado |
| `user_id` | integer | Não | ID do usuário que fez a mudança |
| `event` | string | Não | Tipo de evento: `created`, `updated`, `deleted`, `restored` |
| `start_date` | date | Não | Data inicial (formato: Y-m-d) |
| `end_date` | date | Não | Data final (formato: Y-m-d) |
| `ip_address` | string | Não | Endereço IP |
| `per_page` | integer | Não | Itens por página (padrão: 50) |

#### Exemplo de Requisição
```bash
GET /api/v1/audits?auditable_type=App\Models\User&start_date=2026-01-01&per_page=20
Authorization: Bearer {token}
```

#### Exemplo de Resposta
```json
{
  "success": true,
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 123,
        "auditable_type": "App\\Models\\User",
        "auditable_id": 45,
        "event": "updated",
        "user_id": 1,
        "user": {
          "id": 1,
          "name": "João Silva"
        },
        "old_values": {
          "email": "joao@old.com"
        },
        "new_values": {
          "email": "joao@new.com"
        },
        "ip_address": "192.168.1.1",
        "user_agent": "Mozilla/5.0...",
        "created_at": "2026-01-15T10:30:00.000000Z"
      }
    ],
    "per_page": 20,
    "total": 150
  }
}
```

---

### 2. Audits de um Modelo Específico
**GET** `/api/v1/audits/for-model`

Retorna histórico completo de mudanças de um modelo específico.

#### Query Parameters
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `auditable_type` | string | **Sim** | Tipo do modelo (ex: `App\Models\User`) |
| `auditable_id` | integer | **Sim** | ID do modelo |

#### Exemplo de Requisição
```bash
GET /api/v1/audits/for-model?auditable_type=App\Models\User&auditable_id=45
Authorization: Bearer {token}
```

#### Caso de Uso
Visualizar histórico completo de mudanças de um usuário específico.

---

### 3. Estatísticas de Auditoria
**GET** `/api/v1/audits/stats`

Retorna estatísticas agregadas de auditoria.

#### Query Parameters
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `start_date` | date | Não | Data inicial |
| `end_date` | date | Não | Data final |

#### Exemplo de Resposta
```json
{
  "success": true,
  "data": {
    "total_audits": 1523,
    "by_event": {
      "created": 450,
      "updated": 980,
      "deleted": 93
    },
    "by_model": {
      "App\\Models\\User": 650,
      "App\\Models\\Sale": 420,
      "App\\Models\\Appointment": 453
    },
    "top_users": [
      {
        "user_id": 1,
        "user_name": "João Silva",
        "count": 234
      }
    ]
  }
}
```

---

### 4. Exportar Audits (CSV)
**GET** `/api/v1/audits/export/csv`

Exporta audits em formato CSV para análise externa.

#### Query Parameters
| Parâmetro | Tipo | Obrigatório | Descrição |
|-----------|------|-------------|-----------|
| `start_date` | date | **Sim** | Data inicial (Y-m-d) |
| `end_date` | date | **Sim** | Data final (Y-m-d) |
| `auditable_type` | string | Não | Filtrar por tipo de modelo |
| `user_id` | integer | Não | Filtrar por usuário |
| `event` | string | Não | Filtrar por evento |

#### Exemplo de Requisição
```bash
GET /api/v1/audits/export/csv?start_date=2026-01-01&end_date=2026-01-31
Authorization: Bearer {token}
```

#### Resposta
Arquivo CSV com as colunas:
- ID
- Modelo
- ID do Modelo
- Evento
- Usuário ID
- Usuário Nome
- IP
- User Agent
- Atributo
- Valor Antigo
- Valor Novo
- Data/Hora

#### Formato do Arquivo
```csv
ID,Modelo,ID do Modelo,Evento,Usuário ID,Usuário Nome,IP,User Agent,Atributo,Valor Antigo,Valor Novo,Data/Hora
123,User,45,updated,1,João Silva,192.168.1.1,Mozilla/5.0...,email,joao@old.com,joao@new.com,2026-01-15 10:30:00
```

---

### 5. Exportar Audits (JSON)
**GET** `/api/v1/audits/export/json`

Exporta audits em formato JSON estruturado.

#### Query Parameters
Mesmos parâmetros da exportação CSV.

#### Exemplo de Requisição
```bash
GET /api/v1/audits/export/json?start_date=2026-01-01&end_date=2026-01-31&auditable_type=App\Models\User
Authorization: Bearer {token}
```

#### Resposta
Arquivo JSON com array de objetos:
```json
[
  {
    "id": 123,
    "auditable_type": "App\\Models\\User",
    "auditable_id": 45,
    "event": "updated",
    "user_id": 1,
    "user_name": "João Silva",
    "ip_address": "192.168.1.1",
    "user_agent": "Mozilla/5.0...",
    "old_values": {
      "email": "joao@old.com"
    },
    "new_values": {
      "email": "joao@new.com"
    },
    "modified": {
      "email": {
        "old": "joao@old.com",
        "new": "joao@new.com"
      }
    },
    "created_at": "2026-01-15T10:30:00+00:00"
  }
]
```

---

## 📊 Activity Logs (Ações de Usuários)

### Base URL
`/api/v1/activity-logs`

### 1. Listar Activity Logs
**GET** `/api/v1/activity-logs`

#### Query Parameters
| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `causer_id` | integer | ID do usuário que causou a ação |
| `subject_type` | string | Tipo do modelo afetado |
| `start_date` | date | Data inicial |
| `end_date` | date | Data final |
| `search` | string | Busca na descrição |

### 2. Logs de um Recurso
**GET** `/api/v1/activity-logs/for-subject`

#### Query Parameters
| Parâmetro | Tipo | Obrigatório |
|-----------|------|-------------|
| `subject_type` | string | **Sim** |
| `subject_id` | integer | **Sim** |

---

## 🔒 Segurança e Permissões

### Autenticação
Todos os endpoints requerem autenticação via Bearer Token (Laravel Sanctum).

### Autorização
- Apenas usuários autenticados podem acessar os endpoints
- Recomenda-se implementar policies para restringir acesso por role
- Exportações devem ser auditadas (logged)

### Rate Limiting
- Endpoints de consulta: 120 req/min
- Endpoints de exportação: Considerar limite menor (ex: 10 req/hora)

---

## 💡 Casos de Uso

### 1. Compliance LGPD
```bash
# Exportar histórico de mudanças de um usuário específico
GET /api/v1/audits/export/csv?auditable_type=App\Models\User&auditable_id=45&start_date=2024-01-01&end_date=2026-01-31
```

### 2. Investigação de Fraude
```bash
# Ver todas as mudanças em vendas de um período
GET /api/v1/audits?auditable_type=App\Models\Sale&start_date=2026-01-01&event=updated
```

### 3. Auditoria de Administrador
```bash
# Ver todas as ações de um usuário específico
GET /api/v1/audits?user_id=1&start_date=2026-01-01
```

### 4. Dashboard de Auditoria
```bash
# Obter estatísticas do mês
GET /api/v1/audits/stats?start_date=2026-01-01&end_date=2026-01-31
```

---

## ⚡ Performance

### Otimizações Implementadas
- **Chunking**: Exportações processam 1000 registros por vez
- **Streaming**: Arquivos são gerados em stream (sem carregar tudo na memória)
- **Índices**: Tabela `audits` possui índices em `auditable_type`, `auditable_id`, `user_id`, `created_at`

### Limites Recomendados
- **Consultas**: Máximo 50 itens por página
- **Exportações**: Máximo 90 dias por requisição
- **Retenção**: 2 anos (730 dias) para compliance LGPD

---

## 🧪 Exemplos de Integração

### JavaScript (Axios)
```javascript
// Exportar audits de usuários do último mês
const response = await axios.get('/api/v1/audits/export/csv', {
  params: {
    start_date: '2026-01-01',
    end_date: '2026-01-31',
    auditable_type: 'App\\Models\\User'
  },
  headers: {
    'Authorization': `Bearer ${token}`
  },
  responseType: 'blob'
});

// Criar download
const url = window.URL.createObjectURL(new Blob([response.data]));
const link = document.createElement('a');
link.href = url;
link.setAttribute('download', 'audits.csv');
document.body.appendChild(link);
link.click();
```

### PHP (Guzzle)
```php
$client = new \GuzzleHttp\Client();
$response = $client->get('https://api.example.com/api/v1/audits', [
    'headers' => [
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
    ],
    'query' => [
        'auditable_type' => 'App\Models\User',
        'start_date' => '2026-01-01',
        'per_page' => 50,
    ],
]);

$audits = json_decode($response->getBody(), true);
```

---

## 📚 Referências

- [owen-it/laravel-auditing Docs](https://laravel-auditing.com)
- [spatie/laravel-activitylog Docs](https://spatie.be/docs/laravel-activitylog)
- [Comparação de Pacotes](auditing-packages-comparison.md)
- [Guia de Implementação](../../../.gemini/antigravity/brain/abd61346-193e-48d6-8eb9-ecd9ed56db5d/auditing-walkthrough.md)

---

**Última atualização**: 15 de Janeiro de 2026  
**Versão da API**: v1
