<?php

namespace Tests\Integration;

use App\Models\Business;
use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use App\Repositories\LookupRepository;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class LookupFlowTest extends TestCase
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

    public function test_complete_lookup_lifecycle(): void
    {
        $ctx = $this->bootTenant();
        $repository = new LookupRepository;

        // 1. CREATE - Criar lookup via API
        $createPayload = [
            'type' => 'integration_test_'.uniqid(),
            'value' => 'test_value',
            'label' => 'Test Integration',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => ['test' => 'data'],
            'color_hex' => '#FF0000',
        ];

        $createResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $createPayload);

        $createResponse->assertStatus(201);
        $createdData = $createResponse->json('data');
        $lookupId = $createdData['lookup_id'];

        // 2. VERIFY CREATE - Verificar via Repository
        $lookup = $repository->find($lookupId);
        $this->assertNotNull($lookup);
        $this->assertEquals($createPayload['type'], $lookup->type);
        $this->assertEquals($createPayload['value'], $lookup->value);
        $this->assertEquals($createPayload['label'], $lookup->label);

        // 3. LIST - Listar lookups via API
        $listResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$createPayload['type']);

        $listResponse->assertStatus(200);
        $listData = $listResponse->json('data');
        $this->assertGreaterThanOrEqual(1, count($listData));
        $found = false;
        foreach ($listData as $item) {
            if ($item['lookup_id'] === $lookupId) {
                $found = true;
                break;
            }
        }
        $this->assertTrue($found, 'Lookup criado deve aparecer na listagem');

        // 4. SHOW - Visualizar lookup individual via API
        $showResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$lookupId);

        $showResponse->assertStatus(200);
        $showData = $showResponse->json('data');
        $this->assertEquals($lookupId, $showData['lookup_id']);
        $this->assertEquals($createPayload['label'], $showData['label']);

        // 5. UPDATE - Atualizar lookup via API
        $updatePayload = [
            'type' => $createPayload['type'],
            'value' => $createPayload['value'],
            'label' => 'Updated Integration Test',
            'display_order' => 2,
            'is_active' => false,
            'metadata' => ['updated' => 'data'],
            'color_hex' => '#00FF00',
        ];

        $updateResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookupId, $updatePayload);

        $updateResponse->assertStatus(200);
        $updatedData = $updateResponse->json('data');
        $this->assertEquals('Updated Integration Test', $updatedData['label']);
        $this->assertFalse($updatedData['is_active']);

        // 6. VERIFY UPDATE - Verificar via Repository
        $lookup->refresh();
        $this->assertEquals('Updated Integration Test', $lookup->label);
        $this->assertFalse($lookup->is_active);
        $this->assertEquals(['updated' => 'data'], $lookup->metadata);

        // 7. FILTER - Filtrar lookups atualizados via API
        $filterResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$createPayload['type'].'&filter[is_active]=false');

        $filterResponse->assertStatus(200);
        $filterData = $filterResponse->json('data');
        $found = false;
        foreach ($filterData as $item) {
            if ($item['lookup_id'] === $lookupId) {
                $found = true;
                $this->assertFalse($item['is_active']);
                break;
            }
        }
        $this->assertTrue($found, 'Lookup atualizado deve aparecer no filtro');

        // 8. DELETE - Deletar lookup via API
        $deleteResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->deleteJson('/api/v1/lookups/'.$lookupId);

        $deleteResponse->assertStatus(200);

        // 9. VERIFY DELETE - Verificar via Repository
        $deletedLookup = $repository->find($lookupId);
        $this->assertNull($deletedLookup, 'Lookup deve ser deletado');

        // 10. VERIFY DELETE IN LIST - Verificar que não aparece mais na listagem
        $listAfterDelete = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$createPayload['type']);

        $listAfterDelete->assertStatus(200);
        $listAfterDeleteData = $listAfterDelete->json('data');
        $found = false;
        foreach ($listAfterDeleteData as $item) {
            if ($item['lookup_id'] === $lookupId) {
                $found = true;
                break;
            }
        }
        $this->assertFalse($found, 'Lookup deletado não deve aparecer na listagem');
    }

    public function test_lookup_used_in_multiple_tenants(): void
    {
        // Cria primeiro tenant
        $ctx1 = $this->bootTenant();

        // Cria lookup global
        $lookup = Lookup::factory()->create([
            'type' => 'global_integration_'.uniqid(),
            'value' => 'global_value',
            'label' => 'Global Lookup',
        ]);

        // Primeiro tenant vê o lookup
        $response1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx1['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $response1->assertStatus(200);
        $this->assertEquals($lookup->lookup_id, $response1->json('data.lookup_id'));

        // Cria segundo tenant
        $mv2 = MarketVertical::factory()->create();
        $plan2 = Plan::factory()->create();
        $business2 = Business::factory()->create(['market_vertical_id' => $mv2->market_vertical_id, 'plan_id' => $plan2->plan_id]);
        $user2 = User::factory()->create();
        $role2 = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $business2->business_id, 'role_id' => $role2->role_id, 'business_unit_id' => null]);
        $token2 = $user2->createToken('test')->plainTextToken;

        // Segundo tenant também vê o mesmo lookup (global)
        $response2 = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $response2->assertStatus(200);
        $this->assertEquals($lookup->lookup_id, $response2->json('data.lookup_id'));
        $this->assertEquals($lookup->label, $response2->json('data.label'));

        // Segundo tenant pode atualizar o lookup (lookups são globais)
        $updateResponse = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, [
                'type' => $lookup->type,
                'value' => $lookup->value,
                'label' => 'Updated by Tenant 2',
                'display_order' => $lookup->display_order,
                'is_active' => $lookup->is_active,
            ]);

        $updateResponse->assertStatus(200);

        // Primeiro tenant vê a atualização
        $response1AfterUpdate = $this
            ->withHeader('Authorization', 'Bearer '.$ctx1['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $response1AfterUpdate->assertStatus(200);
        $this->assertEquals('Updated by Tenant 2', $response1AfterUpdate->json('data.label'));
    }

    public function test_lookup_repository_and_api_consistency(): void
    {
        $ctx = $this->bootTenant();
        $repository = new LookupRepository;

        // Criar via Repository
        $lookup = $repository->create([
            'type' => 'repo_api_test_'.uniqid(),
            'value' => 'repo_value',
            'label' => 'Repository Created',
            'display_order' => 1,
            'is_active' => true,
        ]);

        // Verificar via API
        $apiResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $apiResponse->assertStatus(200);
        $apiData = $apiResponse->json('data');
        $this->assertEquals($lookup->lookup_id, $apiData['lookup_id']);
        $this->assertEquals($lookup->label, $apiData['label']);

        // Atualizar via Repository
        $repository->update($lookup->lookup_id, [
            'label' => 'Repository Updated',
        ]);

        // Verificar atualização via API
        $apiResponseAfterUpdate = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $apiResponseAfterUpdate->assertStatus(200);
        $this->assertEquals('Repository Updated', $apiResponseAfterUpdate->json('data.label'));

        // Deletar via Repository
        $repository->delete($lookup->lookup_id);

        // Verificar deleção via API
        $apiResponseAfterDelete = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups/'.$lookup->lookup_id);

        $apiResponseAfterDelete->assertStatus(404);
    }

    public function test_lookup_observer_integration(): void
    {
        $ctx = $this->bootTenant();
        $repository = new LookupRepository;

        // Criar lookup (observer deve ser chamado)
        $lookup = $repository->create([
            'type' => 'observer_test_'.uniqid(),
            'value' => 'observer_value',
            'label' => 'Observer Test',
            'display_order' => 1,
            'is_active' => true,
        ]);

        // Verificar que foi criado sem erros (observer não deve quebrar)
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);

        // Atualizar lookup (observer deve ser chamado)
        $repository->update($lookup->lookup_id, [
            'label' => 'Observer Updated',
        ]);

        // Verificar que foi atualizado sem erros
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
            'label' => 'Observer Updated',
        ]);

        // Deletar lookup (observer deve ser chamado)
        $repository->delete($lookup->lookup_id);

        // Verificar que foi deletado sem erros
        $this->assertDatabaseMissing('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_lookup_filter_and_search_integration(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'filter_search_test_'.uniqid();

        // Criar múltiplos lookups
        $lookup1 = Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => 'value1',
            'label' => 'First Lookup',
            'is_active' => true,
            'display_order' => 1,
        ]);
        $lookup2 = Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => 'value2',
            'label' => 'Second Lookup',
            'is_active' => false,
            'display_order' => 2,
        ]);
        $lookup3 = Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => 'value3',
            'label' => 'Third Lookup',
            'is_active' => true,
            'display_order' => 3,
        ]);

        // Teste 1: Filtrar por type
        $filterByType = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType);

        $filterByType->assertStatus(200);
        $typeData = $filterByType->json('data');
        $typeIds = array_map(fn ($l) => $l['lookup_id'], $typeData);
        $this->assertContains($lookup1->lookup_id, $typeIds);
        $this->assertContains($lookup2->lookup_id, $typeIds);
        $this->assertContains($lookup3->lookup_id, $typeIds);

        // Teste 2: Filtrar por type + is_active
        $filterByTypeAndActive = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=1');

        $filterByTypeAndActive->assertStatus(200);
        $activeData = $filterByTypeAndActive->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredActiveData = array_values(array_filter($activeData, fn ($l) => $l['type'] === $uniqueType));
        $activeIds = array_map(fn ($l) => $l['lookup_id'], $filteredActiveData);

        // Verifica que lookup1 e lookup3 (ativos) estão presentes
        $this->assertContains($lookup1->lookup_id, $activeIds, 'Lookup1 ativo deve estar nos resultados');
        $this->assertContains($lookup3->lookup_id, $activeIds, 'Lookup3 ativo deve estar nos resultados');

        // Verifica que todos os resultados filtrados estão ativos (para os lookups que criamos)
        foreach ($filteredActiveData as $lookup) {
            if (in_array($lookup['lookup_id'], [$lookup1->lookup_id, $lookup2->lookup_id, $lookup3->lookup_id])) {
                if ($lookup['lookup_id'] === $lookup2->lookup_id) {
                    $this->fail('Lookup2 inativo não deveria estar nos resultados filtrados por is_active=true');
                }
                if (in_array($lookup['lookup_id'], [$lookup1->lookup_id, $lookup3->lookup_id])) {
                    $this->assertTrue($lookup['is_active'], 'Lookups ativos devem ter is_active=true');
                }
            }
        }

        // Teste 3: Buscar por texto
        $searchResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&search=Second');

        $searchResponse->assertStatus(200);
        $searchData = $searchResponse->json('data');
        $searchIds = array_map(fn ($l) => $l['lookup_id'], $searchData);
        $this->assertContains($lookup2->lookup_id, $searchIds);

        // Teste 4: Ordenar por display_order
        $sortResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&sort=display_order');

        $sortResponse->assertStatus(200);
        $sortData = $sortResponse->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredSortData = array_values(array_filter($sortData, fn ($l) => $l['type'] === $uniqueType));
        $sortIds = array_map(fn ($l) => $l['lookup_id'], $filteredSortData);
        // Verifica que está ordenado (primeiro deve ser lookup1, depois lookup2, depois lookup3)
        $lookup1Index = array_search($lookup1->lookup_id, $sortIds);
        $lookup2Index = array_search($lookup2->lookup_id, $sortIds);
        $lookup3Index = array_search($lookup3->lookup_id, $sortIds);

        // Verifica que todos os lookups criados estão presentes
        $this->assertNotFalse($lookup1Index, 'Lookup1 deve estar nos resultados ordenados');
        $this->assertNotFalse($lookup2Index, 'Lookup2 deve estar nos resultados ordenados');
        $this->assertNotFalse($lookup3Index, 'Lookup3 deve estar nos resultados ordenados');

        // Verifica ordenação (display_order crescente: 1 < 2 < 3)
        if ($lookup1Index !== false && $lookup2Index !== false && $lookup3Index !== false) {
            // Em ordem crescente, lookup1 (order 1) deve vir antes de lookup2 (order 2)
            $this->assertLessThan($lookup2Index, $lookup1Index, 'Lookup1 (order 1) deve vir antes de Lookup2 (order 2)');
            // lookup2 (order 2) deve vir antes de lookup3 (order 3)
            $this->assertLessThan($lookup3Index, $lookup2Index, 'Lookup2 (order 2) deve vir antes de Lookup3 (order 3)');
        }
    }

    public function test_lookup_pagination_integration(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'pagination_test_'.uniqid();

        // Criar 25 lookups
        $lookups = [];
        for ($i = 0; $i < 25; $i++) {
            $lookups[] = Lookup::factory()->create([
                'type' => $uniqueType,
                'value' => 'value_'.$i,
                'label' => 'Lookup '.$i,
                'display_order' => $i,
            ]);
        }

        // Teste página 1
        $page1 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&page=1&limit=10');

        $page1->assertStatus(200);
        $page1Data = $page1->json('data');
        $page1Meta = $page1->json('meta');
        $this->assertCount(10, $page1Data);
        $this->assertEquals(1, $page1Meta['current_page']);
        $this->assertGreaterThanOrEqual(25, $page1Meta['total']);

        // Teste página 2
        $page2 = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&page=2&limit=10');

        $page2->assertStatus(200);
        $page2Data = $page2->json('data');
        $page2Meta = $page2->json('meta');
        $this->assertCount(10, $page2Data);
        $this->assertEquals(2, $page2Meta['current_page']);

        // Verificar que páginas são diferentes
        $page1Ids = array_map(fn ($l) => $l['lookup_id'], $page1Data);
        $page2Ids = array_map(fn ($l) => $l['lookup_id'], $page2Data);
        $this->assertEmpty(array_intersect($page1Ids, $page2Ids), 'Páginas não devem ter itens duplicados');
    }
}
