<?php

namespace App\Http\Controllers\Api;

use Orion\Http\Controllers\Controller;
use App\Models\User;
use App\Http\Requests\UserRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    protected $model = User::class;
    protected $request = UserRequest::class;
    protected $authorizationDisabled = true;

    public function sync(Request $request)
    {
        $businessId = (int) $request->query('business_id');
        if (!$businessId) return response()->json(['error' => 'business_id is required'], 422);

        $updatedSince = $request->query('updated_since');
        $since = $updatedSince ? Carbon::parse($updatedSince) : null;
        $excludeIds = $request->query('exclude_ids');
        $excludeIds = is_array($excludeIds) ? array_map('intval', $excludeIds) : [];

        $changedQuery = User::query()
            ->select('users.*')
            ->join('memberships', 'memberships.user_id', '=', 'users.id')
            ->where('memberships.business_id', $businessId)
            ->when($since, function ($q) use ($since) {
                $q->where(function ($qq) use ($since) {
                    $qq->where('users.updated_at', '>=', $since)
                       ->orWhere('users.created_at', '>=', $since);
                });
            })
            ->whereNull('users.deleted_at')
            ->when(!empty($excludeIds), function ($q) use ($excludeIds) {
                $q->whereNotIn('users.id', $excludeIds);
            })
            ->distinct();

        $deletedQuery = User::query()
            ->select(['users.id', 'users.deleted_at'])
            ->join('memberships', 'memberships.user_id', '=', 'users.id')
            ->where('memberships.business_id', $businessId)
            ->whereNotNull('users.deleted_at')
            ->when($since, function ($q) use ($since) {
                $q->where('users.deleted_at', '>=', $since);
            })
            ->distinct();

        return response()->json([
            'changed' => $changedQuery->get(),
            'deleted' => $deletedQuery->get(),
            'serverTime' => Carbon::now()->toIso8601String(),
        ]);
    }
}
