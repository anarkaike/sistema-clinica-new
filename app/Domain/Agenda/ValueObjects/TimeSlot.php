<?php

namespace App\Domain\Agenda\ValueObjects;

use Illuminate\Support\Carbon;

class TimeSlot
{
    public function __construct(
        public Carbon $start,
        public Carbon $end
    ) {
        if ($this->end->lessThanOrEqualTo($this->start)) {
            throw new \InvalidArgumentException('End time must be greater than start time.');
        }
    }

    public static function fromStrings(string $start, string $end): self
    {
        return new self(
            Carbon::parse($start),
            Carbon::parse($end)
        );
    }

    public function durationMinutes(): int
    {
        return $this->end->diffInMinutes($this->start);
    }

    public function toArray(): array
    {
        return [
            'start_time' => $this->start,
            'end_time' => $this->end,
        ];
    }
}
