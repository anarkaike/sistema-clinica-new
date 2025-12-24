<?php

namespace Tests\Unit\Services;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Plan;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Service;
use App\Models\User;
use App\Models\UserPatient;
use App\Services\PatientService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PatientServiceTest extends TestCase
{
    use RefreshDatabase;

    protected PatientService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new PatientService();
    }

    protected function createPatientWithSale(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $user = User::factory()->create([
            'name' => 'John Doe',
            'full_name' => 'John Doe Full',
            'email' => 'john@example.com',
            'phone' => '123456789',
            'cpf' => '12345678901',
            'is_active' => true,
        ]);
        $userPatient = UserPatient::factory()->create([
            'user_id' => $user->id,
        ]);
        $service = Service::factory()->create([
            'business_id' => $business->business_id,
        ]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'final_amount' => 100.50,
        ]);
        SaleItem::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
        ]);

        return compact('user', 'userPatient', 'sale');
    }

    public function test_get_patients_list_returns_patients_with_aggregated_data(): void
    {
        $this->createPatientWithSale();

        $result = $this->service->getPatientsList();

        $this->assertNotEmpty($result);
        $this->assertIsArray($result->first());
        $this->assertArrayHasKey('id', $result->first());
        $this->assertArrayHasKey('name', $result->first());
        $this->assertArrayHasKey('spent', $result->first());
    }

    public function test_get_patients_list_includes_spent_amount(): void
    {
        $data = $this->createPatientWithSale();

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $data['userPatient']->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertArrayHasKey('spent', $patient);
        $this->assertIsFloat($patient['spent']);
        $this->assertGreaterThanOrEqual(0, $patient['spent']);
    }

    public function test_get_patients_list_includes_procedimentos_count(): void
    {
        $data = $this->createPatientWithSale();

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $data['userPatient']->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertArrayHasKey('procedimentos', $patient);
        $this->assertCount(1, $patient['procedimentos']);
    }

    public function test_get_patients_list_respects_limit(): void
    {
        User::factory()->count(30)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsList(10);

        $this->assertLessThanOrEqual(10, $result->count());
    }

    public function test_get_patients_list_uses_full_name_when_available(): void
    {
        $user = User::factory()->create([
            'name' => 'John',
            'full_name' => 'John Doe',
        ]);
        UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $user->userPatients->first()->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertEquals('John Doe', $patient['name']);
    }

    public function test_get_patients_list_falls_back_to_name(): void
    {
        $user = User::factory()->create([
            'name' => 'John',
            'full_name' => null,
        ]);
        UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $user->userPatients->first()->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertEquals('John', $patient['name']);
    }

    public function test_get_patients_list_formats_status_correctly(): void
    {
        $activeUser = User::factory()->create(['is_active' => true]);
        UserPatient::factory()->create(['user_id' => $activeUser->id]);

        $inactiveUser = User::factory()->create(['is_active' => false]);
        UserPatient::factory()->create(['user_id' => $inactiveUser->id]);

        $result = $this->service->getPatientsList();

        $activePatient = $result->firstWhere('id', $activeUser->userPatients->first()->user_patient_id);
        $inactivePatient = $result->firstWhere('id', $inactiveUser->userPatients->first()->user_patient_id);

        $this->assertNotNull($activePatient);
        $this->assertNotNull($inactivePatient);
        $this->assertNotEquals($activePatient['status'], $inactivePatient['status']);
    }

    public function test_get_patients_metrics_returns_total_count(): void
    {
        User::factory()->count(5)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsMetrics();

        $this->assertArrayHasKey('total', $result);
        $this->assertEquals(5, $result['total']);
    }

    public function test_get_patients_metrics_returns_active_count(): void
    {
        User::factory()->count(3)->create(['is_active' => true])->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });
        User::factory()->count(2)->create(['is_active' => false])->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsMetrics();

        $this->assertArrayHasKey('ativos', $result);
        $this->assertEquals(3, $result['ativos']);
    }

    public function test_get_patients_metrics_calculates_total_spent(): void
    {
        $data = $this->createPatientWithSale();

        $result = $this->service->getPatientsMetrics();

        $this->assertArrayHasKey('gastoTotal', $result);
        $this->assertIsFloat($result['gastoTotal']);
        $this->assertGreaterThanOrEqual(0, $result['gastoTotal']);
    }

    public function test_get_patients_metrics_calculates_average_spent(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $mv->market_vertical_id,
            'plan_id' => $plan->plan_id,
        ]);
        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
        ]);

        $user1 = User::factory()->create();
        $userPatient1 = UserPatient::factory()->create(['user_id' => $user1->id]);
        $sale1 = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient1->user_patient_id,
            'final_amount' => 100.00,
        ]);

        $user2 = User::factory()->create();
        $userPatient2 = UserPatient::factory()->create(['user_id' => $user2->id]);
        $sale2 = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient2->user_patient_id,
            'final_amount' => 200.00,
        ]);

        $result = $this->service->getPatientsMetrics();

        $this->assertArrayHasKey('gastoMedio', $result);
        $this->assertEquals(150.0, $result['gastoMedio']);
    }

    public function test_get_patients_metrics_handles_zero_patients(): void
    {
        $result = $this->service->getPatientsMetrics();

        $this->assertEquals(0, $result['total']);
        $this->assertEquals(0, $result['ativos']);
        $this->assertEquals(0.0, $result['gastoTotal']);
        $this->assertEquals(0.0, $result['gastoMedio']);
    }
}

