<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$driver = config('database.default');
if ($driver !== 'pgsql') {
    fwrite(STDERR, "Somente conexões pgsql são suportadas neste script.\n");
    exit(1);
}

$rows = DB::select("SELECT tablename FROM pg_catalog.pg_tables WHERE schemaname = 'public' ORDER BY tablename");
foreach ($rows as $row) {
    echo $row->tablename . PHP_EOL;
}

