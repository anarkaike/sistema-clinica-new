<?php

use Illuminate\Support\Facades\Route;

require __DIR__.'/vendor/autoload.php';

$app = require __DIR__.'/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$routes = Route::getRoutes();

foreach ($routes as $route) {
    if (str_contains($route->uri(), 'service-package-items')) {
        echo $route->methods()[0] . " " . $route->uri() . "\n";
    }
}
