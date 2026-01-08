<?php

namespace Tests\Feature\Api;

use App\Models\Module;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ModuleControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_index_returns_list()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        Module::factory()->count(2)->create();
        $res = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/modules');
        $res->assertStatus(200);
        $json = $res->json();
        $this->assertIsArray($json['data'] ?? []);
        $this->assertCount(2, $json['data'] ?? []);
    }

    public function test_show_returns_item()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        $m = Module::factory()->create();
        $res = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/modules/'.$m->getKey());
        $res->assertStatus(200);
        $res->assertJsonFragment(['module_id' => $m->getKey()]);
    }

    public function test_store_creates_item()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        $payload = [
            'module_name' => 'Relatorios',
            'module_key' => 'reports',
            'description' => 'Módulo de relatórios',
        ];
        $res = $this->withHeader('Authorization', 'Bearer '.$token)->postJson('/api/v1/modules', $payload);
        $res->assertStatus(201);
        $this->assertDatabaseHas('modules', ['module_name' => 'Relatorios', 'module_key' => 'reports']);
    }

    public function test_update_modifies_item()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        $m = Module::factory()->create(['module_name' => 'Old', 'module_key' => 'old_key']);
        $res = $this->withHeader('Authorization', 'Bearer '.$token)->putJson('/api/v1/modules/'.$m->getKey(), ['module_name' => 'New']);
        $res->assertStatus(200);
        $this->assertDatabaseHas('modules', ['module_id' => $m->getKey(), 'module_name' => 'New']);
    }

    public function test_delete_soft_deletes_item()
    {
        $user = User::factory()->create();
        $token = $user->createToken('test')->plainTextToken;
        $m = Module::factory()->create();
        $res = $this->withHeader('Authorization', 'Bearer '.$token)->deleteJson('/api/v1/modules/'.$m->getKey());
        $res->assertStatus(200);
        $this->assertSoftDeleted('modules', ['module_id' => $m->getKey()]);
    }
}
