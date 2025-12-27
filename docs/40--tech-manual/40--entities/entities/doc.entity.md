# Entidade: Doc (Gestão Eletrônica de Documentos - GED)

> **Descrição Técnica**: Armazena metadados de arquivos enviados para o sistema (S3/MinIO), como exames, termos assinados e fotos.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabelas DB** | `docs`, `doc_users` |
| **Models** | `Doc`, `DocUser` |
| **Tenant Aware?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  Doc }o--|| Business : "pertence"
  Doc }o--o{ User : "assina/acessa (DocUser)"
  Doc }o--|| Patient : "vinculado a (opcional)"
  
  Doc {
    bigint id PK
    string filename
    string path "S3 key"
    string mime_type
    integer size_bytes
    string type "exam, consent_form, invoice"
  }
```

## 3. Regras de Negócio

### 3.1. Privacidade
- URLs de arquivos são **sempre** assinadas temporariamente (Signed URLs) e nunca públicas.
- O acesso ao registro `Doc` passa por Policy rigorosa (`view` policy).

### 3.2. Assinatura Digital
- `DocUser` pode armazenar metadados de assinatura digital (IP, Timestamp, Hash) se o documento for um termo de consentimento aceito pelo usuário.

## 4. Implementação Backend
- Upload via `Flysystem` (S3).
- Processamento assíncrono para gerar thumbnails ou extrair texto (OCR) se necessário.
