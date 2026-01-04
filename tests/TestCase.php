<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Tests\Concerns\RefreshesPostgresDatabase;

abstract class TestCase extends BaseTestCase
{
    use CreatesApplication;
}
