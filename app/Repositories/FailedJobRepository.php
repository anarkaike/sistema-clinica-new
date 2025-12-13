<?php

namespace App\Repositories;

use App\Models\FailedJob;
use App\Repositories\Contracts\FailedJobRepositoryInterface;

class FailedJobRepository implements FailedJobRepositoryInterface
{
    public function all()
    {
        return FailedJob::query()->paginate();
    }

    public function find($id): ?FailedJob
    {
        return FailedJob::query()->find($id);
    }

    public function create(array $data): FailedJob
    {
        return FailedJob::create($data);
    }

    public function update($id, array $data): bool
    {
        return FailedJob::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return FailedJob::query()->whereKey($id)->delete() > 0;
    }
}
