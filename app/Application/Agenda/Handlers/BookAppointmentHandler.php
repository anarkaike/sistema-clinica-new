<?php

namespace App\Application\Agenda\Handlers;

use App\Application\Agenda\Commands\BookAppointmentCommand;
use App\Application\Agenda\Services\SaleItemConsumptionService;
use App\Domain\Agenda\Events\AppointmentBooked;
use App\Models\Appointment;
use App\Repositories\Contracts\AppointmentRepositoryInterface;
use Illuminate\Contracts\Events\Dispatcher;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class BookAppointmentHandler
{
    public function __construct(
        protected AppointmentRepositoryInterface $appointments,
        protected SaleItemConsumptionService $saleItemConsumption,
        protected ?Dispatcher $events = null
    ) {
    }

    public function handle(BookAppointmentCommand $command): Appointment
    {
        $payload = $command->data->toPayload();
        $saleItem = null;

        if (! empty($command->data->saleItemId)) {
            $saleItem = $this->saleItemConsumption->reserveSaleItem(
                saleItemId: $command->data->saleItemId,
                userPatientId: $command->data->userPatientId,
                businessId: $command->data->businessId
            );
        }

        $appointment = DB::transaction(function () use ($payload, $saleItem) {
            $appointment = $this->appointments->create($payload);

            if ($saleItem) {
                $this->saleItemConsumption->markConsumed($saleItem, Carbon::now());
            }

            return $appointment;
        });

        $this->dispatchEvents($appointment);

        return $appointment;
    }

    protected function dispatchEvents(Appointment $appointment): void
    {
        if (! $this->events) {
            return;
        }

        $this->events->dispatch(new AppointmentBooked($appointment));
        $this->events->dispatch(new \App\Events\ModelChanged(
            modelClass: Appointment::class,
            action: 'created',
            model: $appointment
        ));
    }
}
