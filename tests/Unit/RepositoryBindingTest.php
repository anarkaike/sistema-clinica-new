<?php

namespace Tests\Unit;

use Tests\TestCase;

class RepositoryBindingTest extends TestCase
{
    public function test_business_repository_is_bound(): void
    {
        $repo = app(\App\Repositories\Contracts\BusinessRepositoryInterface::class);
        $this->assertInstanceOf(\App\Repositories\BusinessRepository::class, $repo);
    }
}

