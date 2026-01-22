<?php

namespace App\Console\Commands;

use App\Support\EntityScaffold\EntityBlueprint;
use Illuminate\Console\Command;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;

class EntityScaffold extends Command
{
    protected $signature = 'entity:scaffold {slug} {--force} {--dry-run} {--rollback}';

    protected $description = 'Gera arquivos backend/frontend de uma entidade a partir do blueprint JSON';

    protected Filesystem $files;

    protected string $stubBase;

    public function __construct(Filesystem $files)
    {
        parent::__construct();
        $this->files = $files;
        $this->stubBase = base_path('stubs/entity');
    }

    public function handle(): int
    {
        $slug = Str::snake($this->argument('slug'));
        $blueprintPath = base_path(".ai-workspace/blueprints/entities/{$slug}.json");
        if (! $this->files->exists($blueprintPath)) {
            $this->error("Blueprint não encontrado: {$blueprintPath}");

            return self::FAILURE;
        }

        $data = json_decode($this->files->get($blueprintPath), true) ?? [];
        $bp = EntityBlueprint::fromArray($data);

        $targets = $this->definitions($bp);
        $dry = (bool) $this->option('dry-run');
        $force = (bool) $this->option('force');
        $rollback = (bool) $this->option('rollback');

        if ($rollback) {
            foreach ($targets as $target) {
                $dest = $target['path'];
                if ($this->files->exists($dest)) {
                    if ($dry) {
                        $this->line("REMOVER: {$dest}");
                        continue;
                    }
                    $this->files->delete($dest);
                    $this->info("Removido: {$dest}");
                }
            }

            return self::SUCCESS;
        }

        foreach ($targets as $target) {
            $dest = $target['path'];
            $stub = $target['stub'];
            $repl = $this->placeholders($bp, Arr::get($target, 'extra', []));

            if ($this->files->exists($dest) && ! $force) {
                if ($dry) {
                    $this->line("SKIP (existente): {$dest}");
                    continue;
                }
                if (! $this->confirm("Arquivo existe, sobrescrever? {$dest}", false)) {
                    $this->line("Ignorado: {$dest}");
                    continue;
                }
            }

            if ($dry) {
                $this->line("CRIAR: {$dest}");
                continue;
            }

            $this->files->ensureDirectoryExists(dirname($dest));
            $content = $this->files->get($this->stubBase.'/'.$stub);
            $this->files->put($dest, strtr($content, $repl));
            $this->info("Gerado: {$dest}");
        }

        if (! $dry) {
            $this->registerProvider("App\\Providers\\{$bp->studlyName()}ServiceProvider::class");
        }

        return self::SUCCESS;
    }

