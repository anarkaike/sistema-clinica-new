<?php

namespace App\Services;

use App\Models\ServiceCategory;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use Illuminate\Support\Facades\App;
use App\Models\Service;
use App\Models\ServiceCategory;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class ServiceCategoryService
{

    public function __construct(
        protected ServiceCategoryRepositoryInterface $repository
    ) {
    }

    /**
     * Cria ServiceCategory com tradução
     */
    public function createWithTranslation(array $data): ServiceCategory
    {
        $locale = App::getLocale();
        $name = $data['name'] ?? null;
        unset($data['name']);

        $model = $this->repository->create($data);

        // Salvar name na tabela principal e nas traduções
        if ($name !== null) {
            DB::table('service_categories')
                ->where('service_categorie_id', $model->service_categorie_id)
                ->update(['name' => $name]);
            $model->refresh();
            $model->setTranslation('name', $name, $locale);
            $model->save();
        }

        return $model;
    }

    /**
     * Atualiza ServiceCategory com tradução
     */
    public function updateWithTranslation(ServiceCategory $model, array $data): ServiceCategory
    {
        $locale = App::getLocale();
        $name = $data['name'] ?? null;
        unset($data['name']);

        $this->repository->update($model->service_categorie_id, $data);
        $model->refresh();

        // Salvar name na tabela principal e nas traduções
        if ($name !== null) {
            DB::table('service_categories')
                ->where('service_categorie_id', $model->service_categorie_id)
                ->update(['name' => $name]);
            $model->refresh();
            $model->setTranslation('name', $name, $locale);
            $model->save();
        }

        return $model->fresh();

    /**
     * Retorna categorias com seus serviços, incluindo traduções e contagens
     */
    public function getCategoriesWithServices(?string $locale = null): Collection
    {
        $locale = $locale ?? app()->getLocale();
        $fallback = config('app.fallback_locale');

        $cats = DB::table('service_categories as sc')
            ->leftJoin('service_category_translations as sct', function ($join) use ($locale) {
                $join->on('sct.item_id', '=', 'sc.service_categorie_id')
                    ->where('sct.locale', '=', $locale);
            })
            ->leftJoin('service_category_translations as sct_fb', function ($join) use ($fallback) {
                $join->on('sct_fb.item_id', '=', 'sc.service_categorie_id')
                    ->where('sct_fb.locale', '=', $fallback);
            })
            ->leftJoin('services as s', 's.service_categorie_id', '=', 'sc.service_categorie_id')
            ->select(
                'sc.service_categorie_id as id',
                DB::raw('COALESCE(sct.name, sct_fb.name, sc.name) as name'),
                'sc.is_active',
                DB::raw('COUNT(s.service_id) as count')
            )
            ->groupBy('sc.service_categorie_id', 'sct.name', 'sct_fb.name', 'sc.name', 'sc.is_active')
            ->get();

        $services = DB::table('services as sv')
            ->leftJoin('service_translations as svt', function ($join) use ($locale) {
                $join->on('svt.item_id', '=', 'sv.service_id')
                    ->where('svt.locale', '=', $locale);
            })
            ->leftJoin('service_translations as svt_fb', function ($join) use ($fallback) {
                $join->on('svt_fb.item_id', '=', 'sv.service_id')
                    ->where('svt_fb.locale', '=', $fallback);
            })
            ->select(
                'sv.service_categorie_id as category_id',
                'sv.service_id as id',
                DB::raw('COALESCE(svt.name, svt_fb.name, sv.name) as name'),
                DB::raw('COALESCE(sv.price,0) as price')
            )
            ->get()
            ->groupBy('category_id');

        return $cats->map(function ($c) use ($services) {
            $items = collect($services->get($c->id, []))->map(function ($s) {
                return [
                    'id' => $s->id,
                    'name' => $s->name,
                    'price' => (float) $s->price,
                ];
            });

            return [
                'id' => $c->id,
                'name' => $c->name,
                'active' => (bool) $c->is_active,
                'count' => (int) $c->count,
                'items' => $items,
            ];
        });
    }
}
