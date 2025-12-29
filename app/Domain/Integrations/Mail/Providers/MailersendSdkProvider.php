<?php

namespace App\Domain\Integrations\Mail\Providers;

use App\Domain\Integrations\Mail\MailerProviderContract;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailData;
use App\Domain\Integrations\Mail\ValueObjects\SendEmailResponse;
use Illuminate\Support\Facades\Log;

class MailersendSdkProvider implements MailerProviderContract
{
    public function sendEmail(SendEmailData $payload): SendEmailResponse
    {
        Log::warning('MailersendSdkProvider invoked but SDK is not installed/compatible with PHP 8.5 yet.');

        return new SendEmailResponse(
            successful: false,
            error: 'Mailersend SDK indisponível nesta versão. Utilize MAIL_PROVIDER_DRIVER=mailersend_http.',
        );
    }
}
