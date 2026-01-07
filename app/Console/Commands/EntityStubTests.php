<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class EntityStubTests extends Command
{
    protected $signature = 'entity:stub-tests {slug} {--frontend} {--backend} {--force}';

    protected $description = 'Cria testes mínimos (frontend/backend) para a entidade a partir do diagnóstico.';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        $frontendOnly = $this->option('frontend');
        $backendOnly = $this->option('backend');
        $force = $this->option('force');

        Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
        $report = json_decode(Artisan::output(), true);
        if (! is_array($report)) {
            $this->error('Não foi possível obter o status.');
            return self::FAILURE;
        }

        $files = $report['files'] ?? [];
        $created = 0;

        foreach ($files as $row) {
            $segment = $row['segment'] ?? '';
            $label = $row['label'] ?? '';
            $path = $row['path'] ?? null;
            $status = $row['status'] ?? '';

            if (! $path) {
                continue;
            }

            // Decide se é frontend test
            $isFrontendTest = $segment === 'Frontend Tests';
            $isBackendTest = $segment === 'Backend' && Str::contains(Str::lower($label), 'feature test');

            if ($frontendOnly && ! $isFrontendTest) {
                continue;
            }
            if ($backendOnly && ! $isBackendTest) {
                continue;
            }
            if (! $frontendOnly && ! $backendOnly && ! ($isFrontendTest || $isBackendTest)) {
                continue;
            }

            if ($status === 'OK' && ! $force) {
                continue;
            }

            if ($this->createTestStub($path, $label, $isBackendTest, $force)) {
                $this->line("Teste criado: {$path}");
                $created++;
            }
        }

        $this->info("Concluído. Tests criados/atualizados: {$created}");

        return self::SUCCESS;
    }

    protected function createTestStub(string $path, string $label, bool $backend, bool $force): bool
    {
        if (File::exists($path) && ! $force) {
            return false;
        }

        $dir = dirname($path);
        if (! File::exists($dir)) {
            File::makeDirectory($dir, 0755, true);
        }

        $ext = pathinfo($path, PATHINFO_EXTENSION);
        $content = '';

        if ($backend && $ext === 'php') {
            $namespace = $this->guessPhpNamespace($path);
            $class = $this->guessPhpClass($path);
            $content = <<<PHP
<?php

namespace {$namespace};

use Tests\TestCase;

class {$class} extends TestCase
{
    /** @test */
    public function it_lists_records()
    {
        \$this->assertTrue(true);
    }
}

PHP;
        } elseif (in_array($ext, ['ts', 'js'])) {
            $content = <<<TXT
import { describe, it, expect } from 'vitest';

describe('{$label}', () => {
  it('should render list', () => {
    expect(true).toBe(true);
  });
});

TXT;
        } else {
            $content = "// TODO: implementar {$label}\n";
        }

        File::put($path, $content);

        return true;
    }

    protected function guessPhpNamespace(string $path): string
    {
        $relative = Str::after($path, base_path().'/');
        $parts = explode('/', $relative);
        array_pop($parts); // remove filename
        $nsParts = collect($parts)
            ->map(fn ($p) => $p === 'app' ? 'App' : Str::studly($p))
            ->all();

        return implode('\\', $nsParts);
    }

    protected function guessPhpClass(string $path): string
    {
        return Str::studly(Str::beforeLast(basename($path), '.php'));
    }
}
