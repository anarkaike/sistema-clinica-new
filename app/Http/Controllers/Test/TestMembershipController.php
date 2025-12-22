<?php

namespace App\Http\Controllers\Test;

use App\Http\Controllers\Controller;
use App\Models\Membership;
use App\Models\Role;
use Illuminate\Http\Request;

/**
 * Controller para operações de teste E2E (memberships)
 *
 * ATENÇÃO: Este controller só deve estar disponível em ambiente local/testing.
 */
class TestMembershipController extends Controller
{
    public function createMembership(Request $request)
    {
        if (! app()->environment(['testing', 'local'])) {
            abort(404);
        }

        $validated = $request->validate([
            'user_id' => ['required', 'integer', 'exists:users,id'],
            'business_id' => ['required', 'integer', 'exists:businesses,business_id'],
            'business_unit_id' => ['nullable', 'integer', 'exists:business_units,business_unit_id'],
            'role_id' => ['nullable', 'integer', 'exists:roles,role_id'],
        ]);

        $roleId = $validated['role_id'] ?? Role::query()->value('role_id');
        if (! $roleId) {
            $roleId = Role::factory()->create()->role_id;
        }

        $membership = Membership::query()->updateOrCreate(
            ['user_id' => $validated['user_id'], 'business_id' => $validated['business_id']],
            [
                'business_unit_id' => $validated['business_unit_id'] ?? null,
                'role_id' => (int) $roleId,
            ]
        );

        return response()->json([
            'membership_id' => $membership->membership_id,
            'user_id' => $membership->user_id,
            'business_id' => $membership->business_id,
            'business_unit_id' => $membership->business_unit_id,
            'role_id' => $membership->role_id,
        ]);
    }

    public function deleteMembershipById(Request $request, int $id)
    {
        if (! app()->environment(['testing', 'local'])) {
            abort(404);
        }

        $membership = Membership::query()->where('membership_id', $id)->first();
        if (! $membership) {
            return response()->json([
                'success' => true,
                'message' => 'Membership não encontrada',
            ]);
        }

        $membership->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'Membership deletada com sucesso',
            'membership_id' => $id,
        ]);
    }
}

