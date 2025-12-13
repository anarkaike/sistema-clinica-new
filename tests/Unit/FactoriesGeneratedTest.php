<?php

namespace Tests\Unit;

use Database\Factories\PlanFactory;
use Tests\TestCase;

class FactoriesGeneratedTest extends TestCase
{
    public function test_plan_factory_exists(): void
    {
        $this->assertTrue(class_exists(PlanFactory::class));
    }
}
