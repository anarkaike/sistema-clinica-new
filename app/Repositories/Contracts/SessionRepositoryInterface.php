<?php

namespace App\Repositories\Contracts;

use App\Models\Session;

interface SessionRepositoryInterface
{
    public function all();

    public function find($id): ?Session;

    public function create(array $data): Session;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
