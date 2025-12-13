<?php

namespace Tests\Unit;

use App\Models\Business;
use Tests\TestCase;

class ReverseRelationsTest extends TestCase
{
    public function test_business_has_business_units_relation_method(): void
    {
        $model = new Business;
        $this->assertTrue(method_exists($model, 'businessUnits'));
    }
}
