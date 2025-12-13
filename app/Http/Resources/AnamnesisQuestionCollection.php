<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class AnamnesisQuestionCollection extends ResourceCollection
{
    public $collects = AnamnesisQuestionResource::class;
}
