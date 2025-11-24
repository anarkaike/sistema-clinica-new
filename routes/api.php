<?php

use Illuminate\Support\Facades\Route;
use Orion\Facades\Orion;
use App\Http\Controllers\Api\UserController;

Route::middleware('api')->group(function () {
    Route::get('ping', fn () => response()->json(['ok' => true]));
    Orion::resource('users', UserController::class);
});