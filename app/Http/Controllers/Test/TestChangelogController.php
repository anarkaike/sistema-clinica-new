<?php

namespace App\Http\Controllers\Test;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\UserChangelogView;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

/**
 * Controller com utilidades de teste para o módulo de changelog
 *
 * Disponível apenas em ambientes local/testing.
 */
class TestChangelogController extends Controller
{
    /**
     * Reseta o status de visualização do changelog para um usuário específico.
     */
    public function resetViews(Request $request)
    {
        if (! app()->environment(['local', 'testing'])) {
            abort(404);
        }

        $validated = $request->validate([
            'email' => ['nullable', 'email'],
        ]);

        try {
            if (!empty($validated['email'])) {
                // Reset para usuário específico
                $user = User::where('email', $validated['email'])->first();
                if ($user) {
                    UserChangelogView::withTrashed()->where('user_id', $user->id)->forceDelete();
                    Log::info('Changelog views reset for user', ['email' => $validated['email'], 'user_id' => $user->id]);
                }
            } else {
                // Reset para todos os usuários
                UserChangelogView::truncate();
                Log::info('All changelog views reset');
            }

            return response()->json([
                'success' => true,
                'message' => 'Changelog views reset successfully'
            ]);
        } catch (\Exception $e) {
            Log::error('Error resetting changelog views', ['error' => $e->getMessage()]);

            return response()->json([
                'success' => false,
                'message' => 'Error resetting changelog views: ' . $e->getMessage()
            ], 500);
        }
    }
}
