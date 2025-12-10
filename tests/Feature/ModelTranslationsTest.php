<?php

namespace Tests\Feature;

use App\Models\Plan;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\App;
use Tests\TestCase;

class ModelTranslationsTest extends TestCase
{
    use RefreshDatabase;

    public function test_plan_translations_respect_locale_and_fallback()
    {
        DB::table('plans')->insert([
            'plan_id' => 1,
            'name' => 'Base',
            'description' => 'Base plan',
            'price' => 0,
            'billing_cycle' => 'monthly',
            'is_active' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $plan = Plan::find(1);

        $plan->setTranslation('name', 'Name EN', 'en');
        $plan->setTranslation('name', 'Nome PT', 'pt_BR');
        $plan->save();

        App::setLocale('en');
        $this->assertSame('Name EN', $plan->getTranslation('name', 'en'));
        $this->assertSame('Name EN', $plan->name);

        App::setLocale('pt_BR');
        $this->assertSame('Nome PT', $plan->getTranslation('name', 'pt_BR'));
        $this->assertSame('Nome PT', $plan->name);

        App::setLocale('fr');
        $this->assertSame('Name EN', $plan->name);
    }
}
