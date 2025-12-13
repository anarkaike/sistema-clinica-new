<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class PasswordResetTokenCollection extends ResourceCollection
{
    public $collects = PasswordResetTokenResource::class;
}
