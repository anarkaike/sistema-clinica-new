<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Business;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $business = Business::first() ?? Business::factory()->create();
        Product::factory()->count(10)->create([
            'business_id' => $business->business_id,
            'created_by' => null,
            'updated_by' => null,
            'deleted_by' => null,
        ]);
    }
}
