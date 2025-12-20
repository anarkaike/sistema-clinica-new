<?php

namespace App\Repositories;

use App\Models\Service;
use App\Repositories\Contracts\ServiceRepositoryInterface;

class ServiceRepository implements ServiceRepositoryInterface
{
    public function all()
    {
        return Service::query()->paginate();
    }

    public function find($id): ?Service
    {
        return Service::query()->find($id);
    }

    public function create(array $data): Service
    {
        return Service::create($data);
    }

    public function update($id, array $data): bool
    {
        return Service::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Service::query()->whereKey($id)->delete() > 0;
    }

    public function query(): Builder
    {
        return Service::query();
    }
}
