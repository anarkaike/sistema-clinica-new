<?php

namespace App\Domain\Integrations\Mail;

use App\Domain\Integrations\Mail\ValueObjects\SendEmailData;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailResponse;

interface MailerProviderContract
{
    public function sendEmail(SendEmailData $payload): SendEmailResponse;
}
