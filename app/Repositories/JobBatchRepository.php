<?php

namespace App\Repositories;

use App\Models\JobBatch;
use App\Repositories\Contracts\JobBatchRepositoryInterface;

class JobBatchRepository implements JobBatchRepositoryInterface
{
    public function all()
    {
        return JobBatch::query()->paginate();
    }

    public function find($id): ?JobBatch
    {
        return JobBatch::query()->find($id);
    }

    public function create(array $data): JobBatch
    {
        return JobBatch::create($data);
    }

    public function update($id, array $data): bool
    {
        return JobBatch::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return JobBatch::query()->whereKey($id)->delete() > 0;
    }
}
