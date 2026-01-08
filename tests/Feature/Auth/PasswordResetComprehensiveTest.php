<?php

namespace Tests\Feature\Auth;

use App\Models\Business;
use App\Models\Membership;
use App\Models\PasswordResetToken;
use App\Models\Role;
use App\Models\User;
use App\Notifications\PasswordResetNotification;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class PasswordResetComprehensiveTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_request_password_reset_sends_notification_and_stores_token(): void
    {
        Notification::fake();

        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'reset@test.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $response = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'reset@test.com',
        ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        Notification::assertSentTo($user, PasswordResetNotification::class);

        $token = PasswordResetToken::find('reset@test.com');
        $this->assertNotNull($token);
        $this->assertNotEmpty($token->token);
        $this->assertNotNull($token->created_at);
    }

    public function test_request_password_reset_with_nonexistent_email_returns_error(): void
    {
        $response = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'nonexistent@test.com',
        ]);

        $response->assertStatus(404)
            ->assertJson(['success' => false]);
    }

    public function test_request_password_reset_requires_email_field(): void
    {
        $response = $this->postJson('/api/v1/auth/forgot-password', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_request_password_reset_requires_valid_email_format(): void
    {
        $response = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'invalid-email',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_request_password_reset_throttles_requests(): void
    {
        Notification::fake();

        $user = User::factory()->create([
            'email' => 'throttle@test.com',
            'password' => Hash::make('password123'),
        ]);

        // Primeira requisição
        $response1 = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'throttle@test.com',
        ]);
        $response1->assertStatus(200);

        // Segunda requisição dentro do throttle (60 segundos)
        $response2 = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'throttle@test.com',
        ]);
        $response2->assertStatus(200)
            ->assertJson(['success' => true]);

        // Deve retornar sucesso mas não enviar nova notificação
        Notification::assertSentTimes(PasswordResetNotification::class, 1);
    }

    public function test_verify_password_reset_with_valid_token_returns_user_data(): void
    {
        $marketVertical = \App\Models\MarketVertical::factory()->create();
        $business = Business::factory()->create([
            'market_vertical_id' => $marketVertical->market_vertical_id,
        ]);

        $role = Role::firstOrCreate(
            ['slug' => 'admin'],
            ['role_name' => 'Administrador']
        );

        $user = User::factory()->create([
            'email' => 'verify@test.com',
            'password' => Hash::make('password123'),
        ]);

        Membership::create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'status' => 'active',
        ]);

        $rawToken = str_repeat('a', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'verify@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('verify@test.com').'&token='.urlencode($rawToken));

        $response->assertStatus(200)
            ->assertJson(['success' => true])
            ->assertJsonStructure([
                'success',
                'user' => ['id', 'name', 'email'],
                'business' => ['business_id'],
            ]);

        $this->assertEquals($user->email, $response->json('user.email'));
        $this->assertEquals($business->business_id, $response->json('business.business_id'));
    }

    public function test_verify_password_reset_with_invalid_token_returns_error(): void
    {
        $user = User::factory()->create([
            'email' => 'invalid@test.com',
            'password' => Hash::make('password123'),
        ]);

        $rawToken = str_repeat('a', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'invalid@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('invalid@test.com').'&token='.urlencode('wrongtoken'));

        $response->assertStatus(422)
            ->assertJson(['success' => false]);
    }

    public function test_verify_password_reset_with_expired_token_returns_error(): void
    {
        $user = User::factory()->create([
            'email' => 'expired@test.com',
            'password' => Hash::make('password123'),
        ]);

        $rawToken = str_repeat('a', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'expired@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()->subHours(2)]
        );

        $response = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('expired@test.com').'&token='.urlencode($rawToken));

        $response->assertStatus(422)
            ->assertJson(['success' => false]);
    }

    public function test_verify_password_reset_requires_email_and_token(): void
    {
        $response = $this->getJson('/api/v1/auth/forgot-password/verify');

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email', 'token']);
    }

    public function test_reset_password_updates_password_and_deletes_token(): void
    {
        $user = User::factory()->create([
            'email' => 'resetpass@test.com',
            'password' => Hash::make('oldpassword'),
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'resetpass@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'resetpass@test.com',
            'token' => $rawToken,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true])
            ->assertJsonStructure([
                'success',
                'message',
                'token',
                'user',
                'business',
                'businessUnit',
                'expiresAt',
            ]);

        $user->refresh();
        $this->assertTrue(Hash::check('newpassword123', $user->password));
        $this->assertNull(PasswordResetToken::find('resetpass@test.com'));
        $this->assertNotEmpty($response->json('token'));
    }

    public function test_reset_password_with_invalid_token_returns_error(): void
    {
        $user = User::factory()->create([
            'email' => 'invalidreset@test.com',
            'password' => Hash::make('oldpassword'),
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'invalidreset@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'invalidreset@test.com',
            'token' => 'wrongtoken',
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ]);

        $response->assertStatus(422)
            ->assertJson(['success' => false]);
    }

    public function test_reset_password_with_expired_token_returns_error(): void
    {
        $user = User::factory()->create([
            'email' => 'expiredreset@test.com',
            'password' => Hash::make('oldpassword'),
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'expiredreset@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()->subHours(2)]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'expiredreset@test.com',
            'token' => $rawToken,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ]);

        $response->assertStatus(422)
            ->assertJson(['success' => false]);
    }

    public function test_reset_password_requires_password_confirmation(): void
    {
        $user = User::factory()->create([
            'email' => 'confirm@test.com',
            'password' => Hash::make('oldpassword'),
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'confirm@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'confirm@test.com',
            'token' => $rawToken,
            'password' => 'newpassword123',
            'password_confirmation' => 'differentpassword',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_reset_password_requires_minimum_password_length(): void
    {
        $user = User::factory()->create([
            'email' => 'minlength@test.com',
            'password' => Hash::make('oldpassword'),
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'minlength@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'minlength@test.com',
            'token' => $rawToken,
            'password' => 'short',
            'password_confirmation' => 'short',
        ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['password']);
    }

    public function test_reset_password_creates_new_auth_token(): void
    {
        $user = User::factory()->create([
            'email' => 'token@reset.com',
            'password' => Hash::make('oldpassword'),
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'token@reset.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'token@reset.com',
            'token' => $rawToken,
            'password' => 'newpassword123',
            'password_confirmation' => 'newpassword123',
        ]);

        $response->assertStatus(200);
        $token = $response->json('token');
        $this->assertNotEmpty($token);

        // Verificar que token foi criado
        $this->assertDatabaseHas('personal_access_tokens', [
            'tokenable_id' => $user->id,
            'tokenable_type' => User::class,
            'name' => 'api',
        ]);
    }

    public function test_cancel_password_reset_deletes_token(): void
    {
        $user = User::factory()->create([
            'email' => 'cancel@test.com',
            'password' => Hash::make('password123'),
        ]);

        $rawToken = str_repeat('c', 64);
        PasswordResetToken::updateOrCreate(
            ['email' => 'cancel@test.com'],
            ['token' => hash('sha256', $rawToken), 'created_at' => now()]
        );

        $response = $this->postJson('/api/v1/auth/forgot-password/cancel', [
            'email' => 'cancel@test.com',
            'token' => $rawToken,
        ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertNull(PasswordResetToken::find('cancel@test.com'));
    }

    public function test_cancel_password_reset_with_invalid_token_still_returns_success(): void
    {
        $response = $this->postJson('/api/v1/auth/forgot-password/cancel', [
            'email' => 'nonexistent@test.com',
            'token' => 'invalidtoken',
        ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);
    }

    public function test_cancel_password_reset_requires_email_and_token(): void
    {
        $response = $this->postJson('/api/v1/auth/forgot-password/cancel', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email', 'token']);
    }
}
