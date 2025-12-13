<?php

namespace App\Repositories\Contracts;

use App\Models\Migration;

interface MigrationRepositoryInterface
{
    public function all();

    public function find($id): ?Migration;

    public function create(array $data): Migration;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
