<?php

namespace App\Repositories\Contracts;

use App\Models\Business;

interface BusinessRepositoryInterface
{
    public function all();

    public function find($id): ?Business;

    public function create(array $data): Business;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
