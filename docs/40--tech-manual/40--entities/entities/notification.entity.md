# Entidade: Notification (Notificações)

> **Descrição Técnica**: Gerencia as notificações enviadas aos usuários e pacientes (Email, SMS, Push, In-App). Centraliza configurações de preferência e logs de envio.

## 1. Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabelas DB** | `system_notifications`, `notification_settings` |
| **Models** | `SystemNotification`, `NotificationSetting` |
| **Tenant Aware?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 2. Estrutura de Dados (ERD)

```mermaid
erDiagram
  User ||--o{ NotificationSetting : "configura"
  User ||--o{ SystemNotification : "recebe"
  SystemNotification }o--|| Business : "origem"
  
  SystemNotification {
    bigint id PK
    string type "App\Notifications\AppointmentCreated"
    text data "JSON payload"
    timestamp read_at
  }

  NotificationSetting {
    bigint id PK
    string channel "email, sms"
    boolean enabled
    string event_type "appointment_reminder"
  }
```

## 3. Regras de Negócio

### 3.1. Canais
- O sistema verifica `NotificationSetting` antes de disparar um evento. Se o usuário desativou "SMS para Lembretes", o Job é cancelado ou pulado.

### 3.2. Providers
- Integração com `MailerSend` (Email) e gateways de SMS/WhatsApp via Jobs assíncronos.

## 4. Implementação Backend
- Uso intensivo do sistema de `Notifications` nativo do Laravel (`php artisan make:notification`).
- Armazenamento em banco (`database` channel) para exibir o "sininho" no topo do painel.
