<?php

namespace App\Support\EntityScaffold;

use Illuminate\Support\Arr;
use Illuminate\Support\Str;

class EntityBlueprint
{
    protected array $data;

    public function __construct(array $data)
    {
        $this->data = $data;
    }

    public static function fromArray(array $data): self
    {
        return new self($data);
    }

    public function slug(): string
    {
        return Arr::get($this->data, 'slug')
            ?? Str::plural(Str::snake($this->name()));
    }

    public function name(): string
    {
        return Arr::get($this->data, 'name') ?? Str::singular(Str::studly($this->slug()));
    }

    public function studlyName(): string
    {
        return Str::studly(Str::singular($this->name()));
    }

    public function studlyPlural(): string
    {
        return Str::studly(Str::plural($this->slug()));
    }

    public function camelName(): string
    {
        return Str::camel(Str::singular($this->slug()));
    }

    public function table(): string
    {
        return Arr::get($this->data, 'table') ?? Str::snake(Str::plural($this->slug()));
    }

    public function primaryKey(): string
    {
        return Arr::get($this->data, 'primary_key') ?? 'id';
    }

    public function isBusinessScoped(): bool
    {
        return (bool) Arr::get($this->data, 'business_scoped', true);
    }

    public function usesSoftDeletes(): bool
    {
        return (bool) Arr::get($this->data, 'soft_deletes', true);
    }

    public function usesTimestamps(): bool
    {
        return (bool) Arr::get($this->data, 'timestamps', true);
    }

    public function syncConfig(): array
    {
        return Arr::get($this->data, 'sync', ['enabled' => true]);
    }

    /**
     * @return string[]
     */
    public function syncScopes(): array
    {
        return Arr::get($this->syncConfig(), 'scopes', ['forBusiness', 'changedSince', 'excludeIds', 'onlyDeleted']);
    }

    /**
     * @return string[]
     */
    public function deltaColumns(): array
    {
        return Arr::get($this->syncConfig(), 'delta_columns', [$this->primaryKey().' as id', 'deleted_at']);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public function fields(): array
    {
        return Arr::get($this->data, 'fields', []);
    }

    /**
     * @return string[]
     */
    public function fillable(): array
    {
        return collect($this->fields())
            ->reject(fn ($field) => (bool) Arr::get($field, 'primary', false))
            ->reject(fn ($field) => in_array($field['name'], ['created_at', 'updated_at', 'deleted_at'], true))
            ->pluck('name')
            ->values()
            ->all();
    }

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return collect($this->fields())
            ->mapWithKeys(function ($field) {
                $name = Arr::get($field, 'name');
                $cast = Arr::get($field, 'cast');
                $type = Arr::get($field, 'type');
                if ($cast) {
                    return [$name => $cast];
                }
                if ($type === 'decimal') {
                    $scale = Arr::get($field, 'scale', 2);

                    return [$name => 'decimal:'.$scale];
                }

                return [$name => $this->defaultCastForType($type)];
            })
            ->reject(fn ($cast) => $cast === null)
            ->all();
    }

    /**
     * @return array<string, array<string, string>>
     */
    public function validationRules(): array
    {
        $common = [];
        $store = [];
        $update = [];

        foreach ($this->fields() as $field) {
            $name = Arr::get($field, 'name');
            if (Arr::get($field, 'primary', false) || in_array($name, ['created_at', 'updated_at', 'deleted_at'], true)) {
                continue;
            }

            $rules = [];
            $typeRule = $this->defaultValidationForType(Arr::get($field, 'type'));
            if ($typeRule) {
                $rules[] = $typeRule;
            }

            $nullable = (bool) Arr::get($field, 'nullable', false);
            $rules[] = $nullable ? 'nullable' : 'required';

            $references = Arr::get($field, 'references');
            if ($references && str_contains($references, '.')) {
                [$table, $column] = explode('.', $references, 2);
                $rules[] = "exists:{$table},{$column}";
            }

            $common[$name] = implode('|', array_filter($rules));

            if (Arr::get($field, 'unique', false)) {
                $store[$name] = ($common[$name] ? $common[$name].'|' : '').'unique:'.$this->table().','.$name;
                $update[$name] = "Rule::unique('{$this->table()}', '{$name}')->ignore(\$this->route('id'), '{$this->primaryKey()}')";
            }
        }

        return [
            'common' => $common,
            'store' => $store,
            'update' => $update,
        ];
    }

    /**
     * @return string[]
     */
    public function migrationFieldLines(): array
    {
        return collect($this->fields())
            ->map(fn ($field) => $this->renderMigrationLine($field))
            ->all();
    }

