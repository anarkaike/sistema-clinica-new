<?php

namespace Tests\Feature;

use App\Models\PasswordResetToken;
use App\Models\User;
use App\Notifications\PasswordResetNotification;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_request_sends_notification_and_stores_token(): void
    {
        Notification::fake();
        $user = User::query()->create(['name' => 'Alice', 'email' => 'alice@example.com', 'password' => bcrypt('12345678')]);

        $res = $this->postJson('/api/v1/auth/forgot-password', ['email' => $user->email]);
        $res->assertStatus(200)->assertJson(['success' => true]);

        Notification::assertSentTo($user, PasswordResetNotification::class);
        $rec = PasswordResetToken::query()->whereKey($user->email)->first();
        $this->assertNotNull($rec);
        $this->assertNotEmpty($rec->token);
        $this->assertNotNull($rec->created_at);
    }

    public function test_verify_accepts_valid_token(): void
    {
        $user = User::query()->create(['name' => 'Bob', 'email' => 'bob@example.com', 'password' => bcrypt('12345678')]);
        $raw = str_repeat('a', 64);
        PasswordResetToken::query()->updateOrCreate(['email' => $user->email], ['token' => hash('sha256', $raw), 'created_at' => now()]);

        $res = $this->getJson('/api/v1/auth/forgot-password/verify?email='.urlencode($user->email).'&token='.urlencode($raw));
        $res->assertStatus(200)->assertJson(['success' => true]);
        $this->assertEquals($user->email, $res->json('user.email'));
    }

    public function test_reset_updates_password_and_deletes_token(): void
    {
        $user = User::query()->create(['name' => 'Carol', 'email' => 'carol@example.com', 'password' => bcrypt('oldpass123')]);
        $raw = str_repeat('b', 64);
        PasswordResetToken::query()->updateOrCreate(['email' => $user->email], ['token' => hash('sha256', $raw), 'created_at' => now()]);

        $res = $this->postJson('/api/v1/auth/forgot-password/reset', [
            'email' => $user->email,
            'token' => $raw,
            'password' => 'newpass123',
            'password_confirmation' => 'newpass123',
        ]);
        $res->assertStatus(200)->assertJson(['success' => true]);

        $user->refresh();
        $this->assertTrue(password_verify('newpass123', (string) $user->password));
        $this->assertNull(PasswordResetToken::query()->whereKey($user->email)->first());
        $this->assertNotEmpty($res->json('token'));
    }

    public function test_cancel_deletes_token(): void
    {
        $email = 'dave@example.com';
        $raw = str_repeat('c', 64);
        User::query()->create(['name' => 'Dave', 'email' => $email, 'password' => bcrypt('12345678')]);
        PasswordResetToken::query()->updateOrCreate(['email' => $email], ['token' => hash('sha256', $raw), 'created_at' => now()]);

        $res = $this->postJson('/api/v1/auth/forgot-password/cancel', ['email' => $email, 'token' => $raw]);
        $res->assertStatus(200)->assertJson(['success' => true]);
        $this->assertNull(PasswordResetToken::query()->whereKey($email)->first());
    }
}
