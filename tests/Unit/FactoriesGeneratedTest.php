<?php

namespace Tests\Unit;

use Tests\TestCase;
use Database\Factories\PlanFactory;

class FactoriesGeneratedTest extends TestCase
{
    public function test_plan_factory_exists(): void
    {
        $this->assertTrue(class_exists(PlanFactory::class));
    }
}

