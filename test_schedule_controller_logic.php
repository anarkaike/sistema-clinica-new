<?php

use App\Models\User;
use App\Models\UserWorkSchedule;
use Illuminate\Http\Request;
use App\Http\Controllers\UserWorkScheduleController;
use Illuminate\Support\Facades\Auth;

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

// Setup
$adminId = 1;
$targetUserId = 2; // Receptionist
$businessId = 1;

$admin = User::find($adminId);
if (!$admin) die("Admin not found");
$targetUser = User::find($targetUserId);
if (!$targetUser) die("Target User not found");

// Mock Auth
Auth::login($admin);

// Prepare Controller
$controller = new UserWorkScheduleController();

// 1. Test STORE
echo "--- Testing STORE ---\n";
$payload = [
    'schedules' => [
        [
            'day_of_week' => 1,
            'period_type' => 'period_1',
            'start_time' => '09:00',
            'end_time' => '12:00'
        ],
        [
            'day_of_week' => 1,
            'period_type' => 'period_2',
            'start_time' => '13:00',
            'end_time' => '18:00'
        ]
    ]
];

$request = Request::create("/v1/users/$targetUserId/work-schedules", 'POST', $payload);
$request->setUserResolver(function () use ($admin) { return $admin; });
// Mock Tenant Context Headers if needed, but TenantContext::fromRequest checks headers or user
// Admin has business_id = 1, so fallback should work.
// Let's explicitly set header to be sure.
$request->headers->set('X-Business-Id', $businessId);

try {
    $response = $controller->store($request, $targetUserId);
    echo "Store Response Status: " . $response->status() . "\n";
    echo "Store Response Content: " . json_encode($response->getData(), JSON_PRETTY_PRINT) . "\n";
} catch (\Exception $e) {
    echo "Store Error: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString() . "\n";
}

// 2. Test INDEX
echo "\n--- Testing INDEX ---\n";
$requestIndex = Request::create("/v1/users/$targetUserId/work-schedules", 'GET');
$requestIndex->setUserResolver(function () use ($admin) { return $admin; });
$requestIndex->headers->set('X-Business-Id', $businessId);

try {
    $responseIndex = $controller->index($requestIndex, $targetUserId);
    echo "Index Response Status: " . $responseIndex->status() . "\n";
    $data = $responseIndex->getData();
    echo "Index Response Count: " . count($data) . "\n";
    echo "Index Response Content: " . json_encode($data, JSON_PRETTY_PRINT) . "\n";
} catch (\Exception $e) {
    echo "Index Error: " . $e->getMessage() . "\n";
}

// 3. Verify DB directly
echo "\n--- DB Verification ---\n";
$dbSchedules = UserWorkSchedule::where('user_id', $targetUserId)->get();
echo "Total in DB: " . $dbSchedules->count() . "\n";
foreach ($dbSchedules as $s) {
    echo "ID: {$s->user_work_schedule_id} | BusinessID: {$s->business_id} | Day: {$s->day_of_week}\n";
}
