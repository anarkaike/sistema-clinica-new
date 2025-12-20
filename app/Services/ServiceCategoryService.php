<?php

namespace App\Services;

use App\Models\ServiceCategory;
use App\Repositories\Contracts\ServiceCategoryRepositoryInterface;
use Illuminate\Support\Facades\App;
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
    }
}
