<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class PatientFeedbackCollection extends ResourceCollection
{
    public $collects = PatientFeedbackResource::class;
}
