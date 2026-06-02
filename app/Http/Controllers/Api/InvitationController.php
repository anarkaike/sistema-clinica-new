<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\UserInvitationMail;
use App\Models\Membership;
use App\Models\Role;
use App\Models\User;
use App\Models\UserInvitation;
use App\Services\TenantContext;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;

class InvitationController extends Controller
{
    /** Validade padrão do convite, em horas. */
    private const TTL_HOURS = 72;

    /**
     * Cria um convite e dispara o e-mail com o link de aceite.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => 'required|email',
            'role_id' => 'nullable|integer|exists:roles,role_id',
            'business_unit_id' => 'nullable|integer',
        ]);

        $businessId = TenantContext::fromRequest($request)->businessId();
        abort_if(! $businessId, 422, 'Contexto de tenant ausente.');

        // Já é membro ativo? Não convida de novo.
        $alreadyMember = User::where('email', $data['email'])
            ->whereHas('memberships', fn ($q) => $q->where('business_id', $businessId))
            ->exists();

        if ($alreadyMember) {
            throw ValidationException::withMessages([
                'email' => ['Usuário já pertence a esta empresa.'],
            ]);
        }

        [$plain, $hashed] = UserInvitation::generateToken();

        $invitation = UserInvitation::create([
            'business_id' => $businessId,
            'business_unit_id' => $data['business_unit_id'] ?? null,
            'role_id' => $data['role_id'] ?? null,
            'email' => $data['email'],
            'token' => $hashed,
            'status' => 'pending',
            'expires_at' => now()->addHours(self::TTL_HOURS),
            'invited_by' => $request->user()?->id,
        ]);

        $businessName = $invitation->business?->name ?? 'Alpha Clinic';
        $roleName = $invitation->role_id ? Role::find($invitation->role_id)?->role_name : null;
        $inviteUrl = rtrim((string) config('app.url'), '/').'/convite/'.$plain;

        Mail::to($data['email'])->send(new UserInvitationMail($businessName, $inviteUrl, $roleName));

        return response()->json([
            'invitation_id' => $invitation->invitation_id,
            'status' => $invitation->status,
            'expires_at' => $invitation->expires_at?->toIso8601String(),
        ], 201);
    }

    /**
     * Aceita um convite: cria o User (se novo) e o Membership (status active).
     */
    public function accept(Request $request, string $token): JsonResponse
    {
        $invitation = UserInvitation::where('token', UserInvitation::hashToken($token))->first();

        if (! $invitation || ! $invitation->isPending()) {
            throw ValidationException::withMessages([
                'token' => ['Convite inválido ou expirado.'],
            ]);
        }

        $payload = $request->validate([
            'name' => 'required|string|max:180',
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        $result = DB::transaction(function () use ($invitation, $payload) {
            $user = User::where('email', $invitation->email)->first();

            if (! $user) {
                $user = User::create([
                    'name' => $payload['name'],
                    'email' => $invitation->email,
                    'password' => Hash::make($payload['password']),
                ]);
            }

            $membershipExists = Membership::where('business_id', $invitation->business_id)
                ->where('user_id', $user->id)
                ->exists();

            if (! $membershipExists) {
                Membership::forceCreate([
                    'user_id' => $user->id,
                    'business_id' => $invitation->business_id,
                    'business_unit_id' => $invitation->business_unit_id,
                    'role_id' => $invitation->role_id,
                    'status' => 'active',
                ]);
            }

            $invitation->markAccepted();

            return $user;
        });

        return response()->json([
            'user_id' => $result->id,
            'business_id' => $invitation->business_id,
            'status' => 'accepted',
        ], 201);
    }
}
