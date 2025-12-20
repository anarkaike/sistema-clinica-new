<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\SystemNotification;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class SystemNotificationControllerTest extends TestCase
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

        $notification1 = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'title' => 'Notificação 1',
            'status' => 'unread',
        ]);

        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $notification2 = SystemNotification::factory()->create(['business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/system-notifications?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_index_supports_search(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $notification1 = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'title' => 'Nova mensagem importante',
            'message' => 'Você tem uma nova mensagem',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/system-notifications?search=importante');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_store_creates_system_notification(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'title' => 'Nova Notificação',
            'message' => 'Esta é uma nova notificação do sistema',
            'type' => 'info',
            'status' => 'unread',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/system-notifications', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('system_notifications', [
            'business_id' => $ctx['business']->business_id,
            'user_id' => $user1->id,
            'title' => 'Nova Notificação',
            'status' => 'unread',
        ]);
    }

    public function test_update_modifies_system_notification(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $notification = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'status' => 'unread',
        ]);

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'title' => 'Título Atualizado',
            'message' => 'Mensagem atualizada',
            'type' => 'warning',
            'status' => 'read',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/system-notifications/'.$notification->notification_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('system_notifications', [
            'notification_id' => $notification->notification_id,
            'title' => 'Título Atualizado',
            'status' => 'read',
        ]);
    }

    public function test_delete_removes_system_notification(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $notification = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/system-notifications/'.$notification->notification_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('system_notifications', [
            'notification_id' => $notification->notification_id,
        ]);
    }

    public function test_show_returns_system_notification(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $notification = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
            'title' => 'Notificação para Visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/system-notifications/'.$notification->notification_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.notification_id', $notification->notification_id);
        $res->assertJsonPath('data.title', 'Notificação para Visualizar');
    }

    public function test_sync_returns_changed_and_deleted_notifications(): void
    {
        $ctx = $this->bootTenant();
        $user1 = User::factory()->create();
        Membership::factory()->create(['user_id' => $user1->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);
        $notification1 = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
        ]);
        $notification2 = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
        ]);
        $notification3 = SystemNotification::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'business_unit_id' => $ctx['businessUnit']->business_unit_id,
            'user_id' => $user1->id,
        ]);
        
        $notification3->delete();
        $since = Carbon::now()->subHour();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/system-notifications/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('changed', $data);
        $this->assertArrayHasKey('deleted', $data);
        $this->assertArrayHasKey('serverTime', $data);
    }
}
