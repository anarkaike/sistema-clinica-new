<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\ServicePackage;
use App\Models\ServicePackageItem;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ServicePackagePerformanceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_performance_with_many_packages(): void
    {
        $ctx = $this->bootTenant();
        ServicePackage::factory()->count(100)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?business_id='.$ctx['business']->business_id.'&per_page=50');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(1000, $executionTime, 'Index deve responder em menos de 1 segundo');
        $this->assertLessThan(10, count($queries), 'Index não deve fazer mais de 10 queries');
    }

    public function test_show_performance_with_many_items(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);
        ServicePackageItem::factory()->count(50)->create([
            'service_package_id' => $package->service_package_id,
            'service_id' => $service->service_id,
        ]);

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/'.$package->service_package_id);

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(500, $executionTime, 'Show deve responder em menos de 500ms');
        $this->assertLessThan(15, count($queries), 'Show não deve fazer mais de 15 queries (incluindo eager loading)');
    }

    public function test_bulk_create_performance(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        DB::enableQueryLog();
        $startTime = microtime(true);

        for ($i = 0; $i < 20; $i++) {
            ServicePackageItem::factory()->create([
                'service_package_id' => $package->service_package_id,
                'service_id' => $service->service_id,
            ]);
        }

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $this->assertLessThan(2000, $executionTime, 'Criação em lote deve completar em menos de 2 segundos');
    }

    public function test_pagination_performance(): void
    {
        $ctx = $this->bootTenant();
        ServicePackage::factory()->count(200)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?business_id='.$ctx['business']->business_id.'&page=1&per_page=20');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(1000, $executionTime, 'Paginação deve responder em menos de 1 segundo');
        $this->assertLessThan(10, count($queries), 'Paginação não deve fazer mais de 10 queries');
    }

    public function test_eager_loading_prevents_n_plus_one(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $packages = ServicePackage::factory()->count(10)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        foreach ($packages as $package) {
            ServicePackageItem::factory()->count(3)->create([
                'service_package_id' => $package->service_package_id,
                'service_id' => $service->service_id,
            ]);
        }

        DB::enableQueryLog();

        $packagesWithItems = ServicePackage::with('servicePackageItems')
            ->where('business_id', $ctx['business']->business_id)
            ->get();

        foreach ($packagesWithItems as $package) {
            $package->servicePackageItems->count();
        }

        $queries = DB::getQueryLog();
        $this->assertLessThan(5, count($queries), 'Eager loading deve evitar N+1 queries');
    }
}
