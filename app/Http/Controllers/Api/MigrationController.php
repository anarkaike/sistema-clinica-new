<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\Migration;

class MigrationController extends Controller
{
    protected $model = Migration::class;
}