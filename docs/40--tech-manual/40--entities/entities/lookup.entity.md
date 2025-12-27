# Entidade: Lookup (Dicionários de Dados)

> **Descrição Técnica**: Tabelas de domínio estático ou semi-estático usadas para preencher comboboxes e selects (ex: "Tipos de Logradouro", "Status de Agendamento", "Estados Civis").

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `lookups` |
| **Model Laravel** | `App\Models\Lookup` |
| **Tenant Aware?** | ⚠️ Híbrido (Geralmente Global, mas pode ter itens customizados por Tenant) |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Lookup ||--o{ Appointment : "status"
  Lookup ||--o{ Transaction : "status"
  
  Lookup {
    bigint lookup_id PK
    string type "appointment_status, marital_status"
    string key "confirmed, single"
    string value "Confirmado, Solteiro"
    string color "hex code"
    integer order
  }
```

## 3. Regras de Negócio

### 3.1. Imutabilidade de Chaves
- O código (`key`) é usado hard-coded no backend (`if status == 'confirmed'`). Portanto, usuários não podem editar chaves de lookups de sistema, apenas os rótulos (`value`) e cores.

### 3.2. Cache
- Altamente cacheável. Geralmente carregado no boot da aplicação frontend (`Inertia::share`).

## 4. Implementação Frontend
- Helper `useLookup('appointment_status')` retorna array filtrado e ordenado para uso em `<Select>`.
