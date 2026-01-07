<?php

namespace App\Application\Agenda\Handlers;

use App\Application\Agenda\Commands\BookAppointmentCommand;
use App\Domain\Agenda\Events\AppointmentBooked;
use App\Models\Appointment;
use App\Repositories\Contracts\AppointmentRepositoryInterface;
use Illuminate\Contracts\Events\Dispatcher;

class BookAppointmentHandler
{
    public function __construct(
        protected AppointmentRepositoryInterface $appointments,
        protected ?Dispatcher $events = null
    ) {
    }

    public function handle(BookAppointmentCommand $command): Appointment
    {
        $payload = $command->data->toPayload();

        $appointment = $this->appointments->create($payload);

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
