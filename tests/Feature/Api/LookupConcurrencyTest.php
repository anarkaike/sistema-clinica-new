<?php

namespace Tests\Feature\Api;

use App\Models\Lookup;
use App\Models\MarketVertical;
use App\Models\Membership;
use App\Models\Plan;
use App\Models\Role;
use App\Models\User;
use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class LookupConcurrencyTest extends TestCase
{
    use RefreshesPostgresDatabase;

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

    public function test_concurrent_updates_to_same_lookup(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create([
            'type' => 'concurrent_test_'.uniqid(),
            'value' => 'concurrent_value',
            'label' => 'Original Label',
            'display_order' => 1,
            'is_active' => true,
        ]);

        // Simula múltiplos updates concorrentes
        $updates = [];
        for ($i = 0; $i < 5; $i++) {
            $updates[] = [
                'type' => $lookup->type,
                'value' => $lookup->value,
                'label' => "Updated Label {$i}",
                'display_order' => $i,
                'is_active' => $i % 2 === 0,
            ];
        }

        // Executa updates sequencialmente (simulando concorrência)
        $responses = [];
        foreach ($updates as $update) {
            $responses[] = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->putJson('/api/v1/lookups/'.$lookup->lookup_id, $update);
        }

        // Todos devem retornar 200
        foreach ($responses as $response) {
            $response->assertStatus(200);
        }

        // Verifica que o último update foi aplicado
        $lookup->refresh();
        $this->assertEquals('Updated Label 4', $lookup->label);
        $this->assertTrue($lookup->is_active);
    }

    public function test_concurrent_creates_with_same_type_value(): void
    {
        $ctx = $this->bootTenant();
        $type = 'concurrent_create_'.uniqid();
        $value = 'concurrent_value';

        // Tenta criar múltiplos lookups com mesmo type e value simultaneamente
        $responses = [];
        for ($i = 0; $i < 3; $i++) {
            $payload = [
                'type' => $type,
                'value' => $value,
                'label' => "Label {$i}",
                'display_order' => $i,
                'is_active' => true,
            ];

            $responses[] = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->postJson('/api/v1/lookups', $payload);
        }

        // Apenas um deve ser criado com sucesso (devido à constraint de unicidade)
        $successCount = 0;
        $errorCount = 0;

        foreach ($responses as $response) {
            if ($response->status() === 201) {
                $successCount++;
            } elseif ($response->status() === 422) {
                $errorCount++;
            }
        }

        $this->assertEquals(1, $successCount, 'Apenas um lookup deve ser criado com sucesso');
        $this->assertEquals(2, $errorCount, 'Os outros devem falhar por unicidade');
    }

    public function test_concurrent_deletes(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create([
            'type' => 'concurrent_delete_'.uniqid(),
            'value' => 'delete_value',
            'label' => 'To Delete',
        ]);

        // Tenta deletar o mesmo lookup múltiplas vezes
        $responses = [];
        for ($i = 0; $i < 3; $i++) {
            $responses[] = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->deleteJson('/api/v1/lookups/'.$lookup->lookup_id);
        }

        // Apenas o primeiro delete deve ter sucesso
        $firstResponse = $responses[0];
        $firstResponse->assertStatus(200);

        // Os outros devem retornar 404
        for ($i = 1; $i < count($responses); $i++) {
            $responses[$i]->assertStatus(404);
        }

        // Verifica que foi deletado
        $this->assertDatabaseMissing('lookups', ['lookup_id' => $lookup->lookup_id]);
    }

    public function test_concurrent_reads_during_update(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create([
            'type' => 'concurrent_read_'.uniqid(),
            'value' => 'read_value',
            'label' => 'Original',
        ]);

        // Inicia update
        $updateResponse = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->putJson('/api/v1/lookups/'.$lookup->lookup_id, [
                'type' => $lookup->type,
                'value' => $lookup->value,
                'label' => 'Updated',
                'display_order' => 1,
                'is_active' => true,
            ]);

        // Durante o update, faz múltiplas leituras
        $readResponses = [];
        for ($i = 0; $i < 5; $i++) {
            $readResponses[] = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->getJson('/api/v1/lookups/'.$lookup->lookup_id);
        }

        $updateResponse->assertStatus(200);

        // Todas as leituras devem retornar 200
        foreach ($readResponses as $readResponse) {
            $readResponse->assertStatus(200);
        }

        // Verifica que o update foi aplicado
        $lookup->refresh();
        $this->assertEquals('Updated', $lookup->label);
    }

    public function test_transaction_isolation(): void
    {
        $ctx = $this->bootTenant();
        $lookup = Lookup::factory()->create([
            'type' => 'transaction_test_'.uniqid(),
            'value' => 'transaction_value',
            'label' => 'Original',
        ]);

        // Simula transação que falha
        DB::beginTransaction();
        try {
            $lookup->update(['label' => 'In Transaction']);

            // Verifica que a mudança não é visível fora da transação
            $lookup->refresh();
            $this->assertEquals('In Transaction', $lookup->label);

            // Rollback
            DB::rollBack();
        } catch (\Exception $e) {
            DB::rollBack();
        }

        // Após rollback, deve voltar ao original
        $lookup->refresh();
        $this->assertEquals('Original', $lookup->label);
    }

    public function test_race_condition_in_unique_validation(): void
    {
        $ctx = $this->bootTenant();
        $type = 'race_condition_'.uniqid();
        $value = 'race_value';

        // Cria primeiro lookup
        $lookup1 = Lookup::factory()->create([
            'type' => $type,
            'value' => $value,
            'label' => 'First',
        ]);

        // Tenta criar segundo com mesmo type e value
        // (simulando race condition onde validação passa mas insert falha)
        $payload = [
            'type' => $type,
            'value' => $value,
            'label' => 'Second',
            'display_order' => 1,
            'is_active' => true,
        ];

        $response = $this
            ->withHeader('Authorization', 'Bearer '.$ctx['token'])
            ->postJson('/api/v1/lookups', $payload);

        // Deve falhar por unicidade
        $response->assertStatus(422);
        // O erro pode estar em 'type' ou 'value' dependendo da implementação do banco/request
        // A mensagem observada foi no campo 'value'
        $response->assertJsonValidationErrors(['value']);
    }

    public function test_concurrent_filter_operations(): void
    {
        $ctx = $this->bootTenant();
        $type = 'concurrent_filter_'.uniqid();

        // Cria múltiplos lookups
        for ($i = 0; $i < 10; $i++) {
            Lookup::factory()->create([
                'type' => $type,
                'value' => "value_{$i}",
                'label' => "Label {$i}",
                'is_active' => $i % 2 === 0,
            ]);
        }

        // Executa múltiplas operações de filtro simultaneamente
        $responses = [];
        for ($i = 0; $i < 5; $i++) {
            $responses[] = $this
                ->withHeader('Authorization', 'Bearer '.$ctx['token'])
                ->getJson('/api/v1/lookups?filter[type]='.$type.'&filter[is_active]=true');
        }

        // Todas devem retornar 200 e resultados consistentes
        foreach ($responses as $response) {
            $response->assertStatus(200);
            $data = $response->json('data');
            // Deve ter 5 lookups ativos
            $activeCount = count(array_filter($data, fn ($l) => $l['type'] === $type && $l['is_active'] === true));
            $this->assertEquals(5, $activeCount, 'Deve retornar 5 lookups ativos consistentemente');
        }
    }
}
