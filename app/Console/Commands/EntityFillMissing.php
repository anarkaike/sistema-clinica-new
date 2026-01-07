<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class EntityFillMissing extends Command
{
    protected $signature = 'entity:fill-missing {--force : Sobrescreve arquivos/trechos existentes}';

    protected $description = 'Gera componentes ausentes de todas as entidades (blueprints/stubs) sem sobrescrever, a menos que --force.';

    public function handle(): int
    {
        Artisan::call('entity:status', ['--all' => true, '--json' => true]);
        $output = Artisan::output();
        $reports = json_decode($output, true);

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
            $target = $bpRow['path'] ?? base_path(".ai-doc/data/blueprints/entities/{$slug}.json");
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
        $content = '';
        if ($ext === 'php') {
            $content = "<?php\n\n// TODO: implementar {$label}\n";
        } elseif (in_array($ext, ['ts', 'js'])) {
            $content = "// TODO: implementar {$label}\n";
        } elseif ($ext === 'vue') {
            $content = "<template>\n</template>\n<script setup lang=\"ts\">\n// TODO: implementar {$label}\n</script>\n";
        } else {
            $content = '';
        }

        File::put($path, $content);

        return true;
    }

    protected function guessPrimaryKey(string $slug): string
    {
        return Str::snake(Str::singular($slug)).'_id';
    }
}
