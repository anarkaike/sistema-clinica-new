<?php

namespace App\Domain\Finance\Contracts;

use App\Domain\Finance\ValueObjects\InstallmentPlan;
use App\Domain\Finance\ValueObjects\Money;
use App\Domain\Finance\ValueObjects\PaymentMethod;

interface SalesRepository
{
    /**
     * Cria uma venda completa (cabecalho + itens + transacao inicial) e retorna o ID.
     */
    public function createSaleAggregate(array $salePayload, array $itemsPayload, array $transactionPayload): int;

    /**
     * Retorna a venda com itens e transacoes associadas.
     */
    public function findSaleAggregate(int $saleId): ?array;

    /**
     * Atualiza totais monetarios calculados (total, desconto, final).
     */
    public function updateTotals(int $saleId, Money $totalAmount, Money $discountAmount, Money $finalAmount): void;

    /**
     * Registra uma nova transacao ligada a um sale_id.
     */
    public function addTransaction(
        int $saleId,
        Money $amount,
        PaymentMethod $method,
        ?InstallmentPlan $installmentPlan = null,
        array $metadata = []
    ): int;
}
