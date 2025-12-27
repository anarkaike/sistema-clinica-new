# Notification (Notificações)

## 1. Visão Geral
Sistema central de notificações do sistema, gerenciando tanto as notificações in-app (`SystemNotification`) quanto as preferências de contato do usuário (`NotificationSetting`).

## 2. Modelos Relacionados

### 2.1. SystemNotification (`system_notifications`)
Notificações geradas pelo sistema para o usuário (ex: "Novo agendamento", "Pagamento confirmado").
- **PK**: `notification_id`
- **Tenant**: `business_id`, `business_unit_id`
- **Relacionamentos**: `User`, `Lookup` (para categorização).

### 2.2. NotificationSetting (`notification_settings`)
Preferências de comunicação do usuário (email, SMS, etc.).
- **PK**: `notification_setting_id`
- **Escopo**: Pode ser por `business_id` (configuração do tenant) ou por `user_id` (preferência do usuário).

## 3. Estrutura de Dados

### Tabela `system_notifications`
| Coluna | Tipo | Descrição |
|Ref|---|---|
| `notification_id` | PK | Identificador único |
| `business_id` | FK | Empresa (Tenant) |
| `user_id` | FK | Usuário destinatário |
| `title` | String | Título curto |
| `message` | Text | Conteúdo da notificação |
| `type` | String | Tipo (info, success, warning, error) |
| `read_at` | DateTime | Data de leitura (null = não lida) |
| `related_entity_type` | String | Polimórfico (ex: `App\Models\Appointment`) |
| `related_entity_id` | Int | ID da entidade relacionada |

### Tabela `notification_settings`
| Coluna | Tipo | Descrição |
|Ref|---|---|
| `notification_setting_id` | PK | Identificador único |
| `business_unit_id` | FK | Unidade (opcional) |
| `business_id` | FK | Empresa (opcional) |
| `user_id` | FK | Usuário (opcional) |
| `email_alerts` | Bool | Receber alertas por email? |
| `msg_alerts` | Bool | Receber SMS/WhatsApp? |
| `appointment_reminders` | Bool | Lembretes de agendamento? |
| `marketing_emails` | Bool | Emails de marketing? |

## 4. Relacionamentos Principais

- **SystemNotification**
  - `belongsTo` **User** (destinatário)
  - `belongsTo` **Business** (contexto)
  - `belongsTo` **Lookup** (categoria/subcategoria)

- **NotificationSetting**
  - `belongsTo` **User**
  - `belongsTo` **BusinessUnit**

## 5. Regras de Negócio
1. **Envio Assíncrono**: A criação de uma `SystemNotification` geralmente dispara eventos para canais em tempo real (Pusher/Echo).
2. **Preferências**: Antes de enviar um email ou SMS, o sistema deve verificar `NotificationSetting` para o usuário/unidade.
3. **Polimorfismo**: `related_entity_type` permite linkar a notificação à origem (clicar na notificação abre o agendamento, por exemplo).

## 6. Integração Orion
```php
Orion::resource('system-notifications', SystemNotificationController::class);
Orion::resource('notification-settings', NotificationSettingController::class);
```
