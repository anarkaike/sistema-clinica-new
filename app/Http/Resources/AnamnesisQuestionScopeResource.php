<?php

namespace App\Http\Resources;

class AnamnesisQuestionScopeResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->scope_id ?? $this->id,
            'question_id' => $this->question_id,
            'business_id' => $this->business_id,
            'business_unit_id' => $this->business_unit_id,
            'question_text_custom' => $this->question_text_custom,
            'question_type_custom' => $this->question_type_custom,
            'options_custom' => $this->options_custom,
            'is_required_custom' => $this->is_required_custom !== null ? (bool) $this->is_required_custom : null,
            'display_order' => $this->display_order,
            'is_active' => (bool) $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'question' => $this->whenLoaded('question', fn () => new AnamnesisQuestionResource($this->question)),
            'business' => $this->whenLoaded('business', fn () => new BusinessResource($this->business)),
            'business_unit' => $this->whenLoaded('businessUnit', fn () => new BusinessUnitResource($this->businessUnit)),
        ];
    }
}
