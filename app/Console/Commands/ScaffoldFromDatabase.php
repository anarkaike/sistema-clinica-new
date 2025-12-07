<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

class ScaffoldFromDatabase extends Command
{
    protected $signature = 'scaffold:db {--overwrite}';
    protected $description = 'Gera Models, Resources, Collections, Controllers, Repositories e Policies para cada tabela do Postgres';

    public function handle(): int
    {
        $tables = collect(DB::select("SELECT tablename FROM pg_catalog.pg_tables WHERE schemaname = 'public' ORDER BY tablename"))
            ->map(fn ($r) => $r->tablename)
            ->filter(fn ($t) => !in_array($t, ['pg_statistic', 'pg_type']))
            ->values();

        $basePath = base_path();

        foreach ($tables as $table) {
            $model = Str::studly(Str::singular($table));
            $pkInfo = DB::selectOne(<<<SQL
                SELECT kcu.column_name, c.data_type
                FROM information_schema.table_constraints tc
                JOIN information_schema.key_column_usage kcu
                  ON tc.constraint_name = kcu.constraint_name
                 AND tc.table_schema = kcu.table_schema
                 AND tc.table_name = kcu.table_name
                JOIN information_schema.columns c
                  ON c.table_name = tc.table_name
                 AND c.table_schema = tc.table_schema
                 AND c.column_name = kcu.column_name
                WHERE tc.table_schema = 'public'
                  AND tc.table_name = ?
                  AND tc.constraint_type = 'PRIMARY KEY'
            SQL, [$table]);

            $pk = $pkInfo->column_name ?? (Str::singular($table).'_id');
            $pkType = $pkInfo->data_type ?? 'integer';

            $columns = collect(DB::select("SELECT column_name, data_type, is_nullable, character_maximum_length, numeric_scale FROM information_schema.columns WHERE table_schema='public' AND table_name=? ORDER BY ordinal_position", [$table]));
            $fillable = $columns->pluck('column_name')->reject(fn ($c) => in_array($c, [$pk, 'created_at', 'updated_at', 'deleted_at']))->values()->all();
            $casts = [];
            foreach ($columns as $col) {
                $c = $col->column_name;
                $t = $col->data_type;
                if ($c === $pk) { continue; }
                $cast = null;
                if (in_array($t, ['boolean'])) { $cast = 'boolean'; }
                elseif (in_array($t, ['json', 'jsonb'])) { $cast = 'array'; }
                elseif (in_array($t, ['timestamp without time zone', 'timestamp with time zone'])) { $cast = 'datetime'; }
                elseif ($t === 'date') { $cast = 'date'; }
                elseif (in_array($t, ['real', 'double precision'])) { $cast = 'float'; }
                elseif (in_array($t, ['numeric', 'decimal'])) { $cast = isset($col->numeric_scale) && $col->numeric_scale !== null ? 'decimal:'.$col->numeric_scale : 'float'; }
                if ($cast) { $casts[$c] = $cast; }
            }
            $hasDeletedAt = $columns->contains(fn ($col) => $col->column_name === 'deleted_at');
            $hasCreatedAt = $columns->contains(fn ($col) => $col->column_name === 'created_at');
            $hasUpdatedAt = $columns->contains(fn ($col) => $col->column_name === 'updated_at');

            $foreignKeys = collect(DB::select(<<<SQL
                SELECT kcu.column_name AS column_name,
                       ccu.table_name AS foreign_table,
                       ccu.column_name AS foreign_column
                FROM information_schema.table_constraints tc
                JOIN information_schema.key_column_usage kcu
                  ON tc.constraint_name = kcu.constraint_name
                 AND tc.table_schema = kcu.table_schema
                 AND tc.table_name = kcu.table_name
                JOIN information_schema.constraint_column_usage ccu
                  ON ccu.constraint_name = tc.constraint_name
                 AND ccu.table_schema = tc.table_schema
                WHERE tc.table_schema = 'public'
                  AND tc.table_name = ?
                  AND tc.constraint_type = 'FOREIGN KEY'
            SQL, [$table]));
            $relationMethods = '';
            $methodNames = [];
            foreach ($foreignKeys as $fk) {
                $col = $fk->column_name;
                $targetTable = $fk->foreign_table;
                $targetModel = Str::studly(Str::singular($targetTable));
                $targetPk = $fk->foreign_column ?? (Str::singular($targetTable).'_id');
                $name = Str::camel(preg_replace('/_id$/', '', $col)) ?: Str::camel(Str::singular($targetTable));
                if (in_array($name, $methodNames)) { $name .= 'Rel'; }
                $relationMethods .= "\n    public function {$name}()\n    {\n        return ".'$this'."->belongsTo(\\App\\Models\\{$targetModel}::class, '{$col}', '{$targetPk}');\n    }\n";
                $methodNames[] = $name;
            }

            $reverseFKs = collect(DB::select(<<<SQL
                SELECT tc.table_name AS child_table,
                       kcu.column_name AS child_fk,
                       ccu.column_name AS parent_pk
                FROM information_schema.table_constraints tc
                JOIN information_schema.key_column_usage kcu
                  ON tc.constraint_name = kcu.constraint_name
                 AND tc.table_schema = kcu.table_schema
                 AND tc.table_name = kcu.table_name
                JOIN information_schema.constraint_column_usage ccu
                  ON ccu.constraint_name = tc.constraint_name
                 AND ccu.table_schema = tc.table_schema
                WHERE tc.table_schema = 'public'
                  AND ccu.table_name = ?
                  AND tc.constraint_type = 'FOREIGN KEY'
            SQL, [$table]));
            foreach ($reverseFKs as $rfk) {
                $childTable = $rfk->child_table;
                $childModel = Str::studly(Str::singular($childTable));
                $childFk = $rfk->child_fk;
                $parentPk = $rfk->parent_pk ?? $pk;
                $name = Str::camel(Str::plural(Str::singular($childTable)));
                if (in_array($name, $methodNames)) { $name .= 'List'; }
                $relationMethods .= "\n    public function {$name}()\n    {\n        return ".'$this'."->hasMany(\\App\\Models\\{$childModel}::class, '{$childFk}', '{$parentPk}');\n    }\n";
                $methodNames[] = $name;

                $childFks = collect(DB::select(<<<SQL
                    SELECT ccu.table_name AS foreign_table,
                           kcu.column_name AS fk_column,
                           ccu.column_name AS ref_column
                    FROM information_schema.table_constraints tc
                    JOIN information_schema.key_column_usage kcu
                      ON tc.constraint_name = kcu.constraint_name
                     AND tc.table_schema = kcu.table_schema
                     AND tc.table_name = kcu.table_name
                    JOIN information_schema.constraint_column_usage ccu
                      ON ccu.constraint_name = tc.constraint_name
                     AND ccu.table_schema = tc.table_schema
                    WHERE tc.table_schema = 'public'
                      AND tc.table_name = ?
                      AND tc.constraint_type = 'FOREIGN KEY'
                SQL, [$childTable]));
                if ($childFks->count() === 2) {
                    $other = $childFks->firstWhere('foreign_table', '!=', $table);
                    if ($other) {
                        $otherTable = $other->foreign_table;
                        $otherModel = Str::studly(Str::singular($otherTable));
                        $otherName = Str::camel(Str::plural(Str::singular($otherTable)));
                        if (in_array($otherName, $methodNames)) { $otherName .= 'Pivot'; }
                        $currentFkCol = $childFks->firstWhere('foreign_table', $table)->fk_column;
                        $otherFkCol = $other->fk_column;
                        $relationMethods .= "\n    public function {$otherName}()\n    {\n        return ".'$this'."->belongsToMany(\\App\\Models\\{$otherModel}::class, '{$childTable}', '{$currentFkCol}', '{$otherFkCol}');\n    }\n";
                        $methodNames[] = $otherName;
                    }
                }
            }

            $keyType = in_array($pkType, ['uuid', 'text', 'character varying']) ? 'string' : 'int';
            $incrementing = $keyType === 'string' ? 'false' : 'true';

            $modelDir = app_path('Models');
            $resourceDir = app_path('Http/Resources');
            $controllerDir = app_path('Http/Controllers/Api');
            $repoDir = app_path('Repositories');
            $repoContractsDir = app_path('Repositories/Contracts');
            $policyDir = app_path('Policies');

            File::ensureDirectoryExists($modelDir);
            File::ensureDirectoryExists($resourceDir);
            File::ensureDirectoryExists($controllerDir);
            File::ensureDirectoryExists($repoDir);
            File::ensureDirectoryExists($repoContractsDir);
            File::ensureDirectoryExists($policyDir);

            $modelPath = $modelDir.'/'.$model.'.php';
            if (!File::exists($modelPath) || $this->option('overwrite')) {
                $fillableExport = '['.implode(', ', array_map(fn ($c) => "'{$c}'", $fillable)).']';
                $castsExport = '';
                if (count($casts) > 0) {
                    $castsExport = '['.implode(', ', array_map(function ($k) use ($casts) { return "'{$k}' => '{$casts[$k]}'"; }, array_keys($casts))).']';
                }
                $castsBlockStr = $castsExport ? "    protected \$casts = {$castsExport};\n" : '';
                $template = <<<'TPL'
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
{{imports}}

class {{Model}} extends Model
{
    use HasFactory;
{{traits}}

    protected $table = '{{table}}';
    protected $primaryKey = '{{pk}}';
    public $incrementing = {{incrementing}};
    protected $keyType = '{{keyType}}';
    public $timestamps = {{timestamps}};

    protected $fillable = {{fillable}};
{{castsBlock}}
{{relations}}
}
TPL;
                $imports = $hasDeletedAt ? "use Illuminate\\Database\\Eloquent\\SoftDeletes;\n" : '';
                $traits = $hasDeletedAt ? "    use SoftDeletes;\n" : '';
                $timestampsStr = ($hasCreatedAt && $hasUpdatedAt) ? 'true' : 'false';
                $modelContent = str_replace(
                    ['{{Model}}','{{table}}','{{pk}}','{{incrementing}}','{{keyType}}','{{timestamps}}','{{fillable}}','{{castsBlock}}','{{relations}}','{{imports}}','{{traits}}'],
                    [$model, $table, $pk, $incrementing, $keyType, $timestampsStr, $fillableExport, $castsBlockStr, $relationMethods, $imports, $traits],
                    $template
                );
                File::put($modelPath, $modelContent);
            }

            $requestsDir = app_path('Http/Requests');
            File::ensureDirectoryExists($requestsDir);
            $requestPath = $requestsDir.'/'.$model.'Request.php';
            if (!File::exists($requestPath) || $this->option('overwrite')) {
                $commonRules = [];
                foreach ($columns as $col) {
                    $c = $col->column_name;
                    $t = $col->data_type;
                    $nullable = strtolower($col->is_nullable ?? 'YES') === 'yes';
                    if (in_array($c, [$pk, 'created_at', 'updated_at', 'deleted_at'])) { continue; }
                    $rule = [];
                    if (!$nullable) { $rule[] = 'required'; }
                    if (in_array($t, ['integer','bigint','smallint'])) { $rule[] = 'integer'; }
                    elseif (in_array($t, ['numeric','decimal','real','double precision'])) { $rule[] = 'numeric'; }
                    elseif ($t === 'boolean') { $rule[] = 'boolean'; }
                    elseif (in_array($t, ['timestamp without time zone','timestamp with time zone','date'])) { $rule[] = 'date'; }
                    elseif (in_array($t, ['character varying','text'])) {
                        $rule[] = 'string';
                        if (isset($col->character_maximum_length) && $col->character_maximum_length) {
                            $rule[] = 'max:'.$col->character_maximum_length;
                        }
                    }
                    if (str_contains($c, 'email')) { $rule[] = 'email'; }
                    $commonRules[$c] = implode('|', $rule) ?: '';
                }
                $fkMap = collect(DB::select(<<<SQL
                    SELECT kcu.column_name AS column_name,
                           ccu.table_name AS foreign_table,
                           ccu.column_name AS foreign_column
                    FROM information_schema.table_constraints tc
                    JOIN information_schema.key_column_usage kcu
                      ON tc.constraint_name = kcu.constraint_name
                     AND tc.table_schema = kcu.table_schema
                     AND tc.table_name = kcu.table_name
                    JOIN information_schema.constraint_column_usage ccu
                      ON ccu.constraint_name = tc.constraint_name
                     AND ccu.table_schema = tc.table_schema
                    WHERE tc.table_schema = 'public'
                      AND tc.table_name = ?
                      AND tc.constraint_type = 'FOREIGN KEY'
                SQL, [$table]))->keyBy('column_name');
                foreach ($commonRules as $colName => $rules) {
                    if ($fkMap->has($colName)) {
                        $fk = $fkMap->get($colName);
                        $append = 'exists:'.$fk->foreign_table.','.$fk->foreign_column;
                        $commonRules[$colName] = $rules ? ($rules.'|'.$append) : $append;
                    }
                }
                $rulesExport = '['.implode(', ', array_map(function ($k) use ($commonRules) {
                    $val = $commonRules[$k];
                    return "'{$k}' => " . ($val !== '' ? "'{$val}'" : "''");
                }, array_keys($commonRules))).']';

                $requestContent = <<<PHP
<?php

namespace App\Http\Requests;

use Orion\Http\Requests\Request;

class {$model}Request extends Request
{
    public function commonRules(): array
    {
        return {$rulesExport};
    }

    public function storeRules(): array
    {
        return [];
    }

    public function updateRules(): array
    {
        return [];
    }
}
PHP;
                File::put($requestPath, $requestContent);
            }

            $factoryDir = base_path('database/factories');
            File::ensureDirectoryExists($factoryDir);
            $factoryPath = $factoryDir.'/'.$model.'Factory.php';
            if (!File::exists($factoryPath) || $this->option('overwrite')) {
                $defs = [];
                foreach ($columns as $col) {
                    $c = $col->column_name;
                    if (!in_array($c, $fillable)) { continue; }
                    $t = $col->data_type;
                    $val = 'fake()->word()';
                    if ($c === 'name') { $val = 'fake()->name()'; }
                    elseif ($c === 'email') { $val = 'fake()->safeEmail()'; }
                    elseif (str_contains($c, 'phone')) { $val = 'fake()->phoneNumber()'; }
                    elseif (in_array($t, ['integer','bigint','smallint'])) { $val = 'fake()->randomNumber()'; }
                    elseif (in_array($t, ['boolean'])) { $val = 'fake()->boolean()'; }
                    elseif (in_array($t, ['real','double precision','numeric','decimal'])) { $val = 'fake()->randomFloat(2, 0, 1000)'; }
                    elseif (in_array($t, ['json','jsonb'])) { $val = '[]'; }
                    elseif (in_array($t, ['timestamp without time zone','timestamp with time zone'])) { $val = 'now()'; }
                    elseif ($t === 'date') { $val = 'fake()->date()'; }
                    $defs[] = "            '{$c}' => {$val},";
                }
                $defsStr = implode("\n", $defs);
                $factoryContent = <<<PHP
<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\{$model};

class {$model}Factory extends Factory
{
    protected \$model = {$model}::class;

    public function definition(): array
    {
        return [
{$defsStr}
        ];
    }
}
PHP;
                File::put($factoryPath, $factoryContent);
            }

            $resourcePath = $resourceDir.'/'.$model.'Resource.php';
            if (!File::exists($resourcePath) || $this->option('overwrite')) {
                $resourceContent = <<<PHP
<?php

namespace App\\Http\\Resources;

use Illuminate\\Http\\Resources\\Json\\JsonResource;

class {$model}Resource extends JsonResource
{
    public function toArray(\$request): array
    {
        return parent::toArray(\$request);
    }
}
PHP;
                File::put($resourcePath, $resourceContent);
            }

            $collectionPath = $resourceDir.'/'.$model.'Collection.php';
            if (!File::exists($collectionPath) || $this->option('overwrite')) {
                $collectionContent = <<<PHP
<?php

namespace App\\Http\\Resources;

use Illuminate\\Http\\Resources\\Json\\ResourceCollection;

class {$model}Collection extends ResourceCollection
{
    public \$collects = {$model}Resource::class;
}
PHP;
                File::put($collectionPath, $collectionContent);
            }

            $repoInterfacePath = $repoContractsDir.'/'.$model.'RepositoryInterface.php';
            if (!File::exists($repoInterfacePath) || $this->option('overwrite')) {
                $repoInterfaceContent = <<<PHP
<?php

namespace App\\Repositories\\Contracts;

use App\\Models\\{$model};

interface {$model}RepositoryInterface
{
    public function all();
    public function find(\$id): ?{$model};
    public function create(array \$data): {$model};
    public function update(\$id, array \$data): bool;
    public function delete(\$id): bool;
}
PHP;
                File::put($repoInterfacePath, $repoInterfaceContent);
            }

            $repoPath = $repoDir.'/'.$model.'Repository.php';
            if (!File::exists($repoPath) || $this->option('overwrite')) {
                $repoContent = <<<PHP
<?php

namespace App\\Repositories;

use App\\Models\\{$model};
use App\\Repositories\\Contracts\\{$model}RepositoryInterface;

class {$model}Repository implements {$model}RepositoryInterface
{
    public function all()
    {
        return {$model}::query()->paginate();
    }

    public function find(\$id): ?{$model}
    {
        return {$model}::query()->find(\$id);
    }

    public function create(array \$data): {$model}
    {
        return {$model}::create(\$data);
    }

    public function update(\$id, array \$data): bool
    {
        return {$model}::query()->whereKey(\$id)->update(\$data) > 0;
    }

    public function delete(\$id): bool
    {
        return {$model}::query()->whereKey(\$id)->delete() > 0;
    }
}
PHP;
                File::put($repoPath, $repoContent);
            }

            $controllerPath = $controllerDir.'/'.$model.'Controller.php';
            if (!File::exists($controllerPath) || $this->option('overwrite')) {
                $controllerTemplate = <<<'TPL'
<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\{{Model}};
use App\Http\Requests\{{Model}}Request;

class {{Model}}Controller extends Controller
{
    protected $model = {{Model}}::class;
    protected $request = {{Model}}Request::class;
}
TPL;
                $controllerContent = str_replace('{{Model}}', $model, $controllerTemplate);
                File::put($controllerPath, $controllerContent);
            }

            $policyPath = $policyDir.'/'.$model.'Policy.php';
            if (!File::exists($policyPath) || $this->option('overwrite')) {
                $policyContent = <<<PHP
<?php

namespace App\\Policies;

use App\\Models\\User;
use App\\Models\\{$model};

class {$model}Policy
{
    public function viewAny(User \$user): bool { return true; }
    public function view(User \$user, {$model} \$model): bool { return true; }
    public function create(User \$user): bool { return true; }
    public function update(User \$user, {$model} \$model): bool { return true; }
    public function delete(User \$user, {$model} \$model): bool { return true; }
}
PHP;
                File::put($policyPath, $policyContent);
            }
        }

        $this->updateAuthServiceProvider($tables);
        $this->updateRepositoryServiceProvider($tables);
        $this->ensureEventsAndObserversGenerated($tables);
        $this->updateAppServiceProviderObservers($tables);
        $this->updateApiRoutes($tables);

        $this->info('Scaffolding concluído.');
        return self::SUCCESS;
    }

