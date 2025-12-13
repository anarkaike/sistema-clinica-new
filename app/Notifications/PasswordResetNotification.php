<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class PasswordResetNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public string $userName;

    public string $businessName;

    public string $resetUrl;

    public function __construct(string $userName, string $businessName, string $resetUrl)
    {
        $this->userName = $userName;
        $this->businessName = $businessName;
        $this->resetUrl = $resetUrl;
    }

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject(__('passwords.reset_subject'))
            ->view('emails.password_reset', [
                'userName' => $this->userName,
                'businessName' => $this->businessName,
                'resetUrl' => $this->resetUrl,
            ]);
    }
}