    protected function placeholders(EntityBlueprint $bp, array $extra = []): array
    {
        $fillableLines = collect($bp->fillable())->map(fn ($f) => "        '{$f}',")->implode("\n");
        $castsLines = collect($bp->casts())->map(fn ($c, $k) => "        '{$k}' => '{$c}',")->implode("\n");
        $migrationFields = implode("\n", $bp->migrationFieldLines());
        $timestampsBlock = $bp->usesTimestamps() ? "            \$table->timestamps();\n" : '';
        $softDeletesBlock = $bp->usesSoftDeletes() ? "            \$table->softDeletes();\n" : '';
        $validation = $bp->validationRules();
        $commonRules = $this->formatRuleArray($validation['common'] ?? []);
        $storeRules = $this->formatRuleArray($validation['store'] ?? []);
        $updateRules = $this->formatRuleArray($validation['update'] ?? []);

        $fields = $bp->fields();
        $normalizationLines = collect($fields)->map(function ($f) {
            $n = Arr::get($f, 'name');

            return "    {$n}: entity.{$n},";
        })->implode("\n");
        $primary = $bp->primaryKey();
        $normalization = $primary !== 'id'
            ? "    id: entity.{$primary},\n{$normalizationLines}"
            : $normalizationLines;

        $domainFields = collect($fields)->map(function ($f) {
            $n = Arr::get($f, 'name');
            $t = Arr::get($f, 'type', 'string');
            $ts = match ($t) {
                'integer', 'bigInteger', 'bigIncrements', 'increments', 'decimal', 'float' => 'number',
                'boolean' => 'boolean',
                'date', 'datetime', 'timestamp' => 'string',
                default => 'string',
            };

            return "  {$n}: {$ts};";
        })->implode("\n");

        $zodFields = collect($fields)->map(function ($f) {
            $n = Arr::get($f, 'name');
            $t = Arr::get($f, 'type', 'string');
            $nullable = (bool) Arr::get($f, 'nullable', false);
            $rule = match ($t) {
                'integer', 'bigInteger', 'bigIncrements', 'increments', 'decimal', 'float' => 'z.number()',
                'boolean' => 'z.boolean()',
                'date', 'datetime', 'timestamp' => 'z.string()',
                default => 'z.string()',
            };
            if ($nullable) {
                $rule .= '.nullable()';
            }

            return "  {$n}: {$rule},";
        })->implode("\n");

        $searchable = collect($bp->searchable())->implode("', '");
        $filterable = collect($bp->filterable())->implode("', '");
        $resourceLines = [];
        $resourceLines[] = "            'id' => \$this->{$primary} ?? \$this->id,";
        foreach ($fields as $f) {
            $n = Arr::get($f, 'name');
            if ($n === $primary) {
                continue;
            }
            $resourceLines[] = "            '{$n}' => \$this->{$n},";
        }
        if ($bp->usesTimestamps()) {
            $resourceLines[] = "            'created_at' => \$this->iso(\$this->created_at),";
            $resourceLines[] = "            'updated_at' => \$this->iso(\$this->updated_at),";
        }
        if ($bp->usesSoftDeletes()) {
            $resourceLines[] = "            'deleted_at' => \$this->iso(\$this->deleted_at),";
        }
        $resourceFields = implode("\n", $resourceLines)."\n";

        $resourceRelations = '';

        $factoryLines = [];
        foreach ($fields as $f) {
            $n = Arr::get($f, 'name');
            if ($n === $primary) {
                continue;
            }
            $t = Arr::get($f, 'type', 'string');
            $factoryLines[] = match ($t) {
                'string' => "            '{$n}' => \$this->faker->words(2, true),",
                'text', 'longText' => "            '{$n}' => \$this->faker->sentence(),",
                'decimal', 'float' => "            '{$n}' => \$this->faker->randomFloat(2, 1, 1000),",
                'integer', 'bigInteger', 'bigIncrements', 'increments', 'foreignId' => "            '{$n}' => null,",
                'boolean' => "            '{$n}' => true,",
                'date', 'datetime', 'timestamp' => "            '{$n}' => now(),",
                default => "            '{$n}' => null,",
            };
        }
        $factoryFields = implode("\n", $factoryLines)."\n";

        $policyUse = "use App\\Models\\{$bp->studlyName()};";
        $policyTrait = '';
        $policyMethods = "    public function viewAny(User \$user): bool\n    {\n        return true;\n    }\n\n    public function view(User \$user, {$bp->studlyName()} \$model): bool\n    {\n        return true;\n    }\n\n    public function create(User \$user): bool\n    {\n        return true;\n    }\n\n    public function update(User \$user, {$bp->studlyName()} \$model): bool\n    {\n        return true;\n    }\n\n    public function delete(User \$user, {$bp->studlyName()} \$model): bool\n    {\n        return true;\n    }\n";
        if ($bp->isBusinessScoped()) {
            $policyUse = "use App\\Models\\{$bp->studlyName()};\nuse App\\Policies\\Concerns\\EnforcesTenantOwnership;";
            $policyTrait = "    use EnforcesTenantOwnership;\n";
            $policyMethods = "    public function viewAny(User \$user): bool\n    {\n        return true;\n    }\n\n    public function view(User \$user, {$bp->studlyName()} \$model): bool\n    {\n        return \$this->owns(\$user, \$model);\n    }\n\n    public function create(User \$user): bool\n    {\n        return \$this->userBusinessId(\$user) !== null;\n    }\n\n    public function update(User \$user, {$bp->studlyName()} \$model): bool\n    {\n        return \$this->owns(\$user, \$model);\n    }\n\n    public function delete(User \$user, {$bp->studlyName()} \$model): bool\n    {\n        return \$this->owns(\$user, \$model);\n    }\n";
        }

        $syncScopesStr = collect($bp->syncScopes())->implode("', '");
        $syncDelta = collect($bp->deltaColumns())->implode("', '");
        $syncValidation = $bp->isBusinessScoped()
            ? "            'business_id' => 'required|integer|exists:businesses,business_id',\n"
            : '';
        $syncValidation .= "            'updated_since' => 'nullable|date',\n";
        $syncValidation .= "            'exclude_ids' => 'nullable|array',\n";
        $syncValidation .= "            'exclude_ids.*' => 'integer',";

        $assertBusinessId = $bp->isBusinessScoped()
            ? "        \$response->assertJsonPath('data.business_id', \$user->business_id);\n"
            : '';

        $relationsStr = implode("\n\n", $bp->relations());
        $testPayload = $this->buildTestPayload($fields, $bp->isBusinessScoped());

        $repl = [
            '{{ Studly }}' => $bp->studlyName(),
            '{{ StudlyPlural }}' => $bp->studlyPlural(),
            '{{ camel }}' => $bp->camelName(),
            '{{ camelPlural }}' => Str::camel($bp->studlyPlural()),
            '{{ slug }}' => $bp->slug(),
            '{{ slugKebab }}' => Str::kebab($bp->slug()),
            '{{ table }}' => $bp->table(),
            '{{ primary_key }}' => $bp->primaryKey(),
            '{{ incrementing }}' => $bp->isIncrementingPrimary() ? 'true' : 'false',
            '{{ key_type }}' => $bp->keyType(),
            '{{ timestamps }}' => $bp->usesTimestamps() ? 'true' : 'false',
            '{{ soft_deletes_trait }}' => $bp->usesSoftDeletes() ? '    use SoftDeletes;' : '',
            '{{ tenant_trait }}' => $bp->isBusinessScoped() ? '    use TenantOwned;' : '',
            '{{ fillable }}' => $fillableLines ? $fillableLines."\n" : '',
            '{{ casts }}' => $castsLines ? $castsLines."\n" : '',
            '{{ migration_fields }}' => $migrationFields,
            '{{ timestamps_block }}' => $timestampsBlock,
            '{{ soft_deletes_block }}' => $softDeletesBlock,
            '{{ validation_common }}' => $commonRules,
            '{{ validation_store }}' => $storeRules,
            '{{ validation_update }}' => $updateRules,
            '{{ searchable_columns }}' => $searchable,
            '{{ filterable_columns }}' => $filterable,
            '{{ normalization_fields }}' => $normalization,
            '{{ domain_fields }}' => $domainFields,
            '{{ validation_fields }}' => $zodFields,
            '{{ LookupName }}' => Str::studly(Arr::get($extra, 'lookup_name', 'Lookup')),
            '{{ lookup_field }}' => Arr::get($extra, 'lookup_field', 'status'),
            '{{ policy_use_statement }}' => $policyUse,
            '{{ policy_trait }}' => $policyTrait,
            '{{ policy_methods }}' => $policyMethods,
            '{{ sync_scopes }}' => $syncScopesStr,
            '{{ sync_delta_columns }}' => $syncDelta,
            '{{ sync_validation }}' => $syncValidation,
            '{{ resource_fields }}' => $resourceFields,
            '{{ resource_relations }}' => $resourceRelations,
            '{{ factory_fields }}' => $factoryFields,
            '{{ relations }}' => $relationsStr ? "\n".$relationsStr : '',
            '{{ test_payload }}' => $testPayload,
            '{{ assert_business_id }}' => $assertBusinessId,
        ];

        return $repl;
    }

