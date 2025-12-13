<?php

namespace App\Repositories\Contracts;

use App\Models\Lookup;

interface LookupRepositoryInterface
{
    public function all();

    public function find($id): ?Lookup;

    public function create(array $data): Lookup;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
