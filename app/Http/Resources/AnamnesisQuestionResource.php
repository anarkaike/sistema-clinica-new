<?php

namespace App\Http\Resources;

class AnamnesisQuestionResource extends BaseResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->anamnesis_question_id ?? $this->id,
            'market_vertical_id' => $this->market_vertical_id,
            'created_by_business_id' => $this->created_by_business_id,
            'created_by_business_unit_id' => $this->created_by_business_unit_id,
            'question_text' => $this->question_text,
            'question_type' => $this->question_type,
            'options' => $this->options,
            'display_order' => $this->display_order,
            'is_required' => (bool) $this->is_required,
            'is_active' => (bool) $this->is_active,
            'created_at' => $this->iso($this->created_at),
            'updated_at' => $this->iso($this->updated_at),
            'deleted_at' => $this->iso($this->deleted_at),
            'market_vertical' => $this->whenLoaded('marketVertical', fn () => new MarketVerticalResource($this->marketVertical)),
            'created_by_business' => $this->whenLoaded('createdByBusiness', fn () => new BusinessResource($this->createdByBusiness)),
            'created_by_business_unit' => $this->whenLoaded('createdByBusinessUnit', fn () => new BusinessUnitResource($this->createdByBusinessUnit)),
        ];
    }
}
