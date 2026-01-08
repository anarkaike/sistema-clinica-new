<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class PostgresDbObjectsTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_user_patient_business_stats_view()
    {
        if (DB::getDriverName() !== 'pgsql') {
            $this->markTestSkipped('Somente para driver pgsql');
        }

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = \App\Models\BusinessUnit::factory()->create(['business_id' => $business->business_id]);

        $user = \App\Models\User::factory()->create(['is_active' => true]);
        $role = \App\Models\Role::factory()->create();

        DB::table('memberships')->insert([
            'user_id' => $user->id,
            'business_id' => $business->business_id,
            'business_unit_id' => null,
            'role_id' => $role->role_id,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('user_patients')->insert([
            'user_id' => $user->id,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $upId = (int) DB::table('user_patients')->where('user_id', $user->id)->value('user_patient_id');

        $service = \App\Models\Service::factory()->create(['business_id' => $business->business_id]);

        DB::table('appointments')->insert([
            [
                'user_patient_id' => $upId,
                'business_id' => $business->business_id,
                'business_unit_id' => $unit->business_unit_id,
                'user_id' => $user->id,
                'service_id' => $service->service_id,
                'start_time' => now(),
                'end_time' => now()->addHour(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'user_patient_id' => $upId,
                'business_id' => $business->business_id,
                'business_unit_id' => $unit->business_unit_id,
                'user_id' => $user->id,
                'service_id' => $service->service_id,
                'start_time' => now()->addDay(),
                'end_time' => now()->addDay()->addHour(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        DB::table('sales')->insert([
            [
                'business_id' => $business->business_id,
                'business_unit_id' => $unit->business_unit_id,
                'user_patient_id' => $upId,
                'total_amount' => 100,
                'discount_amount' => 0,
                'final_amount' => 100,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'business_id' => $business->business_id,
                'business_unit_id' => $unit->business_unit_id,
                'user_patient_id' => $upId,
                'total_amount' => 50,
                'discount_amount' => 0,
                'final_amount' => 50,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        $row = DB::table('user_patient_business_stats')
            ->where('user_id', $user->id)
            ->where('business_id', $business->business_id)
            ->first();

        $this->assertNotNull($row);
        $this->assertSame(2, (int) $row->qtd_procedures);
        $this->assertSame(150.0, (float) $row->total_spent);
    }

    public function test_get_patient_stats_function()
    {
        if (DB::getDriverName() !== 'pgsql') {
            $this->markTestSkipped('Somente para driver pgsql');
        }

        $mv = \App\Models\MarketVertical::factory()->create();
        $plan = \App\Models\Plan::factory()->create();
        $business = \App\Models\Business::factory()->create(['market_vertical_id' => $mv->market_vertical_id, 'plan_id' => $plan->plan_id]);
        $unit = \App\Models\BusinessUnit::factory()->create(['business_id' => $business->business_id]);
        $user = \App\Models\User::factory()->create(['is_active' => true]);

        DB::table('user_patients')->insert([
            'user_id' => $user->id,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $upId = (int) DB::table('user_patients')->where('user_id', $user->id)->value('user_patient_id');

        DB::table('appointments')->insert([
            'user_patient_id' => $upId,
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_id' => $user->id,
            'service_id' => \App\Models\Service::factory()->create(['business_id' => $business->business_id])->service_id,
            'start_time' => now(),
            'end_time' => now()->addHour(),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('sales')->insert([
            'business_id' => $business->business_id,
            'business_unit_id' => $unit->business_unit_id,
            'user_patient_id' => $upId,
            'total_amount' => 200,
            'discount_amount' => 0,
            'final_amount' => 200,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $sql = "SELECT * FROM get_patient_stats(ARRAY[{$upId}], {$business->business_id})";
        $rows = DB::select($sql);
        $this->assertNotEmpty($rows);
        $this->assertSame($upId, (int) $rows[0]->user_patient_id);
        $this->assertSame(1, (int) $rows[0]->qtd_procedures);
        $this->assertSame(200.0, (float) $rows[0]->total_spent);
    }
}
