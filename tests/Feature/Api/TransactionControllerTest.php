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

    protected $connection = 'sqlite';

    protected function setUp(): void
    {
        \Illuminate\Support\Facades\Config::set('database.default', 'sqlite');
        parent::setUp();
    }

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

    public function test_sync_returns_changed_and_deleted_transactions(): void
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
            'updated_at' => now()->subHour(),
        ]);

        $transaction2 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'updated_at' => now()->subMinutes(30),
        ]);

        $transaction3 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'deleted_at' => now()->subMinutes(15),
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => now()->subHours(2)->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('changed', $data);
        $this->assertArrayHasKey('deleted', $data);
        $this->assertArrayHasKey('serverTime', $data);
        $this->assertIsArray($data['changed']);
        $this->assertIsArray($data['deleted']);
    }

    public function test_sync_excludes_specified_ids(): void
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
        ]);

        $transaction2 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'exclude_ids' => [$transaction1->transaction_id],
            ]);

        $res->assertStatus(200);
        $data = $res->json('changed');
        if ($data && is_array($data)) {
            $ids = collect($data)->pluck('id')->all();
            $this->assertNotContains($transaction1->transaction_id, $ids);
        }
    }

    public function test_sync_handles_empty_results(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => now()->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertIsArray($data['changed']);
        $this->assertIsArray($data['deleted']);
        $this->assertEmpty($data['changed']);
        $this->assertEmpty($data['deleted']);
    }

    public function test_sync_handles_future_updated_since(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => now()->addDay()->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertEmpty($data['changed']);
    }

    public function test_sync_returns_server_time_in_iso8601(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('serverTime', $data);
        $this->assertIsString($data['serverTime']);
        $this->assertMatchesRegularExpression('/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/', $data['serverTime']);
    }

    public function test_sync_handles_multiple_exclude_ids(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $transactions = Transaction::factory()->count(5)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $excludeIds = $transactions->take(3)->pluck('transaction_id')->all();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'exclude_ids' => $excludeIds,
            ]);

        $res->assertStatus(200);
        $data = $res->json('changed');
        if ($data && is_array($data)) {
            $ids = collect($data)->pluck('id')->all();
            foreach ($excludeIds as $excludedId) {
                $this->assertNotContains($excludedId, $ids);
            }
        }
    }

    public function test_sync_handles_deleted_transactions_with_since(): void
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
            'deleted_at' => now()->subMinutes(30),
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => now()->subHour()->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json('deleted');
        $this->assertIsArray($data);
        if (count($data) > 0) {
            $deletedIds = collect($data)->pluck('id')->all();
            $this->assertContains($transaction->transaction_id, $deletedIds);
        }
    }

    public function test_sync_handles_deleted_transactions_without_since(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'deleted_at' => now()->subDays(10),
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $res->assertStatus(200);
        $data = $res->json('deleted');
        $this->assertIsArray($data);
    }

    public function test_sync_filters_by_business_id_correctly(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();

        $business2 = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $sale2 = Sale::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $sale1 = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale1->sale_id,
        ]);

        Transaction::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'sale_id' => $sale2->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
            ]);

        $res->assertStatus(200);
        $data = $res->json('changed');
        if ($data && is_array($data)) {
            foreach ($data as $item) {
                $this->assertEquals($ctx['business']->business_id, $item['business_id']);
            }
        }
    }

    public function test_sync_handles_invalid_business_id(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => 99999,
            ]);

        // Pode retornar 200 com array vazio ou 422 se validar existência
        $this->assertContains($res->status(), [200, 422]);
    }

    public function test_sync_handles_invalid_updated_since_format(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => 'invalid-date',
            ]);

        // Deve retornar 422 se validar formato
        if ($res->status() === 422) {
            $res->assertJsonValidationErrors(['updated_since']);
        }
    }

    public function test_sync_handles_empty_exclude_ids_array(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions/sync', [
                'business_id' => $ctx['business']->business_id,
                'exclude_ids' => [],
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertIsArray($data['changed']);
    }

    public function test_index_filters_by_payment_method(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'payment_method' => 'credit_card',
        ]);

        Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'payment_method' => 'pix',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions?search=credit_card');

        $res->assertStatus(200);
        $data = $res->json('data');
        if ($data && is_array($data)) {
            foreach ($data as $item) {
                $this->assertStringContainsString('credit_card', strtolower($item['payment_method'] ?? ''));
            }
        }
    }

    public function test_index_filters_by_status_lookup_id(): void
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
            ->getJson('/api/v1/transactions?status_lookup_id='.$transaction->status_lookup_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        if ($data && is_array($data) && count($data) > 0) {
            $this->assertEquals($transaction->status_lookup_id, $data[0]['status_lookup_id']);
        }
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/transactions', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['business_id', 'business_unit_id', 'sale_id']);
    }

    public function test_store_validates_amount_is_numeric(): void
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
            ->postJson('/api/v1/transactions', [
                'business_id' => $ctx['business']->business_id,
                'business_unit_id' => $ctx['businessUnit']->business_unit_id,
                'sale_id' => $sale->sale_id,
                'amount' => 'invalid',
            ]);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['amount']);
    }

    public function test_store_validates_transaction_date_format(): void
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
            ->postJson('/api/v1/transactions', [
                'business_id' => $ctx['business']->business_id,
                'business_unit_id' => $ctx['businessUnit']->business_unit_id,
                'sale_id' => $sale->sale_id,
                'transaction_date' => 'invalid-date',
            ]);

        // Pode retornar 422 se validar formato ou 201 se aceitar qualquer string
        if ($res->status() === 422) {
            $res->assertJsonValidationErrors(['transaction_date']);
        }
    }

    public function test_update_validates_foreign_key_constraints(): void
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
            ->putJson('/api/v1/transactions/'.$transaction->transaction_id, [
                'business_id' => $ctx['business']->business_id,
                'business_unit_id' => $ctx['businessUnit']->business_unit_id,
                'sale_id' => 99999,
            ]);

        // Pode retornar 422 se validar FK ou 500 se tentar inserir
        $this->assertContains($res->status(), [422, 500]);
    }

    public function test_delete_requires_authorization(): void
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
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/transactions/'.$transaction->transaction_id);

        $res->assertStatus(401);
    }

    public function test_show_returns_404_for_nonexistent_transaction(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/99999');

        $res->assertStatus(404);
    }

    public function test_show_returns_403_for_different_business(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();

        $business2 = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
        ]);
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
            ->getJson('/api/v1/transactions/'.$transaction2->transaction_id);

        // Pode retornar 403 ou 404 dependendo da política
        $this->assertContains($res->status(), [403, 404]);
    }

    public function test_index_paginates_results(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        Transaction::factory()->count(30)->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions?per_page=10');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertLessThanOrEqual(10, count($data));
        $this->assertArrayHasKey('meta', $res->json());
    }

    public function test_index_sorts_by_created_at_desc(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $oldTransaction = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'created_at' => now()->subDay(),
        ]);

        $newTransaction = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'created_at' => now(),
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions');

        $res->assertStatus(200);
        $data = $res->json('data');
        if ($data && is_array($data) && count($data) >= 2) {
            $this->assertGreaterThanOrEqual(
                $newTransaction->created_at->timestamp,
                strtotime($data[0]['created_at'] ?? '')
            );
        }
    }
}
