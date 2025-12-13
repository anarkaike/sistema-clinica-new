<?php

namespace App\Repositories\Contracts;

use App\Models\JobBatch;

interface JobBatchRepositoryInterface
{
    public function all();

    public function find($id): ?JobBatch;

    public function create(array $data): JobBatch;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
