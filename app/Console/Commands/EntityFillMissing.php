<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class EntityFillMissing extends Command
{
    protected $signature = 'entity:fill-missing {slug? : Opcional: apenas uma entidade} {--force : Sobrescreve arquivos/trechos existentes}';

    protected $description = 'Gera componentes ausentes de todas as entidades (blueprints/stubs) sem sobrescrever, a menos que --force.';

    public function handle(): int
    {
        $slug = $this->argument('slug');
        if ($slug) {
            Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
            $reports = [json_decode(Artisan::output(), true)];
        } else {
            Artisan::call('entity:status', ['--all' => true, '--json' => true]);
            $reports = json_decode(Artisan::output(), true);
        }

        if (! is_array($reports)) {
            $this->error('Não foi possível obter o diagnóstico (--all --json).');

            return self::FAILURE;
        }

        $force = (bool) $this->option('force');
        $created = 0;

        foreach ($reports as $report) {
            $created += $this->processReport($report, $force);
        }

        $this->info("Concluído. Itens criados/atualizados: {$created}");

        return self::SUCCESS;
    }

    protected function processReport(array $report, bool $force): int
    {
        $count = 0;
        $slug = $report['slug'] ?? 'unknown';
        $files = $report['files'] ?? [];

        // Blueprint
        $bpRow = collect($files)->first(fn ($r) => ($r['segment'] ?? '') === 'Blueprint');
        if ($bpRow && ($bpRow['status'] ?? '') === 'MISSING') {
            $target = $bpRow['path'] ?? base_path(".ai-workspace/blueprints/entities/{$slug}.json");
            if ($this->generateBlueprintFromReport($report, $target, $force)) {
                $this->line("Blueprint gerado: {$target}");
                $count++;
            }
        }

        foreach ($files as $row) {
            if (($row['status'] ?? '') !== 'MISSING') {
                continue;
            }
            $path = $row['path'] ?? null;
            if (! $path) {
                continue;
            }
            if ($this->createStub($path, $row['label'] ?? '', $force)) {
                $this->line("Stub criado: {$path}");
                $count++;
            }
        }

        return $count;
    }

    protected function generateBlueprintFromReport(array $report, string $targetPath, bool $force): bool
    {
        if (File::exists($targetPath) && ! $force) {
            return false;
        }

        $slug = $report['slug'] ?? 'entity';
        $studly = $report['entity'] ?? Str::studly(Str::singular($slug));

        $dir = dirname($targetPath);
        if (! File::exists($dir)) {
            File::makeDirectory($dir, 0755, true);
        }

        $fields = [];
        foreach ($report['fields'] ?? [] as $field) {
            $item = [
                'name' => $field['field'] ?? '',
                'type' => $field['type'] ?? 'string',
            ];
            if ($field['nullable'] ?? false) {
                $item['nullable'] = true;
            }
            if ($field['unique'] ?? false) {
                $item['unique'] = true;
            }
            $fields[] = $item;
        }

        foreach ($report['relations'] ?? [] as $rel) {
            $name = $rel['field'] ?? null;
            if (! $name) {
                continue;
            }
            $exists = collect($fields)->firstWhere('name', $name);
            if (! $exists) {
                $fields[] = [
                    'name' => $name,
                    'type' => 'foreignId',
                    'references' => $rel['references'] ?? null,
                ];
            }
        }

        if (empty($fields)) {
            $fields[] = ['name' => $this->guessPrimaryKey($slug), 'type' => 'bigIncrements', 'primary' => true];
        }

        $blueprint = [
            '$schema' => 'https://sistema-clinica.dev/schemas/entity-blueprint.json',
            'name' => $studly,
            'slug' => $slug,
            'table' => $slug,
            'primary_key' => $this->guessPrimaryKey($slug),
            'soft_deletes' => true,
            'timestamps' => true,
            'fields' => $fields,
        ];

        File::put($targetPath, json_encode($blueprint, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return true;
    }

    protected function createStub(string $path, string $label, bool $force): bool
    {
        if (File::exists($path) && ! $force) {
            return false;
        }

        $dir = dirname($path);
        if (! File::exists($dir)) {
            File::makeDirectory($dir, 0755, true);
        }

        $ext = pathinfo($path, PATHINFO_EXTENSION);
        $content = $this->buildStubContent($path, $label, $ext);

        File::put($path, $content);

        return true;
    }

    protected function guessPrimaryKey(string $slug): string
    {
        return Str::snake(Str::singular($slug)).'_id';
    }

    protected function buildStubContent(string $path, string $label, string $ext): string
    {
        if ($ext === 'php') {
            $namespace = $this->guessPhpNamespace($path);
            $class = $this->guessPhpClass($path);

            // ServiceProvider
            if (str_contains($path, 'Providers') && str_ends_with($class, 'ServiceProvider')) {
                return <<<PHP
<?php

namespace {$namespace};

use Illuminate\\Support\\ServiceProvider;

class {$class} extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        //
    }
}

PHP;
            }

            // Controller
            if (str_contains($path, 'Http/Controllers')) {
                return <<<PHP
<?php

namespace {$namespace};

use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\Request;

class {$class} extends Controller
{
    public function index(Request \$request)
    {
        // TODO: implementar {$label}
        return response()->json([]);
    }
}

PHP;
            }

            // Policy
            if (str_contains($path, 'Policies')) {
                return <<<PHP
<?php

namespace {$namespace};

use App\\Models\\User;

class {$class}
{
    public function viewAny(User \$user): bool { return true; }
    public function view(User \$user, \$model): bool { return true; }
    public function create(User \$user): bool { return true; }
    public function update(User \$user, \$model): bool { return true; }
    public function delete(User \$user, \$model): bool { return true; }
}

PHP;
            }

            // Model
            if (str_contains($path, 'app/Models')) {
                return <<<PHP
<?php

namespace {$namespace};

use Illuminate\\Database\\Eloquent\\Model;

class {$class} extends Model
{
    protected \$guarded = [];
}

PHP;
            }

            // Resource / Collection
            if (str_contains($path, 'Http/Resources')) {
                return <<<PHP
<?php

namespace {$namespace};

use Illuminate\\Http\\Resources\\Json\\JsonResource;

class {$class} extends JsonResource
{
    public function toArray(\$request): array
    {
        return parent::toArray(\$request);
    }
}

PHP;
            }

            // Request
            if (str_contains($path, 'Http/Requests')) {
                return <<<PHP
<?php

namespace {$namespace};

use Illuminate\\Foundation\\Http\\FormRequest;

class {$class} extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [];
    }
}

PHP;
            }

            // Observer
            if (str_contains($path, 'Observers')) {
                return <<<PHP
<?php

namespace {$namespace};

class {$class}
{
    // TODO: implementar observer {$label}
}

PHP;
            }

            // Factory
            if (str_contains($path, 'database/factories')) {
                return <<<PHP
<?php

namespace {$namespace};

use Illuminate\\Database\\Eloquent\\Factories\\Factory;

class {$class} extends Factory
{
    public function definition(): array
    {
        return [
            //
        ];
    }
}

PHP;
            }

            // Seeder
            if (str_contains($path, 'database/seeders')) {
                return <<<PHP
<?php

namespace {$namespace};

use Illuminate\\Database\\Seeder;

class {$class} extends Seeder
{
    public function run(): void
    {
        //
    }
}

PHP;
            }

            // Default PHP stub
            return <<<PHP
<?php

namespace {$namespace};

class {$class}
{
    // TODO: implementar {$label}
}

PHP;
        }

        if (in_array($ext, ['ts', 'js'])) {
            return "// TODO: implementar {$label}\nexport default {};\n";
        }

        if ($ext === 'vue') {
            return <<<VUE
<template>
  <div class="placeholder">TODO: implementar {$label}</div>
</template>

<script setup lang="ts">
// TODO: implementar {$label}
</script>

<style scoped>
.placeholder {
  padding: 16px;
  border: 1px dashed #ccc;
}
</style>
VUE;
        }

        return '';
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
