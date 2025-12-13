<?php

namespace App\Repositories;

use App\Models\CacheLock;
use App\Repositories\Contracts\CacheLockRepositoryInterface;

class CacheLockRepository implements CacheLockRepositoryInterface
{
    public function all()
    {
        return CacheLock::query()->paginate();
    }

    public function find($id): ?CacheLock
    {
        return CacheLock::query()->find($id);
    }

    public function create(array $data): CacheLock
    {
        return CacheLock::create($data);
    }

    public function update($id, array $data): bool
    {
        return CacheLock::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return CacheLock::query()->whereKey($id)->delete() > 0;
    }
}
