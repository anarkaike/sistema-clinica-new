<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Business;

class ReverseRelationsTest extends TestCase
{
    public function test_business_has_businessUnits_relation_method(): void
    {
        $model = new Business();
        $this->assertTrue(method_exists($model, 'businessUnits'));
    }
}

