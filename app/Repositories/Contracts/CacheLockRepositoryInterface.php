<?php

namespace App\Repositories\Contracts;

use App\Models\CacheLock;

interface CacheLockRepositoryInterface
{
    public function all();

    public function find($id): ?CacheLock;

    public function create(array $data): CacheLock;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
