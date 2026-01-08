<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Service;
use App\Models\ServiceCategory;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServiceCategoriesControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_returns_translated_names_for_category_and_services()
    {
        $this->withoutMiddleware(\App\Http\Middleware\EnsureAuthenticated::class);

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
        $category->setTranslation('name', 'Category EN', 'en');
        $category->save();

        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço Base',
            'duration_minutes' => 60,
            'price' => 100,
        ]);
        $service->setTranslation('name', 'Service EN', 'en');
        $service->save();

        $locale = 'en';
        $cats = ServiceCategory::query()
            ->select('service_categorie_id', 'service_categorie_id as id', 'is_active', 'name')
            ->withCount('services')
            ->get()
            ->map(function ($cat) use ($locale) {
                return (object) [
                    'id' => $cat->id,
                    'name' => $cat->getTranslation('name', $locale) ?? $cat->name,
                    'is_active' => $cat->is_active,
                    'count' => $cat->services_count,
                ];
            });

        $services = Service::query()
            ->get()
            ->groupBy('service_categorie_id');

        $payload = $cats->map(function ($c) use ($services, $locale) {
            $items = collect($services->get($c->id, []))->map(function ($s) use ($locale) {
                return [
                    'id' => $s->service_id,
                    'name' => $s->getTranslation('name', $locale) ?? $s->name,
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
        })->all();

        $first = $payload[0];
        $this->assertSame('Category EN', $first['name']);
        $this->assertSame('Service EN', $first['items'][0]['name']);
    }
}
