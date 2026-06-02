<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Models\UserInvitation;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class InvitationAcceptTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_accepting_invitation_creates_user_and_active_membership(): void
    {
        $business = Business::factory()->create();
        $role = Role::factory()->create();
        [$plain, $hashed] = UserInvitation::generateToken();

        $invitation = UserInvitation::create([
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'email' => 'novo@example.com',
            'token' => $hashed,
            'status' => 'pending',
            'expires_at' => now()->addDay(),
        ]);

        $response = $this->postJson("/api/v1/invitations/{$plain}/accept", [
            'name' => 'Novo Usuário',
            'password' => 'Password!123',
            'password_confirmation' => 'Password!123',
        ]);

        $response->assertCreated();

        $user = User::where('email', 'novo@example.com')->first();
        $this->assertNotNull($user);
        $this->assertTrue(
            Membership::where('business_id', $business->business_id)
                ->where('user_id', $user->id)
                ->where('status', 'active')
                ->exists()
        );
        $this->assertSame('accepted', $invitation->fresh()->status);
    }

    public function test_invalid_token_is_rejected(): void
    {
        $this->postJson('/api/v1/invitations/inexistente/accept', [
            'name' => 'X',
            'password' => 'Password!123',
            'password_confirmation' => 'Password!123',
        ])->assertStatus(422);
    }

    public function test_expired_invitation_is_rejected(): void
    {
        $business = Business::factory()->create();
        [$plain, $hashed] = UserInvitation::generateToken();

        UserInvitation::create([
            'business_id' => $business->business_id,
            'email' => 'expirado@example.com',
            'token' => $hashed,
            'status' => 'pending',
            'expires_at' => now()->subHour(),
        ]);

        $this->postJson("/api/v1/invitations/{$plain}/accept", [
            'name' => 'Y',
            'password' => 'Password!123',
            'password_confirmation' => 'Password!123',
        ])->assertStatus(422);
    }
}
