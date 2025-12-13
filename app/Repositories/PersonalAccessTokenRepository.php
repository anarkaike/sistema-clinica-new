<?php

namespace App\Repositories;

use App\Models\PersonalAccessToken;
use App\Repositories\Contracts\PersonalAccessTokenRepositoryInterface;

class PersonalAccessTokenRepository implements PersonalAccessTokenRepositoryInterface
{
    public function all()
    {
        return PersonalAccessToken::query()->paginate();
    }

    public function find($id): ?PersonalAccessToken
    {
        return PersonalAccessToken::query()->find($id);
    }

    public function create(array $data): PersonalAccessToken
    {
        return PersonalAccessToken::create($data);
    }

    public function update($id, array $data): bool
    {
        return PersonalAccessToken::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return PersonalAccessToken::query()->whereKey($id)->delete() > 0;
    }
}
