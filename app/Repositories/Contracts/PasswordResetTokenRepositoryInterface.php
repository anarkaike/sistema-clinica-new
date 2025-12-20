<?php

namespace App\Repositories\Contracts;

use App\Models\PasswordResetToken;

interface PasswordResetTokenRepositoryInterface
{
    public function all();

    public function find($id): ?PasswordResetToken;

    public function create(array $data): PasswordResetToken;

    public function update($id, array $data): bool;

    public function delete($id): bool;

    public function findByEmail(string $email): ?PasswordResetToken;

    public function updateOrCreate(array $attributes, array $values): PasswordResetToken;

    public function deleteByEmail(string $email): bool;
}
