<?php

namespace App\Repositories;

use App\Models\Job;
use App\Repositories\Contracts\JobRepositoryInterface;

class JobRepository implements JobRepositoryInterface
{
    public function all()
    {
        return Job::query()->paginate();
    }

    public function find($id): ?Job
    {
        return Job::query()->find($id);
    }

    public function create(array $data): Job
    {
        return Job::create($data);
    }

    public function update($id, array $data): bool
    {
        return Job::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return Job::query()->whereKey($id)->delete() > 0;
    }
}
