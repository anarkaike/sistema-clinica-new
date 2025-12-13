<?php

namespace App\Repositories\Contracts;

use App\Models\ServiceCategory;

interface ServiceCategoryRepositoryInterface
{
    public function all();

    public function find($id): ?ServiceCategory;

    public function create(array $data): ServiceCategory;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
