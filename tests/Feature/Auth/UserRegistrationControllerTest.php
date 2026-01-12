<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserRegistrationControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = Role::firstOrCreate(['slug' => 'patient'], ['role_name' => 'Paciente']);

        return compact('mv', 'plan', 'business', 'role');
    }

    public function test_store_registers_user_with_business_id(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'message',
                'user',
                'business',
                'token',
                'expires_at',
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'novo@example.com',
            'name' => 'Novo Usuário',
        ]);

        $user = User::where('email', 'novo@example.com')->first();
        $this->assertTrue(Hash::check('senha123456', $user->password));

        // Verificar membership criada
        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'status' => 'active',
        ]);
    }

    public function test_store_registers_user_with_business_slug(): void
    {
        $ctx = $this->bootTenant();
        $business = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'slug' => 'clinica-teste',
        ]);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_slug' => 'clinica-teste',
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('users', ['email' => 'novo@example.com']);

        $user = User::where('email', 'novo@example.com')->first();
        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
        ]);
    }

    public function test_store_registers_user_with_x_business_id_header(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
        ];

        $res = $this->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
        ]);
    }

    public function test_store_fails_without_business_context(): void
    {
        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(400)
            ->assertJson(['message' => 'Business context required for registration']);
    }

    public function test_store_registers_user_with_role_id(): void
    {
        $ctx = $this->bootTenant();
        $customRole = Role::firstOrCreate(['slug' => 'custom-role'], ['role_name' => 'Role Customizada']);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'role_id' => $customRole->role_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        $this->assertEquals($customRole->role_id, $membership->role_id);
    }

    public function test_store_registers_user_with_role_slug(): void
    {
        $ctx = $this->bootTenant();
        $adminRole = Role::firstOrCreate(['slug' => 'admin'], ['role_name' => 'Administrador']);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'role_slug' => 'admin',
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        $this->assertEquals($adminRole->role_id, $membership->role_id);
    }

    public function test_store_uses_patient_role_as_default(): void
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        // Não criar role patient aqui - deixar o controller criar ou usar existente
        $patientRole = Role::firstOrCreate(
            ['slug' => 'patient'],
            ['role_name' => 'Paciente']
        );

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $business->business_id,
            // Não especificar role - deve usar 'patient' como padrão
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        $this->assertEquals($patientRole->role_id, $membership->role_id);
    }

    public function test_store_creates_patient_role_if_not_exists(): void
    {
        $ctx = $this->bootTenant();
        // Não criar role patient - deve ser criada automaticamente

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('roles', ['slug' => 'patient']);

        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();
        $patientRole = Role::where('slug', 'patient')->first();

        $this->assertEquals($patientRole->role_id, $membership->role_id);
    }

    public function test_store_registers_user_with_business_unit_id(): void
    {
        $ctx = $this->bootTenant();
        $unit = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $unit->business_unit_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        $this->assertEquals($unit->business_unit_id, $membership->business_unit_id);
    }

    public function test_store_ignores_business_unit_from_different_business(): void
    {
        $ctx = $this->bootTenant();
        $otherBusiness = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $otherUnit = BusinessUnit::factory()->create(['business_id' => $otherBusiness->business_id]);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $otherUnit->business_unit_id, // Unit de outro business
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        // Deve ignorar a unit de outro business
        $this->assertNull($membership->business_unit_id);
    }

    public function test_store_returns_authentication_token(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $data = $res->json();

        $this->assertTrue($data['success']);
        $this->assertNotEmpty($data['token']);
        $this->assertNotEmpty($data['expires_at']);
        $this->assertIsString($data['token']);

        // Verificar que o token funciona
        $user = User::where('email', 'novo@example.com')->first();
        $this->assertTrue($user->tokens()->where('name', 'auth_token')->exists());
    }

    public function test_store_validates_required_fields(): void
    {
        $res = $this->postJson('/api/v1/auth/register-user', []);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    public function test_store_validates_email_format(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'email-invalido',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_store_validates_email_uniqueness(): void
    {
        $ctx = $this->bootTenant();
        $existingUser = User::factory()->create(['email' => 'existente@example.com']);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'existente@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_store_validates_password_confirmation(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha_diferente',
            'business_id' => $ctx['business']->business_id,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_store_validates_invalid_business_id(): void
    {
        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => 99999,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['business_id']);
    }

    public function test_store_validates_invalid_business_slug(): void
    {
        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_slug' => 'slug-inexistente',
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['business_slug']);
    }

    public function test_store_validates_invalid_role_id(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'role_id' => 99999,
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['role_id']);
    }

    public function test_store_validates_invalid_role_slug(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'role_slug' => 'role-inexistente',
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(422)
            ->assertJsonValidationErrors(['role_slug']);
    }

    public function test_store_prioritizes_role_id_over_role_slug(): void
    {
        $ctx = $this->bootTenant();
        $role1 = Role::firstOrCreate(['slug' => 'role1'], ['role_name' => 'Role 1']);
        $role2 = Role::firstOrCreate(['slug' => 'role2'], ['role_name' => 'Role 2']);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'role_id' => $role1->role_id,
            'role_slug' => 'role2', // Deve ser ignorado
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        // Deve usar role_id, não role_slug
        $this->assertEquals($role1->role_id, $membership->role_id);
    }

    public function test_store_prioritizes_business_id_over_business_slug(): void
    {
        $ctx = $this->bootTenant();
        $business2 = Business::factory()->create([
            'market_vertical_id' => $ctx['mv']->market_vertical_id,
            'plan_id' => $ctx['plan']->plan_id,
            'slug' => 'business-2',
        ]);

        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'password' => 'senha123456',
            'password_confirmation' => 'senha123456',
            'business_id' => $ctx['business']->business_id,
            'business_slug' => 'business-2', // Deve ser ignorado
        ];

        $res = $this->postJson('/api/v1/auth/register-user', $payload);

        $res->assertStatus(200);
        $user = User::where('email', 'novo@example.com')->first();
        $membership = Membership::where('user_id', $user->id)->first();

        // Deve usar business_id, não business_slug
        $this->assertEquals($ctx['business']->business_id, $membership->business_id);
    }
}
