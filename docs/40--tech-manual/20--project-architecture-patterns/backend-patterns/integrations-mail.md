---
title: Integrations · Mail Provider
subtitle: Domínio + Providers para envio de e-mails (Mailersend)
description: Como o contexto Integrations abstrai provedores de e-mail com Value Objects e contratos, permitindo troca de drivers.
status: active
updated_at: 2026-01-07
---

> 📚 Caminho: [Tech Manual](../../README.md) ▸ [Backend Patterns](README.md) ▸ Integrations · Mail Provider

# ✉️ Visão Geral

O contexto **Integrations** encapsula integrações externas. Para e-mail usamos o subdomínio `Integrations\Mail`, separado em:

| Camada | Conteúdo | Pastas |
| --- | --- | --- |
| Domain | Contratos + Value Objects (`SendEmailData`, `EmailRecipient`, etc.) | `app/Domain/Integrations/Mail/*` |
| Application/Infra | Providers concretos (HTTP, SDK), Bindings no container, Services que consomem o contrato | `app/Domain/Integrations/Mail/Providers`, `app/Providers/AppServiceProvider` |

## Componentes

- **Contrato**: `MailerProviderContract` define `sendEmail(SendEmailData): SendEmailResponse`.
- **Value Objects** (imutáveis):
  - `SendEmailData` (dados completos do envio).
  - `EmailRecipient`, `PersonalizationData`, `Attachment`, etc.
  - `SendEmailResponse` para sinalizar sucesso/erro.
- **Providers**:
  - `MailersendHttpProvider`: usa HTTP client nativo (`Illuminate\Http\Client\Factory`).
  - `MailersendSdkProvider`: fallback (atualizado quando SDK suportar PHP 8.5).
- **Binding**:
  - `AppServiceProvider::registerMailerProvider()` decide qual provider injetar com base em `config('services.mailersend.driver')`.

## Fluxo

1. Serviços internos (ex.: `NotificationService`) dependem de `MailerProviderContract`.
2. Container resolve o provider configurado.
3. Provider converte o `SendEmailData` em payload HTTP/SDK, trata timeout e erros.
4. `SendEmailResponse` padroniza o retorno para logging/telemetria.

## Regras

- Nunca instanciar providers diretamente; sempre depender do contrato.
- Value Objects devem permanecer livres de frameworks.
- Configurações (keys, endpoints, timeouts) vivem em `config/services.php` ou arquivos específicos.
- Novos provedores devem ficar em `app/Domain/Integrations/Mail/Providers` e respeitar o contrato.

## Observabilidade

- Providers devem registrar warnings quando a API externa falhar (ex.: `Log::warning` com contexto).
- Para telemetria avançada, integrar `InsightsRecorder` no Application Service que usa o provider.

## Extensões Futuras

- Adicionar métricas (tempo de resposta, taxa de erro) via middleware HTTP.
- Criar playbooks para fallback multi-provedor (SMTP, SES, etc).
- Expor doc similar para outros domínios (`Integrations/SMS`, `Integrations/Payments`) quando surgirem.

> ✍️ Ao alterar o contrato/provedor, atualizar este arquivo e referenciar com `// 📘 Docs: .../integrations-mail.md` nas classes relevantes.
