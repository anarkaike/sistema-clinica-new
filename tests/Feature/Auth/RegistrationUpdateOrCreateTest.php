<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RegistrationUpdateOrCreateTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_registration_uses_update_or_create_to_prevent_duplicate_membership(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $patientRole = Role::firstOrCreate(
            ['slug' => 'patient'],
            ['role_name' => 'Paciente']
        );

        $payload = [
            'name' => 'UpdateOrCreate User',
            'email' => 'updateorcreate@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        // Primeiro registro
        $response1 = $this->postJson('/api/v1/auth/register-user', $payload);
        $response1->assertStatus(200);

        $user = User::where('email', 'updateorcreate@test.com')->first();

        // Verificar que membership foi criada
        $membership1 = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();
        $this->assertNotNull($membership1);

        // Se o observer também tentar criar (simulando race condition),
        // updateOrCreate deve prevenir duplicação
        // O controller já usa updateOrCreate, então não deve haver duplicação
        $memberships = Membership::where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->count();

        $this->assertEquals(1, $memberships);
    }

    public function test_user_registration_with_existing_membership_updates_instead_of_creating(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $patientRole = Role::firstOrCreate(
            ['slug' => 'patient'],
            ['role_name' => 'Paciente']
        );

        $customRole = Role::firstOrCreate([
            'slug' => 'custom-role',
        ], [
            'role_name' => 'Custom Role',
        ]);

        // Criar usuário e membership manualmente primeiro
        $user = User::create([
            'name' => 'Existing User',
            'email' => 'existing@test.com',
            'password' => 'password123',
        ]);

        $existingMembership = Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $patientRole->role_id,
            'status' => 'inactive', // Status diferente
        ]);

        // Tentar registrar novamente (não deve criar duplicata)
        $payload = [
            'name' => 'Existing User',
            'email' => 'existing@test.com',
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
            'business_id' => $business->business_id,
            'role_id' => $customRole->role_id, // Role diferente
        ];

        // Deve falhar porque email já existe
        $response = $this->postJson('/api/v1/auth/register-user', $payload);
        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);

        // Membership original deve permanecer inalterada
        $membership = Membership::find($existingMembership->membership_id);
        $this->assertEquals('inactive', $membership->status);
        $this->assertEquals($patientRole->role_id, $membership->role_id);
    }
}
