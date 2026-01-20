<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserRegistrationEdgeCasesTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_register_user_with_role_id_creates_membership_with_specific_role(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $customRole = Role::create([
            'slug' => 'custom-role',
            'role_name' => 'Custom Role',
        ]);

        $payload = [
            'name' => 'Usuario Com Role',
            'email' => 'user@role.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'role_id' => $customRole->role_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@role.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($customRole->role_id, $membership->role_id);
    }

    public function test_register_user_with_role_slug_creates_membership_with_specific_role(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $customRole = Role::create([
            'slug' => 'custom-role-slug',
            'role_name' => 'Custom Role Slug',
        ]);

        $payload = [
            'name' => 'Usuario Com Role Slug',
            'email' => 'user@roleslug.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'role_slug' => 'custom-role-slug',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@roleslug.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($customRole->role_id, $membership->role_id);
    }

    public function test_register_user_without_role_uses_patient_role_as_default(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Criar role patient
        $patientRole = Role::firstOrCreate(
            ['slug' => 'patient'],
            ['role_name' => 'Paciente']
        );

        $payload = [
            'name' => 'Usuario Patient',
            'email' => 'user@patient.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@patient.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($patientRole->role_id, $membership->role_id);
    }

    public function test_register_user_without_patient_role_falls_back_to_admin(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Limpar completamente a tabela roles para evitar conflitos
        DB::statement('TRUNCATE TABLE roles RESTART IDENTITY CASCADE');

        // Criar role admin para o controller usar como fallback
        $adminRole = Role::create([
            'slug' => 'admin',
            'role_name' => 'Administrador',
        ]);

        $payload = [
            'name' => 'Usuario Fallback',
            'email' => 'user@fallback.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@fallback.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);

        // Refresh admin role from DB to ensure we match what the observer found/used
        $adminRole = Role::where('slug', 'admin')->first();
        $this->assertEquals($adminRole->role_id, $membership->role_id);
    }

    public function test_register_user_creates_patient_role_if_none_exists(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Não criar nenhuma role

        $payload = [
            'name' => 'Usuario Sem Role',
            'email' => 'user@norole.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        // Verificar que role patient foi criada
        $patientRole = Role::where('slug', 'patient')->first();
        $this->assertNotNull($patientRole);
        $this->assertEquals('Paciente', $patientRole->role_name);

        $user = User::where('email', 'user@norole.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($patientRole->role_id, $membership->role_id);
    }

    public function test_register_user_with_invalid_role_id_returns_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Invalid Role',
            'email' => 'user@invalidrole.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'role_id' => 99999, // Role inexistente
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['role_id']);
    }

    public function test_register_user_with_invalid_role_slug_returns_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Invalid Role Slug',
            'email' => 'user@invalidroleslug.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'role_slug' => 'non-existent-role',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['role_slug']);
    }

    public function test_register_user_with_business_unit_id_creates_membership_with_unit(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business->business_id,
            'email' => 'unit@test.com',
        ]);

        $payload = [
            'name' => 'Usuario Com Unit',
            'email' => 'user@unit.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'business_unit_id' => $businessUnit->business_unit_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@unit.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        $this->assertEquals($businessUnit->business_unit_id, $membership->business_unit_id);
    }

    public function test_register_user_with_business_unit_id_from_different_business_ignores_unit(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business1 = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);
        $business2 = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $businessUnit = BusinessUnit::factory()->create([
            'business_id' => $business2->business_id, // Unit de outro business
            'email' => 'unit@other.com',
        ]);

        $payload = [
            'name' => 'Usuario Unit Wrong',
            'email' => 'user@unitwrong.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business1->business_id, // Business diferente
            'business_unit_id' => $businessUnit->business_unit_id, // Unit de outro business
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@unitwrong.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business1->business_id)
            ->first();

        $this->assertNotNull($membership);
        // Unit não deve ser atribuída porque pertence a outro business
        $this->assertNull($membership->business_unit_id);
    }

    public function test_register_user_with_invalid_business_unit_id_returns_validation_error(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Usuario Invalid Unit',
            'email' => 'user@invalidunit.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'business_unit_id' => 99999, // Unit inexistente
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business_unit_id']);
    }

    public function test_register_user_prioritizes_role_id_over_role_slug(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $roleById = Role::create([
            'slug' => 'role-by-id',
            'role_name' => 'Role By ID',
        ]);

        $roleBySlug = Role::create([
            'slug' => 'role-by-slug',
            'role_name' => 'Role By Slug',
        ]);

        $payload = [
            'name' => 'Usuario Priority',
            'email' => 'user@priority.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
            'role_id' => $roleById->role_id,
            'role_slug' => 'role-by-slug', // Deve ser ignorado
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'user@priority.com')->first();
        $membership = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($membership);
        // Deve usar role_id, não role_slug
        $this->assertEquals($roleById->role_id, $membership->role_id);
        $this->assertNotEquals($roleBySlug->role_id, $membership->role_id);
    }
}

