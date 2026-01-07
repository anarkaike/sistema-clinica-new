<?php

return [
    'email' => [
        'from' => [
            'address' => env('NOTIFICATIONS_EMAIL_FROM', env('MAIL_FROM_ADDRESS')),
            'name' => env('NOTIFICATIONS_EMAIL_NAME', env('MAIL_FROM_NAME', 'Sistema Clínica')),
        ],
        'templates' => [
            'appointments.booking-created' => [
                'subject' => 'Novo agendamento confirmado',
                'body' => "Olá :name,\n\n:message\n\nAcesse o Sistema Clínica para mais detalhes.",
            ],
            'appointments.booking-updated' => [
                'subject' => 'Atualização no agendamento',
                'body' => "Olá :name,\n\n:message\n\nAcesse o Sistema Clínica para mais detalhes.",
            ],
            'appointments.booking-cancelled' => [
                'subject' => 'Agendamento cancelado',
                'body' => "Olá :name,\n\n:message\n\nSe precisar remarcar, estamos à disposição.",
            ],
            'system.generic' => [
                'subject' => ':title',
                'body' => "Olá :name,\n\n:message\n\nAcesse o Sistema Clínica para mais detalhes.",
            ],
            'default' => [
                'subject' => ':title',
                'body' => ":message",
            ],
        ],
    ],
    'channels' => [
        'email' => [
            'enabled' => env('NOTIFICATIONS_EMAIL_ENABLED', true),
            'default_flag' => 'email_alerts',
            'category_flags' => [
                'appointments' => 'appointment_reminders',
                'system' => 'email_alerts',
                'marketing' => 'marketing_emails',
            ],
        ],
        'whatsapp' => [
            'enabled' => env('NOTIFICATIONS_WHATSAPP_ENABLED', true),
            'instance' => env('NOTIFICATIONS_WHATSAPP_INSTANCE', env('EVOLUTION_DEFAULT_INSTANCE', 'default')),
            'country_code' => env('NOTIFICATIONS_WHATSAPP_COUNTRY_CODE'),
            'phone_attribute' => env('NOTIFICATIONS_WHATSAPP_PHONE_ATTRIBUTE', 'phone'),
            'default_flag' => 'msg_alerts',
            'category_flags' => [
                'appointments' => 'appointment_reminders',
                'system' => 'msg_alerts',
                'marketing' => 'marketing_emails',
            ],
        ],
        'push' => [
            'enabled' => env('NOTIFICATIONS_PUSH_ENABLED', false),
            'vapid_public_key' => env('NOTIFICATIONS_PUSH_VAPID_PUBLIC_KEY'),
            'vapid_private_key' => env('NOTIFICATIONS_PUSH_VAPID_PRIVATE_KEY'),
            'default_flag' => null,
            'category_flags' => [
                'appointments' => 'appointment_reminders',
                'system' => 'email_alerts',
            ],
        ],
    ],
];