    protected function updateAuthServiceProvider($tables): void
    {
        $providerPath = app_path('Providers/AuthServiceProvider.php');
        $mappings = collect($tables)->map(function ($t) {
            $model = Str::studly(Str::singular($t));
            return "        \\App\\Models\\{$model}::class => \\App\\Policies\\{$model}Policy::class,";
        })->implode("\n");

        $content = <<<PHP
<?php

namespace App\\Providers;

use Illuminate\\Foundation\\Support\\Providers\\AuthServiceProvider as ServiceProvider;
use Illuminate\\Support\\Facades\\Gate;

class AuthServiceProvider extends ServiceProvider
{
    protected \$policies = [
{$mappings}
    ];

    public function boot(): void
    {
        Gate::guessPolicyNamesUsing(function (string \$modelClass) {
            return 'App\\\\Policies\\\\'.class_basename(\$modelClass).'Policy';
        });
    }
}
PHP;

        File::put($providerPath, $content);
    }

    protected function updateApiRoutes($tables): void
    {
        $routePath = base_path('routes/api.php');
        $existing = File::get($routePath);
        $imports = "use Orion\\Facades\\Orion;\nuse Illuminate\\Support\\Facades\\Route;\n";
        if (!str_contains($existing, 'Orion\\Facades\\Orion')) {
            $existing = preg_replace('/<\?php\n/', "<?php\n\n{$imports}", $existing, 1);
        }

        $resources = collect($tables)
            ->reject(fn ($t) => $t === 'users')
            ->map(function ($t) {
                $model = Str::studly(Str::singular($t));
                return "    Orion::resource('{$t}', \\App\\Http\\Controllers\\Api\\{$model}Controller::class);";
            })->implode("\n");

        $block = "\n// scaffolded resources\nRoute::prefix('v1')->group(function () {\n{$resources}\n});\n";
        if (!str_contains($existing, "// scaffolded resources")) {
            $existing .= $block;
        } else {
            $existing = preg_replace('/\\/\\/ scaffolded resources[\s\S]*?\n(?=\n|$)/', str_replace('\\', '\\\\', $block), $existing);
        }

        File::put($routePath, $existing);
    }

