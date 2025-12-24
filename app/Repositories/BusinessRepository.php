<?php

namespace App\Repositories;

use App\Models\Business;
use App\Repositories\Contracts\BusinessRepositoryInterface;

class BusinessRepository implements BusinessRepositoryInterface
{
    public function all()
    {
        return Business::query()->paginate();
    }

    public function find($id): ?Business
    {
        // Usa whereKey para garantir que funciona com chave primária customizada
        return Business::query()->whereKey($id)->first();
    }

    public function create(array $data): Business
    {
        return Business::create($data);
    }

    public function update($id, array $data): bool
    {
        return Business::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Business::query()->whereKey($id)->delete() > 0;
    }
}
