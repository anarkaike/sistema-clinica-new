<?php

namespace Tests\Feature\Api;

use App\Models\Business;
use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class LookupPerformanceTest extends TestCase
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

    public function test_index_performance_with_many_lookups(): void
    {
        $ctx = $this->bootTenant();
        // Criar 1000 lookups de diferentes tipos com valores sequenciais
        $types = ['user_status', 'service_status', 'appointment_status', 'patient_origin'];
        foreach ($types as $type) {
            for ($i = 0; $i < 250; $i++) {
                Lookup::factory()->create([
                    'type' => $type,
                    'value' => $type.'_value_'.$i,
                    'label' => $type.' Label '.$i,
                ]);
            }
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?page=1&limit=50');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(1000, $executionTime, 'Index deve responder em menos de 1 segundo com 1000 lookups');
        $this->assertLessThan(20, count($queries), 'Index não deve fazer mais de 20 queries');
    }

    public function test_get_lookups_by_type_performance(): void
    {
        $ctx = $this->bootTenant();
        // Criar 500 lookups do mesmo tipo com valores sequenciais
        for ($i = 0; $i < 500; $i++) {
            Lookup::factory()->create([
                'type' => 'user_status',
                'value' => 'user_status_value_'.$i,
                'label' => 'User Status '.$i,
                'is_active' => true,
            ]);
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]=user_status&filter[is_active]=true&sort=display_order');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $data = $response->json('data');
        $meta = $response->json('meta');
        // Verifica que a query foi executada rapidamente (mesmo com paginação)
        $this->assertLessThan(2000, $executionTime, 'getLookupsByType deve responder em menos de 2 segundos com 500 itens');
        $this->assertLessThan(20, count($queries), 'getLookupsByType não deve fazer mais de 20 queries');
        // Verifica que o total está correto (mesmo que a página retorne menos)
        $total = $meta['total'] ?? count($data);
        $this->assertGreaterThanOrEqual(500, $total, 'Deveria contar todos os 500 lookups do tipo');
    }

    public function test_pagination_performance_with_many_lookups(): void
    {
        $ctx = $this->bootTenant();
        // Criar 2000 lookups com valores sequenciais
        for ($i = 0; $i < 2000; $i++) {
            Lookup::factory()->create([
                'type' => 'test_type',
                'value' => 'test_type_value_'.$i,
                'label' => 'Test Type '.$i,
            ]);
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?page=1&limit=20');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $meta = $response->json('meta');
        $this->assertGreaterThanOrEqual(2000, $meta['total'], 'Deveria contar todos os lookups');
        $this->assertLessThan(1000, $executionTime, 'Paginação deve responder em menos de 1 segundo com 2000 lookups');
        $this->assertLessThan(10, count($queries), 'Paginação não deve fazer mais de 10 queries');
    }

    public function test_search_performance_with_many_lookups(): void
    {
        $ctx = $this->bootTenant();
        // Criar 1000 lookups com labels variadas
        for ($i = 0; $i < 1000; $i++) {
            Lookup::factory()->create([
                'type' => 'search_test',
                'label' => 'Label '.$i.' Test',
                'value' => 'value_'.$i,
            ]);
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?search=Label 500');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $this->assertLessThan(1000, $executionTime, 'Busca deve responder em menos de 1 segundo com 1000 lookups');
        $this->assertLessThan(10, count($queries), 'Busca não deve fazer mais de 10 queries');
    }

    public function test_filter_by_type_performance(): void
    {
        $ctx = $this->bootTenant();
        // Criar lookups de múltiplos tipos com valores sequenciais
        $types = ['type_a_'.uniqid(), 'type_b_'.uniqid(), 'type_c_'.uniqid(), 'type_d_'.uniqid(), 'type_e_'.uniqid()];
        foreach ($types as $type) {
            for ($i = 0; $i < 200; $i++) {
                Lookup::factory()->create([
                    'type' => $type,
                    'value' => $type.'_value_'.$i,
                    'label' => $type.' Label '.$i,
                ]);
            }
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]='.$types[2]);

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $data = $response->json('data');
        $meta = $response->json('meta');
        $total = $meta['total'] ?? count($data);
        $this->assertGreaterThanOrEqual(200, $total, 'Deveria contar todos os lookups do tipo filtrado');
        $this->assertLessThan(2000, $executionTime, 'Filtro por tipo deve responder em menos de 2 segundos');
        $this->assertLessThan(10, count($queries), 'Filtro não deve fazer mais de 10 queries');
    }

    public function test_combined_filters_performance(): void
    {
        $ctx = $this->bootTenant();
        // Criar lookups com diferentes combinações
        for ($i = 0; $i < 100; $i++) {
            Lookup::factory()->create([
                'type' => 'test_type',
                'value' => 'test_type_active_'.$i,
                'label' => 'Active '.$i,
                'is_active' => true,
            ]);
        }
        for ($i = 0; $i < 100; $i++) {
            Lookup::factory()->create([
                'type' => 'test_type',
                'value' => 'test_type_inactive_'.$i,
                'label' => 'Inactive '.$i,
                'is_active' => false,
            ]);
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]=test_type&filter[is_active]=true&sort=display_order');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $data = $response->json('data');
        $meta = $response->json('meta');
        // Verifica que retorna lookups ativos (pode estar paginado)
        $total = $meta['total'] ?? count($data);
        $this->assertGreaterThanOrEqual(100, $total, 'Deveria contar todos os lookups ativos');
        $this->assertLessThan(1000, $executionTime, 'Filtros combinados devem responder em menos de 1 segundo');
        $this->assertLessThan(20, count($queries), 'Filtros combinados não devem fazer mais de 20 queries');
    }

    public function test_no_n_plus_one_queries(): void
    {
        $ctx = $this->bootTenant();
        // Criar múltiplos lookups
        for ($i = 0; $i < 50; $i++) {
            Lookup::factory()->create([
                'type' => 'test_type',
                'value' => 'test_type_value_'.$i,
                'label' => 'Test '.$i,
            ]);
        }

        DB::enableQueryLog();

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]=test_type');

        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        // Verifica que não há N+1 queries (deve fazer apenas algumas queries principais)
        $this->assertLessThan(20, count($queries), 'Não deve haver N+1 queries ao listar lookups');
    }

    public function test_large_dataset_pagination_performance(): void
    {
        $ctx = $this->bootTenant();
        // Criar 1000 lookups para teste (reduzido de 10000 para evitar timeout)
        for ($i = 0; $i < 1000; $i++) {
            Lookup::factory()->create([
                'type' => 'large_test',
                'value' => 'large_test_value_'.$i,
                'label' => 'Large Test '.$i,
            ]);
        }

        DB::enableQueryLog();
        $startTime = microtime(true);

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->getJson('/api/v1/lookups?filter[type]=large_test&page=1&limit=20');

        $endTime = microtime(true);
        $executionTime = ($endTime - $startTime) * 1000;
        $queries = DB::getQueryLog();

        $response->assertStatus(200);
        $meta = $response->json('meta');
        $this->assertGreaterThanOrEqual(1000, $meta['total'], 'Deveria contar todos os 1000 lookups');
        $this->assertLessThan(2000, $executionTime, 'Paginação deve responder em menos de 2 segundos com 1000 lookups');
        $this->assertLessThan(20, count($queries), 'Paginação não deve fazer mais de 20 queries mesmo com 1000 registros');
    }
}
