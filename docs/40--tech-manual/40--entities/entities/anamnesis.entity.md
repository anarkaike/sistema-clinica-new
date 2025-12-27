# Anamnesis (Questionário Médico)

## 1. Visão Geral
O módulo de Anamnese gerencia os questionários médicos, suas perguntas, escopos (regras de negócio por unidade/empresa) e respostas dos pacientes.

Permite a criação de questionários personalizados por vertical de mercado, com personalizações específicas por unidade de negócio.

## 2. Modelos Relacionados

### 2.1. AnamnesisQuestion (`anamnesis_questions`)
Representa uma pergunta base do questionário.
- **PK**: `anamnesis_question_id`
- **Escopo**: Global (Market Vertical) ou Unidade Específica
- **Tipos**: Texto, Multi-escolha, Booleano, etc.

### 2.2. AnamnesisQuestionScope (`anamnesis_question_scopes`)
Define personalizações da pergunta para uma unidade ou negócio específico.
- **PK**: `scope_id`
- **Relacionamento**: Pertence a uma `AnamnesisQuestion`
- **Função**: Sobrescrever texto, opções ou obrigatoriedade de uma pergunta base.

### 2.3. AnamnesisAnswer (`anamnesis_answers`)
Armazena as respostas dadas pelos pacientes.
- **PK**: `anamnesis_answer_id`
- **Relacionamento**: Pertence a `AnamnesisQuestion` e `UserPatient`
- **Tenant**: `business_id` (Multi-tenant)

## 3. Estrutura de Dados

### Tabela `anamnesis_questions`
| Coluna | Tipo | Descrição |
|Ref|---|---|
| `anamnesis_question_id` | PK | Identificador único |
| `market_vertical_id` | FK | Vertical de mercado associada |
| `question_text` | String | Texto da pergunta |
| `question_type` | Enum | Tipo (text, radio, checkbox, etc.) |
| `options` | JSON | Opções de resposta (para selects/radios) |
| `is_required` | Bool | Se é obrigatória por padrão |

### Tabela `anamnesis_question_scopes`
| Coluna | Tipo | Descrição |
|Ref|---|---|
| `scope_id` | PK | Identificador único |
| `question_id` | FK | Pergunta base |
| `business_id` | FK | Empresa (Tenant) |
| `question_text_custom` | String | Texto personalizado (opcional) |
| `options_custom` | JSON | Opções personalizadas (opcional) |

### Tabela `anamnesis_answers`
| Coluna | Tipo | Descrição |
|Ref|---|---|
| `anamnesis_answer_id` | PK | Identificador único |
| `business_id` | FK | Empresa (Tenant) |
| `user_patient_id` | FK | Paciente que respondeu |
| `anamnesis_question_id` | FK | Pergunta respondida |
| `answer_value` | Text | Valor da resposta |

## 4. Relacionamentos Principais

- **AnamnesisQuestion**
  - `hasMany` **AnamnesisQuestionScope**
  - `hasMany` **AnamnesisAnswer**
  - `belongsTo` **MarketVertical**

- **AnamnesisAnswer**
  - `belongsTo` **UserPatient**
  - `belongsTo` **Business**

## 5. Regras de Negócio
1. **Herança de Perguntas**: Uma unidade herda perguntas da vertical de mercado, mas pode personalizá-las via `AnamnesisQuestionScope`.
2. **Respostas por Tenant**: As respostas são isoladas por `business_id`.
3. **Soft Deletes**: Perguntas e respostas suportam exclusão lógica.

## 6. Integração Orion

O módulo é exposto via Laravel Orion para CRUD completo.

```php
// Routes
Orion::resource('anamnesis-questions', AnamnesisQuestionController::class);
Orion::resource('anamnesis-answers', AnamnesisAnswerController::class);
```
