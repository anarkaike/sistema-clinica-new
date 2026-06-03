<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\Lookup;
use App\Models\MercadoPagoSubscription;
use App\Models\PatientFeedback;
use App\Models\Sale;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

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
     * KPIs operacionais (agenda) para a MetricsPage.
     *
     * Observação: a taxa de ocupação (occupancy_rate) depende de expandir as
     * escalas semanais (UserWorkSchedule) e os overrides ao longo do período,
     * ficando como próximo passo.
     *
     * @return array<string,mixed>
     */
    public function operationalMetrics(int $businessId, ?Carbon $from = null, ?Carbon $to = null): array
    {
        $from ??= now()->startOfMonth();
        $to ??= now()->endOfMonth();

        $appointments = Appointment::query()
            ->where('business_id', $businessId)
            ->whereBetween('start_time', [$from, $to]);

        $total = (clone $appointments)->count();
        $confirmed = (clone $appointments)->whereIn('status_lookup_id', $this->statusIds(['confirmed', 'completed']))->count();
        $noShow = (clone $appointments)->whereIn('status_lookup_id', $this->statusIds(['no_show']))->count();
        $reschedules = (clone $appointments)->whereIn('status_lookup_id', $this->statusIds(['rescheduled']))->count();
        $cancellations = (clone $appointments)->whereIn('status_lookup_id', $this->statusIds(['canceled']))->count();

        $avgMinutes = (float) (clone $appointments)
            ->whereIn('status_lookup_id', $this->statusIds(['completed']))
            ->whereNotNull('end_time')
            ->avg(DB::raw('EXTRACT(EPOCH FROM (end_time - start_time)) / 60'));

        return [
            'period' => $this->periodPayload($from, $to),
            'total_appointments' => $total,
            'confirmation_rate' => $this->rate($confirmed, $total),
            'no_show_rate' => $this->rate($noShow, $total),
            'reschedules' => $reschedules,
            'cancellations' => $cancellations,
            'new_patients' => $this->newPatientsCount($businessId, $from, $to),
            'avg_time_per_consult' => round($avgMinutes, 1),
        ];
    }

    /**
     * KPIs de relatório (faturamento + agenda) para a ReportsPage.
     *
     * @return array<string,mixed>
     */
    public function reportsMetrics(int $businessId, ?Carbon $from = null, ?Carbon $to = null): array
    {
        $from ??= now()->startOfMonth();
        $to ??= now()->endOfMonth();

        $sales = Sale::query()
            ->where('business_id', $businessId)
            ->whereBetween('created_at', [$from, $to]);

        $revenue = (float) (clone $sales)->sum('final_amount');
        $salesCount = (clone $sales)->count();

        $appointments = Appointment::query()
            ->where('business_id', $businessId)
            ->whereBetween('start_time', [$from, $to])
            ->count();

        return [
            'period' => $this->periodPayload($from, $to),
            'total_revenue' => round($revenue, 2),
            'appointments' => $appointments,
            'new_patients' => $this->newPatientsCount($businessId, $from, $to),
            'average_ticket' => $salesCount > 0 ? round($revenue / $salesCount, 2) : 0.0,
        ];
    }

    /**
     * KPIs financeiros para a FinancialPage.
     *
     * Cobre apenas o que tem fonte de dados confiável: receita (vendas não
     * canceladas), ticket médio, crescimento vs. período anterior de mesma
     * duração, valor pendente (vendas com status `pending`) e receita
     * recorrente (assinaturas MercadoPago ativas). Receita nova, conversão e
     * margem de lucro dependem de dados de origem/custo e ficam como próximos
     * passos.
     *
     * @return array<string,mixed>
     */
    public function financialMetrics(int $businessId, ?Carbon $from = null, ?Carbon $to = null): array
    {
        $from ??= now()->startOfMonth();
        $to ??= now()->endOfMonth();

        $cancelled = $this->lookupIds('sale_status', ['cancelled']);

        $sales = Sale::query()
            ->where('business_id', $businessId)
            ->whereBetween('created_at', [$from, $to])
            ->whereNotIn('status_lookup_id', $cancelled);

        $revenue = (float) (clone $sales)->sum('final_amount');
        $salesCount = (clone $sales)->count();

        $length = (int) $from->diffInSeconds($to);
        $prevTo = (clone $from)->subSecond();
        $prevFrom = (clone $prevTo)->subSeconds($length);
        $prevRevenue = (float) Sale::query()
            ->where('business_id', $businessId)
            ->whereBetween('created_at', [$prevFrom, $prevTo])
            ->whereNotIn('status_lookup_id', $cancelled)
            ->sum('final_amount');

        $pendingValue = (float) Sale::query()
            ->where('business_id', $businessId)
            ->whereBetween('created_at', [$from, $to])
            ->whereIn('status_lookup_id', $this->lookupIds('sale_status', ['pending']))
            ->sum('final_amount');

        $recurringRevenue = (float) MercadoPagoSubscription::query()
            ->where('business_id', $businessId)
            ->where('status', 'authorized')
            ->sum('amount');

        return [
            'period' => $this->periodPayload($from, $to),
            'total_revenue' => round($revenue, 2),
            'recurring_revenue' => round($recurringRevenue, 2),
            'average_ticket' => $salesCount > 0 ? round($revenue / $salesCount, 2) : 0.0,
            'growth' => $prevRevenue > 0 ? round(($revenue - $prevRevenue) / $prevRevenue * 100, 1) : 0.0,
            'pending_value' => round($pendingValue, 2),
        ];
    }

    /**
     * KPIs de experiência para a ExperiencePage.
     *
     * NPS, recomendações, avaliação média e reclamações vêm de `patient_feedbacks`;
     * taxa de retorno e novos pacientes derivam da agenda. Tempo de resposta
     * (inbox) e fidelidade ficam como próximos passos por falta de fonte clara.
     *
     * @return array<string,mixed>
     */
    public function experienceMetrics(int $businessId, ?Carbon $from = null, ?Carbon $to = null): array
    {
        $from ??= now()->startOfMonth();
        $to ??= now()->endOfMonth();

        $feedback = PatientFeedback::query()
            ->where('business_id', $businessId)
            ->whereBetween('created_at', [$from, $to]);

        $npsRows = (clone $feedback)->whereNotNull('nps_score');
        $npsTotal = (clone $npsRows)->count();
        $promoters = (clone $npsRows)->where('nps_score', '>=', 9)->count();
        $detractors = (clone $npsRows)->where('nps_score', '<=', 6)->count();

        $patientsInPeriod = Appointment::query()
            ->where('business_id', $businessId)
            ->whereBetween('start_time', [$from, $to])
            ->distinct()
            ->count('user_patient_id');
        $newPatients = $this->newPatientsCount($businessId, $from, $to);

        return [
            'period' => $this->periodPayload($from, $to),
            'nps_score' => $npsTotal > 0 ? round(($promoters - $detractors) / $npsTotal * 100, 1) : 0.0,
            'return_rate' => $patientsInPeriod > 0 ? round(($patientsInPeriod - $newPatients) / $patientsInPeriod * 100, 1) : 0.0,
            'average_rating' => round((float) (clone $feedback)->whereNotNull('rating')->avg('rating'), 1),
            'recommendations' => $npsTotal > 0 ? round($promoters / $npsTotal * 100, 1) : 0.0,
            'new_patients' => $newPatients,
            'complaints' => (clone $feedback)->where('is_complaint', true)->count(),
        ];
    }

    /**
     * Pacientes "novos" no período: cujo primeiro agendamento na empresa
     * ocorreu dentro da janela (não tinham agendamento antes de `from`).
     */
    private function newPatientsCount(int $businessId, Carbon $from, Carbon $to): int
    {
        $hadBefore = Appointment::query()
            ->where('business_id', $businessId)
            ->where('start_time', '<', $from)
            ->distinct()
            ->pluck('user_patient_id');

        return Appointment::query()
            ->where('business_id', $businessId)
            ->whereBetween('start_time', [$from, $to])
            ->whereNotIn('user_patient_id', $hadBefore)
            ->distinct()
            ->count('user_patient_id');
    }

    /**
     * Percentual (0–100) de `part` sobre `total`, com 1 casa decimal.
     */
    private function rate(int $part, int $total): float
    {
        return $total > 0 ? round($part / $total * 100, 1) : 0.0;
    }

    /**
     * @return array{from:string,to:string}
     */
    private function periodPayload(Carbon $from, Carbon $to): array
    {
        return [
            'from' => $from->toIso8601String(),
            'to' => $to->toIso8601String(),
        ];
    }

    /**
     * IDs de lookup (type=appointment_status) para os valores informados.
     *
     * @param  array<int,string>  $values
     * @return array<int,int>
     */
    private function statusIds(array $values): array
    {
        return $this->lookupIds('appointment_status', $values);
    }

    /**
     * IDs de lookup do tipo informado para os valores dados.
     * Obs.: a coluna de chave do lookup é `value` (não `slug`).
     *
     * @param  array<int,string>  $values
     * @return array<int,int>
     */
    private function lookupIds(string $type, array $values): array
    {
        return Lookup::query()
            ->where('type', $type)
            ->whereIn('value', $values)
            ->pluck('lookup_id')
            ->all();
    }
}
