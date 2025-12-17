<?php

use App\Models\Membership;
use App\Models\User;
use App\Models\Business;
use App\Models\BusinessUnit;
use App\Models\Role;
use Illuminate\Support\Facades\DB;

// Force enable query logging
DB::enableQueryLog();

try {
    echo "Creating dummy data...\n";
    $user = User::factory()->create();
    $business = Business::factory()->create();
    
    $unit = BusinessUnit::create([
        'business_id' => $business->business_id,
        'name' => 'Test Unit',
        'email' => 'testunit_' . uniqid() . '@test.com',
    ]);
    
    $role = Role::firstOrCreate(['slug' => 'test-role'], ['role_name' => 'Test Role']);

    echo "Attempting to create Membership...\n";
    echo "User ID: " . $user->id . "\n";
    echo "Business ID: " . $business->business_id . "\n";
    echo "Unit ID: " . $unit->business_unit_id . "\n";
    echo "Role ID: " . $role->role_id . "\n";

    $data = [
        'user_id' => $user->id,
        'business_id' => $business->business_id,
        'business_unit_id' => $unit->business_unit_id,
        'role_id' => $role->role_id,
        'status' => 'active',
    ];

    print_r($data);

    $membership = Membership::create($data);

    echo "Membership created successfully: " . $membership->membership_id . "\n";

} catch (\Exception $e) {
    echo "Caught Exception: " . $e->getMessage() . "\n";
    print_r(DB::getQueryLog());
}
