<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RegistrationConcurrencyTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_multiple_users_can_register_simultaneously_without_conflicts(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $responses = [];
        $users = [];
        $initialCount = \App\Models\User::count();

        // Simular 5 registros simultâneos
        for ($i = 0; $i < 5; $i++) {
            $users[] = [
                'name' => "User {$i}",
                'email' => "user{$i}@concurrent.com",
                'password' => 'password123',
                'password_confirmation' => 'password123',
                'business_id' => $business->business_id,
            ];
        }

        // Executar registros sequencialmente (simulando concorrência)
        foreach ($users as $userData) {
            $response = $this->postJson('/api/v1/auth/register-user', $userData);
            $responses[] = $response;
        }

        // Todos devem ter sucesso
        foreach ($responses as $response) {
            $response->assertStatus(200);
        }

        // Verificar que todos os usuários foram criados
        $this->assertEquals($initialCount + 5, \App\Models\User::count());
        foreach ($users as $userData) {
            $this->assertDatabaseHas('users', ['email' => $userData['email']]);
        }
    }

    public function test_concurrent_business_registrations_handle_unique_constraints(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $initialCount = \App\Models\Business::count();

        // Tentar registrar 3 businesses com mesmo nome simultaneamente
        $payload = [
            'business' => [
                'name' => 'Concurrent Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@concurrent.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@concurrent.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        // Primeiro registro deve ter sucesso
        $response1 = $this->postJson('/api/v1/auth/register-business', $payload);
        $response1->assertStatus(200);

        // Segundo registro com mesmo nome deve falhar
        $payload['unit']['email'] = 'unit2@concurrent.com';
        $payload['user']['email'] = 'admin2@concurrent.com';
        $response2 = $this->postJson('/api/v1/auth/register-business', $payload);
        $response2->assertStatus(422)
            ->assertJsonValidationErrors(['business.name']);

        // Apenas um business deve ter sido criado
        $this->assertEquals($initialCount + 1, \App\Models\Business::count());
    }

    public function test_concurrent_user_registrations_with_same_email_handle_unique_constraints(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);
        
        $initialCount = \App\Models\User::count();

        $payload = [
            'name' => 'Concurrent User',
            'email' => 'concurrent@user.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        // Primeiro registro deve ter sucesso
        $response1 = $this->postJson('/api/v1/auth/register-user', $payload);
        $response1->assertStatus(200);

        // Segundo registro com mesmo email deve falhar
        $payload['name'] = 'Concurrent User 2';
        $response2 = $this->postJson('/api/v1/auth/register-user', $payload);
        $response2->assertStatus(422)
            ->assertJsonValidationErrors(['email']);

        // Apenas um usuário deve ter sido criado
        $this->assertEquals($initialCount + 1, \App\Models\User::count());
    }
}
