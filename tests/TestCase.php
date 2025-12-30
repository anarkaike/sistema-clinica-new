<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Tests\Concerns\RefreshesPostgresDatabase;

abstract class TestCase extends BaseTestCase
{
    use CreatesApplication;
    use RefreshesPostgresDatabase;

    protected function refreshTestDatabase()
    {
        // Override Laravel default: database is prepared via RefreshesPostgresDatabase.
    }
}
