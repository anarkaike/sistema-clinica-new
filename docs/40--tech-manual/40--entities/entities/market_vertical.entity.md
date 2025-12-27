# Entidade: Market Vertical (Segmento de Mercado)

> **Descrição Técnica**: Define o nicho de atuação da clínica (ex: Odontologia, Psicologia, Fisioterapia). Usado para personalizar a experiência do SaaS, sugerindo configurações padrão, terminologias e templates específicos para aquele mercado.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `market_verticals` |
| **Model Laravel** | `App\Models\MarketVertical` |
| **Tenant Aware?** | ❌ Não (Global/Sistema) |
| **Soft Deletes?** | ✅ Sim |
| **Chave Primária** | `market_vertical_id` |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  MarketVertical ||--o{ Business : "classifica"
  MarketVertical ||--o{ MarketVerticalTranslation : "traduz"
  MarketVertical {
    bigint market_vertical_id PK
    string slug
    string icon
    boolean is_active
  }
```

## 3. Regras de Negócio

### 3.1. Personalização
- Ao criar uma nova clínica (`Business`), o usuário seleciona uma vertical.
- O sistema pode usar essa informação para pré-popular:
    - Tipos de serviços (`Taxonomy`).
    - Perguntas de anamnese padrão.
    - Modelos de documentos.

## 4. Implementação Backend

### 4.1. Model
```php
// app/Models/MarketVertical.php
class MarketVertical extends Model
{
    use SoftDeletes;
    
    // Suporte a tradução (ex: JSON column ou tabela relacionada)
    public function translations() {
        return $this->hasMany(MarketVerticalTranslation::class);
    }
}
```
