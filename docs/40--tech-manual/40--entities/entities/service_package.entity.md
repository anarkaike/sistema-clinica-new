# Entidade: Service Package (Pacotes e Promoções)

> **Descrição Técnica**: Agrupamento de serviços vendidos em conjunto, geralmente com desconto ou condições especiais (ex: "Pacote 10 Sessões de Fisioterapia").

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabelas DB** | `service_packages`, `service_package_items` |
| **Models** | `ServicePackage`, `ServicePackageItem` |
| **Tenant Aware?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  ServicePackage ||--o{ ServicePackageItem : "contém"
  ServicePackageItem }o--|| Service : "referencia"
  ServicePackage }o--|| Business : "pertence"
  
  ServicePackage {
    bigint id PK
    string name
    decimal price
    decimal original_price "soma dos itens"
    integer expiration_days "validade após compra"
  }

  ServicePackageItem {
    bigint id PK
    bigint service_id FK
    integer quantity "qtd de sessões"
  }
```

## 3. Regras de Negócio

### 3.1. Venda e Consumo
- Ao vender um pacote (`SaleItem` aponta para `ServicePackage`), o sistema gera um "crédito" de sessões para o paciente.
- Os agendamentos subsequentes "consomem" esses créditos em vez de gerar nova cobrança.

### 3.2. Validade
- Pacotes podem ter prazo de expiração (ex: 90 dias para usar as 10 sessões).

## 4. Implementação Backend
- Lógica complexa de "Wallet" de sessões do paciente geralmente é gerenciada em uma tabela auxiliar ou calculada via queries de agregação (`Bought - Used`).
