<?php

namespace App\Application\Finance\Commands;

use App\Application\Finance\Data\RegisterSaleData;

class RegisterSaleCommand
{
    public function __construct(
        public readonly RegisterSaleData $data
    ) {
    }

    public static function fromArray(array $payload): self
    {
        return new self(RegisterSaleData::fromArray($payload));
    }
}
