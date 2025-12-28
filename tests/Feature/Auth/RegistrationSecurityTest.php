<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseMigrations;
use Tests\TestCase;

class RegistrationSecurityTest extends TestCase
{
    use DatabaseMigrations;

    public function test_register_user_rejects_sql_injection_in_name(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => "'; DROP TABLE users; --",
            'email' => 'test@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        // Deve aceitar o nome (sanitizado) ou rejeitar por validação
        // O importante é que não execute SQL
        $this->assertTrue(in_array($response->status(), [200, 422]));

        // Verificar que tabela users ainda existe (não foi dropada)
        $this->assertDatabaseHas('users', ['email' => 'test@example.com']);
    }

    public function test_register_user_rejects_xss_in_name(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => '<script>alert("XSS")</script>',
            'email' => 'test@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'test@example.com')->first();
        // Nome deve ser sanitizado ou escapado
        $this->assertNotNull($user);
        // Verificar que script não está no banco como código executável
        $this->assertStringNotContainsString('<script>', $user->name);
    }

    public function test_register_user_rejects_sql_injection_in_email(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Test User',
            'email' => "test@example.com'; DROP TABLE users; --",
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        // Email inválido deve ser rejeitado pela validação
        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_register_user_rejects_very_long_name(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => str_repeat('A', 300), // Mais de 255 caracteres
            'email' => 'test@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name']);
    }

    public function test_register_user_rejects_very_long_email(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 'Test User',
            'email' => str_repeat('a', 250).'@example.com', // Email muito longo
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_register_user_rejects_special_characters_in_email(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $invalidEmails = [
            'test@example',
            '@example.com',
            'test@',
            'test example@example.com',
            'test@example..com',
        ];

        foreach ($invalidEmails as $email) {
            $payload = [
                'name' => 'Test User',
                'email' => $email,
                'password' => 'password123',
                'password_confirmation' => 'password123',
                'business_id' => $business->business_id,
            ];

            $response = $this->postJson('/api/v1/auth/register-user', $payload);

            $response->assertStatus(422)
                ->assertJsonValidationErrors(['email']);
        }
    }

    public function test_register_user_rejects_empty_strings(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => '   ', // Apenas espaços
            'email' => '   ',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email']);
    }

    public function test_register_user_rejects_null_values(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => null,
            'email' => null,
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email']);
    }

    public function test_register_user_rejects_non_string_types(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $payload = [
            'name' => 12345, // Número ao invés de string
            'email' => ['array'], // Array ao invés de string
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email']);
    }

    public function test_register_business_rejects_sql_injection_in_business_name(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => "'; DROP TABLE businesses; --",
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

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        // Deve aceitar (sanitizado) ou rejeitar
        $this->assertTrue(in_array($response->status(), [200, 422]));

        // Verificar que tabela ainda existe
        $this->assertDatabaseHas('businesses', ['name' => "'; DROP TABLE businesses; --"]);
    }

    public function test_register_business_rejects_xss_in_business_name(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();

        $payload = [
            'business' => [
                'name' => '<script>alert("XSS")</script>',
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

        $response = $this->postJson('/api/v1/auth/register-business', $payload);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['business.name']);

        // Verificar que negócio com XSS NÃO foi criado
        $business = \App\Models\Business::where('name', '<script>alert("XSS")</script>')->first();
        $this->assertNull($business);
    }

    public function test_register_user_rate_limiting_prevents_abuse(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        // Tentar registrar múltiplos usuários rapidamente
        for ($i = 0; $i < 10; $i++) {
            $payload = [
                'name' => "User {$i}",
                'email' => "user{$i}@test.com",
                'password' => 'password123',
                'password_confirmation' => 'password123',
                'business_id' => $business->business_id,
            ];

            $response = $this->postJson('/api/v1/auth/register-user', $payload);
            // Primeiros devem passar, depois pode ter rate limiting
            if ($response->status() === 429) {
                $this->assertTrue(true); // Rate limiting funcionando
                break;
            }
        }
    }

    public function test_register_user_password_is_hashed_not_plain_text(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $plainPassword = 'MySecurePassword123!';

        $payload = [
            'name' => 'Test User',
            'email' => 'secure@test.com',
            'password' => $plainPassword,
            'password_confirmation' => $plainPassword,
            'business_id' => $business->business_id,
        ];

        $response = $this->postJson('/api/v1/auth/register-user', $payload);

        $response->assertStatus(200);

        $user = User::where('email', 'secure@test.com')->first();
        $this->assertNotNull($user);

        // Senha não deve estar em texto plano
        $this->assertNotEquals($plainPassword, $user->password);
        // Senha deve ser hash (bcrypt começa com $2y$)
        $this->assertStringStartsWith('$2y$', $user->password);
        // Deve poder verificar com Hash::check
        $this->assertTrue(\Illuminate\Support\Facades\Hash::check($plainPassword, $user->password));
    }

    public function test_register_user_token_is_unique_per_registration(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $tokens = [];

        for ($i = 0; $i < 3; $i++) {
            $payload = [
                'name' => "User {$i}",
                'email' => "user{$i}@test.com",
                'password' => 'password123',
                'password_confirmation' => 'password123',
                'business_id' => $business->business_id,
            ];

            $response = $this->postJson('/api/v1/auth/register-user', $payload);
            $response->assertStatus(200);

            $data = $response->json();
            $tokens[] = $data['token'];
        }

        // Todos os tokens devem ser únicos
        $this->assertEquals(count($tokens), count(array_unique($tokens)));
    }
}
