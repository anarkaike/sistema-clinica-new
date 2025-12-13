<?php

namespace App\Repositories\Contracts;

use App\Models\UserProfessional;

interface UserProfessionalRepositoryInterface
{
    public function all();

    public function find($id): ?UserProfessional;

    public function create(array $data): UserProfessional;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
