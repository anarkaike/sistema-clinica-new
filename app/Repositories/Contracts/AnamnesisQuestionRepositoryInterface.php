<?php

namespace App\Repositories\Contracts;

use App\Models\AnamnesisQuestion;

interface AnamnesisQuestionRepositoryInterface
{
    public function all();

    public function find($id): ?AnamnesisQuestion;

    public function create(array $data): AnamnesisQuestion;

    public function update($id, array $data): bool;

    public function delete($id): bool;
}
