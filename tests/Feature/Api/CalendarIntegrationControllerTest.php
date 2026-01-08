<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\CalendarIntegration;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class CalendarIntegrationControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $businessUnit = BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => $businessUnit->business_unit_id]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'businessUnit', 'user', 'role', 'token');
    }

    public function test_index_filters_by_business_id(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $integration1 = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'provider' => 'google',
            'is_active' => true,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $businessUnit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);
        $professional2 = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional2->id, 'business_id' => $business2->business_id, 'role_id' => $ctx['role']->role_id]);
        $integration2 = CalendarIntegration::factory()->create([
            'business_id' => $business2->business_id,
            'business_unit_id' => $businessUnit2->business_unit_id,
            'user_id' => $professional2->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/calendar-integrations?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_calendar_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'integration_type' => 'calendar',
            'provider' => 'google',
            'access_token' => 'token123',
            'refresh_token' => 'refresh123',
            'token_expiry' => now()->addHour()->toIso8601String(),
            'calendar_id' => 'cal123',
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/calendar-integrations', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('calendar_integrations', [
            'business_id' => $ctx['business']->business_id,
            'user_id' => $professional->id,
            'provider' => 'google',
            'is_active' => true,
        ]);
    }

    public function test_update_modifies_calendar_integration(): void
    {
        $ctx = $this->bootTenant();
        $user = $ctx['user'];
        $integration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user->id,
            'provider' => 'google',
            'is_active' => true,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user->id,
            'integration_type' => 'calendar',
            'provider' => 'outlook',
            'access_token' => 'token456',
            'refresh_token' => 'refresh456',
            'token_expiry' => now()->addHour()->toIso8601String(),
            'calendar_id' => 'cal456',
            'is_active' => false,
        ];

        Log::info('CalendarIntegrationTest::before acting', [
            'token_user_id' => $user->id,
            'membership_business_ids' => $user->memberships()->pluck('business_id')->all(),
        ]);

        $token = $user->createToken('test')->plainTextToken;
        \Laravel\Sanctum\Sanctum::actingAs($user);

        Log::info('CalendarIntegrationTest::before request', [
            'business_id_header' => $ctx['business']->business_id,
            'business_slug' => $ctx['business']->slug,
            'integration_business_id' => $integration->business_id,
            'token_user_id' => $user->id,
            'membership_business_ids' => $user->memberships()->pluck('business_id')->all(),
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Slug', $ctx['business']->slug)
            ->withHeader('X-Business-Id', (string) $integration->business_id)
            ->putJson('/api/v1/calendar-integrations/'.$integration->calendar_integration_id, $payload);

        Log::info('CalendarIntegrationTest::response', [
            'status' => $res->status(),
            'body' => $res->json(),
        ]);

        $res->assertStatus(200);
        $this->assertDatabaseHas('calendar_integrations', [
            'calendar_integration_id' => $integration->calendar_integration_id,
            'provider' => 'outlook',
            'is_active' => false,
        ]);
    }

    public function test_delete_removes_calendar_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $integration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/calendar-integrations/'.$integration->calendar_integration_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('calendar_integrations', [
            'calendar_integration_id' => $integration->calendar_integration_id,
        ]);
    }

    public function test_show_returns_calendar_integration(): void
    {
        $ctx = $this->bootTenant();
        $professional = User::factory()->create();
        Membership::factory()->create(['user_id' => $professional->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $integration = CalendarIntegration::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $professional->id,
            'provider' => 'google',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/calendar-integrations/'.$integration->calendar_integration_id);

        $res->assertStatus(200);
        // Verificar qual campo está sendo retornado
        $content = $res->json('data');
        if (isset($content['calendar_integration_id'])) {
            $res->assertJsonPath('data.calendar_integration_id', $integration->calendar_integration_id);
        } else {
            $res->assertJsonPath('data.id', $integration->calendar_integration_id);
        }
        $res->assertJsonPath('data.provider', 'google');
    }
}
