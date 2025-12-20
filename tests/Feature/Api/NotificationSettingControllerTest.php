<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\NotificationSetting;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NotificationSettingControllerTest extends TestCase
{
    use RefreshDatabase;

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
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $setting1 = NotificationSetting::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'email_alerts' => true,
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $setting2 = NotificationSetting::factory()->create(['business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/notification-settings?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_store_creates_notification_setting(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'email_alerts' => true,
            'msg_alerts' => true,
            'appointment_reminders' => true,
            'marketing_emails' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/notification-settings', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('notification_settings', [
            'business_id' => $ctx['business']->business_id,
            'user_id' => $user1->id,
            'email_alerts' => true,
            'marketing_emails' => false,
        ]);
    }

    public function test_update_modifies_notification_setting(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $setting = NotificationSetting::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'email_alerts' => true,
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'email_alerts' => false,
            'msg_alerts' => true,
            'appointment_reminders' => false,
            'marketing_emails' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/notification-settings/'.$setting->notification_setting_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('notification_settings', [
            'notification_setting_id' => $setting->notification_setting_id,
            'email_alerts' => false,
            'marketing_emails' => true,
        ]);
    }

    public function test_delete_removes_notification_setting(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $setting = NotificationSetting::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/notification-settings/'.$setting->notification_setting_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('notification_settings', [
            'notification_setting_id' => $setting->notification_setting_id,
        ]);
    }

    public function test_show_returns_notification_setting(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $setting = NotificationSetting::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'email_alerts' => true,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/notification-settings/'.$setting->notification_setting_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.notification_setting_id', $setting->notification_setting_id);
        $res->assertJsonPath('data.email_alerts', true);
    }
}
