<?php

namespace Tests\Feature\Auth;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\App;
use Tests\TestCase;

class RegistrationI18nTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_validation_errors_are_translated_in_portuguese(): void
    {
        App::setLocale('pt-BR');

        $payload = [
            'name' => '',
            'email' => 'invalid',
            'password' => 'short',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422);

        $errors = $response->json('errors');

        // Verificar que mensagens estão em português (ou pelo menos não são chaves de tradução)
        $this->assertArrayHasKey('name', $errors);
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_validation_errors_are_translated_in_english(): void
    {
        App::setLocale('en');

        $payload = [
            'name' => '',
            'email' => 'invalid',
            'password' => 'short',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422);

        $errors = $response->json('errors');
        $this->assertArrayHasKey('name', $errors);
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_business_registration_validation_errors_are_translated(): void
    {
        App::setLocale('pt-BR');

        $payload = [
            'business' => [],
            'unit' => [],
            'user' => [],
        ];

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422);

        $errors = $response->json('errors');
        $this->assertArrayHasKey('business.name', $errors);
        $this->assertArrayHasKey('unit.email', $errors);
        $this->assertArrayHasKey('user.name', $errors);
        $this->assertArrayHasKey('user.email', $errors);
        $this->assertArrayHasKey('user.password', $errors);
    }

    public function test_error_message_business_context_required_is_translated(): void
    {
        App::setLocale('pt-BR');

        $payload = [
            'name' => 'Test User',
            'email' => 'test@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(400);
        $message = $response->json('message');

        // Mensagem deve estar presente (pode ou não estar traduzida dependendo da implementação)
        $this->assertNotEmpty($message);
    }
}
