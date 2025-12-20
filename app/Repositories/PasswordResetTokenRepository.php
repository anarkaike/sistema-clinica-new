<?php

namespace App\Repositories;

use App\Models\PasswordResetToken;
use App\Repositories\Contracts\PasswordResetTokenRepositoryInterface;

class PasswordResetTokenRepository implements PasswordResetTokenRepositoryInterface
{
    public function all()
    {
        return PasswordResetToken::query()->paginate();
    }

    public function find($id): ?PasswordResetToken
    {
        return PasswordResetToken::query()->find($id);
    }

    public function create(array $data): PasswordResetToken
    {
        return PasswordResetToken::create($data);
    }

    public function update($id, array $data): bool
    {
        return PasswordResetToken::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return PasswordResetToken::query()->whereKey($id)->delete() > 0;
    }

    public function findByEmail(string $email): ?PasswordResetToken
    {
        return PasswordResetToken::query()->whereKey($email)->first();
    }

    public function updateOrCreate(array $attributes, array $values): PasswordResetToken
    {
        return PasswordResetToken::query()->updateOrCreate($attributes, $values);
    }

    public function deleteByEmail(string $email): bool
    {
        return PasswordResetToken::query()->whereKey($email)->delete() > 0;
    }
}
