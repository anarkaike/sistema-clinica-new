<?php

namespace Database\Seeders;

use App\Models\Business;
use App\Models\Membership;
use App\Models\User;
use Illuminate\Database\Seeder;

class UsersDemoSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::factory()->count(10)->create();
        $bizIds = Business::query()->pluck('business_id')->all();
        if (empty($bizIds)) {
            $bizIds = [1, 2];
        }
        foreach ($users as $u) {
            $bid = $bizIds[array_rand($bizIds)];
            Membership::factory()->create([
                'user_id' => $u->id,
                'business_id' => $bid,
            ]);
        }
    }
}
