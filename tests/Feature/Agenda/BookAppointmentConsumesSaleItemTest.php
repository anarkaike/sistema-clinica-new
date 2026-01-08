<?php

namespace Tests\Feature\Agenda;

use App\Application\Agenda\Commands\BookAppointmentCommand;
use App\Application\Agenda\Handlers\BookAppointmentHandler;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use RuntimeException;
use Tests\TestCase;

class BookAppointmentConsumesSaleItemTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_booking_consumes_sale_item_balance(): void
    {
        [$business, $businessUnit, $patient, $service, $user] = $this->bootBusinessContext();

        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $patient->user_patient_id,
        ]);

        $saleItem = SaleItem::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 2,
            'consumed_quantity' => 0,
        ]);

        $payload = $this->buildPayload(
            business: $business,
            businessUnit: $businessUnit,
            patient: $patient,
            service: $service,
            user: $user,
            saleItemId: $saleItem->sale_item_id
        );

        /** @var BookAppointmentHandler $handler */
        $handler = app(BookAppointmentHandler::class);
        $handler->handle(BookAppointmentCommand::fromArray($payload));

        $saleItem->refresh();

        $this->assertEquals(1, $saleItem->consumed_quantity);
        $this->assertNotNull($saleItem->last_consumed_at);
    }

    public function test_booking_fails_when_sale_item_has_no_balance(): void
    {
        [$business, $businessUnit, $patient, $service, $user] = $this->bootBusinessContext();

        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $patient->user_patient_id,
        ]);

        $saleItem = SaleItem::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
            'quantity' => 1,
            'consumed_quantity' => 1,
        ]);

        $payload = $this->buildPayload(
            business: $business,
            businessUnit: $businessUnit,
            patient: $patient,
            service: $service,
            user: $user,
            saleItemId: $saleItem->sale_item_id
        );

        $this->expectException(RuntimeException::class);

        /** @var BookAppointmentHandler $handler */
        $handler = app(BookAppointmentHandler::class);
        $handler->handle(BookAppointmentCommand::fromArray($payload));
    }

    private function bootBusinessContext(): array
    {
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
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
        ?int $saleItemId
    ): array {
        return [
            'user_patient_id' => $patient->user_patient_id,
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
            'sale_item_id' => $saleItemId,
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
    }
}
