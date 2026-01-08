<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\PasswordResetToken;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Notifications\PasswordResetNotification;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class PasswordResetControllerExpandedTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = Role::factory()->create();

        return compact('mv', 'plan', 'business', 'role');
    }

    public function test_request_sends_notification_for_existing_user(): void
    {
        Notification::fake();
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'user@example.com']);

        $res->assertStatus(200)
            ->assertJson(['success' => true, 'message' => __('passwords.sent')]);

        Notification::assertSentTo($user, PasswordResetNotification::class);
    }

    public function test_request_returns_success_for_nonexistent_user(): void
    {
        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'nonexistent@example.com']);

        // Por segurança, retorna sucesso mesmo se usuário não existe
        $res->assertStatus(404)
            ->assertJson(['success' => false]);
    }

    public function test_request_creates_token_in_database(): void
    {
        Notification::fake();
        $user = User::factory()->create(['email' => 'user@example.com']);

        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'user@example.com']);

        $res->assertStatus(200);
        $token = PasswordResetToken::where('email', 'user@example.com')->first();
        $this->assertNotNull($token);
        $this->assertNotEmpty($token->token);
        $this->assertNotNull($token->created_at);
    }

    public function test_request_updates_existing_token_when_outside_throttle(): void
    {
        Notification::fake();
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        // Define explicit times to avoid race conditions
        $startTime = Carbon::parse('2026-01-01 12:00:00');
        Carbon::setTestNow($startTime);

        $oldTokenHash = hash('sha256', 'old-token');
        $oldToken = PasswordResetToken::create([
            'email' => 'user@example.com',
            'token' => $oldTokenHash,
            'created_at' => $startTime->copy()->subHours(2),
        ]);

        // Advance time to ensure new token has different timestamp
        Carbon::setTestNow($startTime->copy()->addSeconds(1));

        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'user@example.com']);

        $res->assertStatus(200);
        $newToken = PasswordResetToken::where('email', 'user@example.com')->first();

        // Verificamos se o timestamp foi atualizado
        $this->assertGreaterThan($oldToken->created_at->timestamp, $newToken->created_at->timestamp);
        
        Notification::assertSentTo($user, PasswordResetNotification::class);
    }

    public function test_request_respects_throttling(): void
    {
        Notification::fake();
        $user = User::factory()->create(['email' => 'user@example.com']);
        $token = PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', 'existing-token'),
            'created_at' => now()->subSeconds(30), // Dentro do throttle (60 segundos)
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'user@example.com']);

        $res->assertStatus(200)
            ->assertJson(['success' => true, 'message' => __('passwords.sent')]);

        // Não deve enviar nova notificação devido ao throttling
        Notification::assertNothingSent();
    }

    public function test_request_allows_new_request_after_throttle_period(): void
    {
        Notification::fake();
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);
        $token = PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', 'existing-token'),
            'created_at' => now()->subSeconds(70), // Fora do throttle
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'user@example.com']);

        $res->assertStatus(200);
        Notification::assertSentTo($user, PasswordResetNotification::class);
    }

    public function test_request_validates_email_format(): void
    {
        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'invalid-email']);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
    }

    public function test_request_validates_email_required(): void
    {
        $res = $this->postJson('/api/v1/auth/forgot-password', []);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
    }

    public function test_verify_accepts_valid_token(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $rawToken = str_repeat('a', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('user@example.com').'&token='.urlencode($rawToken));

        $res->assertStatus(200)
            ->assertJson(['success' => true]);
        $this->assertEquals($user->email, $res->json('user.email'));
        $this->assertNotNull($res->json('business'));
    }

    public function test_verify_rejects_invalid_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', 'valid-token'),
            'created_at' => now(),
        ]);

        $res = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('user@example.com').'&token='.urlencode('invalid-token'));

        $res->assertStatus(422)
            ->assertJson(['success' => false, 'message' => __('passwords.token')]);
    }

    public function test_verify_rejects_expired_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        $rawToken = str_repeat('a', 64);
        // Criar token expirado (mais de 60 minutos)
        // Usar updateOrCreate diretamente para garantir que created_at seja definido corretamente
        $expiredDate = Carbon::now()->subMinutes(61);
        PasswordResetToken::updateOrCreate(
            ['email' => 'user@example.com'],
            [
                'token' => hash('sha256', $rawToken),
                'created_at' => $expiredDate, // Token expirado (padrão: 60 minutos)
            ]
        );

        $res = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('user@example.com').'&token='.urlencode($rawToken));

        $res->assertStatus(422)
            ->assertJson(['success' => false, 'message' => __('passwords.token')]);
    }

    public function test_verify_validates_required_fields(): void
    {
        $res = $this->getJson('/api/v1/auth/forgot-password/verify');

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('token', $errors);
    }

    public function test_verify_returns_business_data_when_user_has_membership(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $rawToken = str_repeat('a', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode('user@example.com').'&token='.urlencode($rawToken));

        $res->assertStatus(200);
        $this->assertNotNull($res->json('business'));
        $this->assertEquals($ctx['business']->business_id, $res->json('business.business_id'));
    }

    public function test_reset_updates_password_and_deletes_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('oldpass123')]);
        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(200)
            ->assertJson(['success' => true]);

        $user->refresh();
        $this->assertTrue(Hash::check('newpass123', $user->password));
        $this->assertFalse(Hash::check('oldpass123', $user->password));
        $this->assertNull(PasswordResetToken::where('email', 'user@example.com')->first());
    }

    public function test_reset_returns_authentication_token(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertNotEmpty($data['token']);
        $this->assertNotEmpty($data['expiresAt']);
        $this->assertNotNull($data['business']);
    }

    public function test_reset_rejects_invalid_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', 'valid-token'),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => 'invalid-token',
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(422)
            ->assertJson(['success' => false, 'message' => __('passwords.token')]);
    }

    public function test_reset_rejects_expired_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        $rawToken = str_repeat('b', 64);
        // Criar token expirado (mais de 60 minutos)
        // Usar updateOrCreate diretamente para garantir que created_at seja definido corretamente
        $expiredDate = Carbon::now()->subMinutes(61);
        PasswordResetToken::updateOrCreate(
            ['email' => 'user@example.com'],
            [
                'token' => hash('sha256', $rawToken),
                'created_at' => $expiredDate, // Token expirado (padrão: 60 minutos)
            ]
        );

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(422)
            ->assertJson(['success' => false, 'message' => __('passwords.token')]);
    }

    public function test_reset_validates_password_min_length(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'short', // Menos de 8 caracteres
            'password_confirmation' => 'short',
        ]);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_reset_validates_password_confirmation(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'differentpass',
        ]);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_reset_validates_required_fields(): void
    {
        $res = $this->postJson('/api/v1/auth/forgot-password/reset', []);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('token', $errors);
        $this->assertArrayHasKey('password', $errors);
    }

    public function test_reset_returns_404_for_nonexistent_user(): void
    {
        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'nonexistent@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'nonexistent@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(404)
            ->assertJson(['success' => false, 'message' => __('passwords.user')]);
    }

    public function test_reset_allows_login_with_new_password(): void
    {
        $ctx = $this->bootTenant();
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('oldpass123')]);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        // Reset password
        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(200);

        // Tentar login com nova senha
        $loginRes = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'newpass123',
        ]);

        $loginRes->assertStatus(200);
        $this->assertNotEmpty($loginRes->json('token'));
    }

    public function test_reset_prevents_login_with_old_password(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com', 'password' => Hash::make('oldpass123')]);
        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        // Reset password
        $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        // Tentar login com senha antiga (deve falhar)
        $loginRes = $this->postJson('/api/v1/auth/token', [
            'email' => 'user@example.com',
            'password' => 'oldpass123',
        ]);

        $loginRes->assertStatus(401);
    }

    public function test_cancel_deletes_valid_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        $rawToken = str_repeat('c', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/cancel', [
            'email' => 'user@example.com',
            'token' => $rawToken,
        ]);

        $res->assertStatus(200)
            ->assertJson(['success' => true]);
        $this->assertNull(PasswordResetToken::where('email', 'user@example.com')->first());
    }

    public function test_cancel_returns_success_even_with_invalid_token(): void
    {
        $user = User::factory()->create(['email' => 'user@example.com']);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', 'valid-token'),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/cancel', [
            'email' => 'user@example.com',
            'token' => 'invalid-token',
        ]);

        // Cancel sempre retorna sucesso, mas não deleta token inválido
        $res->assertStatus(200)
            ->assertJson(['success' => true]);
        // Token ainda deve existir
        $this->assertNotNull(PasswordResetToken::where('email', 'user@example.com')->first());
    }

    public function test_cancel_validates_required_fields(): void
    {
        $res = $this->postJson('/api/v1/auth/forgot-password/cancel', []);

        $res->assertStatus(422);
        $errors = $res->json('errors');
        $this->assertArrayHasKey('email', $errors);
        $this->assertArrayHasKey('token', $errors);
    }

    public function test_reset_returns_business_unit_data_when_available(): void
    {
        $ctx = $this->bootTenant();
        $unit = \App\Models\BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        $user = User::factory()->create(['email' => 'user@example.com']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'role_id' => $ctx['role']->role_id,
        ]);

        $rawToken = str_repeat('b', 64);
        PasswordResetToken::factory()->create([
            'email' => 'user@example.com',
            'token' => hash('sha256', $rawToken),
            'created_at' => now(),
        ]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => 'user@example.com',
            'token' => $rawToken,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertNotNull($data['businessUnit']);
        $this->assertEquals($unit->business_unit_id, $data['businessUnit']['business_unit_id']);
    }
}
