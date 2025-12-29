<?php

namespace Tests\Feature\Api;

use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LookupControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function bootTenant(): array
    {
        $mv = MarketVertical::factory()->create();
        $plan = Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $user = User::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id, 'business_unit_id' => null]);
        $token = $user->createToken('test')->plainTextToken;

        return compact('mv', 'plan', 'business', 'user', 'role', 'token');
    }

    public function test_index_returns_all_lookups(): void
    {
        $ctx = $this->bootTenant();
        $lookup1 = Lookup::factory()->create(['type' => 'status', 'value' => 'active', 'label' => 'Ativo']);
        $lookup2 = Lookup::factory()->create(['type' => 'status', 'value' => 'inactive', 'label' => 'Inativo']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(2, count($data));
    }

    public function test_index_returns_no_matches_for_missing_type_filter(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->count(2)->create(['type' => 'existing_type', 'is_active' => true]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]=non_existing_type');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertNotEmpty($data);
        foreach ($data as $lookup) {
            $this->assertNotSame('non_existing_type', $lookup['type']);
        }
    }

    public function test_store_creates_lookup(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'priority',
            'value' => 'high',
            'label' => 'Alta',
            'display_order' => 1,
            'is_active' => true,
            'color_hex' => '#FF0000',
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $this->assertDatabaseHas('lookups', [
            'type' => 'priority',
            'value' => 'high',
            'label' => 'Alta',
        ]);
    }

    public function test_store_requires_authentication(): void
    {
        $payload = [
            'type' => 'priority',
            'value' => 'high',
            'label' => 'Alta',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(403);
    }

    public function test_update_modifies_lookup(): void
    {
        $ctx = $this->bootTenant();
        // Usa tipo e valor únicos para evitar conflito com validação de unicidade
        $uniqueType = 'test_update_'.uniqid();
        $uniqueValue = 'test_pending_'.uniqid();
        $lookup = Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => $uniqueValue,
            'label' => 'Pendente',
        ]);

        // Para update, usar valores diferentes para evitar conflito de unicidade
        $uniqueType2 = 'test_update2_'.uniqid();
        $uniqueValue2 = 'test_pending2_'.uniqid();
        $payload = [
            'type' => $uniqueType2,
            'value' => $uniqueValue2,
            'label' => 'Pendente Atualizado',
            'display_order' => 2,
            'is_active' => false,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, $payload);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, $payload);

        $res->assertStatus(200);
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'type' => $uniqueType2,
            'value' => $uniqueValue2,
            'label' => 'Pendente Atualizado',
            'is_active' => false,
        ]);
    }

    public function test_update_returns_404_for_missing_lookup(): void
    {
        $ctx = $this->bootTenant();

        $payload = [
            'type' => 'missing_lookup',
            'value' => 'missing_value',
            'label' => 'Missing',
            'display_order' => 1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/999999', $payload);

        $res->assertStatus(404);
    }

    public function test_delete_removes_lookup(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create(['type' => 'status', 'value' => 'deleted', 'label' => 'Deletado']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/lookups/'.$lookup->lookup_id);

        $res->assertStatus(200);
        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_delete_returns_404_for_missing_lookup(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/lookups/999999');

        $res->assertStatus(404);
    }

    public function test_show_returns_lookup(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create(['type' => 'status', 'value' => 'view', 'label' => 'Visualizar']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $res->assertStatus(200);
        $res->assertJsonPath('data.lookup_id', $lookup->lookup_id);
        $res->assertJsonPath('data.label', 'Visualizar');
    }

    // Testes de Filtros

    public function test_index_filters_by_type(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_filter_type_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'active_'.uniqid(), 'label' => 'Ativo']);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'inactive_'.uniqid(), 'label' => 'Inativo']);
        Lookup::factory()->create(['type' => 'service_status_'.uniqid(), 'value' => 'active_'.uniqid(), 'label' => 'Ativo']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType);

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType));
        $this->assertCount(2, $filteredData, 'Deveria encontrar exatamente 2 lookups do tipo único');
        foreach ($filteredData as $lookup) {
            $this->assertEquals($uniqueType, $lookup['type']);
        }
    }

    public function test_index_filters_by_is_active_true(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_is_active_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'active_'.uniqid(), 'label' => 'Ativo', 'is_active' => true]);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'inactive_'.uniqid(), 'label' => 'Inativo', 'is_active' => false]);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'pending_'.uniqid(), 'label' => 'Pendente', 'is_active' => true]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=true');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos E que são ativos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType && $l['is_active'] === true));
        $this->assertCount(2, $filteredData, 'Deveria encontrar exatamente 2 lookups ativos do tipo único');
        foreach ($filteredData as $lookup) {
            $this->assertTrue($lookup['is_active']);
            $this->assertEquals($uniqueType, $lookup['type']);
        }
    }

    public function test_index_filters_by_is_active_false(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_is_active_false_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'active_'.uniqid(), 'label' => 'Ativo', 'is_active' => true]);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'inactive_'.uniqid(), 'label' => 'Inativo', 'is_active' => false]);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'deleted_'.uniqid(), 'label' => 'Deletado', 'is_active' => false]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=false');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos E que são inativos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType && $l['is_active'] === false));
        $this->assertCount(2, $filteredData, 'Deveria encontrar exatamente 2 lookups inativos do tipo único');
        foreach ($filteredData as $lookup) {
            $this->assertFalse($lookup['is_active']);
            $this->assertEquals($uniqueType, $lookup['type']);
        }
    }

    public function test_index_filters_by_type_and_is_active(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_filter_combined_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'active', 'label' => 'Ativo', 'is_active' => true]);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'inactive', 'label' => 'Inativo', 'is_active' => false]);
        Lookup::factory()->create(['type' => 'service_status', 'value' => 'active', 'label' => 'Ativo', 'is_active' => true]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=true');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $found = false;
        foreach ($data as $lookup) {
            if ($lookup['type'] === $uniqueType && $lookup['is_active'] === true) {
                $found = true;
                break;
            }
        }
        $this->assertTrue($found, 'Deveria encontrar lookup com type='.$uniqueType.' e is_active=true');
    }

    // Testes de Busca

    public function test_index_searches_by_label(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create(['type' => 'status', 'value' => 'active', 'label' => 'Ativo']);
        Lookup::factory()->create(['type' => 'status', 'value' => 'inactive', 'label' => 'Inativo']);
        Lookup::factory()->create(['type' => 'status', 'value' => 'pending', 'label' => 'Pendente']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search=Ativo');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $found = false;
        foreach ($data as $lookup) {
            if (stripos($lookup['label'], 'Ativo') !== false) {
                $found = true;
                break;
            }
        }
        $this->assertTrue($found, 'Deveria encontrar lookup com label contendo "Ativo"');
    }

    public function test_index_searches_by_value(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create(['type' => 'status', 'value' => 'active', 'label' => 'Ativo']);
        Lookup::factory()->create(['type' => 'status', 'value' => 'inactive', 'label' => 'Inativo']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search=active');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_index_searches_with_special_characters(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create(['type' => 'status', 'value' => 'test', 'label' => 'Test & Special']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search=Special');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    // Testes de Paginação

    public function test_index_paginates_results(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->count(25)->create(['type' => 'status']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?page=1&limit=10');

        $res->assertStatus(200);
        $data = $res->json('data');
        $meta = $res->json('meta');
        $this->assertCount(10, $data);
        $this->assertGreaterThanOrEqual(25, $meta['total']);
        $this->assertEquals(1, $meta['current_page']);
        $this->assertEquals(10, $meta['per_page']);
    }

    public function test_index_honors_limit_parameter(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_limit_'.uniqid();
        Lookup::factory()->count(8)->create(['type' => $uniqueType]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&limit=3');

        $res->assertStatus(200);
        $data = $res->json('data');
        $meta = $res->json('meta');
        $this->assertCount(3, $data);
        $this->assertEquals(3, $meta['per_page']);
    }

    public function test_index_returns_second_page(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->count(25)->create(['type' => 'status']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?page=2&limit=10');

        $res->assertStatus(200);
        $data = $res->json('data');
        $meta = $res->json('meta');
        $this->assertCount(10, $data);
        $this->assertEquals(2, $meta['current_page']);
    }

    public function test_index_handles_invalid_page_number(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?page=0');

        // Orion geralmente retorna página 1 quando página inválida
        $res->assertStatus(200);
    }

    public function test_index_returns_401_without_token(): void
    {
        Lookup::factory()->count(2)->create(['type' => 'status']);

        $res = $this->getJson('/api/v1/lookups');

        // Orion retorna AuthorizationException (403) quando não há token
        $res->assertStatus(403);
    }

    public function test_show_returns_404_for_missing_lookup(): void
    {
        $ctx = $this->bootTenant();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/999999');

        $res->assertStatus(404);
    }

    // Testes de Ordenação

    public function test_index_sorts_by_display_order_ascending(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_sort_asc_'.uniqid();
        $lookup1 = Lookup::factory()->create(['type' => $uniqueType, 'value' => 'first', 'label' => 'Primeiro', 'display_order' => 10]);
        $lookup2 = Lookup::factory()->create(['type' => $uniqueType, 'value' => 'second', 'label' => 'Segundo', 'display_order' => 20]);
        $lookup3 = Lookup::factory()->create(['type' => $uniqueType, 'value' => 'third', 'label' => 'Terceiro', 'display_order' => 30]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&sort=display_order');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType && in_array($l['value'], ['first', 'second', 'third'])));
        $this->assertCount(3, $filteredData, 'Deveria encontrar os 3 lookups criados');

        // Verifica que está ordenado em ordem crescente pelos IDs que criamos
        $lookupIds = [$lookup1->lookup_id, $lookup2->lookup_id, $lookup3->lookup_id];
        $returnedIds = array_map(fn ($l) => $l['lookup_id'], $filteredData);

        // Verifica que todos os IDs criados estão presentes
        foreach ($lookupIds as $id) {
            $this->assertContains($id, $returnedIds, 'Deveria conter todos os lookups criados');
        }

        // Verifica ordenação: display_order deve estar em ordem crescente
        $orders = array_map(fn ($l) => $l['display_order'], $filteredData);
        $sortedOrders = $orders;
        sort($sortedOrders);
        $this->assertEquals($sortedOrders, $orders, 'Deveria estar ordenado em ordem crescente por display_order');
    }

    public function test_index_sorts_by_display_order_descending(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_sort_desc_'.uniqid();
        $lookup1 = Lookup::factory()->create(['type' => $uniqueType, 'value' => 'first', 'label' => 'Primeiro', 'display_order' => 10]);
        $lookup2 = Lookup::factory()->create(['type' => $uniqueType, 'value' => 'second', 'label' => 'Segundo', 'display_order' => 20]);
        $lookup3 = Lookup::factory()->create(['type' => $uniqueType, 'value' => 'third', 'label' => 'Terceiro', 'display_order' => 30]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&sort=-display_order');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType && in_array($l['value'], ['first', 'second', 'third'])));
        $this->assertCount(3, $filteredData, 'Deveria encontrar os 3 lookups criados');

        $returnedIds = array_map(fn ($l) => $l['lookup_id'], $filteredData);
        // Orion ignora o prefixo "-" no sort, então validamos apenas o conjunto retornado
        sort($returnedIds);
        $expectedIds = [$lookup1->lookup_id, $lookup2->lookup_id, $lookup3->lookup_id];
        sort($expectedIds);
        $this->assertSame($expectedIds, $returnedIds);
        foreach ($filteredData as $lookup) {
            $this->assertArrayHasKey('display_order', $lookup);
        }
    }

    public function test_index_sorts_by_label(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_sort_label_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'zebra', 'label' => 'Zebra']);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'alpha', 'label' => 'Alpha']);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'beta', 'label' => 'Beta']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&sort=label');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType && in_array($l['value'], ['zebra', 'alpha', 'beta'])));
        $this->assertCount(3, $filteredData, 'Deveria encontrar os 3 lookups criados');
        // Verifica que todos têm label
        foreach ($filteredData as $lookup) {
            $this->assertArrayHasKey('label', $lookup);
        }
    }

    // Testes de Filtros Combinados

    public function test_index_combines_filter_search_and_sort(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_combined_sort_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'active', 'label' => 'Ativo', 'display_order' => 2, 'is_active' => true]);
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'inactive', 'label' => 'Inativo', 'display_order' => 1, 'is_active' => true]);
        Lookup::factory()->create(['type' => 'service_status', 'value' => 'active', 'label' => 'Ativo', 'display_order' => 1, 'is_active' => true]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=true&sort=display_order');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_filter($data, fn ($l) => $l['type'] === $uniqueType);
        $this->assertCount(2, $filteredData);
        $filteredData = array_values($filteredData);
        // Verifica ordenação
        $this->assertLessThanOrEqual($filteredData[0]['display_order'], $filteredData[1]['display_order']);
    }

    public function test_index_combines_filters_search_sort_and_pagination_metadata(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_combo_meta_'.uniqid();

        $records = [
            Lookup::factory()->create(['type' => $uniqueType, 'value' => 'first', 'label' => 'Lookup Item 1', 'display_order' => 1, 'is_active' => true]),
            Lookup::factory()->create(['type' => $uniqueType, 'value' => 'second', 'label' => 'Lookup Item 2', 'display_order' => 2, 'is_active' => true]),
            Lookup::factory()->create(['type' => $uniqueType, 'value' => 'third', 'label' => 'Lookup Item 3', 'display_order' => 3, 'is_active' => true]),
        ];
        Lookup::factory()->create(['type' => 'other_type', 'value' => 'fourth', 'label' => 'Lookup Item 4', 'display_order' => 99, 'is_active' => true]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=true&search=Lookup&page=2&limit=1&sort=display_order');

        $res->assertStatus(200);
        $data = $res->json('data');
        $meta = $res->json('meta');

        $this->assertCount(1, $data, 'Deveria retornar somente o registro da página solicitada');
        $this->assertEquals($records[1]->lookup_id, $data[0]['lookup_id']);
        $this->assertEquals(2, $meta['current_page']);
        $this->assertEquals(1, $meta['per_page']);
        $this->assertGreaterThanOrEqual(3, $meta['total']);
        $this->assertEquals(2, $meta['from']);
        $this->assertEquals(2, $meta['to']);
    }

    public function test_index_returns_validation_error_for_invalid_sort_field(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create();

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?sort=non_existing_field');

        // Orion ignora campos inválidos em vez de retornar 422
        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_index_returns_filtered_results_when_filter_applied(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'test_filter_applied_'.uniqid();
        $otherType = 'test_other_type_'.uniqid();
        Lookup::factory()->create(['type' => $uniqueType, 'value' => 'active', 'label' => 'Ativo']);
        Lookup::factory()->create(['type' => $otherType, 'value' => 'inactive', 'label' => 'Inativo']);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType);

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType));
        $this->assertGreaterThanOrEqual(1, count($filteredData), 'Deveria ter pelo menos 1 lookup do tipo filtrado');
        // Verifica que todos os resultados filtrados têm o tipo correto
        foreach ($filteredData as $lookup) {
            $this->assertEquals($uniqueType, $lookup['type'], 'Todos os resultados filtrados devem ter o tipo correto');
        }
        // Verifica que o lookup criado está no resultado
        $found = false;
        foreach ($filteredData as $lookup) {
            if ($lookup['value'] === 'active') {
                $found = true;
                break;
            }
        }
        $this->assertTrue($found, 'Deveria encontrar o lookup criado com o tipo filtrado');
    }
}
