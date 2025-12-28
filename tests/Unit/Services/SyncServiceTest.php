<?php

namespace Tests\Unit\Services;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Repositories\Contracts\AppointmentRepositoryInterface;
use App\Services\SyncService;
use Illuminate\Support\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Mockery;
use Tests\TestCase;

class SyncServiceTest extends TestCase
{
    use RefreshDatabase;

    private SyncService $service;

    protected function setUp(): void
    {
        parent::setUp();
        Schema::disableForeignKeyConstraints();
        DB::statement('PRAGMA foreign_keys = OFF');

        $mockRepo = Mockery::mock(AppointmentRepositoryInterface::class);
        $mockRepo->shouldReceive('query')->andReturn(Appointment::query());

        $this->app->instance(AppointmentRepositoryInterface::class, $mockRepo);
        $this->service = $this->app->make(SyncService::class);
    }

    public function test_sync_uses_repository_mapping_and_respects_filters()
    {
        $since = Carbon::now()->subDay();

        // Criar dependências para satisfazer FKs
        $business = Business::factory()->create();
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $userPatient = UserPatient::factory()->create(); // factory não possui business_id

        $common = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id ?? $service->id ?? 1,
            'sale_item_id' => null,
            'updated_at' => Carbon::now(),
        ];

        $included = Appointment::factory()->create($common);
        $excluded = Appointment::factory()->create($common);
        $deleted = Appointment::factory()->create($common);
        $deleted->delete();

        $result = $this->service->sync(
            Appointment::class,
            1,
            $since,
            [$excluded->appointment_id],
            ['appointments.appointment_id as id', 'appointments.deleted_at'],
            null
        );

        $this->assertCount(1, $result['changed']);
        $this->assertEquals($included->appointment_id, $result['changed'][0]->appointment_id);

        $this->assertCount(1, $result['deleted']);
        $this->assertEquals($deleted->appointment_id, $result['deleted'][0]->id);
        $this->assertNotEmpty($result['serverTime']);
    }
}
