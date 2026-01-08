<?php

namespace Tests\Feature\Auth;

use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class BusinessRegistrationWebRouteTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_register_business_via_web_route_redirects_to_dashboard(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Web Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@web.com',
            ],
            'user' => [
                'name' => 'Admin Web',
                'email' => 'admin@web.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        // Requisição web (não JSON)
        $response = $this->post('/register/business', $payload);

        $response->assertRedirect('/dashboard');

        // Verificar que dados foram criados
        $this->assertDatabaseHas('businesses', ['name' => 'Web Business']);
        $this->assertDatabaseHas('users', ['email' => 'admin@web.com']);
    }

    public function test_register_business_via_web_route_creates_session(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Session Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@session.com',
            ],
            'user' => [
                'name' => 'Admin Session',
                'email' => 'admin@session.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->post('/register/business', $payload);

        $response->assertRedirect('/dashboard');

        // Verificar que sessão foi criada
        $this->assertNotNull(session('token'));
        $this->assertNotNull(session('user'));
        $this->assertEquals('admin@session.com', session('user.email'));
    }

    public function test_register_business_via_web_route_with_validation_errors_returns_back(): void
    {
        $payload = [
            'business' => [],
            'unit' => [],
            'user' => [],
        ];

        $response = $this->post('/register/business', $payload);

        $response->assertStatus(302);
        $response->assertSessionHasErrors([
            'business.name',
            'unit.email',
            'user.name',
            'user.email',
            'user.password',
        ]);
    }

    public function test_register_business_via_api_route_returns_json(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'API Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@api.com',
            ],
            'user' => [
                'name' => 'Admin API',
                'email' => 'admin@api.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'message',
                'user',
                'token',
                'expires_at',
            ]);
    }

    public function test_register_business_token_format_is_valid(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Token Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@token.com',
            ],
            'user' => [
                'name' => 'Admin Token',
                'email' => 'admin@token.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        // Token deve ser base64 válido
        $this->assertNotEmpty($data['token']);
        $decoded = base64_decode($data['token'], true);
        $this->assertNotFalse($decoded);
        $this->assertStringContainsString('admin@token.com', $decoded);
    }

    public function test_register_business_expires_at_is_valid_iso8601(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Expires Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@expires.com',
            ],
            'user' => [
                'name' => 'Admin Expires',
                'email' => 'admin@expires.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        // expires_at deve ser ISO8601 válido
        $this->assertNotEmpty($data['expires_at']);
        $timestamp = \Carbon\Carbon::parse($data['expires_at']);
        $this->assertInstanceOf(\Carbon\Carbon::class, $timestamp);

        // Deve ser aproximadamente 8 horas no futuro
        $expected = now()->addHours(8);
        $this->assertTrue($timestamp->diffInHours($expected) < 1);
    }
}
