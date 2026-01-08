<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Lookup;
use App\Models\SystemNotification;
use App\Models\User;
use App\Services\NotificationService;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class NotificationServiceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        NotificationService::clearLookupCache();
    }

    protected function tearDown(): void
    {
        NotificationService::clearLookupCache();
        parent::tearDown();
    }

    public function test_notify_appointment_created_persists_notification(): void
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();

        $statusLookup = $this->createLookup('notification_status', 'unread');
        $categoryLookup = $this->createLookup('notification_category', 'appointments');
        $subcategoryLookup = $this->createLookup('notification_subcategory', 'booking-created');

        $service = new NotificationService();
        $notification = $service->notifyAppointmentCreated(
            businessId: $business->business_id,
            businessUnitId: $businessUnit->business_unit_id,
            userId: $user->id,
            appointmentTime: '10/01/2026 09:00',
            relatedEntityId: 123
        );

        $this->assertInstanceOf(SystemNotification::class, $notification);

        $this->assertDatabaseHas('system_notifications', [
            'notification_id' => $notification->notification_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_id' => $user->id,
            'title' => 'Novo agendamento criado',
            'message' => 'Agendamento para 10/01/2026 09:00',
            'status_lookup_id' => $statusLookup->lookup_id,
            'category_lookup_id' => $categoryLookup->lookup_id,
            'subcategory_lookup_id' => $subcategoryLookup->lookup_id,
            'related_entity_type' => 'appointment',
            'related_entity_id' => 123,
        ]);
    }

    public function test_notify_patient_feedback_received_uses_generic_lookup(): void
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create();

        $statusLookup = $this->createLookup('notification_status', 'unread');
        $categoryLookup = $this->createLookup('notification_category', 'system');
        $subcategoryLookup = $this->createLookup('notification_subcategory', 'generic');

        $service = new NotificationService();
        $notification = $service->notifyPatientFeedbackReceived(
            businessId: $business->business_id,
            businessUnitId: $businessUnit->business_unit_id,
            userId: $user->id,
            relatedEntityId: 321
        );

        $this->assertInstanceOf(SystemNotification::class, $notification);
        $this->assertSame('system', $notification->type);
        $this->assertSame('Novo feedback recebido', $notification->title);
        $this->assertSame('patient_feedback', $notification->related_entity_type);
        $this->assertSame($statusLookup->lookup_id, $notification->status_lookup_id);
        $this->assertSame($categoryLookup->lookup_id, $notification->category_lookup_id);
        $this->assertSame($subcategoryLookup->lookup_id, $notification->subcategory_lookup_id);
    }

    public function test_create_notification_returns_null_when_category_lookup_missing(): void
    {
        $service = new NotificationService();
        Log::spy();

        $notification = $service->createNotification(
            businessId: 1,
            businessUnitId: null,
            userId: 2,
            title: 'Foo',
            message: 'Bar',
            category: 'unknown-category',
            subcategory: 'generic'
        );

        $this->assertNull($notification);
        Log::shouldHaveReceived('warning')->once()->withArgs(function ($message) {
            return str_contains($message, 'Category lookup not found');
        });
    }

    protected function createLookup(string $type, string $value): Lookup
    {
        return Lookup::factory()->create([
            'type' => $type,
            'value' => $value,
            'label' => ucfirst($value),
            'is_active' => true,
        ]);
    }
}
