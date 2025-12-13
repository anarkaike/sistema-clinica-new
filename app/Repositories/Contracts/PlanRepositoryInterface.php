<?php

namespace App\Repositories\Contracts;

use App\Models\Plan;

interface PlanRepositoryInterface
{
    public function all();

    public function find($id): ?Plan;

    public function create(array $data): Plan;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
