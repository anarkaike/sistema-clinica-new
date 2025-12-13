<?php

namespace App\Repositories\Contracts;

use App\Models\ApiKey;

interface ApiKeyRepositoryInterface
{
    public function all();

    public function find($id): ?ApiKey;

    public function create(array $data): ApiKey;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
