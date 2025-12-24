<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LookupEdgeCasesTest extends TestCase
{
    use RefreshDatabase;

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

    public function test_create_with_complex_metadata(): void
    {
        $ctx = $this->bootTenant();
        $complexMetadata = [
            'domain' => 'test',
            'priority' => 'high',
            'nested' => [
                'level1' => [
                    'level2' => 'value',
                    'array' => [1, 2, 3],
                ],
            ],
            'tags' => ['tag1', 'tag2', 'tag3'],
        ];

        $payload = [
            'type' => 'test_complex',
            'value' => 'complex_value',
            'label' => 'Complex Metadata',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => $complexMetadata,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals($complexMetadata, $data['metadata']);
    }

    public function test_create_with_different_color_hex_formats(): void
    {
        $ctx = $this->bootTenant();
        $formats = ['#RGB', '#RRGGBB', '#RRGGBBAA'];

        foreach ($formats as $format) {
            $color = match ($format) {
                '#RGB' => '#F0A',
                '#RRGGBB' => '#FF00AA',
                '#RRGGBBAA' => '#FF00AA88',
                default => '#000000',
            };

            $payload = [
                'type' => 'test_color_'.uniqid(),
                'value' => 'color_value_'.uniqid(),
                'label' => 'Color Test',
                'display_order' => 1,
                'is_active' => true,
                'color_hex' => $color,
            ];

            $res = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);

            $res->assertStatus(201);
            $data = $res->json('data');
            $this->assertEquals($color, $data['color_hex']);
        }
    }

    public function test_update_partial_fields(): void
    {
        $ctx = $this->bootTenant();
        // Usa valores únicos para evitar conflito com validação de unicidade
        $uniqueType = 'test_partial_'.uniqid();
        $uniqueValue = 'original_'.uniqid();
        $lookup = Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => $uniqueValue,
            'label' => 'Original Label',
            'display_order' => 1,
            'is_active' => true,
        ]);

        // Atualiza apenas o label
        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, [
                'type' => $uniqueType,
                'value' => $uniqueValue,
                'label' => 'Updated Label Only',
                'display_order' => 1,
                'is_active' => true,
            ]);

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertEquals('Updated Label Only', $data['label']);
        $this->assertEquals($uniqueValue, $data['value']); // Não mudou
    }

    public function test_search_with_special_characters(): void
    {
        $ctx = $this->bootTenant();
        Lookup::factory()->create([
            'type' => 'test_special',
            'value' => 'special_value',
            'label' => 'Test & Special <Characters> "Quotes"',
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search=Special');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
    }

    public function test_search_with_sql_injection_attempt(): void
    {
        $ctx = $this->bootTenant();
        // Cria um lookup para verificar que a tabela existe
        $lookup = Lookup::factory()->create([
            'type' => 'test_sql_injection',
            'value' => 'test_value',
            'label' => 'Test SQL Injection',
        ]);

        // Verifica que busca não é vulnerável a SQL injection
        $maliciousSearch = "'; DROP TABLE lookups; --";

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search='.urlencode($maliciousSearch));

        // Deve retornar 200 (sem erro) mas sem resultados
        $res->assertStatus(200);
        // Verifica que a tabela ainda existe (não foi deletada) - o lookup ainda deve existir
        $this->assertDatabaseHas('lookups', [
            'lookup_id' => $lookup->lookup_id,
        ]);
    }

    public function test_lookups_are_global_not_filtered_by_business(): void
    {
        $ctx1 = $this->bootTenant();
        $lookup = Lookup::factory()->create([
            'type' => 'global_test',
            'value' => 'global_value',
            'label' => 'Global Lookup',
        ]);

        // Cria segundo tenant
        $mv2 = MarketVertical::factory()->create();
        $plan2 = Plan::factory()->create();
        $business2 = Business::factory()->create(['market_vertical_id' => $mv2->market_vertical_id, 'plan_id' => $plan2->plan_id]);
        $user2 = User::factory()->create();
        $role2 = Role::factory()->create();
        Membership::factory()->create(['user_id' => $user2->id, 'business_id' => $business2->business_id, 'role_id' => $role2->role_id, 'business_unit_id' => null]);
        $token2 = $user2->createToken('test')->plainTextToken;

        // Segundo tenant deve ver o mesmo lookup
        $res = $this
            ->withHeader('Authorization', 'Bearer '.$token2)
            ->getJson('/api/v1/lookups?filter[type]=global_test');

        $res->assertStatus(200);
        $data = $res->json('data');
        $this->assertGreaterThanOrEqual(1, count($data));
        $found = false;
        foreach ($data as $item) {
            if ($item['lookup_id'] === $lookup->lookup_id) {
                $found = true;
                break;
            }
        }
        $this->assertTrue($found, 'Segundo tenant deve ver o mesmo lookup global');
    }

    public function test_create_with_empty_metadata(): void
    {
        $ctx = $this->bootTenant();
        $payload = [
            'type' => 'test_empty_meta',
            'value' => 'empty_meta_value',
            'label' => 'Empty Metadata',
            'display_order' => 1,
            'is_active' => true,
            'metadata' => [],
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals([], $data['metadata']);
    }

    public function test_create_without_color_hex(): void
    {
        $ctx = $this->bootTenant();
        $payload = [
            'type' => 'test_no_color',
            'value' => 'no_color_value',
            'label' => 'No Color',
            'display_order' => 1,
            'is_active' => true,
            // color_hex não é obrigatório, pode ser omitido
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        // color_hex pode ser null ou não estar presente
        $this->assertArrayHasKey('color_hex', $data);
    }

    public function test_display_order_can_be_zero(): void
    {
        $ctx = $this->bootTenant();
        $payload = [
            'type' => 'test_zero_order',
            'value' => 'zero_order_value',
            'label' => 'Zero Order',
            'display_order' => 0,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals(0, $data['display_order']);
    }

    public function test_display_order_can_be_negative(): void
    {
        $ctx = $this->bootTenant();
        $payload = [
            'type' => 'test_negative_order',
            'value' => 'negative_order_value',
            'label' => 'Negative Order',
            'display_order' => -1,
            'is_active' => true,
        ];

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        $res->assertStatus(201);
        $data = $res->json('data');
        $this->assertEquals(-1, $data['display_order']);
    }

    public function test_combined_filters_with_search(): void
    {
        $ctx = $this->bootTenant();
        $uniqueType = 'combined_test_'.uniqid();
        Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => 'active_value',
            'label' => 'Active Combined',
            'is_active' => true,
        ]);
        Lookup::factory()->create([
            'type' => $uniqueType,
            'value' => 'inactive_value',
            'label' => 'Inactive Combined',
            'is_active' => false,
        ]);

        $res = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$uniqueType.'&filter[is_active]=true&search=Active');

        $res->assertStatus(200);
        $data = $res->json('data');
        // Filtra apenas os lookups do tipo único que criamos
        $filteredData = array_values(array_filter($data, fn ($l) => $l['type'] === $uniqueType));
        $this->assertGreaterThanOrEqual(1, count($filteredData), 'Deveria encontrar pelo menos 1 lookup do tipo filtrado');
        // Verifica que todos os resultados filtrados têm o tipo correto e estão ativos
        foreach ($filteredData as $lookup) {
            $this->assertEquals($uniqueType, $lookup['type'], 'Todos devem ter o tipo correto');
            // Como filtramos por is_active=true, todos devem estar ativos
            $this->assertTrue($lookup['is_active'], 'Filtro is_active=true deve retornar apenas ativos');
        }
    }
}
