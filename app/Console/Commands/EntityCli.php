<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class EntityCli extends Command
{
    protected $signature = 'entity:cli';

    protected $description = 'Interface interativa para navegar entidades, campos, relacionamentos e acionar geração/rollback.';

    public function handle(): int
    {
        $entities = $this->discoverEntities();
        if (empty($entities)) {
            $this->error('Nenhuma entidade encontrada em .ai-workspace/blueprints/entities.');

            return self::FAILURE;
        }

        $entity = $this->choice('Selecione a entidade', $entities);

        while (true) {
            $action = $this->choice(
                "Ação para {$entity}",
                [
                    'status' => 'Ver status (entity:status --json)',
                    'campos' => 'Listar campos',
                    'relacionamentos' => 'Listar relacionamentos',
                    'camadas' => 'Navegar camadas e acionar ações',
                    'scaffold' => 'Regenerar scaffold (force)',
                    'rollback' => 'Rollback do scaffold',
                    'trocar' => 'Trocar entidade',
                    'sair' => 'Sair',
                ],
                0
            );

            if ($action === 'sair') {
                break;
            }

            if ($action === 'trocar') {
                $entity = $this->choice('Selecione a entidade', $entities);
                continue;
            }

            $report = $this->fetchStatus($entity);
            if (! $report) {
                $this->error('Não foi possível obter o status.');
                continue;
            }

            switch ($action) {
                case 'status':
                    $this->renderStatus($report);
                    break;
                case 'campos':
                    $this->renderFields($report);
                    break;
                case 'relacionamentos':
                    $this->renderRelations($report);
                    break;
                case 'camadas':
                    $this->navigateLayers($entity, $report);
                    break;
                case 'scaffold':
                    $this->info("Executando: php artisan entity:scaffold {$entity} --force");
                    Artisan::call('entity:scaffold', ['slug' => $entity, '--force' => true]);
                    $this->line(Artisan::output());
                    break;
                case 'rollback':
                    $this->warn("Executando rollback de {$entity}");
                    Artisan::call('entity:scaffold', ['slug' => $entity, '--rollback' => true]);
                    $this->line(Artisan::output());
                    break;
            }
        }

        return self::SUCCESS;
    }

    protected function discoverEntities(): array
    {
        $blueprintBase = base_path('.ai-workspace/blueprints/entities');
        $fromBlueprint = collect(File::exists($blueprintBase) ? File::files($blueprintBase) : [])
            ->map(fn ($file) => $file->getFilename())
            ->filter(fn ($name) => Str::endsWith($name, '.json'))
            ->map(fn ($name) => Str::beforeLast($name, '.json'));

        $modelsDir = app_path('Models');
        $fromModels = collect(File::exists($modelsDir) ? File::files($modelsDir) : [])
            ->map(fn ($file) => $file->getFilename())
            ->filter(fn ($name) => Str::endsWith($name, '.php'))
            ->map(function ($name) {
                $studly = Str::beforeLast($name, '.php');

                return Str::snake(Str::plural($studly));
            });

        $migrationsDir = database_path('migrations');
        $fromMigrations = collect(File::exists($migrationsDir) ? File::files($migrationsDir) : [])
            ->map(fn ($file) => $file->getFilename())
            ->map(function ($name) use ($migrationsDir) {
                if (preg_match('/create_(.+)_table/', $name, $m)) {
                    return $m[1];
                }

                $content = File::get($migrationsDir.'/'.$name);
                if (preg_match("/Schema::create\\('([^']+)'/", $content, $m2)) {
                    return $m2[1];
                }

                return null;
            })
            ->filter();

        return $fromBlueprint
            ->merge($fromModels)
            ->merge($fromMigrations)
            ->unique()
            ->sort()
            ->values()
            ->all();
    }

    protected function fetchStatus(string $slug): ?array
    {
        Artisan::call('entity:status', ['slug' => $slug, '--json' => true]);
        $output = Artisan::output();

        $decoded = json_decode($output, true);

        return is_array($decoded) ? $decoded : null;
    }

    protected function renderStatus(array $report): void
    {
        $this->info("Entidade: {$report['entity']} ({$report['slug']})");
        $summary = $report['summary'] ?? ['ok' => 0, 'issues' => 0, 'missing' => 0];
        $this->line(sprintf(
            'Resumo → OK: %d | Questões: %d | Ausentes: %d',
            $summary['ok'],
            $summary['issues'],
            $summary['missing'],
        ));

        $files = $report['files'] ?? [];
        if ($files) {
            $this->table(
                ['Segmento', 'Componente', 'Status', 'Notas'],
                array_map(fn ($row) => [
                    $row['segment'] ?? '',
                    $row['label'] ?? '',
                    $row['status'] ?? '',
                    $row['notes'] ?? '',
                ], $files)
            );
        }
    }

    protected function renderFields(array $report): void
    {
        $fields = $report['fields'] ?? [];
        if (! $fields) {
            $this->warn('Nenhum campo encontrado.');
            return;
        }

        $this->table(
            ['Campo', 'Tipo', 'Nullable', 'Unique', 'Migration', 'Model', 'Resource', 'Request'],
            array_map(fn ($row) => [
                $row['field'] ?? '',
                $row['type'] ?? '',
                ($row['nullable'] ?? false) ? 'Sim' : 'Não',
                ($row['unique'] ?? false) ? 'Sim' : 'Não',
                $this->flagText($row['migration'] ?? null),
                $this->flagText($row['model_fillable'] ?? null),
                $this->flagText($row['resource'] ?? null),
                $this->flagText($row['request'] ?? null),
            ], $fields)
        );
    }

    protected function renderRelations(array $report): void
    {
        $relations = $report['relations'] ?? [];
        if (! $relations) {
            $this->warn('Nenhum relacionamento encontrado.');
            return;
        }

        $this->table(
            ['Campo', 'Referência', 'Migration FK', 'Model relation'],
            array_map(fn ($row) => [
                $row['field'] ?? '',
                $row['references'] ?? '-',
                $this->flagText($row['migration_fk'] ?? null),
                $this->flagText($row['model_method'] ?? null),
            ], $relations)
        );
    }

    protected function navigateLayers(string $entity, array $report): void
    {
        $files = $report['files'] ?? [];
        if (! $files) {
            $this->warn('Nenhuma camada encontrada.');
            return;
        }

        $options = collect($files)->map(fn ($row) => "{$row['segment']} - {$row['label']} ({$row['status']})")->values()->all();
        $choice = $this->choice('Selecione uma camada', $options, 0);
        $index = array_search($choice, $options, true);
        $selected = $files[$index] ?? null;
        if (! $selected) {
            return;
        }

        $this->info("Camada: {$selected['segment']} / {$selected['label']}");
        $this->line("Status: {$selected['status']}");
        $this->line('Notas: '.($selected['notes'] ?? '-'));
        $this->line('Path: '.($selected['path'] ?? '-'));

        $actions = [
            'scaffold' => 'Regenerar tudo (entity:scaffold --force)',
            'rollback' => 'Rollback (entity:scaffold --rollback)',
            'voltar' => 'Voltar',
        ];

        // Oferece geração de blueprint mínima quando a camada é o Blueprint ausente
        if (($selected['segment'] ?? '') === 'Blueprint' && ($selected['status'] ?? '') === 'MISSING') {
            $actions = ['gen_blueprint' => 'Gerar blueprint mínimo (a partir do status)'] + $actions;
        }
        // Oferece stub vazio quando arquivo está ausente (para destravar evolução)
        if (($selected['status'] ?? '') === 'MISSING' && ($selected['path'] ?? null)) {
            $actions = ['stub' => 'Criar stub vazio (placeholder)'] + $actions;
        }

        $action = $this->choice('Ação', $actions, 0);

        if ($action === 'gen_blueprint') {
            $ok = $this->generateBlueprintFromStatus($entity, $report, $selected['path'] ?? null);
            $this->line($ok ? 'Blueprint gerado.' : 'Não foi possível gerar blueprint.');
        } elseif ($action === 'stub') {
            $ok = $this->createStub($selected['path'] ?? null, $selected['label'] ?? '');
            $this->line($ok ? 'Stub criado.' : 'Não foi possível criar stub.');
        } elseif ($action === 'scaffold') {
            $this->info("Executando: php artisan entity:scaffold {$entity} --force");
            Artisan::call('entity:scaffold', ['slug' => $entity, '--force' => true]);
            $this->line(Artisan::output());
        } elseif ($action === 'rollback') {
            $this->warn("Executando rollback de {$entity}");
            Artisan::call('entity:scaffold', ['slug' => $entity, '--rollback' => true]);
            $this->line(Artisan::output());
        }
    }

    protected function generateBlueprintFromStatus(string $entity, array $report, ?string $path): bool
    {
        $slug = $report['slug'] ?? Str::snake($entity);
        $studly = $report['entity'] ?? Str::studly(Str::singular($slug));
        $targetPath = $path ?: base_path(".ai-doc/data/blueprints/entities/{$slug}.json");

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

        // Adiciona chaves estrangeiras detectadas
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
            // mínimo viável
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

    protected function guessPrimaryKey(string $slug): string
    {
        return Str::snake(Str::singular($slug)).'_id';
    }

    protected function createStub(?string $path, string $label): bool
    {
        if (! $path) {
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

    protected function flagText(?bool $val): string
    {
        return match ($val) {
            true => 'Presente',
            false => 'Ausente',
            default => 'n/d',
        };
    }
}
