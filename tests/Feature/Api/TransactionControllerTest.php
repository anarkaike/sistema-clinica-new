<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Sale;
use App\Models\Transaction;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransactionControllerTest extends TestCase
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
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $transaction1 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'amount' => 100.00,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $sale2 = Sale::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $transaction2 = Transaction::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'sale_id' => $sale2->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_transaction(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('transactions', [
            'business_id' => $ctx['business']->business_id,
            'sale_id' => $sale->sale_id,
            'amount' => 100.00,
            'payment_method' => 'credit_card',
        ]);
    }

    public function test_update_modifies_transaction(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $transaction = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'amount' => 150.00,
            'payment_method' => 'pix',
            'transaction_date' => now()->toIso8601String(),
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/transactions/'.$transaction->transaction_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('transactions', [
            'transaction_id' => $transaction->transaction_id,
            'payment_method' => 'pix',
            'amount' => 150.00,
        ]);
    }

    public function test_delete_removes_transaction(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $transaction = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/transactions/'.$transaction->transaction_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('transactions', [
            'transaction_id' => $transaction->transaction_id,
        ]);
    }

    public function test_show_returns_transaction(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
        $transaction = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/'.$transaction->transaction_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.id', $transaction->transaction_id);
        // Status foi removido - tabela usa status_lookup_id
    }
}
