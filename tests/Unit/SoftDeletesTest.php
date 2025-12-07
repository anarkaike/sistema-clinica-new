<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Business;
use Illuminate\Database\Eloquent\SoftDeletes;

class SoftDeletesTest extends TestCase
{
    public function test_business_uses_softdeletes_trait(): void
    {
        $uses = class_uses_recursive(Business::class);
        $this->assertArrayHasKey(SoftDeletes::class, $uses);
    }
}

