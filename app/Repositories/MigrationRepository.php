<?php

namespace App\Repositories;

use App\Models\Migration;
use App\Repositories\Contracts\MigrationRepositoryInterface;

class MigrationRepository implements MigrationRepositoryInterface
{
    public function all()
    {
        return Migration::query()->paginate();
    }

    public function find($id): ?Migration
    {
        return Migration::query()->find($id);
    }

    public function create(array $data): Migration
    {
        return Migration::create($data);
    }

    public function update($id, array $data): bool
    {
        return Migration::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Migration::query()->whereKey($id)->delete() > 0;
    }
}
