<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\ServicePackage;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicePackageAuthorizationTest extends TestCase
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

    public function test_index_requires_authentication(): void
    {
        $ctx = $this->bootTenant();

        $response = $this->getJson('/api/v1/service-packages?business_id='.$ctx['business']->business_id);

        $response->assertStatus(401);
    }

    public function test_index_filters_by_business_id_correctly(): void
    {
        $ctx = $this->bootTenant();
        $package1 = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Business 1',
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'name' => 'Pacote Business 2',
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages?business_id='.$ctx['business']->business_id);

        $response->assertStatus(200);
        $data = $response->json('data');
        $ids = collect($data)->pluck('id')->all();
        $this->assertContains($package1->service_package_id, $ids);
        $this->assertNotContains($package2->service_package_id, $ids);
    }

    public function test_show_requires_authentication(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this->getJson('/api/v1/service-packages/'.$package->service_package_id);

        $response->assertStatus(401);
    }

    public function test_show_prevents_access_to_other_business_package(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/service-packages/'.$package2->service_package_id);

        $response->assertStatus(404);
    }

    public function test_store_requires_authentication(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Teste',
            'total_price' => 500.00,
            'discount_amount' => 50.00,
            'is_active' => true,
        ];

        $response = $this->postJson('/api/v1/service-packages', $payload);

        $response->assertStatus(401);
    }

    public function test_update_requires_authentication(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Atualizado',
            'total_price' => 600.00,
            'discount_amount' => 60.00,
            'is_active' => false,
        ];

        $response = $this->putJson('/api/v1/service-packages/'.$package->service_package_id, $payload);

        $response->assertStatus(401);
    }

    public function test_update_prevents_modifying_other_business_package(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'name' => 'Pacote Atualizado',
            'total_price' => 600.00,
            'discount_amount' => 60.00,
            'is_active' => false,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/service-packages/'.$package2->service_package_id, $payload);

        $response->assertStatus(404);
    }

    public function test_delete_requires_authentication(): void
    {
        $ctx = $this->bootTenant();
        $package = ServicePackage::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $response = $this->deleteJson('/api/v1/service-packages/'.$package->service_package_id);

        $response->assertStatus(401);
    }

    public function test_delete_prevents_deleting_other_business_package(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $package2 = ServicePackage::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
        ]);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/service-packages/'.$package2->service_package_id);

        $response->assertStatus(404);
    }
}