    protected function updateRepositoryServiceProvider($tables): void
    {
        $providerPath = app_path('Providers/RepositoryServiceProvider.php');
        $bindingsArray = collect($tables)->map(function ($t) {
            $model = Str::studly(Str::singular($t));
            return "        \\App\\Repositories\\Contracts\\{$model}RepositoryInterface::class => \\App\\Repositories\\{$model}Repository::class,";
        })->implode("\n");

        $template = <<<'TPL'
<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        foreach ([
{{bindings}}
        ] as $abstract => $concrete) {
            $this->app->bind($abstract, $concrete);
        }
    }
}
TPL;
        $content = str_replace('{{bindings}}', $bindingsArray, $template);
        File::put($providerPath, $content);
    }

    protected function ensureEventsAndObserversGenerated($tables): void
    {
        $eventsDir = app_path('Events');
        $listenersDir = app_path('Listeners');
        $jobsDir = app_path('Jobs');
        $observersDir = app_path('Observers');
        File::ensureDirectoryExists($eventsDir);
        File::ensureDirectoryExists($listenersDir);
        File::ensureDirectoryExists($jobsDir);
        File::ensureDirectoryExists($observersDir);

        $eventPath = $eventsDir.'/ModelChanged.php';
        if (!File::exists($eventPath)) {
            $eventContent = <<<'PHP'
<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ModelChanged
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public string $modelClass;
    public string $action; // created|updated|deleted
    public mixed $model;

    public function __construct(string $modelClass, string $action, mixed $model)
    {
        $this->modelClass = $modelClass;
        $this->action = $action;
        $this->model = $model;
    }
}
PHP;
            File::put($eventPath, $eventContent);
        }

        $listenerPath = $listenersDir.'/ProcessModelChanged.php';
        if (!File::exists($listenerPath)) {
            $listenerContent = <<<'PHP'
<?php

namespace App\Listeners;

use App\Events\ModelChanged;
use App\Jobs\ProcessModelChangedJob;

class ProcessModelChanged
{
    public function handle(ModelChanged $event): void
    {
        ProcessModelChangedJob::dispatch($event->modelClass, $event->action, $event->model);
    }
}
PHP;
            File::put($listenerPath, $listenerContent);
        }

        $jobPath = $jobsDir.'/ProcessModelChangedJob.php';
        if (!File::exists($jobPath)) {
            $jobContent = <<<'PHP'
<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class ProcessModelChangedJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public string $modelClass;
    public string $action;
    public mixed $model;

    public function __construct(string $modelClass, string $action, mixed $model)
    {
        $this->modelClass = $modelClass;
        $this->action = $action;
        $this->model = $model;
    }

    public function handle(): void
    {
        // placeholder for async processing (audit, notifications, integrations)
    }
}
PHP;
            File::put($jobPath, $jobContent);
        }

        $providerPath = app_path('Providers/EventServiceProvider.php');
        if (!File::exists($providerPath)) {
            $providerContent = <<<'PHP'
<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use App\Events\ModelChanged;
use App\Listeners\ProcessModelChanged;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        ModelChanged::class => [
            ProcessModelChanged::class,
        ],
    ];
}
PHP;
            File::put($providerPath, $providerContent);
        }
    }

    protected function updateAppServiceProviderObservers($tables): void
    {
        $providerPath = app_path('Providers/AppServiceProvider.php');
        $existing = File::get($providerPath);
        $import = "use App\\Observers\\ModelObserver;\n";
        if (!str_contains($existing, 'App\\Observers\\ModelObserver')) {
            $existing = preg_replace('/namespace App\\\\Providers;[\s\S]*?use Illuminate\\\\Support\\\\Facades\\\\URL;\n/', "$0{$import}", $existing, 1);
        }

        $lines = collect($tables)->map(function ($t) {
            $model = Str::studly(Str::singular($t));
            return "        \\App\\Models\\{$model}::observe(ModelObserver::class);";
        })->implode("\n");

        $existing = preg_replace('/public function boot\(\): void\n\{[\s\S]*?\n\}/', "public function boot(): void\n{\n        if (env('APP_ENV') === 'production') {\n            \\Illuminate\\Support\\Facades\\URL::forceScheme('https');\n        }\n{$lines}\n}", $existing);
        File::put($providerPath, $existing);
    }
}
