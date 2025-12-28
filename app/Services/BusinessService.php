<?php

namespace App\Services;

use App\Models\Business;
use App\Repositories\Contracts\BusinessRepositoryInterface;
use Illuminate\Support\Arr;

class BusinessService
{
    public function __construct(
        protected BusinessRepositoryInterface $repository
    ) {
    }

    /**
     * Faz merge recursivo de arrays associativos (colors, images, etc)
     */
    public function mergeAssociativeArrays(array $base, array $incoming): array
    {
        foreach ($incoming as $k => $v) {
            if (is_array($v) && isset($base[$k]) && is_array($base[$k])) {
                // Se for array associativo, faz merge recursivo.
                // Se for sequencial (lista), substitui o valor antigo pelo novo.
                if (Arr::isAssoc($v)) {
                    $base[$k] = $this->mergeAssociativeArrays($base[$k], $v);
                } else {
                    $base[$k] = $v;
                }
            } else {
                $base[$k] = $v;
            }
        }

        return $base;
    }

    /**
     * Atualiza business com merge de colors e images
     */
    public function updateWithMerge(Business $business, array $data): Business
    {
        if (isset($data['colors'])) {
            $existing = is_array($business->colors) ? $business->colors : [];
            $incoming = (array) ($data['colors'] ?? []);
            $data['colors'] = $this->mergeAssociativeArrays($existing, $incoming);
        }

        if (isset($data['images'])) {
            $existing = is_array($business->images) ? $business->images : [];
            $incoming = (array) ($data['images'] ?? []);
            $data['images'] = $this->mergeAssociativeArrays($existing, $incoming);
        }

        $this->repository->update($business->business_id, $data);

        return $business->fresh();
    }

    public function findBusiness($id)
    {
        return $this->repository->find($id);
    }

    public function updateBusiness($id, array $data)
    {
        $this->repository->update($id, $data);
        return Business::find($id)->fresh();
    }
}
