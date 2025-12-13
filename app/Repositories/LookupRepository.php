<?php

namespace App\Repositories;

use App\Models\Lookup;
use App\Repositories\Contracts\LookupRepositoryInterface;

class LookupRepository implements LookupRepositoryInterface
{
    public function all()
    {
        return Lookup::query()->paginate();
    }

    public function find($id): ?Lookup
    {
        return Lookup::query()->find($id);
    }

    public function create(array $data): Lookup
    {
        return Lookup::create($data);
    }

    public function update($id, array $data): bool
    {
        return Lookup::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Lookup::query()->whereKey($id)->delete() > 0;
    }
}
