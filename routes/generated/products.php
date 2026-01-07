<?php

Route::middleware(['auth:sanctum', 'tenant'])
    ->prefix('api')
    ->name('products.')
    ->group(function () {
        Route::apiResource('products', \App\Http\Controllers\Api\ProductController::class);
        Route::post('products/sync', [\App\Http\Controllers\Api\ProductController::class, 'sync'])->name('sync');
    });
