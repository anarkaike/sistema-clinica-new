<?php

namespace Tests\Unit\Repositories;

use App\Models\Appointment;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Repositories\AppointmentRepository;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AppointmentRepositoryTest extends TestCase
{
    use RefreshDatabase;

    protected AppointmentRepository $repository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->repository = new AppointmentRepository();
    }

    public function test_all_returns_paginated_results(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        
        Appointment::factory()->count(5)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
        ]);

        $result = $this->repository->all();

        $this->assertInstanceOf(\Illuminate\Contracts\Pagination\LengthAwarePaginator::class, $result);
        $this->assertGreaterThanOrEqual(5, $result->total());
    }

    public function test_find_returns_model_when_exists(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
        ]);

        $result = $this->repository->find($appointment->appointment_id);

        $this->assertInstanceOf(Appointment::class, $result);
        $this->assertEquals($appointment->appointment_id, $result->appointment_id);
    }

    public function test_find_returns_null_when_not_exists(): void
    {
        $result = $this->repository->find(99999);

        $this->assertNull($result);
    }

    public function test_create_creates_new_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        
        $data = [
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
            'start_time' => now()->addDay(),
            'end_time' => now()->addDay()->addHour(),
            'status' => 'scheduled',
        ];

        $result = $this->repository->create($data);

        $this->assertInstanceOf(Appointment::class, $result);
        $this->assertDatabaseHas('appointments', [
            'appointment_id' => $result->appointment_id,
            'status' => 'scheduled',
        ]);
    }

    public function test_update_modifies_existing_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
            'status' => 'scheduled',
        ]);

        $result = $this->repository->update($appointment->appointment_id, ['status' => 'completed']);

        $this->assertTrue($result);
        $this->assertDatabaseHas('appointments', [
            'appointment_id' => $appointment->appointment_id,
            'status' => 'completed',
        ]);
    }

    public function test_update_returns_false_when_not_exists(): void
    {
        $result = $this->repository->update(99999, ['status' => 'completed']);

        $this->assertFalse($result);
    }

    public function test_delete_removes_model(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create();
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $appointment = Appointment::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'user_id' => $user->id,
            'service_id' => $service->service_id,
        ]);

        $result = $this->repository->delete($appointment->appointment_id);

        $this->assertTrue($result);
        $this->assertSoftDeleted('appointments', [
            'appointment_id' => $appointment->appointment_id,
        ]);
    }

    public function test_delete_returns_false_when_not_exists(): void
    {
        $result = $this->repository->delete(99999);

        $this->assertFalse($result);
    }
}
