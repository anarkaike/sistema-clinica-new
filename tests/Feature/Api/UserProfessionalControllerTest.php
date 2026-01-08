<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Models\UserProfessional;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserProfessionalControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_returns_user_professionals(): void
    {
        $ctx = $this->bootTenant();
        $professional1 = User::factory()->create();
        $professional2 = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        Membership::factory()->create(['user_id' => $professional2->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        UserProfessional::factory()->create(['user_id' => $professional1->id]);
        UserProfessional::factory()->create(['user_id' => $professional2->id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/user-professionals');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_store_creates_user_professional(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'user_id' => $professional->id,
            'bio' => 'Profissional experiente',
            'specialization' => 'Cardiologia',
            'license_number' => 'CRM12345',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/user-professionals', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('user_professionals', [
            'user_id' => $professional->id,
            'specialization' => 'Cardiologia',
            'license_number' => 'CRM12345',
        ]);
    }

    public function test_update_modifies_user_professional(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userProfessional = UserProfessional::factory()->create([
            'user_id' => $professional->id,
            'specialization' => 'Cardiologia',
        ]);

        $payload = [
            'user_id' => $professional->id,
            'bio' => 'Bio atualizada',
            'specialization' => 'Neurologia',
            'license_number' => 'CRM67890',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/user-professionals/'.$userProfessional->user_professional_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('user_professionals', [
            'user_professional_id' => $userProfessional->user_professional_id,
            'specialization' => 'Neurologia',
            'license_number' => 'CRM67890',
        ]);
    }

    public function test_delete_removes_user_professional(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userProfessional = UserProfessional::factory()->create(['user_id' => $professional->id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/user-professionals/'.$userProfessional->user_professional_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('user_professionals', [
            'user_professional_id' => $userProfessional->user_professional_id,
        ]);
    }

    public function test_show_returns_user_professional(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $userProfessional = UserProfessional::factory()->create([
            'user_id' => $professional->id,
            'specialization' => 'Cardiologia',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/user-professionals/'.$userProfessional->user_professional_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.user_professional_id', $userProfessional->user_professional_id);
        $res->assertJsonPath('data.specialization', 'Cardiologia');
    }
}
