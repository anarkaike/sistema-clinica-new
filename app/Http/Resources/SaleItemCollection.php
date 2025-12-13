<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class SaleItemCollection extends ResourceCollection
{
    public $collects = SaleItemResource::class;
}
