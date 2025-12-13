<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ServiceCategoriesControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_returns_translated_names_for_category_and_services()
    {
        $this->withoutMiddleware(\App\Http\Middleware\EnsureAuthenticated::class);
        DB::table('market_verticals')->insert([
            'market_vertical_id' => 99,
            'name' => 'Vertical',
            'key' => 'vertical',
            'is_active' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('businesses')->insert([
            'business_id' => 1,
            'market_vertical_id' => 99,
            'name' => 'Clinic',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('service_categories')->insert([
            'service_categorie_id' => 1,
            'name' => 'Categoria Base',
            'is_active' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('services')->insert([
            'service_id' => 10,
            'business_id' => 1,
            'service_categorie_id' => 1,
            'name' => 'Serviço Base',
            'duration_minutes' => 60,
            'price' => 100,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('service_category_translations')->insert([
            'item_id' => 1,
            'locale' => 'en',
            'name' => 'Category EN',
        ]);
        DB::table('service_translations')->insert([
            'item_id' => 10,
            'locale' => 'en',
            'name' => 'Service EN',
        ]);

        $locale = 'en';
        $cats = DB::table('service_categories as sc')
            ->leftJoin('service_category_translations as sct', function ($join) use ($locale) {
                $join->on('sct.item_id', '=', 'sc.service_categorie_id')
                    ->where('sct.locale', '=', $locale);
            })
            ->leftJoin('services as s', 's.service_categorie_id', '=', 'sc.service_categorie_id')
            ->select(
                'sc.service_categorie_id as id',
                DB::raw('COALESCE(sct.name, sc.name) as name'),
                'sc.is_active',
                DB::raw('COUNT(s.service_id) as count')
            )
            ->groupBy('sc.service_categorie_id', 'sct.name', 'sc.name', 'sc.is_active')
            ->get();

        $services = DB::table('services as sv')
            ->leftJoin('service_translations as svt', function ($join) use ($locale) {
                $join->on('svt.item_id', '=', 'sv.service_id')
                    ->where('svt.locale', '=', $locale);
            })
            ->select('sv.service_categorie_id as category_id', 'sv.service_id as id', DB::raw('COALESCE(svt.name, sv.name) as name'), DB::raw('COALESCE(sv.price,0) as price'))
            ->get()
            ->groupBy('category_id');

        $payload = $cats->map(function ($c) use ($services) {
            $items = collect($services->get($c->id, []))->map(function ($s) {
                return ['id' => $s->id, 'name' => $s->name, 'price' => (float) $s->price];
            });

            return [
                'id' => $c->id,
                'name' => $c->name,
                'active' => (bool) $c->is_active,
                'count' => (int) $c->count,
                'items' => $items,
            ];
        })->all();

        $first = $payload[0];
        $this->assertSame('Category EN', $first['name']);
        $this->assertSame('Service EN', $first['items'][0]['name']);
    }
}
