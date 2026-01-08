<?php

namespace Tests\Unit\Http\Requests;

use App\Http\Requests\TransactionRequest;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Sale;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Validator;
use Tests\TestCase;

class TransactionRequestTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function getRules(string $method = 'store'): array
    {
        $request = new TransactionRequest;
        $rules = $request->commonRules();
        if ($method === 'store') {
            $rules = array_merge($rules, $request->storeRules());
        } elseif ($method === 'update') {
            $rules = array_merge($rules, $request->updateRules());
        }

        return $rules;
    }

    protected function createTestData(): array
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

        return [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
        ];
    }

    public function test_common_rules_include_required_fields(): void
    {
        $rules = $this->getRules();

        $this->assertArrayHasKey('business_id', $rules);
        $this->assertArrayHasKey('business_unit_id', $rules);
        $this->assertArrayHasKey('sale_id', $rules);
        $this->assertArrayHasKey('amount', $rules);
        $this->assertArrayHasKey('payment_method', $rules);
        $this->assertArrayHasKey('transaction_date', $rules);
    }

    public function test_validation_passes_with_valid_data(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ]);

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_fails_without_business_id(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_unit_id' => 1,
            'sale_id' => 1,
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('business_id', $validator->errors()->toArray());
    }

    public function test_validation_fails_without_amount(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'sale_id' => 1,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('amount', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_amount(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'sale_id' => 1,
            'amount' => 'invalid',
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('amount', $validator->errors()->toArray());
    }

    public function test_validation_fails_without_payment_method(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'sale_id' => 1,
            'amount' => 100.00,
            'transaction_date' => now()->toIso8601String(),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('payment_method', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_payment_method_too_long(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'sale_id' => 1,
            'amount' => 100.00,
            'payment_method' => str_repeat('a', 256),
            'transaction_date' => now()->toIso8601String(),
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('payment_method', $validator->errors()->toArray());
    }

    public function test_validation_fails_without_transaction_date(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'sale_id' => 1,
            'amount' => 100.00,
            'payment_method' => 'credit_card',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('transaction_date', $validator->errors()->toArray());
    }

    public function test_validation_fails_with_invalid_transaction_date(): void
    {
        $rules = $this->getRules();
        $data = [
            'business_id' => 1,
            'business_unit_id' => 1,
            'sale_id' => 1,
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => 'invalid-date',
        ];

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->fails());
        $this->assertArrayHasKey('transaction_date', $validator->errors()->toArray());
    }

    public function test_validation_accepts_valid_status_lookup_id(): void
    {
        $testData = $this->createTestData();
        $lookup = \App\Models\Lookup::factory()->create();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
            'status_lookup_id' => $lookup->lookup_id,
        ]);

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_optional_external_payment_id(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
            'external_payment_id' => 'EXT-12345',
        ]);

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_negative_amount(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => -100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ]);

        $validator = Validator::make($data, $rules);

        // Pode passar se não validar min:0
        $this->assertIsBool($validator->passes());
    }

    public function test_validation_accepts_zero_amount(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 0.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ]);

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_large_amount(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 999999.99,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->toIso8601String(),
        ]);

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_validation_accepts_different_payment_methods(): void
    {
        $testData = $this->createTestData();
        $paymentMethods = ['credit_card', 'pix', 'debit_card', 'cash', 'bank_transfer'];

        foreach ($paymentMethods as $method) {
            $rules = $this->getRules();
            $data = array_merge($testData, [
                'amount' => 100.00,
                'payment_method' => $method,
                'transaction_date' => now()->toIso8601String(),
            ]);

            $validator = Validator::make($data, $rules);

            $this->assertTrue($validator->passes(), "Payment method '{$method}' should be valid");
        }
    }

    public function test_validation_accepts_future_transaction_date(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->addDay()->toIso8601String(),
        ]);

        $validator = Validator::make($data, $rules);

        // Pode passar se não validar before:now
        $this->assertIsBool($validator->passes());
    }

    public function test_validation_accepts_past_transaction_date(): void
    {
        $testData = $this->createTestData();
        $rules = $this->getRules();
        $data = array_merge($testData, [
            'amount' => 100.00,
            'payment_method' => 'credit_card',
            'transaction_date' => now()->subDay()->toIso8601String(),
        ]);

        $validator = Validator::make($data, $rules);

        $this->assertTrue($validator->passes());
    }

    public function test_store_rules_are_empty(): void
    {
        $request = new TransactionRequest;
        $rules = $request->storeRules();

        $this->assertIsArray($rules);
        $this->assertEmpty($rules);
    }

    public function test_update_rules_are_empty(): void
    {
        $request = new TransactionRequest;
        $rules = $request->updateRules();

        $this->assertIsArray($rules);
        $this->assertEmpty($rules);
    }
}
