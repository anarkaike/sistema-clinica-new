<?php

namespace Tests\Unit;

use App\Models\Plan;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Tests\TestCase;

class BelongsToManyTest extends TestCase
{
    public function test_plan_has_modules_btm_relation(): void
    {
        $rel = (new Plan)->modules();
        $this->assertInstanceOf(BelongsToMany::class, $rel);
    }
}
