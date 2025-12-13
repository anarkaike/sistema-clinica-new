<?php

namespace Database\Seeders;

use App\Models\Business;
use App\Models\Service;
use Illuminate\Database\Seeder;

class ServicesDemoSeeder extends Seeder
{
    public function run(): void
    {
        $bizIds = Business::query()->pluck('business_id')->all();
        if (empty($bizIds)) {
            $bizIds = [1, 2];
        }
        Service::factory()->count(30)->create()->each(function ($s) use ($bizIds) {
            $s->business_id = $bizIds[array_rand($bizIds)];
            $s->save();
        });
    }
}
