<?php

namespace App\Console\Commands;

use App\Support\EntityScaffold\EntityBlueprint;
use Illuminate\Console\Command;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;

class EntityStatus extends Command
{
    protected $signature = 'entity:status {slug? : Slug da entidade (ex.: products)} {--json : Retorna em JSON} {--all : Varre todas as entidades conhecidas} {--table= : Nome da tabela a focar quando a migration possui múltiplas} {--issues : Mostra apenas pendências} {--ci : Retorna código de erro se existirem pendências}';

    protected $description = 'Mostra o mapa completo dos arquivos de uma entidade e diagnostica pendências.';

    protected Filesystem $files;

    protected string $blueprintBase;

    protected array $fileCache = [];

    public function __construct(Filesystem $files)
    {
        parent::__construct();
        $this->files = $files;
        $this->blueprintBase = base_path('.ai-doc/data/blueprints/entities');
    }

    public function handle(): int
    {
        $slug = Str::snake($this->argument('slug'));
        $blueprintPath = "{$this->blueprintBase}/{$slug}.json";
        $bp = null;
        if ($this->files->exists($blueprintPath)) {
            $data = json_decode($this->files->get($blueprintPath), true) ?? [];
            $bp = EntityBlueprint::fromArray($data);
        } else {
            $this->warn("Blueprint não encontrado: {$blueprintPath} — exibindo diagnóstico parcial.");
        }

        $meta = $this->metaFrom($slug, $bp);
        $paths = $this->entityPaths($meta, $bp);
        $targets = $this->targets($meta, $bp);

        $rows = [];
        $summary = [
            'ok' => 0,
            'missing' => 0,
            'issues' => 0,
        ];

        foreach ($targets as $target) {
            $result = $this->analyzeTarget($target);
            $rows[] = $result;
            $summary[$result['status_key']] = ($summary[$result['status_key']] ?? 0) + 1;
        }

        $provider = $this->providerStatus($meta['studly']);
        $summary[$provider['status_key']] = ($summary[$provider['status_key']] ?? 0) + 0; // keep keys normalized

        if (! $this->option('all')) {
            $blueprintRow = [
                'segment' => 'Blueprint',
                'label' => 'Definition',
                'status' => $bp ? 'OK' : 'MISSING',
                'notes' => $bp ? 'Encontrado' : 'Arquivo ausente',
                'status_key' => $bp ? 'ok' : 'missing',
                'path' => $blueprintPath,
            ];
            $rows = array_merge([$blueprintRow], $rows);
            $summary[$blueprintRow['status_key']] = ($summary[$blueprintRow['status_key']] ?? 0) + 1;
        }

        $fieldDefinitions = $this->fieldDefinitions($bp, $paths);
        $relationDefinitions = $this->relationDefinitions($bp, $paths);
        $fieldsReport = $fieldDefinitions ? $this->fieldReport($fieldDefinitions, $paths) : [];
        $relationsReport = $relationDefinitions ? $this->relationReport($relationDefinitions, $paths) : [];

        if ($this->option('json')) {
            $payload = [
                'entity' => $meta['studly'],
                'slug' => $slug,
                'summary' => Arr::only($summary, ['ok', 'issues', 'missing']),
                'files' => array_map(fn ($row) => Arr::except($row, ['status_key']), $rows),
                'provider' => Arr::except($provider, ['status_key']),
                'fields' => $fieldsReport,
                'relations' => $relationsReport,
            ];

            $this->line(json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

            return self::SUCCESS;
        }

        $this->info("Diagnóstico da entidade: {$meta['studly']} ({$slug})");
        $this->newLine();
        $this->table(
            ['Segmento', 'Componente', 'Status', 'Notas'],
            array_map(fn ($row) => [
                $row['segment'],
                $row['label'],
                $this->colorStatusText($this->statusLabel($row['status'])),
                $row['notes'],
            ], $rows)
        );
        $this->newLine();
        $this->line("Provider: ".$this->colorStatusText($this->statusLabel($provider['status']))." - {$provider['notes']}");
        $this->newLine();
        $this->info(sprintf(
            'Resumo → OK: %d | Questões: %d | Ausentes: %d',
            $summary['ok'],
            $summary['issues'],
            $summary['missing'],
        ));

        if ($fieldsReport) {
            $this->newLine();
            $this->info('Campos (Blueprint vs Arquivos)');
            $this->table(
                ['Campo', 'Tipo', 'Nullable', 'Unique', 'Migration', 'Model', 'Resource', 'Request'],
                array_map(fn ($row) => [
                    $row['field'],
                    $row['type'],
                    $row['nullable'] ? 'Sim' : 'Não',
                    $row['unique'] ? 'Sim' : 'Não',
                    $this->colorFlagText($this->flagLabel($row['migration'])),
                    $this->colorFlagText($this->flagLabel($row['model_fillable'])),
                    $this->colorFlagText($this->flagLabel($row['resource'])),
                    $this->colorFlagText($this->flagLabel($row['request'])),
                ], $fieldsReport)
            );
        }

        if ($relationsReport) {
            $this->newLine();
            $this->info('Relacionamentos');
            $this->table(
                ['Campo', 'Referência', 'Migration FK', 'Model relation'],
                array_map(fn ($row) => [
                    $row['field'],
                    $row['references'] ?: '-',
                    $this->colorFlagText($this->flagLabel($row['migration_fk'])),
                    $this->colorFlagText($this->flagLabel($row['model_method'])),
                ], $relationsReport)
            );
        }

        return self::SUCCESS;
    }

    protected function analyzeTarget(array $target): array
    {
        $path = $target['path'];
        $notes = [];
        $status = 'OK';
        $statusKey = 'ok';

        if (! $this->files->exists($path)) {
            $status = 'MISSING';
            $statusKey = 'missing';
            $notes[] = 'Arquivo não encontrado';
        } else {
            $content = $this->files->get($path);
            if ($this->containsPlaceholder($content)) {
                $status = 'ISSUE';
                $statusKey = 'issues';
                $notes[] = 'Contém placeholders não resolvidos';
            }
            if ($target['mustContain'] ?? null) {
                foreach ((array) $target['mustContain'] as $needle) {
                    if (! str_contains($content, $needle)) {
                        $status = 'ISSUE';
                        $statusKey = 'issues';
                        $notes[] = "Não contém marcador obrigatório: {$needle}";
                    }
                }
            }
        }

        return [
            'segment' => $target['segment'],
            'label' => $target['label'],
            'status' => $status,
            'notes' => $notes ? implode('; ', $notes) : '-',
            'status_key' => $statusKey,
            'path' => $path,
        ];
    }

    protected function containsPlaceholder(string $content): bool
    {
        return (bool) preg_match('/\{\{\s*[A-Za-z0-9_]+/', $content);
    }

    protected function providerStatus(string $studly): array
    {
        $providerClass = "App\\Providers\\{$studly}ServiceProvider::class";
        $providerFile = app_path("Providers/{$studly}ServiceProvider.php");
        $providersList = base_path('bootstrap/providers.php');
        $notes = [];
        $status = 'OK';
        $statusKey = 'ok';

        if (! $this->files->exists($providerFile)) {
            $status = 'MISSING';
            $statusKey = 'missing';
            $notes[] = 'ServiceProvider não encontrado';
        } elseif (! $this->files->exists($providersList) || ! str_contains($this->files->get($providersList), $providerClass)) {
            $status = 'ISSUE';
            $statusKey = 'issues';
            $notes[] = 'Provider não registrado em bootstrap/providers.php';
        } else {
            $notes[] = 'Registrado';
        }

        return [
            'status' => $status,
            'notes' => $notes ? implode('; ', $notes) : '-',
            'status_key' => $statusKey,
        ];
    }

    protected function targets(array $meta, ?EntityBlueprint $bp): array
    {
        $name = $meta['studly'];
        $slug = $meta['slug'];
        $timestamp = now()->format('Y_m_d_His');
        $existingMigration = $this->findExistingMigration($slug);
        $migrationPath = $existingMigration ?? database_path("migrations/{$timestamp}_create_{$slug}_table.php");
        $relations = $bp?->relations() ?? [];

        return [
            ['segment' => 'Backend', 'label' => 'Migration', 'path' => $migrationPath],
            ['segment' => 'Backend', 'label' => 'Model', 'path' => app_path("Models/{$name}.php"), 'mustContain' => $relations ? Arr::first($relations) : null],
            ['segment' => 'Backend', 'label' => 'Request', 'path' => app_path("Http/Requests/{$name}Request.php")],
            ['segment' => 'Backend', 'label' => 'Policy', 'path' => app_path("Policies/{$name}Policy.php")],
            ['segment' => 'Backend', 'label' => 'Controller', 'path' => app_path("Http/Controllers/Api/{$name}Controller.php")],
            ['segment' => 'Backend', 'label' => 'Resource', 'path' => app_path("Http/Resources/{$name}Resource.php")],
            ['segment' => 'Backend', 'label' => 'Collection', 'path' => app_path("Http/Resources/{$name}Collection.php")],
            ['segment' => 'Backend', 'label' => 'Factory', 'path' => database_path("factories/{$name}Factory.php")],
            ['segment' => 'Backend', 'label' => 'Seeder', 'path' => database_path("seeders/{$name}Seeder.php")],
            ['segment' => 'Backend', 'label' => 'Observer', 'path' => app_path("Observers/{$name}Observer.php")],
            ['segment' => 'Backend', 'label' => 'ServiceProvider', 'path' => app_path("Providers/{$name}ServiceProvider.php")],
            ['segment' => 'Backend', 'label' => 'Routes', 'path' => base_path("routes/generated/{$slug}.php")],
            ['segment' => 'Backend', 'label' => 'Feature Test', 'path' => base_path("tests/Feature/{$name}ControllerTest.php")],
            // Frontend
            ['segment' => 'Frontend', 'label' => 'Data Keys', 'path' => resource_path("js/modules/{$slug}/data/keys.ts")],
            ['segment' => 'Frontend', 'label' => 'Data API', 'path' => resource_path("js/modules/{$slug}/data/api.ts")],
            ['segment' => 'Frontend', 'label' => 'Data Queries', 'path' => resource_path("js/modules/{$slug}/data/queries.ts")],
            ['segment' => 'Frontend', 'label' => 'Data Lookups', 'path' => resource_path("js/modules/{$slug}/data/lookups.ts")],
            ['segment' => 'Frontend', 'label' => 'Catalog Store', 'path' => resource_path("js/modules/{$slug}/catalog/{$slug}.store.ts")],
            ['segment' => 'Frontend', 'label' => 'Catalog Selectors', 'path' => resource_path("js/modules/{$slug}/catalog/selectors.ts")],
            ['segment' => 'Frontend', 'label' => 'Domain Model', 'path' => resource_path("js/modules/{$slug}/domain/model.ts")],
            ['segment' => 'Frontend', 'label' => 'Domain Validation', 'path' => resource_path("js/modules/{$slug}/domain/validation.ts")],
            ['segment' => 'Frontend', 'label' => 'Utils Filter', 'path' => resource_path("js/modules/{$slug}/utils/filter.ts")],
            ['segment' => 'Frontend', 'label' => 'UI List', 'path' => resource_path("js/modules/{$slug}/ui/List{$name}.vue")],
            // Frontend tests
            ['segment' => 'Frontend Tests', 'label' => 'Queries test', 'path' => resource_path("js/modules/{$slug}/data/__tests__/queries.spec.ts")],
            ['segment' => 'Frontend Tests', 'label' => 'Lookups test', 'path' => resource_path("js/modules/{$slug}/data/__tests__/lookups.spec.ts")],
            ['segment' => 'Frontend Tests', 'label' => 'Catalog selectors test', 'path' => resource_path("js/modules/{$slug}/catalog/__tests__/selectors.spec.ts")],
            ['segment' => 'Frontend Tests', 'label' => 'Utils filter test', 'path' => resource_path("js/modules/{$slug}/utils/__tests__/filter.spec.ts")],
            ['segment' => 'Frontend Tests', 'label' => 'Domain validation test', 'path' => resource_path("js/modules/{$slug}/domain/__tests__/validation.spec.ts")],
        ];
    }

    protected function findExistingMigration(string $slug): ?string
    {
        $pattern = database_path("migrations/*_create_{$slug}_table.php");
        $existing = collect(glob($pattern))->sortDesc()->values();
        if ($existing->isNotEmpty()) {
            return $existing->first();
        }

        $table = Str::snake($slug);
        $match = collect(glob(database_path('migrations/*.php')))
            ->first(function ($file) use ($table) {
                $content = file_get_contents($file);

                return str_contains($content, "Schema::create('{$table}'");
            });

        return $match ?: null;
    }

    protected function metaFrom(string $slug, ?EntityBlueprint $bp): array
    {
        if ($bp) {
            return [
                'studly' => $bp->studlyName(),
                'slug' => $bp->slug(),
            ];
        }

        return [
            'studly' => Str::studly(Str::singular($slug)),
            'slug' => $slug,
        ];
    }

    protected function entityPaths(array $meta, ?EntityBlueprint $bp): array
    {
        return [
            'migration' => $this->findExistingMigration($meta['slug']),
            'model' => app_path("Models/{$meta['studly']}.php"),
            'request' => app_path("Http/Requests/{$meta['studly']}Request.php"),
            'resource' => app_path("Http/Resources/{$meta['studly']}Resource.php"),
            'table' => $this->resolveTableName($bp, $meta),
        ];
    }

    protected function fieldDefinitions(?EntityBlueprint $bp, array $paths): array
    {
        if ($bp) {
            return $bp->fields();
        }

        $table = $paths['table'];
        $fields = $this->inferFieldsFromMigration($paths['migration'], $table);
        $fillable = $this->inferFillableFromModel($paths['model']);

        if (! empty($fillable)) {
            $fields = collect($fields)
                ->filter(fn ($field) => in_array($field['name'], $fillable, true))
                ->values()
                ->all();
        }

        return $fields;
    }

    protected function fieldReport(array $definitions, array $paths): array
    {
        $migration = $paths['migration'];
        $model = $paths['model'];
        $resource = $paths['resource'];
        $request = $paths['request'];

        return collect($definitions)
            ->reject(fn ($field) => Arr::get($field, 'primary', false))
            ->map(function ($field) use ($migration, $model, $resource, $request) {
            $name = Arr::get($field, 'name');

            return [
                'field' => $name,
                'type' => Arr::get($field, 'type', 'string'),
                'nullable' => (bool) Arr::get($field, 'nullable', false),
                'unique' => (bool) Arr::get($field, 'unique', false),
                'migration' => $this->containsInFile($migration, "'{$name}'"),
                'model_fillable' => $this->containsInFile($model, "'{$name}',"),
                'resource' => $this->containsInFile($resource, "'{$name}' =>"),
                'request' => $this->containsInFile($request, "'{$name}' =>"),
            ];
        })->values()->all();
    }

    protected function relationDefinitions(?EntityBlueprint $bp, array $paths): array
    {
        if ($bp) {
            return collect($bp->fields())
                ->filter(fn ($field) => Arr::get($field, 'type') === 'foreignId')
                ->values()
                ->all();
        }

        $fromMigration = $this->inferRelationsFromMigration($paths['migration'], $paths['table']);
        $fromModel = $this->inferRelationsFromModel($paths['model']);

        return collect($fromMigration)
            ->keyBy('name')
            ->merge($fromModel->keyBy('name'))
            ->values()
            ->all();
    }

    protected function relationReport(array $definitions, array $paths): array
    {
        $migration = $paths['migration'];
        $model = $paths['model'];

        return collect($definitions)
            ->map(function ($field) use ($migration, $model) {
                $name = Arr::get($field, 'name');
                $relation = Str::camel(Str::replaceLast('_id', '', $name));
                $references = Arr::get($field, 'references');

                return [
                    'field' => $name,
                    'references' => $references,
                    'migration_fk' => $this->containsInFile($migration, "foreignId('{$name}'"),
                    'model_method' => $this->containsInFile($model, "function {$relation}("),
                ];
            })
            ->values()
            ->all();
    }

    protected function fileContent(?string $path): ?string
    {
        if (! $path || ! $this->files->exists($path)) {
            return null;
        }

        if (! array_key_exists($path, $this->fileCache)) {
            $this->fileCache[$path] = $this->files->get($path);
        }

        return $this->fileCache[$path];
    }

    protected function containsInFile(?string $path, string $needle): ?bool
    {
        $content = $this->fileContent($path);

        if ($content === null) {
            return null;
        }

        return str_contains($content, $needle);
    }

    protected function statusFlag(?bool $value): string
    {
        return match ($value) {
            true => 'OK',
            false => 'Falta',
            default => 'n/d',
        };
    }

    protected function inferFieldsFromMigration(?string $path, ?string $table = null): array
    {
        $content = $this->fileContent($path);
        if (! $content) {
            return [];
        }

        $body = $this->extractTableBody($content, $table) ?? $content;
        $fields = [];
        $pattern = '/\$table->(?<type>\w+)\(\'(?<name>[^\']+)\'([^\)]*)\)(?<modifiers>[^;]*);/m';
        if (preg_match_all($pattern, $body, $matches, PREG_SET_ORDER)) {
            foreach ($matches as $match) {
                $type = $match['type'];
                $name = $match['name'];
                $modifiers = $match['modifiers'] ?? '';
                $fields[] = [
                    'name' => $name,
                    'type' => $type,
                    'nullable' => str_contains($modifiers, 'nullable()'),
                    'unique' => str_contains($modifiers, 'unique(') || str_contains($modifiers, 'unique()'),
                    'primary' => in_array($type, ['id', 'bigIncrements', 'increments', 'bigInteger']) && str_contains($match[0], 'primary')
                        || str_contains($modifiers, 'primary()'),
                ];
            }
        }

        return $fields;
    }

    protected function inferRelationsFromMigration(?string $path, ?string $table = null): array
    {
        $content = $this->fileContent($path);
        if (! $content) {
            return [];
        }

        $body = $this->extractTableBody($content, $table) ?? $content;
        $relations = [];
        $pattern = '/\$table->foreignId\(\'(?<name>[^\']+)\'\)(?<chain>[^;]*);/m';
        if (preg_match_all($pattern, $body, $matches, PREG_SET_ORDER)) {
            foreach ($matches as $match) {
                $chain = $match['chain'] ?? '';
                $references = null;
                if (preg_match("/constrained\\('([^']+)'(?:,\\s*'([^']+)')?\\)/", $chain, $refMatch)) {
                    $references = isset($refMatch[2]) ? "{$refMatch[1]}.{$refMatch[2]}" : "{$refMatch[1]}.id";
                }

                $relations[] = [
                    'name' => $match['name'],
                    'type' => 'foreignId',
                    'references' => $references,
                ];
            }
        }

        return $relations;
    }

    protected function inferRelationsFromModel(?string $path): \Illuminate\Support\Collection
    {
        $content = $this->fileContent($path);
        if (! $content) {
            return collect();
        }

        $pattern = '/function\s+(\w+)\s*\([^)]*\)\s*\{[^}]*?return\s+\$this->belongsTo\(([^;]+)\);/s';
        if (! preg_match_all($pattern, $content, $matches, PREG_SET_ORDER)) {
            return collect();
        }

        return collect($matches)->map(function ($match) {
            $relationName = $match[1];
            $args = $match[2];
            $foreignKey = null;

            if (preg_match('/,\s*[\'"]([^\'"]+)[\'"]/', $args, $fkMatch)) {
                $foreignKey = $fkMatch[1];
            } else {
                $foreignKey = Str::snake($relationName).'_id';
            }

            $references = null;
            if (preg_match('/([A-Za-z0-9_\\\\]+)::class/', $args, $classMatch)) {
                $references = $classMatch[1];
            }

            return [
                'name' => $foreignKey,
                'type' => 'foreignId',
                'references' => $references,
            ];
        });
    }

    protected function inferFillableFromModel(?string $path): array
    {
        $content = $this->fileContent($path);
        if (! $content) {
            return [];
        }

        if (! preg_match('/protected\s+\$fillable\s*=\s*\[(.*?)\];/s', $content, $match)) {
            return [];
        }

        $raw = $match[1];
        $pattern = "/'([^']+)'/";
        preg_match_all($pattern, $raw, $fields);

        return $fields[1] ?? [];
    }

    protected function resolveTableName(?EntityBlueprint $bp, array $meta): ?string
    {
        if ($bp) {
            return $bp->table();
        }

        $modelPath = app_path("Models/{$meta['studly']}.php");
        $content = $this->fileContent($modelPath);
        if ($content && preg_match("/protected\s+\$table\s*=\s*'([^']+)'/", $content, $match)) {
            return $match[1];
        }

        return Str::snake(Str::plural($meta['slug']));
    }

    protected function extractTableBody(string $content, ?string $table): ?string
    {
        if (! $table) {
            return null;
        }

        $pattern = "/Schema::create\('{$table}'.*?\{(.*?)\}\);/s";
        if (preg_match($pattern, $content, $match)) {
            return $match[1];
        }

        return null;
    }

    protected function statusLabel(string $status): string
    {
        return match ($status) {
            'OK' => 'Presente',
            'MISSING' => 'Ausente',
            default => $status,
        };
    }

    protected function colorStatusText(string $status): string
    {
        return match ($status) {
            'Presente' => '<fg=green>Presente</>',
            'Ausente' => '<fg=red>Ausente</>',
            'ISSUE' => '<fg=yellow>ISSUE</>',
            default => $status,
        };
    }

    protected function flagLabel(?bool $value): string
    {
        return match ($value) {
            true => 'Presente',
            false => 'Ausente',
            default => 'n/d',
        };
    }

    protected function colorFlagText(string $flag): string
    {
        return match ($flag) {
            'OK' => '<fg=green>OK</>',
            'Falta' => '<fg=red>Falta</>',
            'Presente' => '<fg=green>Presente</>',
            'Ausente' => '<fg=red>Ausente</>',
            'n/d' => '<fg=yellow>n/d</>',
            default => $flag,
        };
    }
}
