<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserControllerCompleteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->mv = \App\Models\MarketVertical::factory()->create();
        $this->plan = \App\Models\Plan::factory()->create();
        $this->business = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);
        $this->user = User::factory()->create();
        $this->role = Role::factory()->create();
        Membership::factory()->create([
            'user_id' => $this->user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
            'business_unit_id' => null,
        ]);
        $this->token = $this->user->createToken('test')->plainTextToken;
    }

    protected function getAuthHeaders(): array
    {
        return [
            'Authorization' => 'Bearer '.$this->token,
            'X-Business-Id' => (string) $this->business->business_id,
        ];
    }

    public function test_can_list_users(): void
    {
        $user1 = User::factory()->create(['name' => 'User 1']);
        $user2 = User::factory()->create(['name' => 'User 2']);
        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);
        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users?business_id='.$this->business->business_id);

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'data' => [
                '*' => [
                    'id',
                    'name',
                    'email',
                ],
            ],
        ]);
        $ids = collect($response->json('data'))->pluck('id')->all();
        $this->assertContains($user1->id, $ids);
        $this->assertContains($user2->id, $ids);
    }

    public function test_can_filter_users_by_business_id(): void
    {
        $otherBusiness = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);

        $user1 = User::factory()->create(['name' => 'User Business 1']);
        $user2 = User::factory()->create(['name' => 'User Business 2']);

        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $otherBusiness->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users?business_id='.$this->business->business_id);

        $response->assertStatus(200);
        $ids = collect($response->json('data'))->pluck('id')->all();
        $this->assertContains($user1->id, $ids);
        $this->assertNotContains($user2->id, $ids);
    }

    public function test_can_search_users_by_name(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('SQLite não suporta ILIKE');
        }

        $user1 = User::factory()->create(['name' => 'Ana Silva']);
        $user2 = User::factory()->create(['name' => 'Bruno Souza']);

        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users?business_id='.$this->business->business_id.'&search=Ana');

        $response->assertStatus(200);
        $ids = collect($response->json('data'))->pluck('id')->all();
        $this->assertContains($user1->id, $ids);
        $this->assertNotContains($user2->id, $ids);
    }

    public function test_can_search_users_by_email(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('SQLite não suporta ILIKE');
        }

        $user1 = User::factory()->create(['email' => 'ana@example.com']);
        $user2 = User::factory()->create(['email' => 'bruno@example.com']);

        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users?business_id='.$this->business->business_id.'&search=ana@example');

        $response->assertStatus(200);
        $ids = collect($response->json('data'))->pluck('id')->all();
        $this->assertContains($user1->id, $ids);
        $this->assertNotContains($user2->id, $ids);
    }

    public function test_can_search_users_by_phone(): void
    {
        if (config('database.default') === 'sqlite') {
            $this->markTestSkipped('SQLite não suporta ILIKE');
        }

        $user1 = User::factory()->create(['phone' => '11999999999']);
        $user2 = User::factory()->create(['phone' => '11888888888']);

        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users?business_id='.$this->business->business_id.'&search=9999');

        $response->assertStatus(200);
        $ids = collect($response->json('data'))->pluck('id')->all();
        $this->assertContains($user1->id, $ids);
        $this->assertNotContains($user2->id, $ids);
    }

    public function test_can_create_user(): void
    {
        $payload = [
            'name' => 'Novo Usuário',
            'email' => 'novo@example.com',
            'phone' => '11999999999',
            'full_name' => 'Novo Usuário Completo',
            'is_active' => true,
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->postJson('/api/v1/users', $payload);

        $response->assertStatus(201);
        $response->assertJsonStructure([
            'data' => [
                'id',
                'name',
                'email',
            ],
        ]);
        $this->assertDatabaseHas('users', [
            'email' => 'novo@example.com',
            'name' => 'Novo Usuário',
        ]);
    }

    public function test_can_update_user(): void
    {
        $user = User::factory()->create(['name' => 'Usuário Original']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $payload = [
            'name' => 'Usuário Atualizado',
            'phone' => '11888888888',
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->putJson('/api/v1/users/'.$user->id, $payload);

        $response->assertStatus(200);
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Usuário Atualizado',
            'phone' => '11888888888',
        ]);
    }

    public function test_can_partial_update_user(): void
    {
        $user = User::factory()->create([
            'name' => 'Usuário Original',
            'email' => 'original@example.com',
        ]);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $payload = [
            'phone' => '11777777777',
        ];

        $response = $this->withHeaders($this->getAuthHeaders())
            ->patchJson('/api/v1/users/'.$user->id, $payload);

        $response->assertStatus(200);
        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'Usuário Original',
            'email' => 'original@example.com',
            'phone' => '11777777777',
        ]);
    }

    public function test_can_delete_user(): void
    {
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->deleteJson('/api/v1/users/'.$user->id);

        $response->assertStatus(200);
        $this->assertSoftDeleted('users', [
            'id' => $user->id,
        ]);
    }

    public function test_can_get_user_by_id(): void
    {
        $user = User::factory()->create(['name' => 'Usuário Específico']);
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users/'.$user->id.'?business_id='.$this->business->business_id);

        $response->assertStatus(200);
        $response->assertJson([
            'data' => [
                'id' => $user->id,
                'name' => 'Usuário Específico',
            ],
        ]);
    }

    public function test_user_resource_hides_password(): void
    {
        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users/'.$user->id.'?business_id='.$this->business->business_id);

        $response->assertStatus(200);
        $response->assertJsonMissing(['password']);
        $response->assertJsonMissing(['remember_token']);
    }

    public function test_sync_returns_changed_and_deleted_users(): void
    {
        $user1 = User::factory()->create(['name' => 'User 1']);
        $user2 = User::factory()->create(['name' => 'User 2']);
        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);
        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $user1->update(['updated_at' => now()->subHour()]);
        $user2->update(['updated_at' => now()->subMinute()]);

        $user3 = User::factory()->create(['name' => 'User 3']);
        Membership::factory()->create([
            'user_id' => $user3->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);
        $user3->delete();

        $updatedSince = now()->subMinutes(30)->toIso8601String();

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users/sync?business_id='.$this->business->business_id.'&updated_since='.$updatedSince);

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'changed' => [
                '*' => ['id', 'name'],
            ],
            'deleted' => [
                '*' => ['id'],
            ],
            'serverTime',
        ]);

        $changed = collect($response->json('changed'));
        $deleted = collect($response->json('deleted'));

        $this->assertTrue($changed->contains('id', $user2->id));
        $this->assertFalse($changed->contains('id', $user1->id));
        $this->assertTrue($deleted->contains('id', $user3->id));
    }

    public function test_sync_respects_exclude_ids(): void
    {
        $user1 = User::factory()->create(['name' => 'User 1']);
        $user2 = User::factory()->create(['name' => 'User 2']);
        Membership::factory()->create([
            'user_id' => $user1->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);
        Membership::factory()->create([
            'user_id' => $user2->id,
            'business_id' => $this->business->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users/sync?business_id='.$this->business->business_id.'&exclude_ids[]='.$user1->id);

        $response->assertStatus(200);
        $changed = collect($response->json('changed'));
        $this->assertFalse($changed->contains('id', $user1->id));
        $this->assertTrue($changed->contains('id', $user2->id));
    }

    public function test_cannot_access_users_from_other_business(): void
    {
        $otherBusiness = Business::factory()->create([
            'market_vertical_id' => $this->mv->market_vertical_id,
            'plan_id' => $this->plan->plan_id,
        ]);

        $user = User::factory()->create();
        Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $otherBusiness->business_id,
            'role_id' => $this->role->role_id,
        ]);

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users/'.$user->id.'?business_id='.$this->business->business_id);

        $response->assertStatus(404);
    }

    public function test_requires_authentication(): void
    {
        $response = $this->getJson('/api/v1/users');
        $response->assertStatus(401);
    }

    public function test_pagination_works(): void
    {
        for ($i = 0; $i < 25; $i++) {
            $user = User::factory()->create();
            Membership::factory()->create([
                'user_id' => $user->id,
                'business_id' => $this->business->business_id,
                'role_id' => $this->role->role_id,
            ]);
        }

        $response = $this->withHeaders($this->getAuthHeaders())
            ->getJson('/api/v1/users?business_id='.$this->business->business_id.'&per_page=10');

        $response->assertStatus(200);
        $this->assertCount(10, $response->json('data'));
        $response->assertJsonStructure([
            'data',
            'links',
            'meta',
        ]);
    }
}
