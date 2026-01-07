<?php

namespace App\Application\Finance\Handlers;

use App\Application\Finance\Commands\RegisterSaleCommand;
use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\Events\SaleRegistered;
use App\Events\ModelChanged;
use App\Models\Sale;
use Illuminate\Contracts\Events\Dispatcher;

class RegisterSaleHandler
{
    public function __construct(
        protected SalesRepository $sales,
        protected ?Dispatcher $events = null
    ) {
    }

    public function handle(RegisterSaleCommand $command): int
    {
        $payload = $command->data->toPayload();

        $salePayload = $this->buildSalePayload($payload);
        $itemsPayload = $payload['items'];
        $transactionPayload = $this->buildTransactionPayload($payload);

        $saleId = $this->sales->createSaleAggregate(
            $salePayload,
            $itemsPayload,
            $transactionPayload
        );

        $this->dispatchEvents($saleId);

        return $saleId;
    }

    protected function buildSalePayload(array $payload): array
    {
        return [
            'business_id' => $payload['business_id'],
            'business_unit_id' => $payload['business_unit_id'],
            'user_patient_id' => $payload['user_patient_id'],
            'total_amount' => $payload['total_amount'],
            'discount_amount' => $payload['discount_amount'],
            'final_amount' => $payload['final_amount'],
            'notes' => $payload['notes'],
            'created_by' => $payload['created_by'],
        ];
    }

    protected function buildTransactionPayload(array $payload): array
    {
        return [
            'amount' => $payload['final_amount'],
            'payment_method' => $payload['payment_method'],
            'payment_metadata' => $payload['payment_metadata'],
            'installment_plan' => $payload['installment_plan'],
        ];
    }

    protected function dispatchEvents(int $saleId): void
    {
        if (! $this->events) {
            return;
        }

        $aggregate = $this->sales->findSaleAggregate($saleId);

        $this->events->dispatch(new SaleRegistered($saleId, $aggregate ?? []));

        if ($aggregate && isset($aggregate['sale'])) {
            $this->events->dispatch(new ModelChanged(
                modelClass: Sale::class,
                action: 'created',
                model: $aggregate['sale']
            ));
        }
    }
}
