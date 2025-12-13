<?php

namespace App\Repositories;

use App\Models\ApiKey;
use App\Repositories\Contracts\ApiKeyRepositoryInterface;

class ApiKeyRepository implements ApiKeyRepositoryInterface
{
    public function all()
    {
        return ApiKey::query()->paginate();
    }

    public function find($id): ?ApiKey
    {
        return ApiKey::query()->find($id);
    }

    public function create(array $data): ApiKey
    {
        return ApiKey::create($data);
    }

    public function update($id, array $data): bool
    {
        return ApiKey::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return ApiKey::query()->whereKey($id)->delete() > 0;
    }
}
