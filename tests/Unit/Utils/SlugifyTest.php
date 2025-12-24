<?php

namespace Tests\Unit\Utils;

use Tests\TestCase;

class SlugifyTest extends TestCase
{
    public function test_slugify_converts_to_lowercase(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify('TEST STRING');
        $this->assertEquals('test-string', $result);
    }

    public function test_slugify_removes_diacritics(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify('São Paulo');
        $this->assertEquals('sao-paulo', $result);
    }

    public function test_slugify_replaces_spaces_with_hyphens(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify('Minha Clinica Teste');
        $this->assertEquals('minha-clinica-teste', $result);
    }

    public function test_slugify_removes_special_characters(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify('Test@#$%String');
        $this->assertEquals('teststring', $result);
    }

    public function test_slugify_handles_multiple_hyphens(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify('Test---String');
        $this->assertEquals('test-string', $result);
    }

    public function test_slugify_handles_empty_string(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify('');
        $this->assertEquals('', $result);
    }

    public function test_slugify_handles_null(): void
    {
        $result = \App\Helpers\SlugifyHelper::slugify(null);
        $this->assertEquals('', $result);
    }
}