    public function relations(): array
    {
        return collect($this->fields())
            ->filter(fn ($field) => Arr::get($field, 'type') === 'foreignId')
            ->map(function ($field) {
                $name = Arr::get($field, 'name');
                $references = Arr::get($field, 'references');
                if ($references && str_contains($references, '.')) {
                    [$table, $column] = explode('.', $references, 2);
                } else {
                    $table = $references ?: Str::plural(Str::replaceLast('_id', '', $name));
                    $column = 'id';
                }
                $relatedModel = 'App\\Models\\'.Str::studly(Str::singular($table));
                $relationName = Str::camel(Str::replaceLast('_id', '', $name));
                $ownerKey = $column;

                $body = "    public function {$relationName}()\n    {\n        return \$this->belongsTo({$relatedModel}::class, '{$name}', '{$ownerKey}');\n    }\n";

                return $body;
            })
            ->values()
            ->all();
    }

    protected function defaultCastForType(?string $type): ?string
    {
        return match ($type) {
            'json', 'jsonb' => 'array',
            'boolean' => 'boolean',
            'date' => 'date',
            'datetime', 'timestamp' => 'datetime',
            'decimal', 'float' => 'float',
            default => null,
        };
    }

    protected function defaultValidationForType(?string $type): ?string
    {
        return match ($type) {
            'string', 'text', 'longText' => 'string',
            'integer', 'bigInteger', 'bigIncrements', 'increments' => 'integer',
            'boolean' => 'boolean',
            'decimal', 'float' => 'numeric',
            'json', 'jsonb' => 'array',
            'date' => 'date',
            'datetime', 'timestamp' => 'date',
            default => null,
        };
    }

    protected function renderMigrationLine(array $field): string
    {
        $name = Arr::get($field, 'name');
        $type = Arr::get($field, 'type', 'string');

        if (Arr::get($field, 'primary', false)) {
            return "            \$table->{$type}('{$name}');";
        }

        $line = match ($type) {
            'id' => "\$table->id();",
            'uuid' => "\$table->uuid('{$name}');",
            'foreignId' => $this->renderForeignId($field),
            'string' => "\$table->string('{$name}'".$this->lengthFragment($field).')',
            'decimal' => "\$table->decimal('{$name}', ".Arr::get($field, 'precision', 12).', '.Arr::get($field, 'scale', 2).')',
            'float' => "\$table->float('{$name}', ".Arr::get($field, 'precision', 12).', '.Arr::get($field, 'scale', 2).')',
            default => "\$table->{$type}('{$name}')",
        };

        $line = $this->applyColumnModifiers($line, $field);

        return '            '.$line.';';
    }

    protected function renderForeignId(array $field): string
    {
        $name = Arr::get($field, 'name');
        $references = Arr::get($field, 'references');
        $line = "\$table->foreignId('{$name}')";

        if ($references && str_contains($references, '.')) {
            [$table, $column] = explode('.', $references, 2);
            $line .= "->constrained('{$table}', '{$column}')";
        } elseif ($references) {
            $line .= "->constrained('{$references}')";
        } else {
            $line .= '->constrained()';
        }

        if (Arr::get($field, 'cascade', true)) {
            $line .= '->cascadeOnDelete()';
        }

        return $line;
    }

    protected function applyColumnModifiers(string $line, array $field): string
    {
        if (Arr::get($field, 'nullable', false)) {
            $line .= '->nullable()';
        }

        if (Arr::has($field, 'default')) {
            $default = var_export(Arr::get($field, 'default'), true);
            $line .= "->default({$default})";
        }

        if (Arr::get($field, 'unique', false)) {
            $line .= '->unique()';
        } elseif (Arr::get($field, 'index', false)) {
            $line .= '->index()';
        }

        return $line;
    }

    protected function lengthFragment(array $field): string
    {
        $length = Arr::get($field, 'length');
        if ($length === null) {
            return '';
        }

        return ', '.(int) $length;
    }

    public function primaryFieldType(): ?string
    {
        $primary = collect($this->fields())->first(fn ($f) => Arr::get($f, 'primary', false));

        return Arr::get($primary ?? [], 'type');
    }

    public function isIncrementingPrimary(): bool
    {
        $type = $this->primaryFieldType();

        return in_array($type, ['id', 'increments', 'bigIncrements'], true);
    }

    public function keyType(): string
    {
        $type = $this->primaryFieldType();
        if (in_array($type, ['uuid', 'string'], true)) {
            return 'string';
        }

        return 'int';
    }

    /**
     * @return string[]
     */
    public function searchable(): array
    {
        return Arr::get($this->data, 'searchable', array_values($this->fillable()));
    }

    /**
     * @return string[]
     */
    public function filterable(): array
    {
        return Arr::get($this->data, 'filterable', array_values($this->fillable()));
    }
}
