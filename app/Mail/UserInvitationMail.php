<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use MailerSend\LaravelDriver\MailerSendTrait;

class UserInvitationMail extends Mailable
{
    use MailerSendTrait, Queueable, SerializesModels;

    public function __construct(
        public string $businessName,
        public string $inviteUrl,
        public ?string $roleName = null
    ) {}

    public function build()
    {
        return $this
            ->subject('Convite para acessar '.$this->businessName)
            ->view('emails.invitation');
    }
}
