<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RolesSeeder::class);
        $this->call(InitialAccessSeeder::class);
        $this->call(MarketVerticalSeeder::class);
        $this->call(LookupSeeder::class);
        $this->call(BusinessesDemoSeeder::class);
        $this->call(UsersDemoSeeder::class);
        $this->call(ServicesDemoSeeder::class);
        $this->call(ModelTranslationsSeeder::class);
    }
}
