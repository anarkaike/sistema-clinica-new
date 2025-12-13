<?php

namespace App\Repositories;

use App\Models\AnamnesisQuestion;
use App\Repositories\Contracts\AnamnesisQuestionRepositoryInterface;

class AnamnesisQuestionRepository implements AnamnesisQuestionRepositoryInterface
{
    public function all()
    {
        return AnamnesisQuestion::query()->paginate();
    }

    public function find($id): ?AnamnesisQuestion
    {
        return AnamnesisQuestion::query()->find($id);
    }

    public function create(array $data): AnamnesisQuestion
    {
        return AnamnesisQuestion::create($data);
    }

    public function update($id, array $data): bool
    {
        return AnamnesisQuestion::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return AnamnesisQuestion::query()->whereKey($id)->delete() > 0;
    }
}
