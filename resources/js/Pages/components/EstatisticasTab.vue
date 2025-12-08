<template>
  <div class="space-y-6">
  
    <SessionHeader title="Cards de Estatisticas" subtitle="Variações e tipos de cards de estatisticas reutilizaveis do sistema" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3">


      <Card title="Card de Estatística" subtitle="Aparência soft">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="Relatório" subtitle="Vendas do mês" appearance="soft" variant="blue" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Agendamentos" subtitle="Semana atual" appearance="soft" variant="green" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Conversão" subtitle="Últimos 30 dias" appearance="soft" variant="violet" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Alertas" subtitle="Pendências" appearance="soft" variant="amber" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
        </div>
      </Card>

      <Card title="Card de Estatística" subtitle="Aparência solid">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="Relatório" subtitle="Vendas do mês" appearance="solid" variant="blue" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Agendamentos" subtitle="Semana atual" appearance="solid" variant="green" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Conversão" subtitle="Últimos 30 dias" appearance="solid" variant="violet" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Alertas" subtitle="Pendências" appearance="solid" variant="amber" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
        </div>
      </Card>

      <Card title="Card de Estatística" subtitle="Aparência outline">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="Relatório" subtitle="Vendas do mês" appearance="outline" variant="blue" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Agendamentos" subtitle="Semana atual" appearance="outline" variant="green" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Conversão" subtitle="Últimos 30 dias" appearance="outline" variant="violet" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Alertas" subtitle="Pendências" appearance="outline" variant="amber" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
        </div>
      </Card>

      <Card title="Card de Estatística" subtitle="Aparência outline">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="Relatório" subtitle="Vendas do mês" appearance="ghost" variant="blue" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Agendamentos" subtitle="Semana atual" appearance="ghost" variant="green" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Conversão" subtitle="Últimos 30 dias" appearance="ghost" variant="violet" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
          <Card title="Alertas" subtitle="Pendências" appearance="ghost" variant="amber" actions headerIcon="CircleDollarSign">
            <div>Conteúdo do card</div>
          </Card>
        </div>
      </Card>

      <Card title="StatCards">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard title="Receita Mensal" :value="530" format="currency" headerIcon="CircleDollarSign" variant="sky" variantStyle="soft" />
          <StatCard title="Agendamentos" :value="125" format="number" headerIcon="Calendar" variant="green" variantStyle="soft" />
          <StatCard title="Ticket Médio" :value="265" format="currency" headerIcon="TrendingUp" variant="violet" variantStyle="soft" />
          <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="'pontos'" headerIcon="HeartHandshake" variant="green" variantStyle="soft" />
        </div>
      </Card>

      <Card title="Exemplo de Cards para Estatisticas" subtitle="Aparência soft com diferentes tipos de informações">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard title="Receita Mensal" :value="530" format="currency" :fractionDigits="0" :delta="0.0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
          <StatCard title="Agendamentos" :value="125" format="number" :delta="0.0" icon="Calendar" variant="green" variantStyle="soft" />
          <StatCard title="Ticket Médio" :value="265" format="currency" :fractionDigits="0" :delta="0.0" icon="TrendingUp" variant="violet" variantStyle="soft" />
          <StatCard title="NPS Score" :value="4.9" format="number" :fractionDigits="1" :delta="4.9" :deltaSuffix="pontos" icon="HeartHandshake" variant="green" variantStyle="soft" />
          <StatCard title="Confirmados" :value="53" format="number" :delta="0.0" icon="CheckCircle" variant="green" variantStyle="soft" />
          <StatCard title="No-Show" :value="10" format="number" :delta="0.0" invert icon="XOctagon" variant="amber" variantStyle="soft" />
          <StatCard title="Taxa de Conversão" :value="2.4" format="percent" :fractionDigits="1" :delta="0.0" :deltaSuffix="pontos" icon="TrendingUp" variant="violet" variantStyle="soft" />
          <StatCard title="Novos Pacientes" :value="49" format="number" :delta="0.0" icon="UserPlus" variant="sky" variantStyle="soft" />
        </div>
      </Card>

    </div>


  </div>

</template>

<script setup>
import Card from '@components/ui/Card.vue'
import StatCard from '@components/ui/StatCard.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
</script>