    protected function buildTestPayload(array $fields, bool $businessScoped): string
    {
        $lines = [];
        foreach ($fields as $f) {
            $n = Arr::get($f, 'name');
            $t = Arr::get($f, 'type', 'string');

            // ignora PK e audit
            if (Arr::get($f, 'primary') || in_array($n, ['created_by', 'updated_by', 'deleted_by'])) {
                continue;
            }

            if ($businessScoped && $n === 'business_id') {
                $lines[] = "            'business_id' => \$user->business_id,";
                continue;
            }

            $lines[] = match ($t) {
                'string' => "            '{$n}' => 'example {$n}',",
                'text', 'longText' => "            '{$n}' => 'example {$n}',",
                'decimal', 'float' => "            '{$n}' => 9.99,",
                'integer', 'bigInteger', 'bigIncrements', 'increments', 'foreignId' => "            '{$n}' => 1,",
                'boolean' => "            '{$n}' => true,",
                'date', 'datetime', 'timestamp' => "            '{$n}' => now()->toDateTimeString(),",
                default => "            '{$n}' => 'example',",
            };
        }

        return implode("\n", $lines)."\n";
    }

    protected function registerProvider(string $providerClass): void
    {
        $providersFile = base_path('bootstrap/providers.php');
        if (! $this->files->exists($providersFile)) {
            return;
        }
        $content = $this->files->get($providersFile);
        if (str_contains($content, $providerClass)) {
            return;
        }

        $updated = str_replace("];", "    {$providerClass},\n];", $content);
        $this->files->put($providersFile, $updated);
        $this->info("Provider registrado em bootstrap/providers.php: {$providerClass}");
    }

    protected function formatRuleArray(array $rules): string
    {
        if (empty($rules)) {
            return '';
        }

        return collect($rules)
            ->map(function ($v, $k) {
                // Se já for expressão PHP (ex.: Rule::unique([...]) ou array), mantenha; caso contrário, encape em aspas simples
                $isExpression = str_starts_with($v, 'Rule::') || str_starts_with($v, '[');
                $val = $isExpression ? $v : "'{$v}'";

                return "            '{$k}' => {$val},";
            })
            ->implode("\n")."\n";
    }

