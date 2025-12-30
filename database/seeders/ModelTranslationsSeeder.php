<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\DB;

class ModelTranslationsSeeder extends Seeder
{
    public function run(): void
    {
        if (App::environment('testing')) {
            return;
        }

        $this->seedCategories();
        $this->seedServices();
        $this->seedPlans();
        $this->seedMarketVerticals();
    }

    private function upsert(string $table, int $itemId, string $locale, array $cols): void
    {
        DB::table($table)->updateOrInsert([
            'item_id'   => $itemId,
            'locale'    => $locale,
        ], $cols);
    }

    private function seedCategories(): void
    {
        $rows = DB::table('service_categories')->select('service_categorie_id as id', 'name')->get();
        foreach ($rows as $r) {
            $this->upsert('service_category_translations', (int) $r->id, 'pt_BR',   ['name' => $r->name]);
            $this->upsert('service_category_translations', (int) $r->id, 'en',      ['name' => $r->name]);
        }
    }

    private function seedServices(): void
    {
        $rows = DB::table('services')->select('service_id as id', 'name', 'description')->get();
        foreach ($rows as $r) {
            $this->upsert('service_translations', (int) $r->id, 'pt_BR',   ['name' => $r->name, 'description' => $r->description]);
            $this->upsert('service_translations', (int) $r->id, 'en',      ['name' => $r->name, 'description' => $r->description]);
        }
    }

    private function seedPlans(): void
    {
        $rows = DB::table('plans')->select('plan_id as id', 'name', 'description')->get();
        foreach ($rows as $r) {
            $this->upsert('plan_translations', (int) $r->id, 'pt_BR',   ['name' => $r->name, 'description' => $r->description]);
            $this->upsert('plan_translations', (int) $r->id, 'en',      ['name' => $r->name, 'description' => $r->description]);
        }
    }

    private function seedMarketVerticals(): void
    {
        $rows = DB::table('market_verticals')->select('market_vertical_id as id', 'name')->get();
        foreach ($rows as $r) {
            $this->upsert('market_vertical_translations', (int) $r->id, 'pt_BR',   ['name' => $r->name]);
            $this->upsert('market_vertical_translations', (int) $r->id, 'en',      ['name' => $r->name]);
        }
    }
}
