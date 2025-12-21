<?php

namespace Database\Seeders;

use App\Models\ApiKey;
use App\Models\Business;
use Illuminate\Database\Seeder;

class ApiKeySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $bizIds = Business::query()->pluck('business_id')->all();
        if (empty($bizIds)) {
            return;
        }

        ApiKey::factory()->count(10)->create()->each(function ($key) use ($bizIds) {
            $key->business_id = $bizIds[array_rand($bizIds)];
            $key->save();
        });
    }
}