    protected function definitions(EntityBlueprint $bp): array
    {
        $name = $bp->studlyName();
        $slug = $bp->slug();
        $timestamp = now()->format('Y_m_d_His');
        $existingMigration = $this->findExistingMigration($slug);
        $migrationPath = $existingMigration ?? database_path("migrations/{$timestamp}_create_{$slug}_table.php");
        $paths = [
            ['stub' => 'backend/migration.stub', 'path' => $migrationPath],
            ['stub' => 'backend/model.stub', 'path' => app_path("Models/{$name}.php")],
            ['stub' => 'backend/request.stub', 'path' => app_path("Http/Requests/{$name}Request.php")],
            ['stub' => 'backend/policy.stub', 'path' => app_path("Policies/{$name}Policy.php")],
            ['stub' => 'backend/controller.stub', 'path' => app_path("Http/Controllers/Api/{$name}Controller.php")],
            ['stub' => 'backend/resource.stub', 'path' => app_path("Http/Resources/{$name}Resource.php")],
            ['stub' => 'backend/collection.stub', 'path' => app_path("Http/Resources/{$name}Collection.php")],
            ['stub' => 'backend/factory.stub', 'path' => database_path("factories/{$name}Factory.php")],
            ['stub' => 'backend/seeder.stub', 'path' => database_path("seeders/{$name}Seeder.php")],
            ['stub' => 'backend/observer.stub', 'path' => app_path("Observers/{$name}Observer.php")],
            ['stub' => 'backend/provider.stub', 'path' => app_path("Providers/{$name}ServiceProvider.php")],
            ['stub' => 'backend/routes.stub', 'path' => base_path("routes/generated/{$slug}.php")],
            ['stub' => 'backend/feature-test.stub', 'path' => base_path("tests/Feature/{$name}ControllerTest.php")],
            // Frontend
            ['stub' => 'frontend/data/keys.stub', 'path' => resource_path("js/modules/{$slug}/data/keys.ts")],
            ['stub' => 'frontend/data/api.stub', 'path' => resource_path("js/modules/{$slug}/data/api.ts")],
            ['stub' => 'frontend/data/queries.stub', 'path' => resource_path("js/modules/{$slug}/data/queries.ts")],
            ['stub' => 'frontend/data/lookups.stub', 'path' => resource_path("js/modules/{$slug}/data/lookups.ts")],
            ['stub' => 'frontend/catalog/store.stub', 'path' => resource_path("js/modules/{$slug}/catalog/{$slug}.store.ts")],
            ['stub' => 'frontend/catalog/selectors.stub', 'path' => resource_path("js/modules/{$slug}/catalog/selectors.ts")],
            ['stub' => 'frontend/domain/model.stub', 'path' => resource_path("js/modules/{$slug}/domain/model.ts")],
            ['stub' => 'frontend/domain/validation.stub', 'path' => resource_path("js/modules/{$slug}/domain/validation.ts")],
            ['stub' => 'frontend/utils/filter.stub', 'path' => resource_path("js/modules/{$slug}/utils/filter.ts")],
            ['stub' => 'frontend/ui/ListEntity.stub', 'path' => resource_path("js/modules/{$slug}/ui/List{$name}.vue")],
            // Frontend tests
            ['stub' => 'frontend/data/__tests__/queries.spec.stub', 'path' => resource_path("js/modules/{$slug}/data/__tests__/queries.spec.ts")],
            ['stub' => 'frontend/data/__tests__/lookups.spec.stub', 'path' => resource_path("js/modules/{$slug}/data/__tests__/lookups.spec.ts")],
            ['stub' => 'frontend/catalog/__tests__/selectors.spec.stub', 'path' => resource_path("js/modules/{$slug}/catalog/__tests__/selectors.spec.ts")],
            ['stub' => 'frontend/utils/__tests__/filter.spec.stub', 'path' => resource_path("js/modules/{$slug}/utils/__tests__/filter.spec.ts")],
            ['stub' => 'frontend/domain/__tests__/validation.spec.stub', 'path' => resource_path("js/modules/{$slug}/domain/__tests__/validation.spec.ts")],
        ];

        return $paths;
    }

    protected function findExistingMigration(string $slug): ?string
    {
        $pattern = database_path("migrations/*_create_{$slug}_table.php");
        $existing = collect(glob($pattern))->sortDesc()->values();

        return $existing->first() ?: null;
    }
}
