<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Business;

class BusinessesDemoSeeder extends Seeder
{
    public function run(): void
    {
        if (Business::query()->count() < 2) {
            Business::factory()->count(2)->create();
        }
    }
}
