<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use MailerSend\LaravelDriver\MailerSendTrait;

class PasswordResetMail extends Mailable
{
    use MailerSendTrait, Queueable, SerializesModels;

    public string $userName;

    public string $businessName;

    public string $resetUrl;

    public function __construct(string $userName, string $businessName, string $resetUrl)
    {
        $this->userName = $userName;
        $this->businessName = $businessName;
        $this->resetUrl = $resetUrl;
    }

    public function build()
    {
        return $this
            ->subject(__('passwords.reset_subject'))
            ->view('emails.password_reset');
    }
}
