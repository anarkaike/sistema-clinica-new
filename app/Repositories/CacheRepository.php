<?php

namespace App\Repositories;

use App\Models\Cache;
use App\Repositories\Contracts\CacheRepositoryInterface;

class CacheRepository implements CacheRepositoryInterface
{
    public function all()
    {
        return Cache::query()->paginate();
    }

    public function find($id): ?Cache
    {
        return Cache::query()->find($id);
    }

    public function create(array $data): Cache
    {
        return Cache::create($data);
    }

    public function update($id, array $data): bool
    {
        return Cache::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Cache::query()->whereKey($id)->delete() > 0;
    }
}
