<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Service;
use Tests\Concerns\RefreshesPostgresDatabase;
use Tests\TestCase;

class ServicesIndexTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_index_search_and_filter_business()
    {
        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $b1 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $b2 = Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);

        $user = \App\Models\User::factory()->create(['business_id' => $b1->business_id]);
        $role = \App\Models\Role::factory()->create(); // Role without business_id
        \App\Models\Membership::factory()->create(['user_id' => $user->id, 'business_id' => $b1->business_id, 'role_id' => $role->role_id]);

        $sa = Service::factory()->create(['business_id' => $b1->business_id, 'name' => 'Avaliação Inicial']);
        // Force update name column for search scope (scopeSearch uses services.name)
        \DB::table('services')->where('service_id', $sa->service_id)->update(['name' => 'Avaliação Inicial']);
        
        $sb = Service::factory()->create(['business_id' => $b1->business_id, 'name' => 'Consulta Retorno']);
        $sc = Service::factory()->create(['business_id' => $b2->business_id, 'name' => 'Exame Laboratorial']);

        \DB::enableQueryLog();
        $res = $this->actingAs($user)
            ->withHeaders(['X-Business-Id' => $b1->business_id])
            ->getJson('/api/v1/services?filter[business_id]='.$b1->business_id);
            
        $res->assertStatus(200);
        
        $ids = collect($res->json('data'))->pluck('id')->all();
        $this->assertContains($sa->service_id, $ids);
        $this->assertContains($sb->service_id, $ids);
        $this->assertNotContains($sc->service_id, $ids);

        if (config('database.default') !== 'sqlite') {
            $res2 = $this->actingAs($user)
                ->withHeaders(['X-Business-Id' => $b1->business_id])
                ->getJson('/api/v1/services?filter[business_id]='.$b1->business_id.'&search=Aval');
            $res2->assertStatus(200);
            $ids2 = collect($res2->json('data'))->pluck('id')->all();
            $this->assertContains($sa->service_id, $ids2);
            $this->assertNotContains($sb->service_id, $ids2);
            $this->assertNotContains($sc->service_id, $ids2);
        }
    }
}
