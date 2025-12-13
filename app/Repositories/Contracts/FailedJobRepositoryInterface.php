<?php

namespace App\Repositories\Contracts;

use App\Models\FailedJob;

interface FailedJobRepositoryInterface
{
    public function all();

    public function find($id): ?FailedJob;

    public function create(array $data): FailedJob;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
