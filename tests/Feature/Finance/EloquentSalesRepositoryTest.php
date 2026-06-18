<?php

namespace Tests\Feature\Finance;

use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Infrastructure\Finance\Persistence\EloquentSalesRepository;
use App\Infrastructure\Finance\Persistence\EloquentTransactionsRepository;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Sale;
use App\Models\Transaction;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class EloquentSalesRepositoryTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_finance_contracts_resolve_to_canonical_persistence_implementations(): void
    {
        $this->assertInstanceOf(
            EloquentSalesRepository::class,
            app(SalesRepository::class),
            'O contrato SalesRepository deve resolver de forma determinística para a implementação canônica em Persistence.'
        );

        $this->assertInstanceOf(
            EloquentTransactionsRepository::class,
            app(TransactionsRepository::class),
            'O contrato TransactionsRepository deve resolver de forma determinística para a implementação canônica em Persistence.'
        );
    }

    public function test_add_transaction_persists_installment_plan_and_payment_metadata(): void
    {
        $sale = $this->createSale();
        $repository = app(SalesRepository::class);

        $transactionId = $repository->addTransaction(
            $sale->sale_id,
            Money::fromFloat(300.00),
            PaymentMethod::from(PaymentMethod::CREDIT_CARD),
            new InstallmentPlan(installments: 3, interestRate: 1.5),
            ['external_payment_id' => 'gw_123']
        );

        $transaction = Transaction::find($transactionId);

        $this->assertNotNull($transaction);
        $this->assertSame(PaymentMethod::CREDIT_CARD, $transaction->payment_method);
        $this->assertSame('gw_123', $transaction->external_payment_id);
        $this->assertIsArray($transaction->payment_metadata);
        $this->assertArrayHasKey('installment_plan', $transaction->payment_metadata);
        $this->assertSame(3, $transaction->payment_metadata['installment_plan']['installments']);
        $this->assertSame(1.5, $transaction->payment_metadata['installment_plan']['interest_rate']);
    }

    public function test_create_sale_aggregate_persists_payment_metadata_with_installment_plan(): void
    {
        $sale = $this->createSale();
        $repository = app(SalesRepository::class);

        $repository->createSaleAggregate(
            [
                'business_id' => $sale->business_id,
                'business_unit_id' => $sale->business_unit_id,
                'user_patient_id' => $sale->user_patient_id,
                'total_amount' => 200.00,
                'discount_amount' => 0.00,
                'final_amount' => 200.00,
            ],
            [
                ['service_id' => null, 'quantity' => 1, 'unit_price' => 200.00, 'total_price' => 200.00],
            ],
            [
                'amount' => 200.00,
                'payment_method' => PaymentMethod::PIX,
                'payment_metadata' => ['external_payment_id' => 'pix_987'],
                'installment_plan' => ['installments' => 2, 'interest_rate' => 0.0, 'first_due_date' => null],
            ]
        );

        $transaction = Transaction::query()->latest('transaction_id')->first();

        $this->assertNotNull($transaction);
        $this->assertSame(PaymentMethod::PIX, $transaction->payment_method);
        $this->assertSame('pix_987', $transaction->external_payment_id);
        $this->assertIsArray($transaction->payment_metadata);
        $this->assertArrayHasKey('installment_plan', $transaction->payment_metadata);
        $this->assertSame(2, $transaction->payment_metadata['installment_plan']['installments']);
    }

    private function createSale(): Sale
    {
        $marketVertical = MarketVertical::factory()->create(['key' => 'test_'.uniqid()]);
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        return Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);
    }
}
