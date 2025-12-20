<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\BusinessUnitHour;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class BusinessUnitControllerTest extends TestCase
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
        $unit1 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        $business2 = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $business2->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/business-units?business_id='.$ctx['business']->business_id);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertSame($ctx['business']->business_id, $data[0]['business_id']);
    }

    public function test_index_supports_search(): void
    {
        $ctx = $this->bootTenant();
        $unit1 = BusinessUnit::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Unidade Centro',
            'email' => 'centro@example.com',
        ]);
        $unit2 = BusinessUnit::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Unidade Zona Sul',
            'email' => 'zonasul@example.com',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/business-units?search=Centro');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $this->assertStringContainsString('Centro', $data[0]['name']);
    }

    public function test_store_creates_business_unit(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'business_id' => $ctx['business']->business_id,
            'name' => 'Nova Unidade',
            'email' => 'novaunidade@example.com',
            'phone' => '11999999999',
            'address' => 'Rua Teste, 123',
            'timezone' => 'America/Sao_Paulo',
            'currency' => 'BRL',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/business-units', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('business_units', [
            'business_id' => $ctx['business']->business_id,
            'name' => 'Nova Unidade',
            'email' => 'novaunidade@example.com',
        ]);
    }

    public function test_store_validates_required_fields(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/business-units', []);

        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['business_id', 'name', 'email', 'timezone', 'currency']);
    }

    public function test_update_modifies_business_unit(): void
    {
        $ctx = $this->bootTenant();
        $unit = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);

        $payload = [
            'name' => 'Unidade Atualizada',
            'email' => $unit->email,
            'phone' => '11888888888',
            'timezone' => 'America/Sao_Paulo',
            'currency' => 'USD',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/business-units/'.$unit->business_unit_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('business_units', [
            'business_unit_id' => $unit->business_unit_id,
            'name' => 'Unidade Atualizada',
            'currency' => 'USD',
        ]);
    }

    public function test_update_handles_hours(): void
    {
        $ctx = $this->bootTenant();
        $unit = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);

        $payload = [
            'name' => $unit->name,
            'email' => $unit->email,
            'timezone' => $unit->timezone,
            'currency' => $unit->currency,
            'hours' => [
                [
                    'day_of_week' => 1,
                    'opening_time' => '09:00',
                    'closing_time' => '18:00',
                    'is_closed' => false,
                ],
                [
                    'day_of_week' => 0,
                    'opening_time' => null,
                    'closing_time' => null,
                    'is_closed' => true,
                ],
            ],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->putJson('/api/v1/business-units/'.$unit->business_unit_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 1,
            'opening_time' => '09:00',
            'closing_time' => '18:00',
            'is_closed' => false,
        ]);
        $this->assertDatabaseHas('business_unit_hours', [
            'business_unit_id' => $unit->business_unit_id,
            'day_of_week' => 0,
            'is_closed' => true,
        ]);
    }

    public function test_delete_removes_business_unit(): void
    {
        $ctx = $this->bootTenant();
        $unit = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/business-units/'.$unit->business_unit_id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('business_units', [
            'business_unit_id' => $unit->business_unit_id,
        ]);
    }

    public function test_show_returns_business_unit(): void
    {
        $ctx = $this->bootTenant();
        $unit = BusinessUnit::factory()->create([
            'business_id' => $ctx['business']->business_id,
            'name' => 'Unidade para Visualizar',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/business-units/'.$unit->business_unit_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.business_unit_id', $unit->business_unit_id);
        $res->assertJsonPath('data.name', 'Unidade para Visualizar');
    }

    public function test_sync_returns_changed_and_deleted_units(): void
    {
        $ctx = $this->bootTenant();
        $unit1 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        $unit3 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        
        $unit3->delete();
        $since = Carbon::now()->subHour();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/business-units/sync', [
                'business_id' => $ctx['business']->business_id,
                'updated_since' => $since->toIso8601String(),
            ]);

        $res->assertStatus(200);
        $data = $res->json();
        $this->assertArrayHasKey('changed', $data);
        $this->assertArrayHasKey('deleted', $data);
        $this->assertArrayHasKey('serverTime', $data);
    }

    public function test_sync_filters_by_exclude_ids(): void
    {
        $ctx = $this->bootTenant();
        $unit1 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);
        $unit2 = BusinessUnit::factory()->create(['business_id' => $ctx['business']->business_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->postJson('/api/v1/business-units/sync', [
                'business_id' => $ctx['business']->business_id,
                'exclude_ids' => [$unit1->business_unit_id],
            ]);

        $res->assertStatus(200);
        $data = $res->json('changed');
        $unitIds = collect($data)->pluck('business_unit_id')->toArray();
        $this->assertNotContains($unit1->business_unit_id, $unitIds);
    }
}
