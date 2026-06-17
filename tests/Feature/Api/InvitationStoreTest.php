<?php

namespace Tests\Feature\Api;

use App\Mail\UserInvitationMail;
use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Models\UserInvitation;
use Illuminate\Support\Facades\Mail;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class InvitationStoreTest extends TestCase
{
    use RefreshesPostgresDatabase;

    /**
     * @return array{0:User,1:Business,2:Role}
     */
    private function authedMember(): array
    {
        $business = Business::factory()->create();
        $role = Role::factory()->create();
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
        ]);

        return [$user, $business, $role];
    }

    public function test_role_id_is_required_when_creating_an_invitation(): void
    {
        Mail::fake();
        [$user, $business] = $this->authedMember();

        $this->actingAs($user)
            ->withHeaders(['X-Business-Id' => $business->business_id])
            ->postJson('/api/v1/invitations', [
                'email' => 'convidado@example.com',
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('role_id');

        Mail::assertNothingSent();
    }

    public function test_invitation_is_created_with_a_valid_role(): void
    {
        Mail::fake();
        [$user, $business, $role] = $this->authedMember();

        $this->actingAs($user)
            ->withHeaders(['X-Business-Id' => $business->business_id])
            ->postJson('/api/v1/invitations', [
                'email' => 'convidado@example.com',
                'role_id' => $role->role_id,
            ])
            ->assertCreated();

        $this->assertTrue(
            UserInvitation::where('business_id', $business->business_id)
                ->where('email', 'convidado@example.com')
                ->where('role_id', $role->role_id)
                ->where('status', 'pending')
                ->exists()
        );

        Mail::assertSent(UserInvitationMail::class);
    }
}
