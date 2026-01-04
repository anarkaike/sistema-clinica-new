<?php

namespace App\Http\Controllers\Test;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\UserChangelogView;
use Illuminate\Http\Request;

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

        $email = $validated['email'] ?? 'demo.admin@demo.teste';

        $user = User::where('email', $email)->first();

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'Usuário não encontrado para reset do changelog',
            ], 404);
        }

        UserChangelogView::where('user_id', $user->id)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Status do changelog resetado com sucesso',
            'user_id' => $user->id,
        ]);
    }
}
