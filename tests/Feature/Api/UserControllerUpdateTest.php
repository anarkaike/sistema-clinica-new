<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserControllerUpdateTest extends TestCase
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

    public function test_update_modifies_user_name(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['name' => 'Nome Original']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertEquals('Nome Atualizado', $data['name']);

        $this->assertDatabaseHas('users', [
            'id' => $targetUser->id,
            'name' => 'Nome Atualizado',
        ]);
    }

    public function test_update_modifies_user_email(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['email' => 'original@example.com', 'name' => 'Usuário Original']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Usuário Original', // Manter name obrigatório
            'email' => 'atualizado@example.com',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('users', [
            'id' => $targetUser->id,
            'email' => 'atualizado@example.com',
        ]);
    }

    public function test_update_validates_email_uniqueness(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['email' => 'original@example.com']);
        $existingUser = User::factory()->create(['email' => 'existente@example.com']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'email' => 'existente@example.com',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
    }

    public function test_update_allows_same_email_for_same_user(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['email' => 'original@example.com', 'name' => 'Usuário Original']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Usuário Original', // Manter name obrigatório
            'email' => 'original@example.com', // Mesmo email
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(200); // Deve permitir manter o mesmo email
    }

    public function test_update_modifies_user_password(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['password' => Hash::make('senha_antiga'), 'name' => 'Usuário Teste']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Usuário Teste', // Manter name obrigatório
            'password' => 'nova_senha123',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(200);

        $targetUser->refresh();
        $this->assertTrue(Hash::check('nova_senha123', $targetUser->password));
        $this->assertFalse(Hash::check('senha_antiga', $targetUser->password));
    }

    public function test_update_modifies_optional_fields(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['name' => 'Usuário Teste']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Usuário Teste', // Manter name obrigatório
            'full_name' => 'Nome Completo Atualizado',
            'phone' => '+5511888888888',
            'cpf' => '98765432100',
            'birth_date' => '1985-05-15',
            'is_active' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('users', [
            'id' => $targetUser->id,
            'full_name' => 'Nome Completo Atualizado',
            'phone' => '+5511888888888',
            'cpf' => '98765432100',
            'is_active' => false,
        ]);
    }

    public function test_update_requires_authentication(): void
    {
        $targetUser = User::factory()->create();

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this->patchJson('/api/v1/users/'.$targetUser->id, $payload);
        $res->assertStatus(401);
    }

    public function test_update_returns_404_for_nonexistent_user(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/99999', $payload);

        $res->assertStatus(404);
    }

    public function test_update_cannot_modify_user_from_different_business(): void
    {
        $ctx = $this->bootTenant();
        $otherBusiness = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $targetUser = User::factory()->create();
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $otherBusiness->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        // Deve retornar 404 ou 403 dependendo da implementação da policy
        $res->assertStatus(404);
    }

    public function test_update_validates_cpf_uniqueness(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['cpf' => '11111111111']);
        $existingUser = User::factory()->create(['cpf' => '22222222222']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'cpf' => '22222222222', // CPF já usado por outro usuário
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('cpf', $errors);
    }

    public function test_update_returns_404_for_soft_deleted_user(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create();
        $targetUser->delete(); // Soft delete
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'name' => 'Nome Atualizado',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->patchJson('/api/v1/users/'.$targetUser->id, $payload);

        $res->assertStatus(404);
    }
}
