<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class UserRegistrationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_register_user_with_business_slug_creates_user_and_membership(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'name' => 'Clinica Teste',
            'slug' => 'clinica-teste',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'email' => 'matriz@clinica-teste.com',
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_slug' => 'clinica-teste',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'message',
                'user',
                'business',
                'token',
                'expires_at',
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'usuario@teste.com',
            'name' => 'Usuario Teste',
        ]);

        $user = User::where('email', 'usuario@teste.com')->first();
        $this->assertNotNull($user);
        $this->assertTrue(Hash::check('password123', $user->password));

        // Verificar se membership foi criada (via UserObserver)
        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active',
        ]);
    }

    public function test_register_user_with_business_id_creates_user_and_membership(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'name' => 'Clinica Teste 2',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Teste 2',
            'email' => 'usuario2@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'usuario2@teste.com')->first();
        $this->assertNotNull($user);

        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active',
        ]);
    }

    public function test_register_user_with_x_business_id_header_creates_user_and_membership(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'name' => 'Clinica Teste 3',
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Teste 3',
            'email' => 'usuario3@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $response = $this->withHeaders([
            'X-Business-Id' => (string) $business->business_id,
        ])->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'usuario3@teste.com')->first();
        $this->assertNotNull($user);

        $this->assertDatabaseHas('memberships', [
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'status' => 'active',
        ]);
    }

    public function test_register_user_without_business_returns_error(): void
    {
        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(400)
            ->assertJson([
                'message' => 'Business context required for registration',
            ]);

        $this->assertDatabaseMissing('users', [
            'email' => 'usuario@teste.com',
        ]);
    }

    public function test_register_user_with_duplicate_email_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $initialCount = User::count();

        $existingUser = User::factory()->create([
            'email' => 'existing@teste.com',
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'existing@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);

        $this->assertEquals($initialCount + 1, User::count());
    }

    public function test_register_user_with_invalid_email_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'invalid-email',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_register_user_with_short_password_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'short',
            'password_confirmation' => 'short',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_register_user_with_mismatched_password_confirmation_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password456',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_register_user_with_missing_required_fields_returns_validation_errors(): void
    {
        $payload = [];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    public function test_register_user_with_invalid_business_id_returns_validation_error(): void
    {
        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => 99999,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business_id']);
    }

    public function test_register_user_with_invalid_business_slug_returns_validation_error(): void
    {
        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_slug' => 'non-existent-slug',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business_slug']);
    }

    public function test_register_user_returns_valid_token(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        $this->assertNotEmpty($data['token']);
        $this->assertNotEmpty($data['expires_at']);
        $this->assertTrue($data['success']);
    }

    public function test_register_user_creates_membership_with_admin_role(): void
    {
        // Limpar todas as tabelas relacionadas para garantir isolação total do teste
        DB::statement('TRUNCATE TABLE memberships, roles, role_permissions RESTART IDENTITY CASCADE');

        // Verificar se não há roles residuais
        $this->assertEquals(0, Role::count(), 'Roles table should be empty after truncate');

        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Criar role admin explicitamente para o teste
        $adminRole = Role::create([
            'slug' => 'admin',
            'role_name' => 'Administrador',
        ]);

        $payload = [
            'name' => 'Usuario Teste',
            'email' => 'usuario@teste.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'role_slug' => 'admin', // Especificar admin explicitamente
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'usuario@teste.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        // Refresh admin role from DB to ensure we match what the observer found/used
        $adminRole = Role::where('slug', 'admin')->first();

        $this->assertNotNull($membership);
        $this->assertEquals($adminRole->role_id, $membership->role_id);
        $this->assertEquals('active', $membership->status);
    }
}
