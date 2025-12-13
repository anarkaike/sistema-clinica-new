<?php

namespace Tests\Unit;

use App\Models\BusinessUnit;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Tests\TestCase;

class ModelRelationsTest extends TestCase
{
    public function test_business_unit_has_business_relation(): void
    {
        $model = new BusinessUnit;
        $this->assertInstanceOf(BelongsTo::class, $model->business());
    }
}
