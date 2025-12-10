<?php

namespace Tests\Unit;

use Tests\TestCase;

class LangConsistencyTest extends TestCase
{
    public function test_lang_directories_exist_and_have_core_files()
    {
        $this->assertFileExists(base_path('resources/lang/en/validation.php'));
        $this->assertFileExists(base_path('resources/lang/pt_BR/validation.php'));
        $this->assertFileExists(base_path('resources/lang/en/messages.php'));
        $this->assertFileExists(base_path('resources/lang/pt_BR/messages.php'));
    }
}

