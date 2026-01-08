<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Laravel\Sanctum\PersonalAccessToken;
use Tests\TestCase;

class RegistrationTokenValidationTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_registration_token_contains_user_email(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $userEmail = 'token@test.com';

        $payload = [
            'name' => 'Token User',
            'email' => $userEmail,
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        // Token Sanctum possui formato tokenId|plainTextToken
        $tokenParts = explode('|', $data['token']);
        $this->assertCount(2, $tokenParts);

        $tokenId = (int) $tokenParts[0];
        $tokenRecord = \Laravel\Sanctum\PersonalAccessToken::find($tokenId);

        $this->assertNotNull($tokenRecord);
        $this->assertEquals($userEmail, $tokenRecord->tokenable->email);
    }

    public function test_registration_token_contains_timestamp(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $beforeTime = now()->timestamp;

        $payload = [
            'name' => 'Timestamp User',
            'email' => 'timestamp@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $afterTime = now()->timestamp;

        $response->assertStatus(200);
        $data = $response->json();

        $tokenParts = explode('|', $data['token']);
        $this->assertCount(2, $tokenParts);

        $tokenId = (int) $tokenParts[0];
        $tokenRecord = \Laravel\Sanctum\PersonalAccessToken::find($tokenId);
        $this->assertNotNull($tokenRecord);

        $tokenTimestamp = $tokenRecord->created_at->timestamp;
        $this->assertGreaterThanOrEqual($beforeTime, $tokenTimestamp);
        $this->assertLessThanOrEqual($afterTime, $tokenTimestamp);
    }

    public function test_business_registration_token_format(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $userEmail = 'businesstoken@test.com';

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
                'email' => $userEmail,
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        // Verificar formato do token
        $decoded = base64_decode($data['token'], true);
        $this->assertNotFalse($decoded);
        $this->assertStringContainsString($userEmail, $decoded);

        // Verificar que tem pipe separator
        $parts = explode('|', $decoded);
        $this->assertCount(2, $parts);
    }

    public function test_registration_token_expires_at_is_future(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Expires User',
            'email' => 'expires@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        $expiresAt = \Carbon\Carbon::parse($data['expires_at']);
        $this->assertTrue($expiresAt->isFuture());
        $this->assertTrue($expiresAt->isAfter(now()));
    }

    public function test_registration_token_expires_at_is_approximately_8_hours(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Hours User',
            'email' => 'hours@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);
        $data = $response->json();

        $expiresAt = \Carbon\Carbon::parse($data['expires_at']);
        $expected = now()->addHours(8);

        // Deve estar dentro de 1 minuto de diferença (tolerância para execução)
        $diffInMinutes = abs($expiresAt->diffInMinutes($expected));
        $this->assertLessThan(1, $diffInMinutes);
    }
}
