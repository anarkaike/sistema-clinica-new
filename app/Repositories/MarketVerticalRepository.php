<?php

namespace App\Repositories;

use App\Models\MarketVertical;
use App\Repositories\Contracts\MarketVerticalRepositoryInterface;

class MarketVerticalRepository implements MarketVerticalRepositoryInterface
{
    public function all()
    {
        return MarketVertical::query()->paginate();
    }

    public function find($id): ?MarketVertical
    {
        return MarketVertical::query()->find($id);
    }

    public function create(array $data): MarketVertical
    {
        return MarketVertical::create($data);
    }

    public function update($id, array $data): bool
    {
        return MarketVertical::query()->whereKey($id)->update($data) > 0;
    }

    public function delete($id): bool
    {
        return MarketVertical::query()->whereKey($id)->delete() > 0;
    }
}
