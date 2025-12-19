<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MarketVerticalSeeder extends Seeder
{
    public function run(): void
    {
        $verticals = [
            ['name' => 'Estética e Beleza', 'key' => 'estetica'],
            ['name' => 'Clinica Médica',    'key' => 'clinica_medica'],
            ['name' => 'Odontologia',       'key' => 'odontologia'],
        ];

        foreach ($verticals as $v) {
            DB::table('market_verticals')->updateOrInsert(
                ['key' =>   $v['key']],
                ['name' =>  $v['name'], 'is_active' => true, 'created_at' => now(), 'updated_at' => now()]
            );
        }
    }
}
