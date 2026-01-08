<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class RolesSyncTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_roles_sync_returns_changed_and_deleted()
    {
        $actor = User::factory()->create();
        $token = $actor->createToken('api')->plainTextToken;
        $r1 = Role::factory()->create(['role_name' => 'Admin']);
        $r2 = Role::factory()->create(['role_name' => 'User']);
        $r2->delete();

        $res = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/roles/sync');
        $res->assertStatus(200);
        $changed = collect($res->json('changed'))->pluck('id')->all();
        $deleted = collect($res->json('deleted'))->pluck('id')->all();
        $this->assertContains($r1->role_id, $changed);
        $this->assertContains($r2->role_id, $deleted);
    }
}
