<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\Lookup;
use App\Models\Sale;
use Illuminate\Support\Carbon;

/**
 * Agrega métricas do dashboard por tenant. Todas as consultas são escopadas
 * por business_id e por janela temporal (mês corrente por padrão).
 *
 * Cobre apenas métricas com fonte de dados confiável (vendas e agendamentos).
 * NPS, taxa de conversão e origem de pacientes dependem de modelagem adicional
 * e ficam como próximos passos.
 */
class MetricsService
{
    /**
     * @return array<string,mixed>
     */
    public function dashboardMetrics(int $businessId, ?Carbon $from = null, ?Carbon $to = null): array
    {
        $from ??= now()->startOfMonth();
        $to ??= now()->endOfMonth();

        $sales = Sale::query()
            ->where('business_id', $businessId)
            ->whereBetween('created_at', [$from, $to]);

        $revenue = (float) (clone $sales)->sum('final_amount');
        $salesCount = (clone $sales)->count();
        $averageTicket = $salesCount > 0 ? round($revenue / $salesCount, 2) : 0.0;

        $appointments = Appointment::query()
            ->where('business_id', $businessId)
            ->whereBetween('start_time', [$from, $to]);

        $appointmentsCount = (clone $appointments)->count();
        $confirmed = (clone $appointments)
            ->whereIn('status_lookup_id', $this->statusIds(['confirmed', 'completed']))
            ->count();
        $noShow = (clone $appointments)
            ->whereIn('status_lookup_id', $this->statusIds(['no_show']))
            ->count();
        $activePatients = (clone $appointments)->distinct()->count('user_patient_id');

        return [
            'period' => [
                'from' => $from->toIso8601String(),
                'to' => $to->toIso8601String(),
            ],
            'revenue' => round($revenue, 2),
            'sales_count' => $salesCount,
            'average_ticket' => $averageTicket,
            'appointments' => $appointmentsCount,
            'appointments_confirmed' => $confirmed,
            'appointments_no_show' => $noShow,
            'active_patients' => $activePatients,
        ];
    }

    /**
     * IDs de lookup (type=appointment_status) para os valores informados.
     * Obs.: a coluna de chave do lookup é `value` (não `slug`).
     *
     * @param  array<int,string>  $values
     * @return array<int,int>
     */
    private function statusIds(array $values): array
    {
        return Lookup::query()
            ->where('type', 'appointment_status')
            ->whereIn('value', $values)
            ->pluck('lookup_id')
            ->all();
    }
}
