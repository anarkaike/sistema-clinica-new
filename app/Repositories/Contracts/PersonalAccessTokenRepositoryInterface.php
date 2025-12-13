<?php

namespace App\Repositories\Contracts;

use App\Models\PersonalAccessToken;

interface PersonalAccessTokenRepositoryInterface
{
    public function all();

    public function find($id): ?PersonalAccessToken;

    public function create(array $data): PersonalAccessToken;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
