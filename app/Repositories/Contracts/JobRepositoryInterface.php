<?php

namespace App\Repositories\Contracts;

use App\Models\Job;

interface JobRepositoryInterface
{
    public function all();

    public function find($id): ?Job;

    public function create(array $data): Job;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
