<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class UserControllerDeleteTest extends TestCase
{
    use RefreshesPostgresDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_destroy_soft_deletes_user(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['name' => 'Usuário para Deletar']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/users/'.$targetUser->id);

        $res->assertStatus(200);

        // Verificar soft delete
        $this->assertSoftDeleted('users', [
            'id' => $targetUser->id,
        ]);

        // Verificar que o usuário não aparece mais na listagem
        $listRes = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->getJson('/api/v1/users');

        $listRes->assertStatus(200);
        $ids = collect($listRes->json('data'))->pluck('id')->all();
        $this->assertNotContains($targetUser->id, $ids);
    }

    public function test_destroy_requires_authentication(): void
    {
        $targetUser = User::factory()->create();

        $res = $this->deleteJson('/api/v1/users/'.$targetUser->id);
        $res->assertStatus(401);
    }

    public function test_destroy_returns_404_for_nonexistent_user(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/users/99999');

        $res->assertStatus(404);
    }

    public function test_destroy_cannot_delete_user_from_different_business(): void
    {
        $ctx = $this->bootTenant();
        $otherBusiness = Business::factory()->create(['market_vertical_id' => $ctx['mv']->market_vertical_id, 'plan_id' => $ctx['plan']->plan_id]);
        $targetUser = User::factory()->create();
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $otherBusiness->business_id, 'role_id' => $ctx['role']->role_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/users/'.$targetUser->id);

        // Deve retornar 404 ou 403 dependendo da implementação da policy
        $res->assertStatus(404);
    }

    public function test_destroy_does_not_delete_memberships(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create();
        $membership = Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/users/'.$targetUser->id);

        $res->assertStatus(200);

        // Verificar que membership não foi deletada (soft delete não remove relacionamentos)
        $this->assertDatabaseHas('memberships', [
            'membership_id' => $membership->membership_id,
            'user_id' => $targetUser->id,
        ]);
    }

    public function test_destroy_can_be_undone_by_restoring(): void
    {
        $ctx = $this->bootTenant();
        $targetUser = User::factory()->create(['name' => 'Usuário para Restaurar']);
        Membership::factory()->create(['user_id' => $targetUser->id, 'business_id' => $ctx['business']->business_id, 'role_id' => $ctx['role']->role_id]);

        // Deletar
        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->withHeader('X-Business-Id', (string) $ctx['business']->business_id)
            ->deleteJson('/api/v1/users/'.$targetUser->id);

        $res->assertStatus(200);
        $this->assertSoftDeleted('users', ['id' => $targetUser->id]);

        // Restaurar (se houver endpoint de restore)
        $targetUser->refresh();
        $targetUser->restore();

        // Verificar que foi restaurado
        $this->assertDatabaseHas('users', [
            'id' => $targetUser->id,
            'deleted_at' => null,
        ]);
    }
}
