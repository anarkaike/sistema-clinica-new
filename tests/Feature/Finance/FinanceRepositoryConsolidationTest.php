<?php

namespace Tests\Feature\Finance;

use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\Contracts\TransactionsRepository;
use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;
use App\Models\Sale;
use App\Models\Transaction;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class FinanceRepositoryConsolidationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_contracts_resolve_to_the_canonical_persistence_implementations(): void
    {
        $this->assertInstanceOf(
            \App\Infrastructure\Finance\Persistence\EloquentSalesRepository::class,
            app(SalesRepository::class)
        );
        $this->assertInstanceOf(
            \App\Infrastructure\Finance\Persistence\EloquentTransactionsRepository::class,
            app(TransactionsRepository::class)
        );
    }

    public function test_add_transaction_persists_reconciled_fields(): void
    {
        $sale = Sale::factory()->create();

        $transactionId = app(SalesRepository::class)->addTransaction(
            (int) $sale->sale_id,
            Money::fromFloat(150.0),
            PaymentMethod::from('credit_card'),
            new InstallmentPlan(3, 1.5, '2026-07-01'),
            ['external_payment_id' => 'mp_123', 'payment_metadata' => ['origin' => 'checkout']]
        );

        $transaction = Transaction::findOrFail($transactionId);

        $this->assertSame('credit_card', $transaction->payment_method);
        $this->assertSame('mp_123', $transaction->external_payment_id);
        $this->assertSame($sale->created_by, $transaction->created_by);
        $this->assertSame('checkout', $transaction->payment_metadata['origin']);
        $this->assertSame(3, $transaction->payment_metadata['installment_plan']['installments']);
    }

    public function test_record_payment_persists_payment_metadata(): void
    {
        $sale = Sale::factory()->create();

        $transactionId = app(TransactionsRepository::class)->recordPayment(
            (int) $sale->sale_id,
            Money::fromFloat(90.0),
            PaymentMethod::from('pix'),
            ['payment_metadata' => ['origin' => 'totem']]
        );

        $transaction = Transaction::findOrFail($transactionId);

        $this->assertSame('pix', $transaction->payment_method);
        $this->assertSame('totem', $transaction->payment_metadata['origin']);
    }

    public function test_mark_as_captured_merges_gateway_response_preserving_metadata(): void
    {
        $sale = Sale::factory()->create();
        $repo = app(SalesRepository::class);
        $transactionId = $repo->addTransaction(
            (int) $sale->sale_id,
            Money::fromFloat(150.0),
            PaymentMethod::from('credit_card'),
            new InstallmentPlan(2, 0.0)
        );

        app(TransactionsRepository::class)->markAsCaptured($transactionId, 'mp_999', ['status' => 'approved']);

        $transaction = Transaction::findOrFail($transactionId);

        $this->assertSame('mp_999', $transaction->external_payment_id);
        $this->assertSame('approved', $transaction->payment_metadata['gateway_response']['status']);
        $this->assertSame(2, $transaction->payment_metadata['installment_plan']['installments']);
    }

    public function test_mark_as_failed_records_reason_in_payment_metadata(): void
    {
        $sale = Sale::factory()->create();
        $transactionId = app(TransactionsRepository::class)->recordPayment(
            (int) $sale->sale_id,
            Money::fromFloat(50.0),
            PaymentMethod::from('cash')
        );

        app(TransactionsRepository::class)->markAsFailed($transactionId, 'Cartão recusado');

        $transaction = Transaction::findOrFail($transactionId);

        $this->assertSame('Cartão recusado', $transaction->payment_metadata['failure_reason']);
        $this->assertArrayHasKey('failed_at', $transaction->payment_metadata);
    }
}
