<?php

namespace App\Http\Resources;

class DocResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->doc_id ?? $this->id,
            'doc_id' => $this->doc_id ?? $this->id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'market_vertical_id' => $this->market_vertical_id,
            'owner_id' => $this->owner_id,
            'title' => $this->title,
            'content' => $this->content,
            'excerpt' => $this->excerpt,
            'visibility_level' => $this->visibility_level,
            'public_token' => $this->public_token,
            'is_global' => $this->is_global,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
            'created_by' => $this->created_by,
            'updated_by' => $this->updated_by,
            'deleted_by' => $this->deleted_by,
            // Relacionamentos
            'users' => $this->whenLoaded('users', function () {
                return $this->users->map(function ($user) {
                    return [
                        'id' => $user->pivot->doc_user_id ?? $user->pivot->id ?? null,
                        'user_id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'link_type_lookup_id' => $user->pivot->link_type_lookup_id,
                        'user' => [
                            'id' => $user->id,
                            'name' => $user->name,
                            'email' => $user->email,
                        ],
                    ];
                });
            }),
            'taxonomies' => $this->whenLoaded('taxonomies', function () {
                return $this->taxonomies->map(function ($taxonomy) {
                    return [
                        'id' => $taxonomy->taxonomy_id,
                        'taxonomy_id' => $taxonomy->taxonomy_id,
                        'name' => $taxonomy->name,
                        'slug' => $taxonomy->slug,
                        'type' => $taxonomy->type,
                        'display_order' => $taxonomy->display_order,
                    ];
                });
            }),
            'business' => $this->whenLoaded('business'),
            'business_unit' => $this->whenLoaded('businessUnit'),
            'market_vertical' => $this->whenLoaded('marketVertical'),
            'owner' => $this->whenLoaded('owner'),
        ];
    }
}
