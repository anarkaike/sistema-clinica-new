<?php

namespace Tests\Feature;

use App\Models\Business;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Models\UserPatient;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class PatientsSyncTest extends TestCase
{
    use RefreshDatabase;

    public function test_patients_sync_returns_changed_and_deleted()
    {
        $actor = User::factory()->create();
        $business = Business::factory()->create();
        $role = Role::factory()->create();
        Membership::factory()->create(['user_id' => $actor->id, 'business_id' => $business->business_id, 'role_id' => $role->role_id]);
        $token = $actor->createToken('api')->plainTextToken;
        $u = User::factory()->create(['name' => 'Paciente']);
        $p1 = UserPatient::factory()->create(['user_id' => $u->id]);
        $p2 = UserPatient::factory()->create(['user_id' => $u->id]);
        $p2->delete();

        $res = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/v1/patients/sync?business_id=' . $business->business_id);
        $res->assertStatus(200);
        $changed = collect($res->json('changed'))->pluck('id')->all();
        $deleted = collect($res->json('deleted'))->pluck('id')->all();
        
        Log::info('Changed patients:', ['changed' => $changed]);
        Log::info('Deleted patients:', ['deleted' => $deleted]);
        Log::info('P1 user_patient_id:', ['id' => $p1->user_patient_id]);
        Log::info('P2 user_patient_id:', ['id' => $p2->user_patient_id]);

        $this->assertContains($p1->user_patient_id, $changed);
        $this->assertContains($p2->user_patient_id, $deleted);
    }
}
