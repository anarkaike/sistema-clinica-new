<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\UserInvitation;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class InvitationAcceptPageTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_pending_invitation_renders_accept_page_with_context(): void
    {
        $business = Business::factory()->create(['name' => 'Clínica Alpha']);
        [$plain, $hashed] = UserInvitation::generateToken();

        UserInvitation::create([
            'business_id' => $business->business_id,
            'email' => 'convidado@example.com',
            'token' => $hashed,
            'status' => 'pending',
            'expires_at' => now()->addDay(),
        ]);

        $this->get("/convite/{$plain}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/AcceptInvitePage')
                ->where('valid', true)
                ->where('token', $plain)
                ->where('email', 'convidado@example.com')
                ->where('businessName', 'Clínica Alpha')
            );
    }

    public function test_invalid_token_renders_page_marked_invalid(): void
    {
        $this->get('/convite/token-inexistente')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/AcceptInvitePage')
                ->where('valid', false)
                ->where('email', null)
                ->where('businessName', null)
            );
    }

    public function test_expired_invitation_renders_page_marked_invalid(): void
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

        $this->get("/convite/{$plain}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Auth/AcceptInvitePage')
                ->where('valid', false)
            );
    }
}
