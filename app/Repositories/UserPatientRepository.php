<?php

namespace App\Repositories;

use App\Models\UserPatient;
use App\Repositories\Contracts\UserPatientRepositoryInterface;

class UserPatientRepository implements UserPatientRepositoryInterface
{
    public function all()
    {
        return UserPatient::query()->paginate();
    }

    public function find($id): ?UserPatient
    {
        return UserPatient::query()->find($id);
    }

    public function create(array $data): UserPatient
    {
        return UserPatient::create($data);
    }

    public function update($id, array $data): bool
    {
        return UserPatient::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return UserPatient::query()->whereKey($id)->delete() > 0;
    }

    public function query(): \Illuminate\Database\Eloquent\Builder
    {
        return UserPatient::query();
    }
}
