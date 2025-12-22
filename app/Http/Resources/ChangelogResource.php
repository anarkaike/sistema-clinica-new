<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class ChangelogResource extends BaseResource
{
    public function toArray($request): array
    {
        $data = is_array($this->resource) ? $this->resource : $this->resource->toArray();

        return [
            'version' => $data['version'] ?? '',
            'type' => $data['type'] ?? 'production',
            'name' => $data['name'] ?? '',
            'description' => $data['description'] ?? '',
            'image' => $data['image'] ?? null,
            'images' => $data['images'] ?? [],
            'date' => $data['date'] ?? null,
            'modules' => $data['modules'] ?? [],
            'screens' => $data['screens'] ?? [],
            'involved' => $data['involved'] ?? [],
            'is_duplicate' => $data['is_duplicate'] ?? false,
            'duplicate_index' => $data['duplicate_index'] ?? 0,
        ];
    }
}

class ChangelogResourceCollection extends ResourceCollection
{
    public $collects = ChangelogResource::class;
}
