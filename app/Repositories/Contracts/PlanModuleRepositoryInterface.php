<?php

namespace App\Repositories\Contracts;

use App\Models\PlanModule;

interface PlanModuleRepositoryInterface
{
    public function all();

    public function find($id): ?PlanModule;

    public function create(array $data): PlanModule;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
