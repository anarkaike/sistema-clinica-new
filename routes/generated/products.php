<?php

use Illuminate\Support\Facades\Route;

Route::prefix('v1')->middleware(['throttle:api', 'auth:sanctum'])->group(function () {
    Route::get('products/sync', [\App\Http\Controllers\Api\ProductController::class, 'sync']);
    Route::apiResource('products', \App\Http\Controllers\Api\ProductController::class);
});
