<?php

namespace Tests\Feature\Auth;

use App\Models\MarketVertical;
use Tests\TestCase;

class SimpleApiTest extends TestCase
{
    public function test_api_without_transaction(): void
    {
        // Limpar tabelas antes do teste
        \DB::table('businesses')->delete();
        \DB::table('business_units')->delete();
        \DB::table('users')->delete();
        \DB::table('memberships')->delete();

        $marketVertical = MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test API Business',
                'domain' => 'testapi.com',
                'slug' => 'testapi-business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'name' => 'Test Unit',
                'email' => 'test@testapi.com',
                'timezone' => 'America/Sao_Paulo',
            ],
            'user' => [
                'name' => 'Test User',
                'email' => 'testuser@testapi.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        dump('Response status: ' . $response->status());
        dump('Response content:', $response->json());

        $response->assertStatus(200);

        // Verificar se os dados foram criados
        $businessCount = \DB::table('businesses')->where('name', 'Test API Business')->count();
        dump('Business count after API: ' . $businessCount);

        $this->assertGreaterThan(0, $businessCount);
    }
}
