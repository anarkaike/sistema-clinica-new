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
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class TransactionSyncTest extends TestCase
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

    public function test_sync_returns_all_transactions_when_no_updated_since(): void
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

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $this->assertArrayHasKey('changed', $payload);
        $this->assertArrayHasKey('deleted', $payload);
        $this->assertArrayHasKey('serverTime', $payload);

        $changedIds = collect($payload['changed'])->pluck('id')->all();
        $this->assertContains($transaction1->transaction_id, $changedIds);
        $this->assertContains($transaction2->transaction_id, $changedIds);
    }

    public function test_sync_returns_only_changed_transactions_after_updated_since(): void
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
            'updated_at' => Carbon::now()->subMinutes(5),
        ]);
        $transaction2 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id.'&updated_since='.urlencode($since));

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed'])->pluck('id')->all();

        $this->assertContains($transaction2->transaction_id, $changedIds);
        $this->assertNotContains($transaction1->transaction_id, $changedIds);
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

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id.'&exclude_ids[]='.$transaction1->transaction_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed'])->pluck('id')->all();

        $this->assertNotContains($transaction1->transaction_id, $changedIds);
        $this->assertContains($transaction2->transaction_id, $changedIds);
    }

    public function test_sync_returns_deleted_transactions(): void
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

        $since = Carbon::now()->subMinutes(1)->toIso8601String();
        $transaction2->delete();
        $transaction2->deleted_at = Carbon::now();
        $transaction2->save();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id.'&updated_since='.urlencode($since));

        $response->assertStatus(200);
        $payload = $response->json();
        $deletedIds = collect($payload['deleted'])->pluck('id')->all();

        $this->assertContains($transaction2->transaction_id, $deletedIds);
    }

    public function test_sync_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $userPatient = UserPatient::factory()->create();
        $sale1 = Sale::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $transaction1 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale1->sale_id,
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

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed'])->pluck('id')->all();

        $this->assertContains($transaction1->transaction_id, $changedIds);
        $this->assertNotContains($transaction2->transaction_id, $changedIds);
    }

    public function test_sync_requires_authentication(): void
    {
        $response = $this->getJson('/api/v1/transactions/sync?business_id=1');

        $response->assertStatus(401);
    }

    public function test_sync_requires_business_id(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync');

        $response->assertStatus(422);
    }

    public function test_sync_handles_empty_results(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $this->assertIsArray($payload['changed']);
        $this->assertIsArray($payload['deleted']);
        $this->assertEmpty($payload['changed']);
        $this->assertEmpty($payload['deleted']);
    }

    public function test_sync_returns_server_time(): void
    {
        $ctx = $this->bootTenant();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $this->assertArrayHasKey('serverTime', $payload);
        $this->assertNotEmpty($payload['serverTime']);
        $this->assertIsString($payload['serverTime']);
    }

    public function test_sync_combines_updated_since_and_exclude_ids(): void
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
            'updated_at' => Carbon::now()->subMinutes(5),
        ]);
        $transaction2 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);
        $transaction3 = Transaction::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'sale_id' => $sale->sale_id,
            'updated_at' => Carbon::now()->subMinutes(1),
        ]);

        $since = Carbon::now()->subMinutes(3)->toIso8601String();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/transactions/sync?business_id='.$ctx['business']->business_id.'&updated_since='.urlencode($since).'&exclude_ids[]='.$transaction2->transaction_id);

        $response->assertStatus(200);
        $payload = $response->json();
        $changedIds = collect($payload['changed'])->pluck('id')->all();

        $this->assertNotContains($transaction1->transaction_id, $changedIds); // Antes de since
        $this->assertNotContains($transaction2->transaction_id, $changedIds); // Excluído
        $this->assertContains($transaction3->transaction_id, $changedIds); // Deve aparecer
    }
}
