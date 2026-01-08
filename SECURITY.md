# Security Policy

## 🛡️ Supported Versions

A tabela abaixo indica quais versões do **Alpha Clinic** estão atualmente recebendo atualizações de segurança.

| Versão | Suportada          |
| ------ | ------------------ |
| 4.2.x  | :white_check_mark: |
| 4.1.x  | :white_check_mark: |
| 4.0.x  | :x:                |
| < 4.0  | :x:                |

> **Nota**: Recomendamos fortemente manter o sistema atualizado na versão mais recente para garantir todas as correções de segurança.

---

## 🔐 Práticas de Segurança Implementadas

O Alpha Clinic adota as seguintes práticas de segurança:

### Autenticação & Autorização
- **[Laravel Sanctum](docs/55--tech-stack/laravel-sanctum.md)**: Autenticação SPA e API Tokens com proteção CSRF.
- **RBAC (Role-Based Access Control)**: Controle granular via [Roles & Permissions](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md).
- **Session Management**: Sessões seguras com expiração automática.

### Multi-Tenancy & Isolamento de Dados
- **[Single Database Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Isolamento lógico rigoroso via Global Scopes e `TenantContext` middleware.
- **Row-Level Security**: Cada clínica (tenant) só acessa seus próprios dados.

### Proteção de Dados
- **Validação Dupla**: Dados validados no Frontend (Zod) e Backend (FormRequests).
- **Soft Deletes**: Exclusão lógica para auditoria e recuperação.
- **Logs de Auditoria**: Rastreabilidade completa de alterações.
- **LGPD/GDPR Ready**: Recursos de exportação e anonimização de dados.

### Infraestrutura
- **HTTPS Obrigatório**: Todas as comunicações são criptografadas.
- **API Keys**: Gestão segura de chaves para integrações externas.
- **Rate Limiting**: Proteção contra ataques de força bruta.

---

## 🚨 Reporting a Vulnerability

Se você descobrir uma vulnerabilidade de segurança no Alpha Clinic, **não abra uma issue pública**. Em vez disso, siga o processo abaixo:

### Como Reportar

1. **Email**: Envie um relatório detalhado para **[security@alphaclinic.com.br]** (ou o email de segurança do projeto).
2. **Assunto**: Use o prefixo `[SECURITY]` no assunto do email.
3. **Conteúdo**: Inclua:
   - Descrição clara da vulnerabilidade
   - Passos para reproduzir o problema
   - Impacto potencial (ex: vazamento de dados, escalação de privilégios)
   - Versão afetada do sistema
   - Sugestão de correção (se houver)

### O Que Esperar

| Etapa | Prazo Esperado |
| :--- | :--- |
| **Confirmação de recebimento** | Até 48 horas |
| **Avaliação inicial** | Até 7 dias |
| **Atualização de status** | A cada 14 dias |
| **Correção (vulnerabilidades críticas)** | Até 30 dias |
| **Correção (vulnerabilidades moderadas)** | Até 90 dias |

### Política de Divulgação

- **Divulgação Coordenada**: Trabalhamos com o pesquisador para coordenar a divulgação pública após a correção.
- **Créditos**: Pesquisadores que reportarem vulnerabilidades válidas serão creditados no changelog (se desejarem).
- **Não Retaliação**: Não tomaremos ações legais contra pesquisadores que agirem de boa-fé.

---

## 📋 Checklist de Segurança para Desenvolvedores

Antes de submeter código, verifique:

- [ ] Inputs validados no Backend (FormRequest)
- [ ] Queries protegidas contra SQL Injection (Eloquent/Query Builder)
- [ ] Dados sensíveis não expostos em logs ou respostas de API
- [ ] Autorização verificada em Controllers e Policies
- [ ] Arquivos de configuração não commitados (`.env`)
- [ ] Dependências atualizadas (`composer audit`, `npm audit`)

---

## 🔗 Recursos Adicionais

- **[Manual Técnico](docs/40--tech-manual/README.md)**: Documentação de arquitetura e padrões.
- **[Multi-Tenancy](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Detalhes do isolamento de dados.
- **[Authorization](docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/authorization.md)**: Sistema de permissões.

---

<div align="center">
  <small>Mantido com 💜 pela equipe Alpha Clinic</small>
</div>
