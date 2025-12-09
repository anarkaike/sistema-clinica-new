<?php

namespace App\Support;

use Illuminate\Http\Request;
use Spatie\WebhookClient\SignatureValidator\SignatureValidator;

class EvolutionWebhookSignatureValidator implements SignatureValidator
{
    public function isValid(Request $request, array $config): bool
    {
        $secret = (string)($config['signing_secret'] ?? '');
        $header = (string)($config['signature_header_name'] ?? '');
        if ($secret === '') {
            return true;
        }
        return $request->header($header) === $secret;
    }
}

