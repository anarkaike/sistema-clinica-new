<?php

namespace App\Application\Finance\Handlers;

use App\Application\Finance\Commands\RegisterSaleCommand;
use App\Domain\Finance\Contracts\SalesRepository;
use App\Domain\Finance\Events\SaleRegistered;
use App\Events\ModelChanged;
use App\Models\Sale;
use App\Services\Telemetry\InsightsRecorder;
use Illuminate\Contracts\Events\Dispatcher;

class RegisterSaleHandler
{
    public function __construct(
        protected SalesRepository $sales,
        protected ?Dispatcher $events = null,
        protected ?InsightsRecorder $insights = null
    ) {
    }

    public function handle(RegisterSaleCommand $command): int
    {
        $aggregate = $command->data->toAggregate();

        $saleId = $this->sales->createSaleAggregate(
            $aggregate->salePayload(),
            $aggregate->itemsPayload(),
            $aggregate->transactionPayload()
        );

        $this->dispatchEvents($saleId);
        $this->recordInsights($saleId, $aggregate);

        return $saleId;
    }

    protected function recordInsights(int $saleId, \App\Domain\Finance\Entities\SaleAggregate $aggregate): void
    {
        $this->insights?->record(
            source: 'finance_sales',
            type: 'sale_registered',
            severity: 'info',
            message: sprintf('Sale #%d registered — final amount: %.2f', $saleId, $aggregate->finalAmount->toFloat()),
            metadata: [
                'sale_id' => $saleId,
                'business_id' => $aggregate->businessId,
                'final_amount' => $aggregate->finalAmount->toFloat(),
                'items_count' => count($aggregate->items),
                'payment_method' => $aggregate->paymentMethod->method,
            ]
        );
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
