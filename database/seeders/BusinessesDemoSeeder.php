<?php

namespace Database\Seeders;

use App\Models\Business;
use App\Models\MarketVertical;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BusinessesDemoSeeder extends Seeder
{
    public function run(): void
    {
        $domain = env('BUSINESS_DOMAIN', env('APP_DOMAIN', '127.0.0.1'));

        if ($domain) {
            $verticalId = MarketVertical::query()->value('market_vertical_id');

            if (! $verticalId) {
                $verticalId = MarketVertical::factory()->create()->market_vertical_id;
            }

            Business::query()->updateOrCreate(
                ['domain' => $domain],
                [
                    'market_vertical_id' => $verticalId,
                    'name' => sprintf('Demo Clinic %s', $domain),
                    'plan_id' => null,
                    'slug' => Str::slug('demo-'.$domain),
                    'colors' => [],
                    'images' => [],
                ]
            );
        }

        $desiredCount = 2;
        $currentCount = Business::query()->count();

        if ($currentCount < $desiredCount) {
            Business::factory()->count($desiredCount - $currentCount)->create();
        }
    }
}
