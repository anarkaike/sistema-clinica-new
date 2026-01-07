<?php

namespace App\Application\Agenda\Commands;

use App\Application\Agenda\Data\BookAppointmentData;

class BookAppointmentCommand
{
    public function __construct(
        public BookAppointmentData $data
    ) {
    }

    public static function fromArray(array $payload): self
    {
        return new self(BookAppointmentData::fromArray($payload));
    }
}
