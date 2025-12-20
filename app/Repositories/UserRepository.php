<?php

namespace App\Repositories;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;

class UserRepository implements UserRepositoryInterface
{
    public function all()
    {
        return User::query()->paginate();
    }

    public function find($id): ?User
    {
        return User::query()->find($id);
    }

    public function create(array $data): User
    {
        return User::create($data);
    }

    public function update($id, array $data): bool
    {
        return User::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return User::query()->whereKey($id)->delete() > 0;
    }

    public function findByEmail(string $email): ?User
    {
        return User::query()->where('email', $email)->first();
    }

    public function query(): Builder
    {
        return User::query();
    }
}
