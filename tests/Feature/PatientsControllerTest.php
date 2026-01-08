<?php

namespace Tests\Feature;

use Tests\Concerns\RefreshesPostgresDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class PatientsControllerTest extends TestCase
{
    use RefreshesPostgresDatabase;

    public function test_status_is_localized_by_locale()
    {
        DB::table('users')->insert([
            'id' => 50,
            'name' => 'John',
            'email' => 'john@example.com',
            'password' => bcrypt('secret'),
            'is_active' => 1,
        ]);
        DB::table('user_patients')->insert([
            'user_patient_id' => 200,
            'user_id' => 50,
        ]);

        $this->withoutMiddleware(\App\Http\Middleware\EnsureAuthenticated::class);

        $respPt = $this->get('/pacientes', ['Accept-Language' => 'pt-BR']);
        $respPt->assertStatus(200);
        $this->assertSame('Ativo', __('messages.status_active'));

        $respEn = $this->get('/pacientes', ['Accept-Language' => 'en-US']);
        $respEn->assertStatus(200);
        \Illuminate\Support\Facades\App::setLocale('en');
        $this->assertSame('Active', __('messages.status_active'));
    }
}
