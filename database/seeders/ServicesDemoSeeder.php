<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;
use App\Models\Business;

class ServicesDemoSeeder extends Seeder
{
    public function run(): void
    {
        $bizIds = Business::query()->pluck('business_id')->all();
        if (empty($bizIds)) { $bizIds = [1,2]; }
        Service::factory()->count(30)->create()->each(function ($s) use ($bizIds) {
            $s->business_id = $bizIds[array_rand($bizIds)];
            $s->save();
        });
    }
}
