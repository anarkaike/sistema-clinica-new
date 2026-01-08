<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RegistrationSessionTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_business_registration_creates_session_with_user_data(): void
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

        // Verificar dados da sessão
        $this->assertNotNull(session('token'));
        $this->assertNotNull(session('user'));
        $this->assertEquals('admin@session.com', session('user.email'));
        $this->assertEquals('Admin Session', session('user.name'));
        $this->assertNotNull(session('user.id'));
        $this->assertNotNull(session('user.business_id'));
        $this->assertNotNull(session('user.business_unit_id'));
    }

    public function test_business_registration_session_contains_correct_business_id(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Business ID Session',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@businessid.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@businessid.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->post('/register/business', $payload);

        $response->assertRedirect('/dashboard');

        $business = \App\Models\Business::where('name', 'Business ID Session')->first();
        $this->assertEquals($business->business_id, session('user.business_id'));
    }

    public function test_business_registration_session_contains_correct_business_unit_id(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Unit ID Session',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@unitid.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@unitid.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->post('/register/business', $payload);

        $response->assertRedirect('/dashboard');

        $unit = \App\Models\BusinessUnit::where('email', 'unit@unitid.com')->first();
        $this->assertEquals($unit->business_unit_id, session('user.business_unit_id'));
    }

    public function test_business_registration_session_expires_at_is_set(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Expires Session',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@expires.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@expires.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->post('/register/business', $payload);

        $response->assertRedirect('/dashboard');

        $this->assertNotNull(session('expires_at'));
        $expiresAt = \Carbon\Carbon::parse(session('expires_at'));
        $this->assertTrue($expiresAt->isFuture());
    }

    public function test_user_registration_does_not_create_web_session_via_api(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'API User',
            'email' => 'api@user.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        // API não deve criar sessão web (apenas retorna token)
        $this->assertNull(session('token'));
        $this->assertNull(session('user'));
    }

    public function test_business_registration_via_api_does_not_create_web_session(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'API Session Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@apisession.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@apisession.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);

        // API JSON não deve criar sessão web
        $this->assertNull(session('token'));
        $this->assertNull(session('user'));
    }
}
