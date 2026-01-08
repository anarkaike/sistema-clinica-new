<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ServiceCategoryPerformanceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        ServiceCategory::query()->delete();
        $mv = MarketVertical::factory()->create([
            'key' => 'test-'.time().'-'.uniqid(),
        ]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_performance_with_many_categories(): void
    {
        $ctx = $this->bootTenant();

        // Criar MarketVertical único para evitar conflitos
        $mv = MarketVertical::factory()->create([
            'key' => 'test-perf-'.time().'-'.uniqid(),
        ]);

        ServiceCategory::factory()->count(100)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'market_vertical_id' => $mv->market_vertical_id,
        ]);

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories?per_page=50');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(2000, $executionTime, 'Index deve responder em menos de 2 segundos');
        // Orion pode fazer queries extras para autorização, filtros, etc.
        // Verificamos que não há N+1 queries (deveria ser ~5-10 queries base + queries de paginação)
        $this->assertLessThan(50, count($queries), 'Index não deve fazer mais de 50 queries (incluindo queries do Orion)');
    }

    public function test_show_performance_with_many_services(): void
    {
        $ctx = $this->bootTenant();
        $category = ServiceCategory::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        Service::factory()->count(50)->create([
            'business_id' => $ctx['business']->business_id,
            'service_categorie_id' => $category->service_categorie_id,
        ]);

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories/'.$category->service_categorie_id);

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(500, $executionTime, 'Show deve responder em menos de 500ms');
        $this->assertLessThan(15, count($queries), 'Show não deve fazer mais de 15 queries (incluindo eager loading)');
    }

    public function test_pagination_performance(): void
    {
        $ctx = $this->bootTenant();

        // Criar MarketVertical único para evitar conflitos
        $mv = MarketVertical::factory()->create([
            'key' => 'test-pag-'.time().'-'.uniqid(),
        ]);

        // Criar categorias diretamente sem usar factory que cria business/business_unit
        // Usar createMany para melhor performance
        $categories = [];
        for ($i = 0; $i < 200; $i++) {
            $categories[] = [
                'business_id' => $ctx['business']->business_id,
                'business_unit_id' => $ctx['businessUnit']->business_unit_id,
                'market_vertical_id' => $mv->market_vertical_id,
                'name' => 'Categoria '.$i,
                'is_active' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }
        ServiceCategory::insert($categories);

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->actingAs($ctx['user'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-categories?page=1&per_page=20');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(2000, $executionTime, 'Paginação deve responder em menos de 2 segundos');
        // Orion pode fazer queries extras para autorização, filtros, etc.
        $this->assertLessThan(60, count($queries), 'Paginação não deve fazer mais de 60 queries (incluindo queries do Orion)');
    }

    public function test_eager_loading_prevents_n_plus_one(): void
    {
        $ctx = $this->bootTenant();
        $categories = ServiceCategory::factory()->count(10)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        foreach ($categories as $category) {
            Service::factory()->count(3)->create([
                'business_id' => $ctx['business']->business_id,
                'service_categorie_id' => $category->service_categorie_id,
            ]);
        }

        DB::enableQueryLog();

        $categoriesWithServices = ServiceCategory::with('services')
            ->where('business_id', $ctx['business']->business_id)
            ->get();

        foreach ($categoriesWithServices as $category) {
            $category->services->count();
        }

        $queries = DB::getQueryLog();
        $this->assertLessThan(5, count($queries), 'Eager loading deve evitar N+1 queries');
    }

    public function test_get_categories_with_services_performance(): void
    {
        $ctx = $this->bootTenant();
        $categories = ServiceCategory::factory()->count(20)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        foreach ($categories as $category) {
            Service::factory()->count(10)->create([
                'business_id' => $ctx['business']->business_id,
                'service_categorie_id' => $category->service_categorie_id,
            ]);
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $service = app(\App\Services\ServiceCategoryService::class);
        $result = $service->getCategoriesWithServices();

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $this->assertCount(20, $result);
        $this->assertLessThan(2000, $executionTime, 'getCategoriesWithServices deve completar em menos de 2 segundos');
        $this->assertLessThan(5, count($queries), 'getCategoriesWithServices não deve fazer mais de 5 queries (2 queries principais)');
    }
}
