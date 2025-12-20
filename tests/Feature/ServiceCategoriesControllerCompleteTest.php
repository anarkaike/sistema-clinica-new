<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ServiceCategoriesControllerCompleteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMiddleware(\App\Http\Middleware\EnsureAuthenticated::class);

        $this->mv = \App\Models\MarketVertical::factory()->create();
        $this->plan = \App\Models\Plan::factory()->create();
        $this->business = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);
    }

    public function test_returns_categories_with_services(): void
    {
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria 1',
        ]);

        $category2 = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria 2',
        ]);

        Service::factory()->count(3)->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $category1->service_categorie_id,
        ]);

        Service::factory()->count(2)->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $category2->service_categorie_id,
        ]);

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertCount(2, $categories);
        $this->assertEquals('Categoria 1', $categories[0]['name']);
        $this->assertEquals(3, $categories[0]['count']);
        $this->assertCount(3, $categories[0]['items']);

        $this->assertEquals('Categoria 2', $categories[1]['name']);
        $this->assertEquals(2, $categories[1]['count']);
        $this->assertCount(2, $categories[1]['items']);
    }

    public function test_returns_translated_category_names(): void
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria Base',
        ]);

        DB::table('service_category_translations')->insert([
            'item_id' => $category->service_categorie_id,
            'locale' => 'en',
            'name' => 'Category EN',
        ]);

        app()->setLocale('en');

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertEquals('Category EN', $categories[0]['name']);
    }

    public function test_returns_translated_service_names(): void
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
        ]);

        $service = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'name' => 'Serviço Base',
        ]);

        DB::table('service_translations')->insert([
            'item_id' => $service->service_id,
            'locale' => 'en',
            'name' => 'Service EN',
        ]);

        app()->setLocale('en');

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertEquals('Service EN', $categories[0]['items'][0]['name']);
    }

    public function test_falls_back_to_base_name_when_translation_missing(): void
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria Base',
        ]);

        app()->setLocale('fr');

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertEquals('Categoria Base', $categories[0]['name']);
    }

    public function test_includes_service_price_in_items(): void
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
        ]);

        $service = Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $category->service_categorie_id,
            'price' => 150.50,
        ]);

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertEquals(150.50, $categories[0]['items'][0]['price']);
    }

    public function test_categories_without_services_have_zero_count(): void
    {
        $category = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
        ]);

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertEquals(0, $categories[0]['count']);
        $this->assertEmpty($categories[0]['items']);
    }

    public function test_only_shows_active_status(): void
    {
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'is_active' => true,
        ]);

        $category2 = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'is_active' => false,
        ]);

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $this->assertTrue($categories[0]['active']);
        $this->assertFalse($categories[1]['active']);
    }

    public function test_groups_services_by_category(): void
    {
        $category1 = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria 1',
        ]);

        $category2 = ServiceCategory::factory()->create([
            'business_id' => $this->business->business_id,
            'name' => 'Categoria 2',
        ]);

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $category1->service_categorie_id,
            'name' => 'Serviço 1',
        ]);

        Service::factory()->create([
            'business_id' => $this->business->business_id,
            'service_categorie_id' => $category2->service_categorie_id,
            'name' => 'Serviço 2',
        ]);

        $response = $this->get('/settings/procedimentos');

        $response->assertStatus(200);
        $categories = $response->viewData('categories');

        $category1Data = collect($categories)->firstWhere('name', 'Categoria 1');
        $category2Data = collect($categories)->firstWhere('name', 'Categoria 2');

        $this->assertNotNull($category1Data);
        $this->assertNotNull($category2Data);
        $this->assertTrue(collect($category1Data['items'])->contains('name', 'Serviço 1'));
        $this->assertTrue(collect($category2Data['items'])->contains('name', 'Serviço 2'));
    }
}
