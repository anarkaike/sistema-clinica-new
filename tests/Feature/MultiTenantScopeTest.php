<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\Business;
use App\Models\Service;
use Illuminate\Foundation\Testing\RefreshDatabase;

class MultiTenantScopeTest extends TestCase
{
    use RefreshDatabase;

    public function test_global_scope_filters_model_queries()
    {
        $b1 = Business::factory()->create(['slug' => 'a1']);
        $b2 = Business::factory()->create(['slug' => 'a2']);
        Service::factory()->for($b1, 'business')->count(1)->create();
        Service::factory()->for($b2, 'business')->count(2)->create();

        $this->withHeader('X-Business-Id', $b1->business_id)->get('/api/ping');
        $count1 = Service::query()->count();
        $this->assertSame(1, $count1);

        $this->withHeader('X-Business-Id', $b2->business_id)->get('/api/ping');
        $count2 = Service::query()->count();
        $this->assertSame(2, $count2);
    }
}
