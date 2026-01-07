<?php

namespace App\Application\Agenda\Data;

use App\Domain\Agenda\ValueObjects\TimeSlot;

class BookAppointmentData
{
    public function __construct(
        public int $userPatientId,
        public int $businessId,
        public int $businessUnitId,
        public int $userId,
        public int $serviceId,
        public ?int $saleItemId,
        public TimeSlot $timeSlot,
        public ?string $serviceStartTime,
        public ?string $serviceEndTime,
        public ?int $statusLookupId,
        public ?string $source,
        public ?string $notesPrivate,
        public ?string $notesPublic,
        public ?int $createdBy,
        public ?int $updatedBy
    ) {
    }

    public static function fromArray(array $payload): self
    {
        return new self(
            userPatientId: (int) $payload['user_patient_id'],
            businessId: (int) $payload['business_id'],
            businessUnitId: (int) $payload['business_unit_id'],
            userId: (int) $payload['user_id'],
            serviceId: (int) $payload['service_id'],
            saleItemId: isset($payload['sale_item_id']) ? (int) $payload['sale_item_id'] : null,
            timeSlot: TimeSlot::fromStrings($payload['start_time'], $payload['end_time']),
            serviceStartTime: $payload['service_start_time'] ?? null,
            serviceEndTime: $payload['service_end_time'] ?? null,
            statusLookupId: isset($payload['status_lookup_id']) ? (int) $payload['status_lookup_id'] : null,
            source: $payload['source'] ?? null,
            notesPrivate: $payload['notes_private'] ?? null,
            notesPublic: $payload['notes_public'] ?? null,
            createdBy: isset($payload['created_by']) ? (int) $payload['created_by'] : null,
            updatedBy: isset($payload['updated_by']) ? (int) $payload['updated_by'] : null
        );
    }

    public function toPayload(): array
    {
        return [
            'user_patient_id' => $this->userPatientId,
            'business_id' => $this->businessId,
            'business_unit_id' => $this->businessUnitId,
            'user_id' => $this->userId,
            'service_id' => $this->serviceId,
            'sale_item_id' => $this->saleItemId,
            'start_time' => $this->timeSlot->start,
            'end_time' => $this->timeSlot->end,
            'service_start_time' => $this->serviceStartTime,
            'service_end_time' => $this->serviceEndTime,
            'status_lookup_id' => $this->statusLookupId,
            'source' => $this->source,
            'notes_private' => $this->notesPrivate,
            'notes_public' => $this->notesPublic,
            'created_by' => $this->createdBy,
            'updated_by' => $this->updatedBy,
        ];
    }
}
