<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SaleItemControllerTest extends TestCase
{
    use RefreshDatabase;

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

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $item1 = SaleItem::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $userPatient2 = UserPatient::factory()->create();
        $service2 = Service::factory()->create(['business_id' => $business2->business_id]);
        $sale2 = Sale::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_patient_id' => $userPatient2->user_patient_id,
        ]);
        $item2 = SaleItem::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'sale_id' => $sale2->sale_id,
            'service_id' => $service2->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/sale-items?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_sale_item(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'unit_price' => 50.00,
            'total_price' => 100.00,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/sale-items', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('sale_items', [
            'business_id' => $ctx['business']->business_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'total_price' => 100.00,
        ]);
    }

    public function test_update_modifies_sale_item(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $item = SaleItem::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 1,
        ]);
        $item = $item->fresh();

        // Debug: verificar se o modelo foi criado corretamente
        $this->assertNotNull($item->business_id, 'SaleItem deve ter business_id');
        $this->assertEquals($ctx['business']->business_id, $item->business_id, 'SaleItem deve ter o business_id correto');

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 3,
            'unit_price' => 60.00,
            'total_price' => 180.00,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/sale-items/'.$item->sale_item_id, $payload);

        // Debug: verificar resposta
        if ($res->status() !== 200) {
            $this->fail('Expected 200 but got '.$res->status().'. Response: '.$res->getContent());
        }

        $res->assertStatus(200);
        $this->assertDatabaseHas('sale_items', [
            'sale_item_id' => $item->sale_item_id,
            'quantity' => 3,
            'total_price' => 180.00,
        ]);
    }

    public function test_delete_removes_sale_item(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $item = SaleItem::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/sale-items/'.$item->sale_item_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('sale_items', [
            'sale_item_id' => $item->sale_item_id,
        ]);
    }

    public function test_show_returns_sale_item(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $item = SaleItem::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
        ]);
        $item = $item->fresh();

        // Debug: verificar se o modelo foi criado corretamente
        $this->assertNotNull($item->business_id, 'SaleItem deve ter business_id');
        $this->assertEquals($ctx['business']->business_id, $item->business_id, 'SaleItem deve ter o business_id correto');

        // Debug: testar resolveRouteBinding diretamente
        $testModel = new \App\Models\SaleItem;
        $resolved = $testModel->resolveRouteBinding($item->sale_item_id);
        if (! $resolved) {
            $this->fail("resolveRouteBinding não encontrou o modelo. Item ID: {$item->sale_item_id}, Business ID: {$item->business_id}");
        }
        $this->assertEquals($item->sale_item_id, $resolved->sale_item_id, 'resolveRouteBinding deve encontrar o modelo correto');

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/sale-items/'.$item->sale_item_id);

        // Debug: verificar resposta
        if ($res->status() !== 200) {
            $this->fail('Expected 200 but got '.$res->status().'. Response: '.$res->getContent());
        }

        $res->assertStatus(200);
        
        $res->assertJsonPath('data.id', $item->sale_item_id);
        $res->assertJsonPath('data.quantity', 2);
    }

    public function test_index_filters_by_sale_id(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $ctx['business']->business_id]);
        $sale1 = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $sale2 = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $item1 = SaleItem::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale1->sale_id,
            'service_id' => $service->service_id,
        ]);
        $item2 = SaleItem::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale2->sale_id,
            'service_id' => $service->service_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/sale-items?filter[sale_id]='.$sale1->sale_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($sale1->sale_id, $data[0]['sale_id']);
    }
}
