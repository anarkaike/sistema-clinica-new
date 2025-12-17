<?php

use App\Models\Business;
use App\Models\User;
use App\Models\Membership;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

// Ensure we can write to ID
Business::unguard();

echo "Checking Business 4...\n";
$b = Business::find(4);
if (!$b) {
    echo "Creating Business 4...\n";
    // We need market_vertical_id and plan_id. Assuming 1 exists from seeders.
    $b = Business::create([
        'business_id' => 4,
        'name' => 'Clínica Teste',
        'market_vertical_id' => 1,
        'plan_id' => null,
        'domain' => 'teste.local',
        'slug' => 'clinica-teste',
    ]);
} else {
    echo "Business 4 exists: " . $b->name . "\n";
}

echo "Checking User...\n";
$u = User::where('email', 'userteste2@teste.local')->first();
if (!$u) {
    echo "Creating User userteste2@teste.local...\n";
    $u = User::create([
        'name' => 'User Teste 2',
        'email' => 'userteste2@teste.local',
        'password' => Hash::make('password'),
        'email_verified_at' => now(),
        'is_active' => true,
    ]);
} else {
    echo "User exists.\n";
}

echo "Checking Membership...\n";
$m = Membership::where('user_id', $u->id)->where('business_id', $b->business_id)->first();
if (!$m) {
    echo "Creating Membership...\n";
    // Need role_id. Assuming 2 (Admin) exists.
    Membership::create([
        'user_id' => $u->id,
        'business_id' => $b->business_id,
        'role_id' => 2,
        'is_active' => true,
    ]);
} else {
    echo "Membership exists.\n";
}

echo "Done.\n";
