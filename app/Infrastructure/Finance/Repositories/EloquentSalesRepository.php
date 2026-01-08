<?php

namespace App\Infrastructure\Finance\Repositories;

use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\Entities\SaleAggregate;

class EloquentSalesRepository implements SalesRepository
{
    public function registerSale(SaleAggregate $aggregate): void
    {
        // TODO: persist sale aggregate using Eloquent models.
    }

    public function findByExternalId(string $externalId): ?SaleAggregate
    {
        // TODO: query database and assemble SaleAggregate.
        return null;
    }
}
