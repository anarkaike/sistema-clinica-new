<?php

namespace Tests\Feature\Agenda;

use App\Application\Agenda\Commands\BookAppointmentCommand;
use App\Application\Agenda\Handlers\BookAppointmentHandler;
use App\Domain\Agenda\Exceptions\AppointmentConflictException;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Support\Carbon;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BookAppointmentConflictTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_overlapping_appointment_for_same_professional_is_rejected(): void
    {
        [$business, $businessUnit, $patient, $service, $user] = $this->bootBusinessContext();

        $start = Carbon::now()->addDay()->setTime(10, 0);
        $end = (clone $start)->addHour();

        $handler = app(BookAppointmentHandler::class);
        $handler->handle(BookAppointmentCommand::fromArray(
            $this->buildPayload($business, $businessUnit, $patient, $service, $user, $start, $end)
        ));

        // Sobreposição parcial (10:30–11:30) com o mesmo profissional
        $overlapStart = (clone $start)->addMinutes(30);
        $overlapEnd = (clone $overlapStart)->addHour();

        $this->expectException(AppointmentConflictException::class);

        $handler->handle(BookAppointmentCommand::fromArray(
            $this->buildPayload($business, $businessUnit, $patient, $service, $user, $overlapStart, $overlapEnd)
        ));
    }

    public function test_adjacent_slot_for_same_professional_is_allowed(): void
    {
        [$business, $businessUnit, $patient, $service, $user] = $this->bootBusinessContext();

        $start = Carbon::now()->addDay()->setTime(10, 0);
        $end = (clone $start)->addHour();

        $handler = app(BookAppointmentHandler::class);
        $handler->handle(BookAppointmentCommand::fromArray(
            $this->buildPayload($business, $businessUnit, $patient, $service, $user, $start, $end)
        ));

        // Slot adjacente (11:00–12:00) não sobrepõe
        $next = $handler->handle(BookAppointmentCommand::fromArray(
            $this->buildPayload($business, $businessUnit, $patient, $service, $user, (clone $end), (clone $end)->addHour())
        ));

        $this->assertNotNull($next->appointment_id);
    }

    public function test_overlapping_slot_for_different_professional_is_allowed(): void
    {
        [$business, $businessUnit, $patient, $service, $user] = $this->bootBusinessContext();
        $otherUser = User::factory()->create();

        $start = Carbon::now()->addDay()->setTime(10, 0);
        $end = (clone $start)->addHour();

        $handler = app(BookAppointmentHandler::class);
        $handler->handle(BookAppointmentCommand::fromArray(
            $this->buildPayload($business, $businessUnit, $patient, $service, $user, $start, $end)
        ));

        // Mesmo horário, profissional diferente → permitido
        $other = $handler->handle(BookAppointmentCommand::fromArray(
            $this->buildPayload($business, $businessUnit, $patient, $service, $otherUser, (clone $start), (clone $end))
        ));

        $this->assertNotNull($other->appointment_id);
    }

    private function bootBusinessContext(): array
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);
        $user = User::factory()->create();
        $patient = UserPatient::factory()->create();

        return [$business, $businessUnit, $patient, $service, $user];
    }

    private function buildPayload(
        Business $business,
        BusinessUnit $businessUnit,
        UserPatient $patient,
        Service $service,
        User $user,
        Carbon $start,
        Carbon $end
    ): array {
        return [
            'user_patient_id' => $patient->user_patient_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
            'sale_item_id' => null,
            'start_time' => $start->toIso8601String(),
            'end_time' => $end->toIso8601String(),
            'service_start_time' => null,
            'service_end_time' => null,
            'status_lookup_id' => null,
            'source' => 'test-suite',
            'notes_private' => null,
            'notes_public' => null,
            'created_by' => $user->id,
            'updated_by' => $user->id,
        ];
    }
}
