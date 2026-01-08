<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class RegistrationMiddlewareTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_api_audit_logger_logs_registration_request(): void
    {
        Log::spy();

        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Test User',
            'email' => 'test@audit.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        // Verificar que logs foram criados
        Log::shouldHaveReceived('info')
            ->with('[API] Request', \Mockery::on(function ($data) {
                return isset($data['path']) &&
                       $data['path'] === 'api/v1/auth/register-user' &&
                       isset($data['body']['password']) &&
                       $data['body']['password'] === '[redacted]';
            }))
            ->once();

        Log::shouldHaveReceived('info')
            ->with('[API] Response', \Mockery::on(function ($data) {
                return isset($data['status']) && $data['status'] === 200;
            }))
            ->once();
    }

    public function test_api_audit_logger_redacts_passwords(): void
    {
        Log::spy();

        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Test User',
            'email' => 'test@redact.com',
            'password' => 'secretpassword123',
            'password_confirmation' => 'secretpassword123',
            'business_id' => $business->business_id,
        ];

        $this->postJson('/api/v1/auth/register-user', $payload);

        // Verificar que senha foi mascarada
        Log::shouldHaveReceived('info')
            ->with('[API] Request', \Mockery::on(function ($data) {
                return isset($data['body']['password']) &&
                       $data['body']['password'] === '[redacted]' &&
                       isset($data['body']['password_confirmation']) &&
                       $data['body']['password_confirmation'] === '[redacted]';
            }))
            ->once();
    }

    public function test_api_audit_logger_masks_email_in_logs(): void
    {
        Log::spy();

        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Test User',
            'email' => 'testuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $this->postJson('/api/v1/auth/register-user', $payload);

        // Verificar que email foi mascarado (primeiros 2 caracteres visíveis)
        Log::shouldHaveReceived('info')
            ->with('[API] Request', \Mockery::on(function ($data) {
                if (! isset($data['body']['email'])) {
                    return false;
                }
                $maskedEmail = $data['body']['email'];

                // Deve começar com 'te' e ter asteriscos
                return str_starts_with($maskedEmail, 'te') &&
                       str_contains($maskedEmail, '*') &&
                       str_ends_with($maskedEmail, '@example.com');
            }))
            ->once();
    }

    public function test_api_audit_logger_includes_request_id_in_response(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Test User',
            'email' => 'test@requestid.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);
        $this->assertNotEmpty($response->headers->get('X-Request-Id'));
    }

    public function test_api_audit_logger_logs_business_registration_with_nested_data(): void
    {
        Log::spy();

        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => 'Test Business',
                'market_vertical_id' => $marketVertical->market_vertical_id,
            ],
            'unit' => [
                'email' => 'unit@test.com',
            ],
            'user' => [
                'name' => 'Admin',
                'email' => 'admin@test.com',
                'password' => 'password123',
                'password_confirmation' => 'password123',
            ],
        ];

        $this->postJson('/api/v1/auth/register-business', $payload);

        // Verificar que senhas aninhadas foram mascaradas
        Log::shouldHaveReceived('info')
            ->with('[API] Request', \Mockery::on(function ($data) {
                return isset($data['body']['user']['password']) &&
                       $data['body']['user']['password'] === '[redacted]' &&
                       isset($data['body']['user']['password_confirmation']) &&
                       $data['body']['user']['password_confirmation'] === '[redacted]';
            }))
            ->once();
    }

    public function test_api_audit_logger_logs_error_responses(): void
    {
        Log::spy();

        $payload = [
            'name' => '',
            'email' => 'invalid',
            'password' => 'short',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422);

        // Verificar que erro foi logado
        Log::shouldHaveReceived('info')
            ->with('[API] Response', \Mockery::on(function ($data) {
                return isset($data['status']) &&
                       $data['status'] === 422 &&
                       isset($data['error_payload']);
            }))
            ->once();
    }
}
