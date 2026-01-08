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
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class PatientServiceTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected PatientService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new PatientService;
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

    public function test_get_patients_list_includes_all_required_fields(): void
    {
        $data = $this->createPatientWithSale();

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $data['userPatient']->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertArrayHasKey('id', $patient);
        $this->assertArrayHasKey('name', $patient);
        $this->assertArrayHasKey('email', $patient);
        $this->assertArrayHasKey('phone', $patient);
        $this->assertArrayHasKey('status', $patient);
        $this->assertArrayHasKey('cpf', $patient);
        $this->assertArrayHasKey('spent', $patient);
        $this->assertArrayHasKey('procedimentos', $patient);
        $this->assertArrayHasKey('comandas', $patient);
        $this->assertArrayHasKey('feedbacks', $patient);
        $this->assertArrayHasKey('anamnesis', $patient);
        $this->assertArrayHasKey('indicacoes', $patient);
    }

    public function test_get_patients_list_handles_patients_with_multiple_sales(): void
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
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);

        Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'final_amount' => 50.00,
        ]);
        Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'final_amount' => 75.00,
        ]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertGreaterThanOrEqual(125.00, $patient['spent']);
    }

    public function test_get_patients_list_handles_patients_with_no_sales(): void
    {
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertEquals(0.0, $patient['spent']);
        $this->assertCount(0, $patient['procedimentos']);
    }

    public function test_get_patients_list_handles_patients_with_multiple_procedimentos(): void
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
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        SaleItem::factory()->count(5)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
        ]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertCount(5, $patient['procedimentos']);
    }

    public function test_get_patients_list_respects_default_limit(): void
    {
        User::factory()->count(30)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsList();

        $this->assertLessThanOrEqual(25, $result->count());
    }

    public function test_get_patients_list_handles_custom_limit(): void
    {
        User::factory()->count(50)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsList(15);

        $this->assertLessThanOrEqual(15, $result->count());
    }

    public function test_get_patients_list_handles_zero_limit(): void
    {
        User::factory()->count(5)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsList(0);

        $this->assertLessThanOrEqual(0, $result->count());
    }

    public function test_get_patients_metrics_handles_patients_with_no_sales(): void
    {
        User::factory()->count(3)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsMetrics();

        $this->assertEquals(3, $result['total']);
        $this->assertEquals(0.0, $result['gastoTotal']);
        $this->assertEquals(0.0, $result['gastoMedio']);
    }

    public function test_get_patients_metrics_handles_rounding_correctly(): void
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
        Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient1->user_patient_id,
            'final_amount' => 100.33,
        ]);

        $user2 = User::factory()->create();
        $userPatient2 = UserPatient::factory()->create(['user_id' => $user2->id]);
        Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient2->user_patient_id,
            'final_amount' => 200.67,
        ]);

        $result = $this->service->getPatientsMetrics();

        $this->assertEquals(2, $result['total']);
        $this->assertIsFloat($result['gastoMedio']);
        $this->assertGreaterThanOrEqual(150, $result['gastoMedio']);
    }

    public function test_get_patients_list_handles_null_cpf(): void
    {
        $user = User::factory()->create(['cpf' => null]);
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertNull($patient['cpf']);
    }

    public function test_get_patients_list_handles_empty_email(): void
    {
        $user = User::factory()->create(['email' => '']);
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertIsString($patient['email']);
    }

    public function test_get_patients_list_handles_null_phone(): void
    {
        $user = User::factory()->create(['phone' => null]);
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertNull($patient['phone']);
    }

    public function test_get_patients_list_procedimentos_array_structure(): void
    {
        $data = $this->createPatientWithSale();

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $data['userPatient']->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertIsArray($patient['procedimentos']);
        $this->assertIsArray($patient['comandas']);
        $this->assertIsArray($patient['feedbacks']);
        $this->assertIsArray($patient['anamnesis']);
        $this->assertIsArray($patient['indicacoes']);
    }

    public function test_get_patients_list_handles_patients_with_very_long_names(): void
    {
        $user = User::factory()->create([
            'name' => str_repeat('A', 250),
            'full_name' => str_repeat('B', 250),
        ]);
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertIsString($patient['name']);
        $this->assertNotEmpty($patient['name']);
    }

    public function test_get_patients_list_handles_patients_with_special_characters_in_name(): void
    {
        $user = User::factory()->create([
            'name' => "O'Brien & O'Connell",
            'full_name' => "Dr. José María O'Brien & O'Connell",
        ]);
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertStringContainsString('O\'Brien', $patient['name']);
    }

    public function test_get_patients_list_handles_very_large_spent_amounts(): void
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
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'final_amount' => 999999.99,
        ]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertGreaterThanOrEqual(999999.0, $patient['spent']);
    }

    public function test_get_patients_list_handles_patients_with_many_procedimentos(): void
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
        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        $service = Service::factory()->create(['business_id' => $business->business_id]);
        $sale = Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
        ]);

        SaleItem::factory()->count(50)->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'sale_id' => $sale->sale_id,
            'service_id' => $service->service_id,
        ]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertCount(50, $patient['procedimentos']);
    }

    public function test_get_patients_metrics_handles_division_by_zero_gracefully(): void
    {
        // Sem pacientes, deve retornar 0 sem erro
        $result = $this->service->getPatientsMetrics();

        $this->assertEquals(0, $result['total']);
        $this->assertEquals(0, $result['ativos']);
        $this->assertEquals(0.0, $result['gastoTotal']);
        $this->assertEquals(0.0, $result['gastoMedio']);
        $this->assertIsInt($result['total']);
        $this->assertIsInt($result['ativos']);
        $this->assertIsFloat($result['gastoTotal']);
        $this->assertIsFloat($result['gastoMedio']);
    }

    public function test_get_patients_list_handles_limit_boundary_values(): void
    {
        User::factory()->count(5)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result1 = $this->service->getPatientsList(1);
        $result2 = $this->service->getPatientsList(5);
        $result3 = $this->service->getPatientsList(10);

        $this->assertLessThanOrEqual(1, $result1->count());
        $this->assertLessThanOrEqual(5, $result2->count());
        $this->assertLessThanOrEqual(10, $result3->count());
    }

    public function test_get_patients_list_validates_data_types(): void
    {
        $data = $this->createPatientWithSale();

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $data['userPatient']->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertIsInt($patient['id']);
        $this->assertIsString($patient['name']);
        $this->assertIsString($patient['status']);
        $this->assertIsFloat($patient['spent']);
        $this->assertIsArray($patient['procedimentos']);
    }

    public function test_get_patients_metrics_validates_data_types(): void
    {
        $this->createPatientWithSale();

        $result = $this->service->getPatientsMetrics();

        $this->assertIsInt($result['total']);
        $this->assertIsInt($result['ativos']);
        $this->assertIsFloat($result['gastoTotal']);
        $this->assertIsFloat($result['gastoMedio']);
        $this->assertGreaterThanOrEqual(0, $result['total']);
        $this->assertGreaterThanOrEqual(0, $result['ativos']);
        $this->assertGreaterThanOrEqual(0.0, $result['gastoTotal']);
        $this->assertGreaterThanOrEqual(0.0, $result['gastoMedio']);
    }

    public function test_get_patients_list_handles_unicode_in_names(): void
    {
        $user = User::factory()->create([
            'name' => 'Иван',
            'full_name' => 'Иван Петров',
        ]);
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);

        $result = $this->service->getPatientsList();

        $patient = $result->firstWhere('id', $userPatient->user_patient_id);
        $this->assertNotNull($patient);
        $this->assertStringContainsString('Иван', $patient['name']);
    }

    public function test_get_patients_list_handles_very_large_limit(): void
    {
        User::factory()->count(10)->create()->each(function ($user) {
            UserPatient::factory()->create(['user_id' => $user->id]);
        });

        $result = $this->service->getPatientsList(10000);

        $this->assertLessThanOrEqual(10000, $result->count());
        $this->assertGreaterThanOrEqual(10, $result->count());
    }

    public function test_get_patients_metrics_handles_very_large_spent_amounts(): void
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

        $user = User::factory()->create();
        $userPatient = UserPatient::factory()->create(['user_id' => $user->id]);
        Sale::factory()->create([
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
            'user_patient_id' => $userPatient->user_patient_id,
            'final_amount' => 9999999.99,
        ]);

        $result = $this->service->getPatientsMetrics();

        $this->assertGreaterThanOrEqual(9999999.0, $result['gastoTotal']);
    }
}
