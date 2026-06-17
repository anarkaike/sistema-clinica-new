<?php

namespace Tests\Feature;

use Tests\TestCase;

class ResourceConformanceTest extends TestCase
{
    /**
     * Test that all Resource classes extend BaseResource.
     */
    public function test_all_resources_extend_base_resource(): void
    {
        $resourcesDir = base_path('app/Http/Resources');
        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($resourcesDir)
        );

        $violations = [];

        foreach ($files as $file) {
            if (!$file->isFile() || !str_ends_with($file->getFilename(), '.php')) {
                continue;
            }

            $filename = $file->getFilename();

            // Skip BaseResource itself and Collections
            if ($filename === 'BaseResource.php' || str_contains($filename, 'Collection')) {
                continue;
            }

            $content = file_get_contents($file->getPathname());
            $relativePath = 'app/Http/Resources/' . substr($file->getPathname(), strlen($resourcesDir) + 1);

            // Check if extends BaseResource
            if (!str_contains($content, 'extends BaseResource')) {
                $violations[] = "$relativePath: Does not extend BaseResource";
            }
        }

        $this->assertEmpty($violations, implode("\n", $violations));
    }

    /**
     * Test that all Collections have $collects property.
     */
    public function test_all_collections_have_collects_property(): void
    {
        $resourcesDir = base_path('app/Http/Resources');
        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($resourcesDir)
        );

        $violations = [];

        foreach ($files as $file) {
            if (!$file->isFile() || !str_ends_with($file->getFilename(), '.php')) {
                continue;
            }

            $filename = $file->getFilename();

            // Check only Collections
            if (!str_contains($filename, 'Collection')) {
                continue;
            }

            $content = file_get_contents($file->getPathname());
            $relativePath = 'app/Http/Resources/' . substr($file->getPathname(), strlen($resourcesDir) + 1);

            // Check if has $collects or custom toArray
            if (!str_contains($content, 'public $collects') && !str_contains($content, 'public function toArray(')) {
                $violations[] = "$relativePath: Missing \$collects property or toArray() method";
            }
        }

        $this->assertEmpty($violations, implode("\n", $violations));
    }

    /**
     * Test that Resources with timestamps use iso() helper.
     */
    public function test_resources_use_iso_for_timestamps(): void
    {
        $resourcesDir = base_path('app/Http/Resources');
        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($resourcesDir)
        );

        $warnings = [];

        foreach ($files as $file) {
            if (!$file->isFile() || !str_ends_with($file->getFilename(), '.php')) {
                continue;
            }

            $filename = $file->getFilename();

            // Skip BaseResource and Collections
            if ($filename === 'BaseResource.php' || str_contains($filename, 'Collection')) {
                continue;
            }

            $content = file_get_contents($file->getPathname());
            $relativePath = 'app/Http/Resources/' . substr($file->getPathname(), strlen($resourcesDir) + 1);

            // Check for timestamp fields without iso()
            // Patterns: 'created_at' => $this->iso(...) or conditional like `'deleted_at' => $this->deleted_at ? $this->iso(...) : null`
            if (preg_match("/['\"]created_at['\"]\s*=>/", $content) && !str_contains($content, "iso(\$this->created_at")) {
                $warnings[] = "$relativePath: 'created_at' should use iso()";
            }

            if (preg_match("/['\"]updated_at['\"]\s*=>/", $content) && !str_contains($content, "iso(\$this->updated_at")) {
                $warnings[] = "$relativePath: 'updated_at' should use iso()";
            }

            if (preg_match("/['\"]deleted_at['\"]\s*=>/", $content) && !str_contains($content, "iso(\$this->deleted_at")) {
                $warnings[] = "$relativePath: 'deleted_at' should use iso()";
            }
        }

        // Warnings should be empty - strict conformance
        $this->assertEmpty($warnings, "Timestamp conformance warnings:\n" . implode("\n", $warnings));
    }

    /**
     * Test that Resources have proper return type on toArray().
     */
    public function test_resources_have_return_type_on_toarray(): void
    {
        $resourcesDir = base_path('app/Http/Resources');
        $files = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($resourcesDir)
        );

        $violations = [];

        foreach ($files as $file) {
            if (!$file->isFile() || !str_ends_with($file->getFilename(), '.php')) {
                continue;
            }

            $filename = $file->getFilename();

            // Skip BaseResource and Collections
            if ($filename === 'BaseResource.php' || str_contains($filename, 'Collection')) {
                continue;
            }

            $content = file_get_contents($file->getPathname());
            $relativePath = 'app/Http/Resources/' . substr($file->getPathname(), strlen($resourcesDir) + 1);

            // Check for toArray without return type
            if (str_contains($content, 'public function toArray(') && 
                !str_contains($content, 'public function toArray($request): array')) {
                $violations[] = "$relativePath: toArray() missing return type declaration";
            }
        }

        $this->assertEmpty($violations, implode("\n", $violations));
    }
}
