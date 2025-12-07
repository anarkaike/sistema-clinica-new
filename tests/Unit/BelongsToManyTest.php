<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Plan;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class BelongsToManyTest extends TestCase
{
    public function test_plan_has_modules_btm_relation(): void
    {
        $rel = (new Plan())->modules();
        $this->assertInstanceOf(BelongsToMany::class, $rel);
    }
}

