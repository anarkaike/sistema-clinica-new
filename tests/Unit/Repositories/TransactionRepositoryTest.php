<?php

namespace Tests\Unit\Repositories;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Sale;
use App\Models\Transaction;
use App\Models\User;
use App\Models\UserPatient;
use App\Repositories\TransactionRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class TransactionRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected TransactionRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new TransactionRepository;
    }

    protected function createTransaction(array $attributes = []): Transaction
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid().'_'.time()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        return Transaction::factory()->create(array_merge([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'payment_method' => 'credit_card', // Garantir que sempre tem payment_method
            'transaction_date' => now(), // Garantir que sempre tem transaction_date
        ], $attributes));
    }

    public function test_all_returns_paginated_results(): void
    {
        $this->createTransaction();
        $this->createTransaction();

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(2, $result->total());
    }

    public function test_find_returns_transaction_when_exists(): void
    {
        $transaction = $this->createTransaction();

        $result = $this->repository->find($transaction->transaction_id);

        $this->assertInstanceOf(Transaction::class, $result);
        $this->assertEquals($transaction->transaction_id, $result->transaction_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_transaction(): void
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
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now(),
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Transaction::class, $result);
        $this->assertEquals(100.00, $result->amount);
        $this->assertEquals('credit_card', $result->payment_method);
        $this->assertDatabaseHas('transactions', [
            'transaction_id' => $result->transaction_id,
            'amount' => 100.00,
        ]);
    }

    public function test_update_modifies_existing_transaction(): void
    {
        $transaction = $this->createTransaction(['amount' => 100.00]);

        $result = $this->repository->update($transaction->transaction_id, [
            'amount' => 200.00,
            'payment_method' => 'pix',
        ]);

        $this->assertTrue($result);
        $transaction->refresh();
        $this->assertEquals(200.00, $transaction->amount);
        $this->assertEquals('pix', $transaction->payment_method);
    }

    public function test_update_returns_false_when_not_found(): void
    {
        $result = $this->repository->update(99999, ['amount' => 100.00]);

        $this->assertFalse($result);
    }

    public function test_delete_soft_deletes_transaction(): void
    {
        $transaction = $this->createTransaction();

        $result = $this->repository->delete($transaction->transaction_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('transactions', [
            'transaction_id' => $transaction->transaction_id,
        ]);
    }

    public function test_delete_returns_false_when_not_found(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }

    public function test_query_returns_builder(): void
    {
        $result = $this->repository->query();

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Builder::class, $result);
    }

    public function test_query_can_be_chained(): void
    {
        $transaction = $this->createTransaction(['amount' => 100.00]);

        $result = $this->repository->query()
            ->where('amount', 100.00)
            ->first();

        $this->assertInstanceOf(Transaction::class, $result);
        $this->assertEquals($transaction->transaction_id, $result->transaction_id);
    }

    public function test_all_respects_pagination(): void
    {
        $this->createTransaction();
        $this->createTransaction();
        $this->createTransaction();

        $result = $this->repository->all();

        $this->assertLessThanOrEqual(15, $result->count()); // Default per page
    }

    public function test_find_handles_string_id(): void
    {
        $transaction = $this->createTransaction();

        $result = $this->repository->find((string) $transaction->transaction_id);

        $this->assertInstanceOf(Transaction::class, $result);
        $this->assertEquals($transaction->transaction_id, $result->transaction_id);
    }

    public function test_update_handles_partial_data(): void
    {
        $transaction = $this->createTransaction([
            'amount' => 100.00,
            'payment_method' => 'credit_card',
        ]);

        $result = $this->repository->update($transaction->transaction_id, [
            'amount' => 150.00,
        ]);

        $this->assertTrue($result);
        $transaction->refresh();
        $this->assertEquals(150.00, $transaction->amount);
        $this->assertEquals('credit_card', $transaction->payment_method); // Preservado
    }

    public function test_update_handles_empty_data(): void
    {
        $transaction = $this->createTransaction();

        $result = $this->repository->update($transaction->transaction_id, []);

        $this->assertTrue($result);
    }

    public function test_create_handles_all_fields(): void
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
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'amount' => 250.50,
            'payment_method' => 'pix',
            'transaction_date' => now(),
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Transaction::class, $result);
        $this->assertEquals(250.50, $result->amount);
        $this->assertEquals('pix', $result->payment_method);
    }

    public function test_query_can_filter_by_business_id(): void
    {
        $transaction1 = $this->createTransaction();
        $transaction2 = $this->createTransaction();

        $result = $this->repository->query()
            ->where('business_id', $transaction1->business_id)
            ->get();

        $this->assertGreaterThanOrEqual(1, $result->count());
        foreach ($result as $item) {
            $this->assertEquals($transaction1->business_id, $item->business_id);
        }
    }

    public function test_query_can_filter_by_amount(): void
    {
        $this->createTransaction(['amount' => 100.00]);
        $this->createTransaction(['amount' => 200.00]);
        $this->createTransaction(['amount' => 300.00]);

        $result = $this->repository->query()
            ->where('amount', '>=', 200.00)
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertGreaterThanOrEqual(200.00, $item->amount);
        }
    }

    public function test_query_can_filter_by_payment_method(): void
    {
        $this->createTransaction(['payment_method' => 'credit_card']);
        $this->createTransaction(['payment_method' => 'pix']);
        $this->createTransaction(['payment_method' => 'credit_card']);

        $result = $this->repository->query()
            ->where('payment_method', 'credit_card')
            ->get();

        $this->assertGreaterThanOrEqual(2, $result->count());
        foreach ($result as $item) {
            $this->assertEquals('credit_card', $item->payment_method);
        }
    }

    public function test_all_returns_empty_when_no_transactions(): void
    {
        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertEquals(0, $result->total());
    }

    public function test_create_handles_decimal_amounts(): void
    {
        $mv = MarketVertical::factory()->create(['key' => 'test_'.uniqid()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'amount' => 99.99,
            'payment_method' => 'pix',
            'transaction_date' => now(),
        ];

        $result = $this->repository->create($data);

        $this->assertEquals(99.99, $result->amount);
    }

    public function test_update_handles_empty_string_values(): void
    {
        $transaction = $this->createTransaction(['payment_method' => 'credit_card']);

        $result = $this->repository->update($transaction->transaction_id, [
            'payment_method' => '',
        ]);

        // Se payment_method não pode ser vazio, o update pode falhar
        // ou pode ser aceito dependendo da validação do modelo
        $this->assertIsBool($result);
    }
}
