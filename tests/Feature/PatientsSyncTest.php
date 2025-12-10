<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use App\Models\UserPatient;

class PatientsSyncTest extends TestCase
{
    use RefreshDatabase;

    public function test_patients_sync_returns_changed_and_deleted()
    {
        $actor = User::factory()->create();
        $token = $actor->createToken('api')->plainTextToken;
        $u = User::factory()->create(['name' => 'Paciente']);
        $p1 = UserPatient::factory()->create(['user_id' => $u->id]);
        $p2 = UserPatient::factory()->create(['user_id' => $u->id]);
        $p2->delete();

        $res = $this->withHeader('Authorization', 'Bearer '.$token)->getJson('/api/v1/patients/sync');
        $res->assertStatus(200);
        $changed = collect($res->json('changed'))->pluck('id')->all();
        $deleted = collect($res->json('deleted'))->pluck('id')->all();
        $this->assertContains($p1->user_patient_id, $changed);
        $this->assertContains($p2->user_patient_id, $deleted);
    }
}
