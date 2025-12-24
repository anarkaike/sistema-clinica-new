<?php

namespace App\Http\Controllers\Test;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

/**
 * Controller para operações de teste E2E
 *
 * ATENÇÃO: Este controller só deve estar disponível em ambiente de teste
 */
class TestUserController extends Controller
{
    /**
     * Criar usuário de teste
     */
    public function createUser(Request $request)
    {
        // Verificar se está em ambiente de teste
        if (app()->environment() !== 'testing' && app()->environment() !== 'local') {
            abort(404);
        }

        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string', 'min:8'],
            'name' => ['required', 'string', 'max:255'],
        ]);

        // Verificar se usuário já existe
        $existingUser = User::where('email', $validated['email'])->first();
        if ($existingUser) {
            return response()->json([
                'success' => true,
                'message' => 'Usuário já existe',
                'user_id' => $existingUser->id,
            ]);
        }

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'is_active' => true,
            'force_clear_cache' => false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Usuário criado com sucesso',
            'user_id' => $user->id,
        ]);
    }

    /**
     * Deletar usuário de teste por email
     */
    public function deleteUserByEmail(Request $request)
    {
        // Verificar se está em ambiente de teste
        if (app()->environment() !== 'testing' && app()->environment() !== 'local') {
            abort(404);
        }

        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (! $user) {
            return response()->json([
                'success' => true,
                'message' => 'Usuário não encontrado',
            ]);
        }

        $userId = $user->id;
        $user->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'Usuário deletado com sucesso',
            'user_id' => $userId,
        ]);
    }

    /**
     * Deletar usuário de teste por ID
     */
    public function deleteUserById(Request $request, $id)
    {
        // Verificar se está em ambiente de teste
        if (app()->environment() !== 'testing' && app()->environment() !== 'local') {
            abort(404);
        }

        $id = (int) $id;
        $user = User::find($id);

        if (! $user) {
            return response()->json([
                'success' => true,
                'message' => 'Usuário não encontrado',
            ]);
        }

        $user->forceDelete();

        return response()->json([
            'success' => true,
            'message' => 'Usuário deletado com sucesso',
            'user_id' => $id,
        ]);
    }
}
