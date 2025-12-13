<?php

namespace App\Repositories\Contracts;

use App\Models\Cache;

interface CacheRepositoryInterface
{
    public function all();

    public function find($id): ?Cache;

    public function create(array $data): Cache;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
