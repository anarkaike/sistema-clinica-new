<?php

namespace App\Services\Integrations\MercadoPago\Exceptions;

use Exception;
use Throwable;

class MercadoPagoException extends Exception
{
    protected ?array $apiResponse = null;

    public function __construct(string $message = '', int $code = 0, ?Throwable $previous = null, ?array $apiResponse = null)
    {
        parent::__construct($message, $code, $previous);
        $this->apiResponse = $apiResponse;
    }

    public function getApiResponse(): ?array
    {
        return $this->apiResponse;
    }
}
