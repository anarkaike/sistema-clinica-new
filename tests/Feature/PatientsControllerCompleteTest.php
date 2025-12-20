<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PatientsControllerCompleteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutMiddleware(\App\Http\Middleware\EnsureAuthenticated::class);

        $this->mv = \App\Models\MarketVertical::factory()->create();
        $this->plan = \App\Models\Plan::factory()->create();
        $this->business = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);
    }

    public function test_returns_patients_list(): void
    {
        $user1 = User::factory()->create([
            'name' => 'Paciente 1',
            'email' => 'paciente1@example.com',
            'is_active' => true,
        ]);

        $user2 = User::factory()->create([
            'name' => 'Paciente 2',
            'email' => 'paciente2@example.com',
            'is_active' => false,
        ]);

        $patient1 = UserPatient::factory()->create(['user_id' => $user1->id]);
        $patient2 = UserPatient::factory()->create(['user_id' => $user2->id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $this->assertCount(2, $patients);
        $this->assertEquals('Paciente 1', $patients[0]['name']);
        $this->assertEquals('paciente1@example.com', $patients[0]['email']);
    }

    public function test_includes_patient_metrics(): void
    {
        $user1 = User::factory()->create(['is_active' => true]);
        $user2 = User::factory()->create(['is_active' => false]);

        $patient1 = UserPatient::factory()->create(['user_id' => $user1->id]);
        $patient2 = UserPatient::factory()->create(['user_id' => $user2->id]);

        $sale1 = Sale::factory()->create([
            'user_patient_id' => $patient1->user_patient_id,
            'final_amount' => 200.00,
        ]);

        $sale2 = Sale::factory()->create([
            'user_patient_id' => $patient1->user_patient_id,
            'final_amount' => 300.00,
        ]);

        SaleItem::factory()->create(['sale_id' => $sale1->sale_id]);
        SaleItem::factory()->create(['sale_id' => $sale2->sale_id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $metrics = $response->viewData('metrics');

        $this->assertEquals(2, $metrics['total']);
        $this->assertEquals(1, $metrics['ativos']);
        $this->assertEquals(500.00, $metrics['gastoTotal']);
        $this->assertEquals(250.00, $metrics['gastoMedio']);
    }

    public function test_calculates_spent_amount_per_patient(): void
    {
        $user = User::factory()->create();
        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        Sale::factory()->create([
            'user_patient_id' => $patient->user_patient_id,
            'final_amount' => 150.00,
        ]);

        Sale::factory()->create([
            'user_patient_id' => $patient->user_patient_id,
            'final_amount' => 250.00,
        ]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $patientData = collect($patients)->firstWhere('id', $patient->user_patient_id);
        $this->assertEquals(400.00, $patientData['spent']);
    }

    public function test_counts_procedures_per_patient(): void
    {
        $user = User::factory()->create();
        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $sale = Sale::factory()->create([
            'user_patient_id' => $patient->user_patient_id,
        ]);

        SaleItem::factory()->count(3)->create(['sale_id' => $sale->sale_id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $patientData = collect($patients)->firstWhere('id', $patient->user_patient_id);
        $this->assertCount(3, $patientData['procedimentos']);
    }

    public function test_shows_localized_status(): void
    {
        $userActive = User::factory()->create(['is_active' => true]);
        $userInactive = User::factory()->create(['is_active' => false]);

        UserPatient::factory()->create(['user_id' => $userActive->id]);
        UserPatient::factory()->create(['user_id' => $userInactive->id]);

        app()->setLocale('pt-BR');
        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $activePatient = collect($patients)->firstWhere('status', __('messages.status_active'));
        $inactivePatient = collect($patients)->firstWhere('status', __('messages.status_inactive'));

        $this->assertNotNull($activePatient);
        $this->assertNotNull($inactivePatient);
    }

    public function test_uses_full_name_when_available(): void
    {
        $user = User::factory()->create([
            'name' => 'Nome Simples',
            'full_name' => 'Nome Completo Completo',
        ]);

        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $patientData = collect($patients)->firstWhere('id', $patient->user_patient_id);
        $this->assertEquals('Nome Completo Completo', $patientData['name']);
    }

    public function test_falls_back_to_name_when_full_name_missing(): void
    {
        $user = User::factory()->create([
            'name' => 'Nome Simples',
            'full_name' => null,
        ]);

        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $patientData = collect($patients)->firstWhere('id', $patient->user_patient_id);
        $this->assertEquals('Nome Simples', $patientData['name']);
    }

    public function test_limits_to_25_patients(): void
    {
        for ($i = 0; $i < 30; $i++) {
            $user = User::factory()->create();
            UserPatient::factory()->create(['user_id' => $user->id]);
        }

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $this->assertCount(25, $patients);
    }

    public function test_includes_patient_contact_info(): void
    {
        $user = User::factory()->create([
            'email' => 'test@example.com',
            'phone' => '11999999999',
            'cpf' => '12345678900',
        ]);

        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $patients = $response->viewData('patients');

        $patientData = collect($patients)->firstWhere('id', $patient->user_patient_id);
        $this->assertEquals('test@example.com', $patientData['email']);
        $this->assertEquals('11999999999', $patientData['phone']);
        $this->assertEquals('12345678900', $patientData['cpf']);
    }

    public function test_handles_zero_total_for_average_calculation(): void
    {
        $user = User::factory()->create();
        UserPatient::factory()->create(['user_id' => $user->id]);

        $response = $this->get('/pacientes');

        $response->assertStatus(200);
        $metrics = $response->viewData('metrics');

        $this->assertEquals(0, $metrics['gastoMedio']);
    }
}
