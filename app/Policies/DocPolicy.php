<?php

namespace App\Policies;

use App\Models\Doc;
use App\Models\User;
use App\Policies\Concerns\EnforcesTenantOwnership;

class DocPolicy
{
    use EnforcesTenantOwnership;

    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        $businessId = $this->userBusinessId($user);

        return $businessId !== null;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Doc $doc): bool
    {
        // Verifica acesso baseado em visibility_level
        if (! $doc->isAccessibleBy($user->id)) {
            return false;
        }

        // Verifica isolamento multi-tenant (exceto para docs globais ou public_link)
        if ($doc->is_global || $doc->visibility_level === 'public_link') {
            return true;
        }

        $businessId = $this->userBusinessId($user);
        if (! $businessId) {
            return false;
        }

        // Verifica se o doc pertence ao mesmo business (ou é global)
        if ($doc->business_id && $doc->business_id !== $businessId) {
            return false;
        }

        return true;
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        $businessId = $this->userBusinessId($user);

        return $businessId !== null;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Doc $doc): bool
    {
        // Verifica se o usuário tem permissão de edição baseado em vínculos
        if ($doc->canBeEditedBy($user->id)) {
            // Verifica isolamento multi-tenant
            if ($doc->is_global) {
                return true;
            }

            $businessId = $this->userBusinessId($user);
            if (! $businessId) {
                return false;
            }

            // Verifica se o doc pertence ao mesmo business (ou é global)
            if ($doc->business_id && $doc->business_id !== $businessId) {
                return false;
            }

            return true;
        }

        return false;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Doc $doc): bool
    {
        // Apenas o dono ou usuários com papel de 'owner' podem deletar
        if ($doc->owner_id === $user->id) {
            // Verifica isolamento multi-tenant
            if ($doc->is_global) {
                return true;
            }

            $businessId = $this->userBusinessId($user);
            if (! $businessId) {
                return false;
            }

            if ($doc->business_id && $doc->business_id !== $businessId) {
                return false;
            }

            return true;
        }

        // Verifica se tem papel de 'owner' via doc_users
        $docUser = $doc->users()
            ->where('user_id', $user->id)
            ->first();

        if ($docUser) {
            $lookup = \App\Models\Lookup::find($docUser->pivot->link_type_lookup_id);
            if ($lookup && strtolower($lookup->value) === 'owner') {
                $businessId = $this->userBusinessId($user);
                if (! $businessId) {
                    return false;
                }

                if ($doc->business_id && $doc->business_id !== $businessId) {
                    return false;
                }

                return true;
            }
        }

        return false;
    }

    /**
     * Determine whether the user can restore the model.
     */
    public function restore(User $user, Doc $doc): bool
    {
        return $this->update($user, $doc);
    }

    /**
     * Determine whether the user can permanently delete the model.
     */
    public function forceDelete(User $user, Doc $doc): bool
    {
        return $this->delete($user, $doc);
    }
}
