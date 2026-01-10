<?php

namespace App\Http\Controllers\Test;

use App\Http\Controllers\Controller;
use App\Models\Membership;
use App\Models\Role;
use App\Models\UserPatient;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TestPatientController extends Controller
{
    protected function ensureTestEnvironment(): void
    {
        if (! app()->environment(['testing', 'local'])) {
            abort(404);
        }
    }

    protected function patientFieldRules(): array
    {
        return [
            'emergency_contact_name' => ['nullable', 'string', 'max:255'],
            'emergency_contact_phone' => ['nullable', 'string', 'max:255'],
            'notes_private' => ['nullable', 'string'],
            'notes_public' => ['nullable', 'string'],
            'origin' => ['nullable', 'string', 'max:255'],
            'address_street' => ['nullable', 'string', 'max:255'],
            'address_number' => ['nullable', 'string', 'max:50'],
            'address_complement' => ['nullable', 'string', 'max:255'],
            'address_neighborhood' => ['nullable', 'string', 'max:255'],
            'address_city' => ['nullable', 'string', 'max:255'],
            'address_state' => ['nullable', 'string', 'max:255'],
            'address_zip_code' => ['nullable', 'string', 'max:50'],
        ];
    }

    protected function extractPatientData(Request $request): array
    {
        return $request->only(array_keys($this->patientFieldRules()));
    }

    public function createPatient(Request $request)
    {
        $this->ensureTestEnvironment();

        $rules = array_merge([
            'user_id' => ['required', 'integer', 'exists:users,id'],
            'business_id' => ['nullable', 'integer', 'exists:businesses,business_id'],
            'role_id' => ['nullable', 'integer', 'exists:roles,role_id'],
        ], $this->patientFieldRules());

        $validated = $request->validate($rules);

        $patientData = $this->extractPatientData($request);
        $patientData['user_id'] = $validated['user_id'];

        $patient = UserPatient::create($patientData);

        if (! empty($validated['business_id'])) {
            $roleId = $validated['role_id'] ?? Role::query()->value('role_id');
            if (! $roleId) {
                $roleId = Role::factory()->create()->role_id;
            }

            Membership::firstOrCreate(
                [
                    'user_id' => $validated['user_id'],
                    'business_id' => $validated['business_id'],
                ],
                [
                    'role_id' => $roleId,
                    'status' => 'active',
                ]
            );
        }

        return response()->json([
            'success' => true,
            'data' => $patient->fresh('user'),
        ]);
    }

    public function updatePatient(Request $request, int $id)
    {
        $this->ensureTestEnvironment();

        $patient = UserPatient::findOrFail($id);

        $validated = $request->validate($this->patientFieldRules());

        $patient->fill(array_filter(
            $validated,
            fn ($value) => $value !== null
        ));
        $patient->save();

        return response()->json([
            'success' => true,
            'data' => $patient->fresh('user'),
        ]);
    }

    public function deletePatient(Request $request, int $id)
    {
        $this->ensureTestEnvironment();

        $patient = UserPatient::withTrashed()->find($id);
        if (! $patient) {
            return response()->json([
                'success' => true,
                'message' => 'Paciente não encontrado',
            ]);
        }

        $force = $request->boolean('force', false);
        $force ? $patient->forceDelete() : $patient->delete();

        return response()->json([
            'success' => true,
            'message' => 'Paciente deletado com sucesso',
            'user_patient_id' => $id,
            'force' => $force,
        ]);
    }
}
