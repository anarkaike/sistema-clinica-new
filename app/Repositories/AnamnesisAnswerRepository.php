<?php

namespace App\Repositories;

use App\Models\AnamnesisAnswer;
use App\Repositories\Contracts\AnamnesisAnswerRepositoryInterface;

class AnamnesisAnswerRepository implements AnamnesisAnswerRepositoryInterface
{
    public function all()
    {
        return AnamnesisAnswer::query()->paginate();
    }

    public function find($id): ?AnamnesisAnswer
    {
        return AnamnesisAnswer::query()->find($id);
    }

    public function create(array $data): AnamnesisAnswer
    {
        return AnamnesisAnswer::create($data);
    }

    public function update($id, array $data): bool
    {
        return AnamnesisAnswer::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return AnamnesisAnswer::query()->whereKey($id)->delete() > 0;
    }
}
