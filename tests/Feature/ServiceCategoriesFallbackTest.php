<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Service;
use App\Models\ServiceCategory;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ServiceCategoriesFallbackTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_uses_fallback_locale_when_current_missing()
    {
        config(['app.fallback_locale' => 'pt_BR']);

        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $category = ServiceCategory::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'market_vertical_id' => $business->market_vertical_id,
            'name' => 'Categoria Base',
            'is_active' => true,
        ]);
        $category->setTranslation('name', 'Categoria PT', 'pt_BR');
        $category->save();

        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço Base',
            'duration_minutes' => 30,
            'price' => 50,
        ]);
        $service->setTranslation('name', 'Serviço PT', 'pt_BR');
        $service->save();

        $locale = 'en';
        $cats = DB::table('service_categories as sc')
            ->leftJoin('service_category_translations as sct', function ($join) use ($locale) {
                $join->on('sct.item_id', '=', 'sc.service_categorie_id')
                    ->where('sct.locale', '=', $locale);
            })
            ->leftJoin('service_category_translations as sct_fb', function ($join) {
                $join->on('sct_fb.item_id', '=', 'sc.service_categorie_id')
                    ->where('sct_fb.locale', '=', config('app.fallback_locale'));
            })
            ->leftJoin('services as s', 's.service_categorie_id', '=', 'sc.service_categorie_id')
            ->select('sc.service_categorie_id as id', DB::raw('COALESCE(sct.name, sct_fb.name, sc.name) as name'), 'sc.is_active', DB::raw('COUNT(s.service_id) as count'))
            ->groupBy('sc.service_categorie_id', 'sct.name', 'sct_fb.name', 'sc.name', 'sc.is_active')
            ->get();

        $services = DB::table('services as sv')
            ->leftJoin('service_translations as svt', function ($join) use ($locale) {
                $join->on('svt.item_id', '=', 'sv.service_id')
                    ->where('svt.locale', '=', $locale);
            })
            ->leftJoin('service_translations as svt_fb', function ($join) {
                $join->on('svt_fb.item_id', '=', 'sv.service_id')
                    ->where('svt_fb.locale', '=', config('app.fallback_locale'));
            })
            ->select('sv.service_categorie_id as category_id', 'sv.service_id as id', DB::raw('COALESCE(svt.name, svt_fb.name, sv.name) as name'), DB::raw('COALESCE(sv.price,0) as price'))
            ->get()
            ->groupBy('category_id');

        $payload = $cats->map(function ($c) use ($services) {
            $items = collect($services->get($c->id, []))->map(function ($s) {
                return ['id' => $s->id, 'name' => $s->name, 'price' => (float) $s->price];
            });

            return ['id' => $c->id, 'name' => $c->name, 'items' => $items];
        })->all();

        $this->assertSame('Categoria PT', $payload[0]['name']);
        $this->assertSame('Serviço PT', $payload[0]['items'][0]['name']);
    }
}
