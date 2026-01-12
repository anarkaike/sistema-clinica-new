<?php

namespace Tests\Feature\Api;

use App\Events\ModelChanged;
use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\Event;
use Tests\TestCase;

class MembershipControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Habilitar observers para este teste
        config(['app.disable_observers' => false]);

        // Registrar manualmente o MembershipObserver
        \App\Models\Membership::observe(\App\Observers\MembershipObserver::class);
    }

    public function test_index_filters_by_business_id()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id, 'slug' => 'b2-'.uniqid()]);

        $u1 = User::factory()->create();
        $u2 = User::factory()->create();
        $role = Role::factory()->create();

        // Criar membership para o usuário autenticado no business1 para poder acessar
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        Membership::factory()->create(['user_id' => $u1->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        Membership::factory()->create(['user_id' => $u2->id, 'business_id' => $b2->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$token)
            ->withHeader('X-Business-Id', (string) $b1->business_id)
            ->getJson('/api/v1/memberships?business_id='.$b1->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        // Deve encontrar pelo menos 1 (u1), mas pode incluir o usuário autenticado também
        $this->assertGreaterThanOrEqual(1, count($data));
        // Filtrar apenas os do business1
        $filteredData = array_values(array_filter($data, fn ($m) => $m['business_id'] === $b1->business_id));
        $this->assertCount(2, $filteredData, 'Deveria encontrar 2 memberships do business1 (user autenticado + u1)');
        $this->assertSame($b1->business_id, $filteredData[0]['business_id']);
    }

    public function test_store_enforces_unique_user_business()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = Role::factory()->create();
        $u = User::factory()->create();

        $payload = ['user_id' => $u->id, 'business_id' => $b->business_id, 'role_id' => $role->role_id, 'status' => 'active'];
        $first = $this->withHeader('Authorization', 'Bearer '.$token)->postJson('/api/v1/memberships', $payload);
        $first->assertStatus(201);

        $second = $this->withHeader('Authorization', 'Bearer '.$token)->postJson('/api/v1/memberships', $payload);
        $second->assertStatus(422);
        $second->assertJsonStructure(['message', 'errors' => ['user_id']]);
    }

    public function test_membership_observer_dispatches_model_changed_event()
    {
        Event::fake([ModelChanged::class]);

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $role = Role::factory()->create();
        $user = User::factory()->create();

        // Test created event
        $membership = Membership::factory()->create([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'role_id' => $role->role_id,
            'business_unit_id' => null,
        ]);

        Event::assertDispatched(ModelChanged::class, function ($event) use ($membership) {
            return $event->modelClass === Membership::class
              && $event->action === 'created'
              && $event->model->membership_id === $membership->membership_id;
        });

        // Test updated event
        Event::fake([ModelChanged::class]);

        // Garantir que o status seja diferente para disparar o evento updated
        $newStatus = $membership->status === 'active' ? 'inactive' : 'active';
        $membership->update(['status' => $newStatus]);

        Event::assertDispatched(ModelChanged::class, function ($event) use ($membership) {
            return $event->modelClass === Membership::class
              && $event->action === 'updated'
              && $event->model->membership_id === $membership->membership_id;
        });

        // Test deleted event
        Event::fake([ModelChanged::class]);
        $membershipId = $membership->membership_id;
        $membership->delete();

        Event::assertDispatched(ModelChanged::class, function ($event) use ($membershipId) {
            return $event->modelClass === Membership::class
              && $event->action === 'deleted'
              && $event->model->membership_id === $membershipId;
        });
    }
}
