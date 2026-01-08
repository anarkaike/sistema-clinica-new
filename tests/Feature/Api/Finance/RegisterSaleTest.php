<?php

namespace Tests\Feature\Api\Finance;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RegisterSaleTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_can_register_sale_via_api(): void
    {
        $ctx = $this->bootTenant();
        $service = Service::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'price' => 150.00,
        ]);
        $patient = UserPatient::factory()->create();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $patient->user_patient_id,
            'total_amount' => 150.00,
            'discount_amount' => 0.00,
            'final_amount' => 150.00,
            'payment_method' => 'credit_card',
            'payment_metadata' => [],
            'installment_plan' => null,
            'items' => [
                [
                    'service_id' => $service->service_id,
                    'quantity' => 1,
                    'unit_price' => 150.00,
                    'total_price' => 150.00,
                ],
            ],
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer ' . $ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/sales', $payload);

        $response->assertStatus(201)
            ->assertJsonStructure(['data' => ['id']]);

        $this->assertDatabaseHas('sales', [
            'business_id' => $ctx['business']->business_id,
        ]);
    }

    public function test_register_sale_requires_authentication(): void
    {
        $response = $this->postJson('/api/v1/sales', []);

        $response->assertStatus(401);
    }

    public function test_register_sale_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer ' . $ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/sales', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['items']);
    }
}
