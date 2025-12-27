---
title: MailerSend
subtitle: Versão 2.12
description: Gateway transacional de e-mails focado em entregabilidade.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [MailerSend]

# 🛠️ MailerSend

**Infraestrutura confiável para envio de e-mails transacionais (não-marketing).**

> 🏷️ **Categoria**: Backend | 🚀 **Versão**: 2.12
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-Proprietário-red?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Enviar e-mail é fácil; garantir que ele chegue na Inbox (e não no Spam) é difícil.

### Alternativas Consideradas
*   **Amazon SES**: Mais barato, mas configuração complexa e reputação de IP compartilhada pode ser problemática.
*   **Mailgun/SendGrid**: Líderes de mercado, mas encareceram e complicaram os planos gratuitos/iniciais.
*   **SMTP Padrão**: Inviável para produção devido a bloqueios e falta de analytics.

### 🏆 Por que escolhemos MailerSend?
1.  **Foco Transacional**: Otimizado para notificações de sistema, recuperação de senha, etc.
2.  **SDK Laravel**: Integração oficial excelente com o sistema de Mail do Laravel.
3.  **Analytics**: Rastreamento preciso de aberturas e cliques para auditoria.

---

## 🏗️ Implementação no Projeto

O MailerSend é o driver padrão de e-mail em produção.

### 📂 Estrutura de Arquivos

```text
config/mail.php       # Configuração do driver 'mailersend'
app/Mail/             # Classes Mailable do Laravel
resources/views/mail/ # Templates Blade (ou templates remotos)
```

### 🧩 Padrões Adotados
*   **Filas**: Todo envio de e-mail é enfileirado (`ShouldQueue`) para não bloquear a requisição do usuário.
*   **Templates Remotos**: Preferimos usar templates gerenciados no painel do MailerSend (para facilitar edição por não-devs) e passar apenas variáveis via API.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Evitar envio de e-mails reais em ambiente de testes/local.
> **Solução**: Em `local`, usamos o driver `log` ou `mailpit` para capturar e-mails sem enviar. O MailerSend só é ativado em `production` ou `staging`.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://www.mailersend.com/docs)
*   [Laravel Driver](https://github.com/mailersend/mailersend-laravel-driver)

### 📘 Documentação Interna Relacionada
*   [Notificações de Sistema](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/backend-libraries.md)
