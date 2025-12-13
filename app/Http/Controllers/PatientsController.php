<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PatientsController
{
    public function index()
    {
        $base = DB::table('user_patients as up')
            ->join('users as u', 'u.id', '=', 'up.user_id')
            ->leftJoin('sales as s', 's.user_patient_id', '=', 'up.user_patient_id')
            ->leftJoin('sale_items as si', 'si.sale_id', '=', 's.sale_id')
            ->select(
                'up.user_patient_id as id',
                DB::raw('COALESCE(u.full_name, u.name) as name'),
                'u.email',
                'u.phone',
                'u.cpf',
                'u.is_active',
                DB::raw('COALESCE(SUM(s.final_amount),0) as spent'),
                DB::raw('COUNT(si.sale_item_id) as procedimentos_count')
            )
            ->groupBy('up.user_patient_id', 'u.full_name', 'u.name', 'u.email', 'u.phone', 'u.cpf', 'u.is_active')
            ->limit(25)
            ->get();

        $metricsRow = DB::table('user_patients as up')
            ->join('users as u', 'u.id', '=', 'up.user_id')
            ->leftJoin('sales as s', 's.user_patient_id', '=', 'up.user_patient_id')
            ->select(
                DB::raw('COUNT(DISTINCT up.user_patient_id) as total'),
                DB::raw('COUNT(DISTINCT CASE WHEN u.is_active THEN up.user_patient_id END) as ativos'),
                DB::raw('COALESCE(SUM(s.final_amount),0) as gasto_total')
            )
            ->first();

        $gastoMedio = ($metricsRow->total ?? 0) > 0 ? round(($metricsRow->gasto_total ?? 0) / $metricsRow->total) : 0;

        return Inertia::render('Pacientes/Index', [
            'patients' => $base->map(function ($p) {
                return [
                    'id' => $p->id,
                    'name' => $p->name,
                    'email' => $p->email,
                    'phone' => $p->phone,
                    'status' => $p->is_active ? __('messages.status_active') : __('messages.status_inactive'),
                    'cpf' => $p->cpf,
                    'spent' => (float) $p->spent,
                    'procedimentos' => array_fill(0, max(0, (int) $p->procedimentos_count), []),
                    'comandas' => [],
                    'feedbacks' => [],
                    'anamnesis' => [],
                    'indicacoes' => [],
                ];
            }),
            'metrics' => [
                'total' => (int) ($metricsRow->total ?? 0),
                'ativos' => (int) ($metricsRow->ativos ?? 0),
                'gastoTotal' => (float) ($metricsRow->gasto_total ?? 0),
                'gastoMedio' => (float) $gastoMedio,
            ],
        ]);
    }
}
