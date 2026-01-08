<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Models\UserPatient;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class PatientControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create(['name' => 'Paciente 1']);
        $user2 = User::factory()->create(['name' => 'Paciente 2']);
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        
        $patient1 = UserPatient::factory()->create(['user_id' => $user1->id]);
        $patient2 = UserPatient::factory()->create(['user_id' => $user2->id]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $user3 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user3->id, 'business_id' => $business2->business_id, 'role_id' => $ctx['role']->role_id]);
        $patient3 = UserPatient::factory()->create(['user_id' => $user3->id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/patients');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_index_supports_search(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create(['name' => 'João Silva', 'email' => 'joao@example.com']);
        $user2 = User::factory()->create(['name' => 'Maria Santos', 'email' => 'maria@example.com']);
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        
        $patient1 = UserPatient::factory()->create(['user_id' => $user1->id]);
        $patient2 = UserPatient::factory()->create(['user_id' => $user2->id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/patients?search=João');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_store_creates_patient(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'user_id' => $user->id,
            'emergency_contact_name' => 'Contato Emergência',
            'emergency_contact_phone' => '11999999999',
            'address_street' => 'Rua Teste',
            'address_number' => '123',
            'address_city' => 'São Paulo',
            'address_state' => 'SP',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/patients', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('user_patients', [
            'user_id' => $user->id,
            'emergency_contact_name' => 'Contato Emergência',
        ]);
    }

    public function test_update_modifies_patient(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $payload = [
            'user_id' => $user->id,
            'emergency_contact_name' => 'Contato Atualizado',
            'emergency_contact_phone' => '11888888888',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/patients/'.$patient->user_patient_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('user_patients', [
            'user_patient_id' => $patient->user_patient_id,
            'emergency_contact_name' => 'Contato Atualizado',
        ]);
    }

    public function test_delete_removes_patient(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/patients/'.$patient->user_patient_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('user_patients', [
            'user_patient_id' => $patient->user_patient_id,
        ]);
    }

    public function test_show_returns_patient(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $patient = UserPatient::factory()->create(['user_id' => $user->id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/patients/'.$patient->user_patient_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.user_patient_id', $patient->user_patient_id);
    }

    public function test_sync_returns_changed_and_deleted_patients(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        
        $patient1 = UserPatient::factory()->create(['user_id' => $user1->id]);
        $patient2 = UserPatient::factory()->create(['user_id' => $user2->id]);
        $patient3 = UserPatient::factory()->create(['user_id' => $user1->id]);
        
        $patient3->delete();
        $since = Carbon::now()->subHour();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/patients/sync?updated_since='.urlencode($since->toIso8601String()) . '&business_id=' . $ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('changed', $data);
        $this->assertArrayHasKey('deleted', $data);
        $this->assertArrayHasKey('serverTime', $data);
    }
}
