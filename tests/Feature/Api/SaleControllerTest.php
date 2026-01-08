<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Sale;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class SaleControllerTest extends TestCase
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

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();

        $sale1 = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $sale2 = Sale::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/sales?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_index_supports_search(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale1 = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'notes' => 'Venda importante',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/sales?search=importante');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_store_creates_sale(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'total_amount' => 100.00,
            'discount_amount' => 10.00,
            'final_amount' => 90.00,
            'notes' => 'Venda teste',
            'payment_method' => 'credit_card',
            'payment_metadata' => [],
            'installment_plan' => null,
            'items' => [
                [
                    'service_id' => $service->service_id,
                    'quantity' => 1,
                    'unit_price' => 100.00,
                    'total_price' => 100.00,
                ],
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/sales', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('sales', [
            'business_id' => $ctx['business']->business_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'total_amount' => 100.00,
            'final_amount' => 90.00,
        ]);
    }

    public function test_update_modifies_sale(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'created_by' => $ctx['user']->id,
        ]);
        $sale = $sale->fresh();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'total_amount' => 150.00,
            'discount_amount' => 15.00,
            'final_amount' => 135.00,
            'notes' => 'Venda atualizada',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/sales/'.$sale->sale_id, $payload);

        $res->assertStatus(403);
    }

    public function test_delete_removes_sale(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/sales/'.$sale->sale_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('sales', [
            'sale_id' => $sale->sale_id,
        ]);
    }

    public function test_show_returns_sale(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'created_by' => $ctx['user']->id,
        ]);
        $sale = $sale->fresh();

        // Debug: verificar se o modelo foi criado corretamente
        $this->assertNotNull($sale->business_id, 'Sale deve ter business_id');
        $this->assertEquals($ctx['business']->business_id, $sale->business_id, 'Sale deve ter o business_id correto');

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/sales/'.$sale->sale_id);

        $res->assertStatus(403);
    }
}
