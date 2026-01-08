<?php

namespace Tests\Feature\Agenda;

use App\Application\Agenda\Commands\BookAppointmentCommand;
use App\Application\Agenda\Handlers\BookAppointmentHandler;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Lookup;
use App\Models\Service;
use App\Models\SystemNotification;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class BookAppointmentNotificationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_booking_appointment_dispatches_notification(): void
    {
        $this->seedNotificationLookups();

        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();
        $patient = UserPatient::factory()->create();
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ]);

        $payload = [
            'user_patient_id' => $patient->user_patient_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
            'sale_item_id' => null,
            'start_time' => Carbon::now()->addDay()->toIso8601String(),
            'end_time' => Carbon::now()->addDay()->addHour()->toIso8601String(),
            'service_start_time' => null,
            'service_end_time' => null,
            'status_lookup_id' => null,
            'source' => 'test-suite',
            'notes_private' => 'Private note',
            'notes_public' => 'Public note',
            'created_by' => $user->id,
            'updated_by' => $user->id,
        ];

        /** @var BookAppointmentHandler $handler */
        $handler = app(BookAppointmentHandler::class);

        $appointment = $handler->handle(BookAppointmentCommand::fromArray($payload));

        $this->assertDatabaseHas('system_notifications', [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_id' => $user->id,
            'related_entity_id' => $appointment->appointment_id,
            'title' => 'Novo agendamento criado',
        ]);

        $notification = SystemNotification::query()
            ->where('related_entity_id', $appointment->appointment_id)
            ->first();

        $this->assertNotNull($notification, 'Notification should be persisted for the new appointment');
        $this->assertSame('appointment', $notification->related_entity_type);
        $expectedMessage = 'Agendamento para '.Carbon::parse($payload['start_time'])->timezone(config('app.timezone'))->format('d/m/Y H:i');
        $this->assertSame($expectedMessage, $notification->message);
    }

    protected function seedNotificationLookups(): void
    {
        $this->createLookup('notification_category', 'appointments');
        $this->createLookup('notification_subcategory', 'booking-created');
        $this->createLookup('notification_status', 'unread');
    }

    protected function createLookup(string $type, string $value): void
    {
        Lookup::factory()->create([
            'type' => $type,
            'value' => $value,
            'label' => ucfirst($value),
            'display_order' => 1,
            'is_active' => true,
            'metadata' => [],
            'color_hex' => '#000000',
        ]);
    }
}
