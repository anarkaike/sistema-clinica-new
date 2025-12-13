<?php

namespace App\Repositories;

use App\Models\UserProfessional;
use App\Repositories\Contracts\UserProfessionalRepositoryInterface;

class UserProfessionalRepository implements UserProfessionalRepositoryInterface
{
    public function all()
    {
        return UserProfessional::query()->paginate();
    }

    public function find($id): ?UserProfessional
    {
        return UserProfessional::query()->find($id);
    }

    public function create(array $data): UserProfessional
    {
        return UserProfessional::create($data);
    }

    public function update($id, array $data): bool
    {
        return UserProfessional::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return UserProfessional::query()->whereKey($id)->delete() > 0;
    }
}
