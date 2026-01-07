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
                if ($cast) {
                    return [$name => $cast];
                }

                return [$name => $this->defaultCastForType(Arr::get($field, 'type'))];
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
            if (! $nullable) {
                $rules[] = 'required';
            } else {
                $rules[] = 'nullable';
            }

            $common[$name] = implode('|', array_filter($rules));

            if (Arr::get($field, 'unique', false)) {
                $store[$name] = ($common[$name] ? $common[$name].'|' : '').'unique:'.$this->table().','.$name;
                $update[$name] = "[Rule::unique('{$this->table()}', '{$name}')->ignore(\$this->route('id'), '{$this->primaryKey()}')]";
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

        $line = $this->applyColumnModifiers($line, $field).';';

        return '            '.$line;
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
}
