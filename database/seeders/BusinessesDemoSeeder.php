<?php

namespace Database\Seeders;

use App\Models\Business;
use Illuminate\Database\Seeder;

class BusinessesDemoSeeder extends Seeder
{
    public function run(): void
    {
        if (Business::query()->count() < 2) {
            Business::factory()->count(2)->create();
        }
    }
}
