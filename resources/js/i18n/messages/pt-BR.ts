export default {
  app: { title: 'ClinicaCare', welcome: 'Bem-vindo!' },
  auth: {
    login: 'Login', register: 'Cadastrar', username: 'Usuário', password: 'Senha',
    registerClinic: 'Cadastrar Minha Clínica', backToLogin: 'Voltar para Login'
  },
  common: {
    user: 'Usuário', cancel: 'Cancelar', save: 'Salvar', sync: 'Sincronizar', update: 'Atualizar',
    generateReport: 'Gerar Relatório', lastSync: 'Última sync', today: 'Hoje', create: 'Cadastrar',
    edit: 'Editar', delete: 'Excluir', submit: 'Enviar', all: 'Todas'
  },
  menu: {
    dashboard: 'Dashboard', general: 'Geral', dashboardV2: 'Dashboard V2', metrics: 'Métricas Operacionais',
    finance: 'Financeiro', reports: 'Relatórios', patientExperience: 'Experiência do Paciente', agenda: 'Agenda',
    orders: 'Comandas', patients: 'Pacientes', settings: 'Configurações', settingsGeneral: 'Geral',
    settingsPackages: 'Pacotes', settingsProcedures: 'Procedimentos', settingsServices: 'Serviços',
    settingsUsers: 'Usuários', settingsApi: 'API Reference', components: 'Componentes', apiDocs: 'API Docs',
    themeBuilder: 'Theme Builder'
  },
  themeBuilder: {
    tabs: { full: 'Tema completo', filtered: 'Por paleta e aparência' }, title: 'Construtor de Temas',
    themeLabel: 'Tema', paletteLabel: 'Paleta de Cores:', appearanceLabel: 'Aparência',
    bg1: 'Fundo 1', bg2: 'Fundo 2', bg3: 'Fundo 3', copyJson: 'Copiar JSON', copied: 'Copiado!',
    globalAppearance: 'Aparência Global'
  },
  avatar: { profile: 'Perfil', settings: 'Configurações', logout: 'Sair' },
  users: {
    title: 'Usuários', subtitle: 'Gerencie o cadastro e histórico dos seus usuários',
    newUser: 'Novo Usuário', searchPlaceholder: 'Buscar usuários por nome, email ou telefone...'
  },
  dashboard: {
    title: 'Dashboard', subtitle: 'Visão geral da sua clínica de estética',
    cards: {
      monthlyRevenue: 'Receita Mensal', appointments: 'Agendamentos', averageTicket: 'Ticket Médio', nps: 'NPS Score',
      confirmed: 'Confirmados', noShow: 'No-Show', conversionRate: 'Taxa de Conversão', newPatients: 'Novos Pacientes'
    },
    lineTitle: 'Receita vs Agendamentos', lineSubtitle: 'Evolução mensal da receita e número de procedimentos',
    donutTitle: 'Procedimentos Mais Realizados (quantidade)', donutSubtitle: 'Distribuição por tipo de procedimento',
    barTitle: 'Agendamentos da Semana', barSubtitle: 'Confirmados vs No-Show por dia'
  },
  dashboardV2: {
    viewType: 'Tipo de Visão', perPatient: 'por paciente', lineTitle: 'Evolução de Receita e Agendamentos',
    lineSubtitle: 'Análise detalhada dos últimos 6 meses', nextBirthdays: 'Próximos aniversariantes',
    nextBirthdaysSubtitle: 'Lista de aniversariantes próximos a acontecer', emptyTitle: 'Não há nada aqui!',
    emptyDesc: 'Nenhum aniversariante neste período', financeBalance: 'Balanço Financeiro',
    financeBalanceSubtitle: 'Resumo do balanço financeiro anual', currentBalance: 'Saldo Atual', income: 'Entrada',
    expenses: 'Saídas', cashflowTitle: 'Fluxo de caixa', cashflowSubtitle: 'Resumo do fluxo do caixa anual',
    donutTitle: 'Procedimentos Mais Realizados', donutSubtitle: 'Análise detalhada por tipo de procedimento',
    lastAppointments: 'Últimos atendimentos', lastAppointmentsSubtitle: 'Acompanhe status e valores de cada atendimento',
    viewFull: 'Visão Completa', viewCompact: 'Visão Compacta'
  },
  agenda: {
    title: 'Agenda', subtitle: 'Gerencie agendamentos e horários disponíveis', newAppointment: '+ Novo Agendamento',
    calendar: 'Calendário', dayOccupancy: 'Lotação do dia', status: 'Status', viewDay: 'Visualização do Dia',
    viewWeek: 'Visualização da Semana', viewList: 'Lista de Agendamentos', summary: 'Resumo', professional: 'Profissional',
    searchProfessionals: 'Buscar profissionais...', category: 'Categoria', procedure: 'Procedimento',
    searchProcedures: 'Buscar procedimentos...', period: 'Período', thisWeek: 'Esta Semana', thisMonth: 'Este Mês',
    todayPill: 'de hoje', statusPending: 'Pendente', statusConfirmed: 'Confirmado', statusRescheduled: 'Reagendado',
    statusDone: 'Concluído', statusCanceled: 'Cancelado', statusNoShow: 'No-Show'
  },
  recentAppointmentsCount: '{count} agendamentos',
  finance: {
    title: 'Métricas Financeiras', subtitle: 'Acompanhe o desempenho financeiro da sua clínica',
    cards: {
      totalRevenue: 'Faturamento Total', recurringRevenue: 'Receita Recorrente', averageTicket: 'Ticket Médio', growth: 'Crescimento',
      newRevenue: 'Receita Nova', conversion: 'Conversão', pendingValue: 'Valor Pendente', profitMargin: 'Margem de Lucro'
    },
    areaTitle: 'Receita Recorrente vs Nova', areaSubtitle: 'Evolução mensal por tipo',
    donutTitle: 'Métodos de Pagamento', donutSubtitle: 'Distribuição por forma de pagamento',
    barTitle: 'Receita por Procedimento', barSubtitle: 'Faturamento e número de sessões por tipo',
    recentTransactions: 'Transações Recentes', recentSubtitle: 'Últimas movimentações', seeAll: 'Ver Todas', patient: 'Paciente'
  },
  reports: {
    title: 'Relatórios', subtitle: 'Análises detalhadas e insights do seu negócio',
    cards: { totalRevenue: 'Receita Total', appointments: 'Agendamentos', newPatients: 'Novos Pacientes', averageTicket: 'Ticket Médio' },
    areaTitle: 'Evolução da Receita', areaSubtitle: 'Receita mensal',
    donutTitle: 'Distribuição de Procedimentos (Quantidade)', donutSubtitle: 'Participação por tipo',
    topProcedures: 'Top Procedimentos', topProceduresSubtitle: 'Procedimentos mais realizados',
    barTitle: 'Performance Mensal', barSubtitle: 'Quantidade por mês', exportPdf: 'Exportar PDF'
  },
  procedures: {
    modeladora360: 'Modeladora 360', limpezaPele: 'Limpeza de Pele', massagemRelaxante: 'Massagem Relaxante',
    drenagemLinfatica: 'Drenagem Linfática', consultaPreventiva: 'Consulta Preventiva', consultaPreventivaPele: 'Consulta Preventiva de Pele'
  },
  services: {
    title: 'Serviços', subtitle: 'Gerencie os serviços disponíveis', newService: 'Novo Serviço', status: 'Status',
    searchPlaceholder: 'Buscar serviços por nome, código ou descrição...'
  },
  settings: {
    title: 'Configurações', subtitle: 'Gerencie as configurações da sua clínica', saveChanges: 'Salvar Alterações',
    tabs: { general: 'Geral', company: 'Empresa', notifications: 'Notificações', proceduresCategory: 'Categoria de Procedimentos', apiKeys: 'API Keys', anamnesis: 'Anamnesis' },
    brandIdentity: 'Identidade da Clínica', corporateName: 'Razão Social', brandColors: 'Cores da Marca', brandImages: 'Imagens da Marca',
    image: { logo: 'Logotipo', loginBackground: 'Fundo da Tela de Login' },
    color: {
      brand: 'Cor de Marca', primary: 'Cor Primária', secondary: 'Cor Secundária', highlight: 'Cor para Destaque',
      textGeneral: 'Cor Geral para Textos', textSoft: 'Cor Suave para Textos'
    },
    clinicInfo: 'Informações da Clínica', unitName: 'Nome da Unidade', contactEmail: 'E-mail de Contato', phone: 'Telefone', timezone: 'Fuso Horário', address: 'Endereço Completo', openingHours: 'Horário de Funcionamento', repeatHours: 'Repetir horários',
    days: { segunda: 'segunda', terça: 'terça', quarta: 'quarta', quinta: 'quinta', sexta: 'sexta', sabado: 'sábado', domingo: 'domingo' },
    open: 'Abertura', close: 'Fechamento', closed: 'Fechado', notificationPrefs: 'Preferências de Notificação',
    alertEmail: 'Alertas por E-mail', alertEmailDesc: 'Receba notificações importantes por e-mail',
    alertMessage: 'Alertas por Mensagem', alertMessageDesc: 'Receba notificações urgentes pelo WhatsApp',
    alertReminders: 'Lembretes de Agendamento', alertRemindersDesc: 'Envie lembretes automáticos para pacientes',
    alertMarketing: 'E-mails de Marketing', alertMarketingDesc: 'Receba dicas e novidades sobre estética'
  },
  theme: {
    buttons: {
      standardAppearance: 'Aparência de botões padronizados por função', standardSubtitle: 'Estilos padrões para botões com funcionalidades específicas',
      primary: 'Primário', secondary: 'Secundário', confirm: 'Confirmar', info: 'Informação', warning: 'Aviso',
      specialTitle: 'Botões com funcionalidades especiais', specialSubtitle: 'Botões que permitem seleções e opções diversas',
      singleSelect: 'Seleção Única', multiSelect: 'Seleção Múltipla'
    },
    types: { consultation: 'Consulta', procedure: 'Procedimento' },
    categories: { promotions: 'Promoções', news: 'Novidades', aesthetic: 'Estéticos', surgery: 'Cirúrgicos', derm: 'Dermatológicos' },
    gradient: {
      background: 'Fundo Gradiente:', addPointTitle: 'Adicionar novo ponto?', addPointContent: 'Deseja adicionar um ponto em {percent}%?',
      add: 'Adicionar', deletePointTitle: 'Excluir ponto?', deletePointContent: 'Deseja excluir o ponto em {percent}%?'
    }
  },
  metrics: {
    title: 'Métricas Operacionais', subtitle: 'Acompanhe o desempenho operacional da sua clínica',
    cards: {
      totalAppointments: 'Agendamentos Totais', confirmationRate: 'Taxa de Confirmação', noShowRate: 'Taxa de No-Show', reschedules: 'Reagendamentos', cancellations: 'Cancelamentos',
      newPatients: 'Novos Pacientes', occupancyRate: 'Taxa de Ocupação', avgTimePerConsult: 'Tempo Médio/Consulta'
    },
    deltaSuffix: 'p.p. vs semana anterior', areaTitle: 'Evolução Semanal', areaSubtitle: 'Acompanhamento de agendamentos por semana',
    barTitle: 'Distribuição por Horário', barSubtitle: 'Agendamentos por horário do dia', recentAppointments: 'Agendamentos Recentes'
  },
  pagination: { page: 'Página', of: 'de', itemsPerPage: 'Itens por página:' },
  components: {
    form: {
      validation: 'Validação', validationSubtitle: 'Form, regras e estados', name: 'Nome', yourName: 'Seu nome', email: 'Email', emailPlaceholder: 'email@exemplo.com', age: 'Idade',
      errorName: 'Informe o nome', errorEmail: 'Email inválido', errorAge: 'Idade inválida'
    },
    collapse: {
      title: 'Playground Collapse', subtitle: 'Configure e visualize', accordion: 'accordion', bordered: 'bordered', panelsPlaceholder: 'painéis', expandIcon: 'expandIcon custom',
      active: 'Ativos', openAll: 'Abrir todos', closeAll: 'Fechar todos', open23: 'Abrir 2 e 3', panel: 'Painel', content: 'Conteúdo'
    }
  },
  appearance: { light: 'Claro', dark: 'Escuro', highContrast: 'Alto Contraste', christmas: 'Natal', newYear: 'Ano Novo' }
}
