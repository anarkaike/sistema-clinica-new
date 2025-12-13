<?php

namespace App\Repositories\Contracts;

use App\Models\AnamnesisAnswer;

interface AnamnesisAnswerRepositoryInterface
{
    public function all();

    public function find($id): ?AnamnesisAnswer;

    public function create(array $data): AnamnesisAnswer;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
