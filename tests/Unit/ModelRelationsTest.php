<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\BusinessUnit;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ModelRelationsTest extends TestCase
{
    public function test_business_unit_has_business_relation(): void
    {
        $model = new BusinessUnit();
        $this->assertInstanceOf(BelongsTo::class, $model->business());
    }
}

