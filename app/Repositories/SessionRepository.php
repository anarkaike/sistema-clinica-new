<?php

namespace App\Repositories;

use App\Models\Session;
use App\Repositories\Contracts\SessionRepositoryInterface;

class SessionRepository implements SessionRepositoryInterface
{
    public function all()
    {
        return Session::query()->paginate();
    }

    public function find($id): ?Session
    {
        return Session::query()->find($id);
    }

    public function create(array $data): Session
    {
        return Session::create($data);
    }

    public function update($id, array $data): bool
    {
        return Session::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Session::query()->whereKey($id)->delete() > 0;
    }
}
