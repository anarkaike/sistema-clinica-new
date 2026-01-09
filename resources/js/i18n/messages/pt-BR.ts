export default {
  validation: {
    required: 'Campo obrigatório',
    required_fields: 'Preencha os campos obrigatórios',
    invalid: 'Valor inválido',
    requiredField: '{field} é obrigatório',
    invalidType: 'Tipo inválido',
    invalidString: 'Texto inválido',
    invalidNumber: 'Número inválido',
    email: 'E-mail inválido',
    url: 'URL inválida',
    minChars: 'Mínimo de {count} caracteres',
    maxChars: 'Máximo de {count} caracteres',
    minItems: 'Selecione pelo menos {count} itens',
    maxItems: 'Selecione no máximo {count} itens',
    tooSmall: 'Valor muito pequeno',
    tooBig: 'Valor muito grande'
  },
  pagination: {
    page: 'Página',
    of: 'de',
    itemsPerPage: 'Itens por página'
  },
  Components: {
    CardAppearanceMatrix: {
      text: {
        conteudo_de_exemplo: 'Conteúdo de exemplo'
      }
    }
  },
  stat: {
    vsPrevMonth: 'vs mês anterior',
    noChange: 'Sem variação',
    improved: 'Melhorou em relação ao período anterior',
    worsened: 'Piorou em relação ao período anterior'
  },
  roles: {
    title: 'Perfis',
    subtitle: 'Gerencie perfis e permissões',
    createTitle: 'Criar Perfil',
    createSubtitle: 'Cadastrar um novo perfil',
    editTitle: 'Editar Perfil',
    editSubtitle: 'Atualizar perfil',
    roleName: 'Nome do Perfil',
    slug: 'Slug',
    description: 'Descrição',
    placeholders: {
      roleName: 'Admin',
      slug: 'admin',
      description: 'Descrição do perfil'
    }
  },
  sales: {
    title: 'Vendas',
    subtitle: 'Gerencie vendas e recibos',
    createTitle: 'Registrar Venda',
    createSubtitle: 'Cadastrar uma nova venda',
    editTitle: 'Editar Venda',
    editSubtitle: 'Atualizar dados da venda',
    fields: {
      total: 'Total',
      discount: 'Desconto',
      final: 'Valor Final',
      status: 'Status',
      notes: 'Observações'
    }
  },
  entities: {
    business: {
      name: {
        label: 'Empresa',
        placeholder: 'Clinica Care Ltda.'
      }
    },
    marketVertical: {
      label: 'Mercado',
      placeholder: 'Selecione o mercado'
    },
    service: {
      name: "Procedimento",
      title: "Procedimentos",
      subtitle: "Procedimentos",
      titlePage: "Procedimentos",
      subtitlePage: "Procedimentos"
    },
    user: {
      name: {
        label: 'Nome',
        placeholder: 'Tomares Fernanes'
      },
      email: {
        label: 'E-mail',
        placeholder: 'E-mail Profissional',
      },
      password: {
        label: 'Senha',
        placeholder: '••••••',
      },
      passwordChange: {
        placeholder: 'Deixe em branco para não alterar'
      },
      passwordConfirmation: {
        label: 'Repetir Senha',
        placeholder: '••••••',
      },
      phone: {
        label: 'Telefone',
        placeholder: '(00) 00000-0000'
      },
      fullName: {
        label: 'Nome Completo',
        placeholder: 'Nome completo do usuário'
      },
      cpf: {
        label: 'CPF',
        placeholder: '000.000.000-00'
      },
      birthDate: {
        label: 'Data de Nascimento'
      },
      avatar: {
        label: 'Foto de Perfil'
      },
      status: {
        label: 'Status'
      },
      roles: {
        createTitle: 'Criar Perfil',
        createSubtitle: 'Cadastrar um novo perfil',
        editTitle: 'Editar Perfil',
        editSubtitle: 'Atualizar perfil',
        roleName: 'Nome do Perfil',
        slug: 'Slug',
        description: 'Descrição',
        placeholders: {
          roleName: 'Admin',
          slug: 'admin',
          description: 'Descrição do perfil'
        }
      },
      role: {
        label: 'Perfil',
        placeholder: 'Selecione o perfil'
      }
    }
  },
  auth: {
    login: 'Entrar',
    registerBusiness: 'Registrar',
    backToLogin: 'Voltar ao login',
    register: 'Cadastre-se',
    forgotPassword: 'Esqueci minha senha',
    resetPassword: 'Redefinir senha',
    registerSuccess: 'Registrado com sucesso!',
    sendResetLink: 'Enviar link de reset de senha',
    loginFailed: 'Falha no login. Verifique suas credenciais.',
    creatingSession: 'Criando sessão...'
  },
  app: { title: 'ClinicaCare', welcome: 'Bem-vindo!', footer: 'ClinicaCare 2023' },
  menu: {
    dashboard: 'Dashboard',
    general: 'Geral',
    dashboardV2: 'Dashboard V2',
    metrics: 'Métricas Operacionais',
    finance: 'Financeiro',
    reports: 'Relatórios',
    patientExperience: 'Experiência do Paciente',
    agenda: 'Agenda',
    orders: 'Comandas',
    patients: 'Pacientes',
    docs: 'Documentos',
    settings: 'Configurações',
    settingsGeneral: 'Geral',
    settingsPackages: 'Pacotes',
    settingsProcedures: 'Procedimentos',
    servicePackages: 'Pacotes de Serviços',
    settingsServices: 'Serviços',
    settingsUsers: 'Usuários',
    settingsApi: 'Referência da API',
    components: 'Componentes',
    apiDocs: 'Docs da API',
    themeBuilder: 'Construtor de Tema',
    sales: 'Vendas',
    transactions: 'Transações',
    roles: 'Perfis'
  },
  time: { selectTime: 'Selecionar horário', rangeLabel: 'Intervalo de Horário' },
  date: { selectLabel: 'Selecionar data' },
  filters: { title: 'Filtros', clearAll: 'Limpar filtros', clear: 'Limpar', searchPlaceholder: 'Buscar...', noneActive: 'Nenhum filtro ativo', selectCategoryHint: 'Selecione uma categoria ao lado para começar', summary: 'Resumo', period: 'Período', dermatology: 'Dermatologia', aesthetic: 'Estética', select: 'Selecionar' },
  profile: {
    title: 'Perfil',
    subtitle: 'Ajuste preferências e segurança da sua conta',
    labels: { notAvailable: 'Não disponível' },
    overview: {
      title: 'Visão geral da conta',
      lastAccess: 'Último acesso',
      memberSince: 'Membro desde',
      currentPlan: 'Plano atual',
      currentBusiness: 'Empresa',
      roleFallback: 'Colaborador',
      trialPlan: 'Período de teste'
    },
    session: {
      title: 'Dados da sessão',
      subtitleEmpty: 'Nenhum tenant selecionado',
      refresh: 'Atualizar contexto',
      forceRefresh: 'Forçar sincronização',
      business: 'Empresa',
      unit: 'Unidade',
      permissions: 'Permissões',
      statusLabel: 'Status: {status}',
      lastSync: 'Última sincronização: {date}',
      neverSynced: 'Nunca sincronizado',
      unknownBusiness: 'Empresa sem nome'
    },
    security: {
      title: 'Segurança e acesso',
      lastPasswordChange: 'Última troca de senha',
      activeSessions: 'Sessões ativas',
      activeSessionsDescription: 'Sessões na web e integrações',
      changePassword: 'Alterar senha',
      revokeSessions: 'Revogar sessões'
    },
    preferences: {
      title: 'Preferências pessoais',
      subtitle: 'Idioma, densidade e tema',
      appearanceLabel: 'Modo de aparência',
      appearance: {
        options: {
          system: 'Seguir sistema',
          light: 'Claro',
          dark: 'Escuro'
        }
      },
      densityLabel: 'Densidade do layout',
      density: {
        compact: 'Compacto (listas e tabelas enxutas)',
        cozy: 'Confortável (espaçamento padrão)'
      },
      toggleDensity: 'Alternar densidade',
      localeLabel: 'Idioma da interface',
      localeHint: 'Aplica ao produto completo'
    },
    notifications: {
      title: 'Notificações',
      subtitle: 'Controle alertas por e-mail e push',
      items: {
        security: 'Alertas de segurança',
        securityDesc: 'Tentativas de login, senha e mudanças de MFA.',
        product: 'Novidades do produto',
        productDesc: 'Atualizações de roadmap e versões.',
        reminders: 'Lembretes operacionais',
        remindersDesc: 'Avisos diários sobre agendas e pacientes.',
        marketing: 'Dicas de marketing',
        marketingDesc: 'Playbooks de crescimento e faturamento.'
      }
    },
    integrations: {
      title: 'Integrações e tokens',
      subtitle: 'Gerencie tokens pessoais e chaves',
      graphqlDesc: 'Token para uso pessoal no GraphQL Playground.',
      webhookDesc: 'Assinatura usada para validar webhooks.',
      copyToken: 'Copiar token',
      emptyState: 'Gere um token para integrar automações ou BI externo.'
    }
  },
  avatar: { profile: 'Perfil', settings: 'Configurações', logout: 'Sair' },
  appearance: { light: 'Claro', dark: 'Escuro' },
  settings: {
    tabs: {
      proceduresCategory: 'Categorias de Procedimentos'
    },
    proceduresCategory: {
      create_button: 'Cadastrar novo',
      create_title: 'Nova categoria de procedimento',
      create_subtitle: 'Organize seus procedimentos por categoria',
      edit_title: 'Editar categoria de procedimento',
      edit_subtitle: 'Atualize as informações da categoria'
    }
  },
  period: {
    today: 'Hoje',
    yesterday: 'Ontem',
    beforeYesterday: 'Antes de Ontem',
    dayBeforeYesterday: 'Antes de Ontem',
    oneDay: '1 dia',
    last3Days: 'Últimos 3 dias',
    threeDays: '3 dias',
    last5Days: 'Últimos 5 dias',
    fiveDays: '5 dias',
    last7Days: 'Últimos 7 dias',
    sevenDays: '7 dias',
    thisWeek: 'Esta Semana',
    lastWeek: 'Semana Passada',
    twoWeeksAgo: 'Semana Retrasada',
    monSun: 'Seg à Dom',
    last15Days: 'Últimos 15 dias',
    fifteenDays: '15 dias',
    last30Days: 'Últimos 30 dias',
    thirtyDays: '30 dias',
    last60Days: 'Últimos 60 dias',
    sixtyDays: '60 dias',
    last90Days: 'Últimos 90 dias',
    ninetyDays: '90 dias',
    thisMonth: 'Este Mês',
    lastMonth: 'Mês Passado',
    twoMonthsAgo: 'Mês Retrasado',
    firstLast: '1º ao último dia',
    thisYear: 'Este Ano',
    janDec: 'Jan a Dez',
    select: 'Selecionar período',
    startDate: 'Data inicial',
    endDate: 'Data final',
    // Traduções para o PeriodPickerButton
    periodPicker: {
      today: 'Hoje',
      yesterday: 'Ontem',
      last7Days: 'Últimos 7 dias',
      last30Days: 'Últimos 30 dias',
      thisWeek: 'Esta semana',
      lastWeek: 'Semana passada',
      thisMonth: 'Este mês',
      lastMonth: 'Mês passado',
      thisYear: 'Este ano',
      lastYear: 'Ano passado',
      customRange: 'Período personalizado',
      days: 'dias',
      day: 'dia',
      week: 'semana',
      month: 'mês',
      year: 'ano',
      selectDate: 'Selecione a data',
      startDate: 'Data inicial',
      endDate: 'Data final',
      apply: 'Aplicar',
      cancel: 'Cancelar',
      from: 'De',
      to: 'Até',
      range: 'Intervalo',
      custom: 'Personalizado',
      now: 'Agora',
      selectTime: 'Selecionar hora',
      timeSelect: 'Selecionar hora',
      dateSelect: 'Selecionar data',
      weekNumber: 'Semana {0}',
      clear: 'Limpar',
      ok: 'OK',
      monthSelect: 'Escolha um mês',
      yearSelect: 'Escolha um ano',
      decadeSelect: 'Escolha uma década',
      yearFormat: 'YYYY',
      monthFormat: 'MMMM',
      dateFormat: 'D/M/YYYY',
      dayFormat: 'D',
      dateTimeFormat: 'D/M/YYYY HH:mm:ss',
      monthBeforeYear: true,
      previousMonth: 'Mês anterior (PageUp)',
      nextMonth: 'Próximo mês (PageDown)',
      previousYear: 'Ano anterior (Control + esquerda)',
      nextYear: 'Próximo ano (Control + direita)',
      previousDecade: 'Década anterior',
      nextDecade: 'Próxima década',
      previousCentury: 'Século anterior',
      nextCentury: 'Próximo século',
      shortWeekDays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
      shortMonths: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      placeholder: 'Selecione a data',
      rangePlaceholder: ['Data inicial', 'Data final'],
      todayButton: 'Hoje',
      nowButton: 'Agora',
      okButton: 'OK',
      timePicker: {
        placeholder: 'Selecionar hora',
        rangePlaceholder: ['Hora inicial', 'Hora final'],
        now: 'Agora',
        ok: 'OK',
        timeSelect: 'Selecionar hora',
        timeFormat: 'HH:mm',
        hour: 'Hora',
        minute: 'Minuto',
        second: 'Segundo',
        am: 'AM',
        pm: 'PM'
      }
    }
  },
  report: { label: 'Relatório' },
  navigation: {
    required: 'Campo obrigatório',
    required_fields: 'Preencha os campos obrigatórios',
    invalid: 'Valor inválido',
    requiredField: '{field} é obrigatório',
    invalidType: 'Tipo inválido',
    invalidString: 'Texto inválido',
    invalidNumber: 'Número inválido',
    email: 'E-mail inválido',
    url: 'URL inválida',
    minChars: 'Mínimo de {count} caracteres',
    maxChars: 'Máximo de {count} caracteres',
    minItems: 'Selecione pelo menos {count} itens',
    maxItems: 'Selecione no máximo {count} itens',
    tooSmall: 'Valor muito pequeno',
    tooBig: 'Valor muito grande'
  },

  menu: {
    dashboard: 'Dashboard',
    general: 'Geral',
    dashboardV2: 'Dashboard V2',
    metrics: 'Métricas Operacionais',
    finance: 'Financeiro',
    reports: 'Relatórios',
    patientExperience: 'Experiência do Paciente',
    agenda: 'Agenda',
    orders: 'Comandas',
    patients: 'Pacientes',
    docs: 'Documentos',
    settings: 'Configurações',
    settingsGeneral: 'Geral',
    settingsPackages: 'Pacotes',
    settingsProcedures: 'Procedimentos',
    servicePackages: 'Pacotes de Procedimentos',
    settingsServices: 'Serviços',
    settingsUsers: 'Usuários',
    settingsApi: 'API Reference',
    components: 'Componentes',
    apiDocs: 'API Docs',
    themeBuilder: 'Theme Builder',
    sales: {
      createTitle: 'Registrar Venda',
      createSubtitle: 'Cadastrar uma nova venda',
      editTitle: 'Editar Venda',
      editSubtitle: 'Atualizar dados da venda',
      fields: {
        total: 'Total',
        discount: 'Desconto',
        final: 'Valor Final',
        status: 'Status',
        notes: 'Observações'
      },
      label: 'Vendas'
    },
    transactions: 'Transações',
    roles: 'Perfis'
  },
  profile: {
    title: 'Perfil',
    subtitle: 'Ajuste preferências e segurança da sua conta',
    labels: { notAvailable: 'Não disponível' },
    overview: {
      title: 'Visão geral da conta',
      lastAccess: 'Último acesso',
      memberSince: 'Membro desde',
      currentPlan: 'Plano atual',
      currentBusiness: 'Empresa',
      roleFallback: 'Colaborador',
      trialPlan: 'Período de teste'
    },
    session: {
      title: 'Dados da sessão',
      subtitleEmpty: 'Nenhum tenant selecionado',
      refresh: 'Atualizar contexto',
      forceRefresh: 'Forçar sincronização',
      business: 'Empresa',
      unit: 'Unidade',
      permissions: 'Permissões',
      statusLabel: 'Status: {status}',
      lastSync: 'Última sincronização: {date}',
      neverSynced: 'Nunca sincronizado',
      unknownBusiness: 'Empresa sem nome'
    },
    security: {
      title: 'Segurança e acesso',
      lastPasswordChange: 'Última troca de senha',
      activeSessions: 'Sessões ativas',
      activeSessionsDescription: 'Sessões web e integrações',
      changePassword: 'Alterar senha',
      revokeSessions: 'Revogar sessões'
    },
    preferences: {
      title: 'Preferências pessoais',
      subtitle: 'Idioma, densidade e tema',
      appearanceLabel: 'Modo de aparência',
      appearance: {
        options: {
          system: 'Seguir sistema',
          light: 'Claro',
          dark: 'Escuro'
        }
      },
      densityLabel: 'Densidade do layout',
      density: {
        compact: 'Compacta (listas e tabelas mais justas)',
        cozy: 'Confortável (espaçamento padrão)'
      },
      toggleDensity: 'Alternar densidade',
      localeLabel: 'Idioma da interface',
      localeHint: 'Vale para todo o produto'
    },
    notifications: {
      title: 'Notificações',
      subtitle: 'Controle alertas por e-mail e push',
      items: {
        security: 'Alertas de segurança',
        securityDesc: 'Tentativas de login, senha e alterações de MFA.',
        product: 'Novidades do produto',
        productDesc: 'Atualizações de roadmap e lançamentos.',
        reminders: 'Lembretes operacionais',
        remindersDesc: 'Avisos diários sobre agendas e pacientes.',
        marketing: 'Dicas de marketing',
        marketingDesc: 'Playbooks de crescimento e faturamento.'
      }
    },
    integrations: {
      title: 'Integrações e tokens',
      subtitle: 'Gerencie tokens pessoais e chaves',
      graphqlDesc: 'Token para uso pessoal no GraphQL Playground.',
      webhookDesc: 'Assinatura usada para validar webhooks.',
      copyToken: 'Copiar token',
      emptyState: 'Gere um token para integrar automações ou BI externo.'
    }
  },
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Visão geral da sua clínica estética',
    cards: {
      monthlyRevenue: 'Faturamento mensal',
      appointments: 'Atendimentos',
      averageTicket: 'Ticket médio',
      nps: 'NPS',
      confirmed: 'Confirmados',
      noShow: 'No-show',
      conversionRate: 'Taxa de conversão',
      newPatients: 'Novos pacientes',
      pending: 'Pendentes',
      cancelled: 'Cancelados',
      rescheduled: 'Reagendados'
    },
    tabs: {
      title: 'Playground de Abas',
      subtitle: 'Configure variações de navegação',
      centered: 'centralizada',
      animated: 'animada',
      count: 'Quantidade',
      disableTab2: 'Desabilitar aba 2',
      tab: 'Aba',
      content: 'Conteúdo',
      presetDashboard: 'Dashboard',
      presetCardVertical: 'Card vertical',
      presetMany: 'Muitas abas',
      presetCentered: 'Linha centralizada'
    },
    tags: {
      title: 'Playground de Tags & Badges',
      subtitle: 'Personalize exemplos visuais',
      tagText: 'Texto da tag',
      closable: 'fechável',
      dot: 'ponto',
      count: 'contagem',
      overflowCount: 'limite extra',
      previewTag: 'Tag de exemplo',
      previewBadge: 'Badge de exemplo',
      badgeTarget: 'Alvo do badge',
      status: 'Status',
      presetSuccess: 'Sucesso',
      presetWarningDot: 'Aviso com ponto',
      presetCounter: 'Contador 120/99'
    },
    lineTitle: 'Receita vs Agendamentos',
    lineSubtitle: 'Evolução mensal de receita e procedimentos',
    donutTitle: 'Procedimentos mais realizados (quantidade)',
    donutSubtitle: 'Distribuição por tipo de procedimento',
    barTitle: 'Agendamentos da semana',
    barSubtitle: 'Confirmados vs No-show por dia',
    points: 'pts',
    upTo: 'até',
    forecast: 'projeção',
    mobile: { normal: 'Normal', compact: 'Compacto' }
  },
  dashboardV2: {
    viewType: 'Tipo de visualização',
    perPatient: 'por paciente',
    lineTitle: 'Evolução de Receita e Agendamentos',
    lineSubtitle: 'Detalhe dos últimos 6 meses',
    nextBirthdays: 'Próximos aniversários',
    nextBirthdaysSubtitle: 'Lista de aniversariantes em breve',
    emptyTitle: 'Nada por aqui!',
    emptyDesc: 'Nenhum aniversário neste período',
    financeBalance: 'Balanço financeiro',
    financeBalanceSubtitle: 'Resumo anual de entradas e saídas',
    currentBalance: 'Saldo atual',
    income: 'Receitas',
    expenses: 'Despesas',
    balance: 'Saldo',
    cashflowTitle: 'Fluxo de caixa',
    cashflowSubtitle: 'Resumo anual de fluxo',
    donutTitle: 'Procedimentos mais realizados',
    donutSubtitle: 'Análise detalhada por tipo',
    lastAppointments: 'Últimos atendimentos',
    lastAppointmentsSubtitle: 'Status e valores dos atendimentos',
    unknown: 'Indefinido',
    viewFull: 'Ver completo',
    viewCompact: 'Ver compacto'
  },
  patients: {
    title: 'Pacientes',
    subtitle: 'Gerencie o cadastro e histórico dos seus pacientes',
    createTitle: 'Novo Paciente',
    createSubtitle: 'Cadastrar um novo paciente',
    editTitle: 'Editar Paciente',
    editSubtitle: 'Atualizar dados do paciente',
    searchPlaceholder: 'Buscar pacientes por nome, email, telefone...',
    tabs: { list: 'Lista de Pacientes', recentProcedures: 'Procedimentos Recentes' },
    metrics: { totalPatients: 'Total de Pacientes', activePatients: 'Pacientes Ativos', totalSpend: 'Gasto Total', averageSpend: 'Gasto Médio' },
    filters: { origin: 'Origem' },
    fields: {
      userId: 'Usuário',
      email: 'E-mail',
      phone: 'Telefone',
      cpf: 'CPF',
      emergencyContactName: 'Nome do Contato de Emergência',
      emergencyContactPhone: 'Telefone do Contato de Emergência',
      origin: 'Origem',
      originLookup: 'Origem (Lookup)',
      addressStreet: 'Rua',
      addressNumber: 'Número',
      addressComplement: 'Complemento',
      addressNeighborhood: 'Bairro',
      addressCity: 'Cidade',
      addressState: 'Estado',
      addressZipCode: 'CEP',
      notesPublic: 'Observações Públicas',
      notesPrivate: 'Observações Privadas'
    },
    placeholders: {
      selectUser: 'Selecione um usuário',
      origin: 'Ex: Indicação, Site, etc.',
      selectOrigin: 'Selecione a origem',
      emergencyContactName: 'Nome do contato',
      emergencyContactPhone: '(00) 00000-0000',
      addressStreet: 'Rua, Avenida, etc.',
      addressNumber: '123',
      addressComplement: 'Apto, Bloco, etc.',
      addressNeighborhood: 'Nome do bairro',
      addressCity: 'Nome da cidade',
      addressState: 'UF',
      addressZipCode: '00000-000',
      notesPublic: 'Observações visíveis para o paciente',
      notesPrivate: 'Observações apenas para a equipe'
    },
    sections: {
      userData: 'Dados do Usuário',
      emergencyContact: 'Contato de Emergência',
      origin: 'Origem',
      address: 'Endereço',
      notes: 'Observações'
    },
    messages: {
      userCannotBeChanged: 'O usuário não pode ser alterado após a criação'
    },
    created: 'Paciente criado com sucesso',
    updated: 'Paciente atualizado com sucesso',
    saveFailed: 'Falha ao salvar paciente',
    loadFailed: 'Falha ao carregar paciente',
    deleteConfirmTitle: 'Confirmar Exclusão',
    deleteConfirmMessage: 'Tem certeza que deseja excluir o paciente "{name}"? Esta ação não pode ser desfeita.',
    deleteFailed: 'Falha ao excluir paciente'
  },
  users: {
    title: 'Usuários',
    subtitle: 'Gerencie contas e papéis',
    titlePage: 'Gestão de Usuários',
    subtitlePage: 'Gerencie contas e papéis de usuários',
    newUser: 'Novo Usuário',
    searchPlaceholder: 'Buscar usuários por nome, e‑mail, telefone...',
    filters: {
      status: 'Status',
      profile: 'Perfil',
      searchProfiles: 'Buscar perfis',
      admin: 'Admin',
      operator: 'Operador',
      reception: 'Recepção',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação',
      accessTime: 'Hora de acesso',
      accessTimeRange: 'Faixa de acesso'
    },
    empty: {
      title: 'Nenhum usuário cadastrado',
      description: 'Convide sua equipe criando o primeiro usuário.'
    },
    createTitle: 'Criar Usuário',
    createSubtitle: 'Criar um novo usuário',
    editTitle: 'Editar Usuário',
    editSubtitle: 'Atualizar dados do usuário',
    editUser: 'Editar Usuário',
    editingUser: 'Editando um usuário',
    fields: { name: 'Nome', email: 'E‑mail', phone: 'Telefone', role: 'Papel' },
    placeholders: { name: 'Fulano da Silva', role: 'admin' },
    selectUser: 'Selecionar usuário',
    created: 'Usuário criado com sucesso',
    updated: 'Usuário atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    registeredNewUser: 'Cadastrado Novo Usuário "<b>{name}</b>"',
    tooltips: {
      email: 'E-mail do usuário',
      phone: 'Telefone de contato'
    }
  },
  business_units: {
    title: 'Unidade'
  },
  docs: {
    title: 'Documentos',
    subtitle: 'Gerencie documentos e taxonomias',
    newDoc: 'Novo Documento',
    searchPlaceholder: 'Buscar documentos...',
    createTitle: 'Criar Documento',
    editTitle: 'Editar Documento',
    fields: {
      title: 'Título',
      titlePlaceholder: 'Digite o título do documento',
      content: 'Conteúdo',
      contentPlaceholder: 'Digite o conteúdo do documento',
      excerpt: 'Resumo',
      excerptPlaceholder: 'Digite um resumo do documento (máx. 500 caracteres)'
    },
    emptyState: {
      title: 'Nenhum documento encontrado',
      description: 'Comece a organizar seus documentos criando o primeiro documento. Gerencie visibilidade, acesso e taxonomias em um só lugar.',
      actionButton: 'Criar primeiro documento'
    },
    access: {
      title: 'Controle de Acesso',
      visibilityLevel: 'Nível de Visibilidade',
      publicToken: 'Token Público',
      publicTokenDescription: 'Use este token para compartilhar o documento via link público',
      noTokenGenerated: 'Nenhum token gerado ainda',
      linkedUsers: 'Usuários Vinculados',
      unknownRole: 'Papel desconhecido',
      levels: {
        private: 'Privado',
        unit: 'Unidade',
        business: 'Business',
        publicLink: 'Link Público'
      }
    },
    participants: {
      title: 'Participantes',
      selectUser: 'Selecionar Usuário',
      selectRole: 'Selecionar Papel',
      add: 'Adicionar Participante',
      currentParticipants: 'Participantes Atuais',
      noParticipants: 'Nenhum participante vinculado',
      unknownRole: 'Papel desconhecido'
    },
    settings: {
      title: 'Configurações'
    },
    tooltips: {
      participants: 'Número de participantes vinculados ao documento',
      accessControl: 'Nível de controle de acesso do documento'
    }
  },
  services: {
    title: 'Serviços',
    subtitle: 'Gerencie serviços e procedimentos',
    newService: 'Novo',
    searchPlaceholder: 'Buscar serviços...',
    createTitle: 'Criar Serviço',
    createSubtitle: 'Criar um novo serviço',
    creatingNewService: 'Criando um novo procedimento',
    editTitle: 'Editar Serviço',
    editSubtitle: 'Atualizar serviço',
    editService: 'Editar Procedimento',
    editingService: 'Editando um procedimento',
    status: 'Status',
    fields: {
      name: 'Nome',
      description: 'Descrição',
      duration: 'Duração (em minutos)',
      price: 'Preço',
      pricePromotional: 'Preço Promocional',
      active: 'Ativo',
      packageOnly: 'Só em pacote',
      status: 'Status',
      category: 'Categoria',
      image: 'Imagem',
      minSessions: 'Mínimo de Sessões',
      maxSessions: 'Previsão de Sessões',
      preSessionRecommendations: 'Recomendações Pré-Sessão',
      postSessionRecommendations: 'Recomendações Pós-Sessão',
      professionals: 'Quais profissionais atendem este serviço?'
    },
    registeredNewProcedure: 'Cadastrado Novo Procedimento "<b>{name}</b>"',
    newProcedure: 'Novo Procedimento',
    tooltips: {
      procedureValue: 'Valor do procedimento',
      procedureDuration: 'Duração do Procedimento',
      recommendedSessions: 'Quantidades de Sessões Recomendadas/Previstas para o Tratamento',
      additionalForPackages: 'Procedimento adicional para pacotes de tratamento'
    },
    sessions: {
      upTo: 'Até umas {count} sessões',
      atLeast: 'Pelo menos {count} sessões',
      range: '{min} à {max} sessões',
      multiple: '{count} sessões',
      single: '{count} sessão'
    },
    placeholders: { name: 'Drenagem linfática' },
    categoryPlaceholder: 'Categoria',
    selectService: 'Selecionar serviço',
    created: 'Serviço criado com sucesso',
    updated: 'Serviço atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    filters: {
      status: 'Status',
      profile: 'Perfil',
      searchProfiles: 'Buscar perfis',
      admin: 'Admin',
      operator: 'Operador',
      reception: 'Recepção',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação',
      accessTime: 'Hora de acesso',
      accessTimeRange: 'Faixa de acesso'
    },
    emptyState: {
      title: 'Nenhum procedimento cadastrado',
      description: 'Comece a organizar seus serviços cadastrando o primeiro procedimento. Gerencie valores, durações, sessões e muito mais em um só lugar.',
      actionButton: 'Cadastrar primeiro procedimento'
    }
  },
  Charts: {
    Tests: {
      ChartCardMixed: {
        spec: {
          heading: {
            fluxo_de_caixa: 'Fluxo de caixa'
          }
        }
      }
    }
  },
  servicePackages: {
    title: 'Pacotes de Serviços',
    subtitle: 'Gerencie pacotes de serviços e procedimentos',
    titlePage: 'Gestão de Pacotes de Serviços',
    subtitlePage: 'Gerencie pacotes de serviços e procedimentos',

    stats: {
      totalPackages: 'Pacotes Totais',
      topPackages: 'Top Pacotes',
      topScheduled: 'Mais Agendados',
      topForgotten: 'Mais Esquecidos',
      deltaSuffix: 'usuários inativos'
    },

    searchPlaceholder: 'Buscar pacotes por nome ou descrição...',
    createTitle: 'Criar Pacote',
    createSubtitle: 'Criar um novo pacote de serviços',
    creatingNewPackage: 'Criando um novo pacote de serviços',
    creatingNewService: 'Criando um novo procedimento',
    editTitle: 'Editar Pacote',
    editSubtitle: 'Atualizar pacote de serviços',
    editPackage: 'Editar Pacote',
    editingPackage: 'Editando um pacote de serviços',
    status: 'Status',
    itemsLabel: 'Itens',
    addService: 'Adicionar',
    addNewService: 'Cadastrar novo procedimento',
    noDescription: 'Nenhuma descrição fornecida.',
    fields: {
      name: 'Nome',
      description: 'Descrição',
      totalPrice: 'Preço Total',
      discount: 'Desconto',
      status: 'Status',
      service: 'Procedimento',
      active: 'Ativo'
    },
    items: {
      title: 'Itens do Pacote',
      empty: 'Nenhum item adicionado ao pacote',
      addPrompt: 'Adicionar um procedimento ao pacote:',
      addButton: 'Adicionar Item',
      itemTotal: 'Total do item',
      item: 'item',
      items: 'itens',
      unknownService: 'Procedimento desconhecido',
      fields: {
        service: 'Procedimento',
        price: 'Preço',
        sessions: 'Sessões Incluídas',
        subtotal: 'Subtotal'
      }
    },
    registeredNewPackage: 'Cadastrado Novo Pacote "<b>{name}</b>"',

    tooltips: {
      packageValue: 'Valor do pacote',
      discountAmount: 'Valor do desconto',
      itemsCount: 'Quantidade de itens no pacote'
    },
    filters: {
      status: 'Status',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação'
    },
    placeholders: {
      name: 'Pacote Promo'
    },
    created: 'Pacote criado com sucesso',
    updated: 'Pacote atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    emptyState: {
      title: 'Nenhum pacote cadastrado',
      description: 'Comece a organizar seus pacotes de serviços cadastrando o primeiro pacote. Gerencie valores, descontos e itens em um só lugar.',
      actionButton: 'Cadastrar primeiro pacote'
    }
  },
  agenda: {
    title: 'Agenda', subtitle: 'Gerencie seus compromissos e disponibilidades', newAppointment: '+ Novo Agendamento',
    calendar: 'Calendário', dayOccupancy: 'Ocupação do Dia', status: 'Status', viewDay: 'Visualização do Dia', viewWeek: 'Visualização da Semana', viewList: 'Lista de Agendamentos',
    summary: 'Resumo', professional: 'Profissional', searchProfessionals: 'Buscar profissionais...', category: 'Categoria', procedure: 'Procedimento',
    searchProcedures: 'Buscar procedimentos...', period: 'Período', thisWeek: 'Esta Semana', thisMonth: 'Este Mês', todayPill: 'Hoje'
    , statusPending: 'Pendente', statusConfirmed: 'Confirmado', statusRescheduled: 'Reagendado', statusDone: 'Concluído', statusCanceled: 'Cancelado', statusNoShow: 'No-Show',
    recentAppointmentsCount: '{count} agendamentos recentes'
  },
  theme: {
    buttons: {
      standardAppearance: 'Aparência padrão por função',
      standardSubtitle: 'Estilos padrão para botões com funções específicas',
      primary: 'Primário',
      secondary: 'Secundário',
      confirm: 'Confirmar',
      info: 'Info',
      warning: 'Alerta',
      specialTitle: 'Botões com funcionalidades especiais',
      specialSubtitle: 'Botões que permitem seleções e várias opções',
      singleSelect: 'Seleção única',
      multiSelect: 'Seleção múltipla'
    },
    types: { consultation: 'Consulta', procedure: 'Procedimento' },
    categories: { promotions: 'Promoções', news: 'Novidades', aesthetic: 'Estética', surgery: 'Cirurgia', derm: 'Dermatologia' },
    gradient: {
      background: 'Fundo do degradê:',
      addPointTitle: 'Adicionar novo ponto?',
      addPointContent: 'Deseja adicionar um ponto em {percent}%?',
      add: 'Adicionar',
      deletePointTitle: 'Remover ponto?',
      deletePointContent: 'Deseja remover o ponto em {percent}%?',
      result: 'Resultado:',
      customizeFromBase: 'Personalizar a partir da cor base',
      baseColor: 'Cor base:',
      brightness: 'Brilho:',
      saturation: 'Saturação:',
      darken: 'Escurecer:',
      lighten: 'Clarear:',
      saturate: 'Saturar:',
      desaturate: 'Dessaturar:'
    },
    appearance: { light: 'Claro', dark: 'Escuro', highContrast: 'Alto Contraste', christmas: 'Natal', newYear: 'Ano Novo' }
  },
  themeBuilder: {
    tabs: { full: 'Tema completo', filtered: 'Por paleta e aparência' },
    title: 'Construtor de Tema',
    themeLabel: 'Tema',
    paletteLabel: 'Paleta de Cores:',
    appearanceLabel: 'Aparência',
    bg1: 'Fundo 1', bg2: 'Fundo 2', bg3: 'Fundo 3',
    copyJson: 'Copiar JSON', copied: 'Copiado!', globalAppearance: 'Aparência Global',
    allPalettes: 'Todas',
    applyAdjustments: 'Aplicar Ajustes',
    appearances: {
      light: 'Claro',
      dark: 'Escuro',
      highContrast: 'Alto Contraste',
      christmas: 'Natal',
      newYear: 'Ano Novo',
      solid: 'Sólido',
      outline: 'Contorno',
      soft: 'Suave',
      ghost: 'Fantasma'
    },
    componentExamples: {
      subtitle: 'Testes de visualização de componentes do tema',
      cardTitle: 'Título do Card',
      cardSubtitle: 'Subtítulo do Card',
      cardContent: 'Conteúdo do Card',
      cardOtherContent: 'Outro conteúdo do Card'
    },
    main: {
      name: 'Nome do Tema:', description: 'Descrição do tema', status: 'Status do Tema:',
      active: 'Ativo', inactive: 'Inativo',
      primary: 'Cor Primária:', secondary: 'Cor Secundária:', bright: 'Cor de Destaque:', background: 'Cor de Fundo:',
      reset: 'Redefinir'
    },
    colorFields: { background: 'Fundo:', text: 'Texto:', border: 'Borda:', shadow: 'Sombra:', title: 'Título:', subtitle: 'Subtítulo:', icon: 'Ícone Principal:', emphasis: 'Ênfase:' }
  },
  metrics: {
    title: 'Métricas operacionais',
    subtitle: 'Monitore o desempenho operacional da clínica',
    cards: {
      totalRevenue: 'Faturamento Total',
      recurringRevenue: 'Receita Recorrente',
      averageTicket: 'Ticket Médio',
      growth: 'Crescimento',
      newRevenue: 'Receita Nova',
      conversion: 'Conversão',
      pendingValue: 'Valor Pendente',
      profitMargin: 'Margem de Lucro'
    },
    areaTitle: 'Receita Recorrente vs Nova',
    areaSubtitle: 'Evolução por tipo',
    donutTitle: 'Métodos de Pagamento',
    donutSubtitle: 'Distribuição por método',
    barTitle: 'Receita por Procedimento',
    barSubtitle: 'Receita e sessões por tipo',
    recentTransactions: 'Transações Recentes',
    recentSubtitle: 'Últimos movimentos',
    seeAll: 'Ver todos',
    patient: 'Paciente',
    series: { recurring: 'Recorrente', new: 'Nova', revenue: 'Faturamento', sessions: 'Sessões' },
    paymentMethods: { credit_card: 'Cartão de Crédito', pix: 'Pix' }
  },
  experience: {
    title: 'Experiência do Paciente',
    subtitle: 'Métricas de satisfação e relacionamento com pacientes',
    actions: { feedback: 'Feedback', npsSurvey: 'Pesquisa NPS' },
    cards: {
      npsScore: 'Pontuação NPS',
      returnRate: 'Taxa de Retorno',
      averageRating: 'Avaliação Média',
      recommendations: 'Recomendações',
      newPatients: 'Novos Pacientes',
      responseTime: 'Tempo de Resposta',
      complaints: 'Reclamações',
      loyalty: 'Fidelização'
    },
    deltaSuffix: 'pontos',
    metricsUnavailable: 'métrica indisponível',
    lineTitle: 'Evolução do NPS',
    lineSubtitle: 'Score NPS mensal de satisfação',
    donutTitle: 'Origem dos Pacientes',
    donutSubtitle: 'Como os pacientes nos encontram',
    categorySatisfaction: {
      title: 'Satisfação por Categoria',
      subtitle: 'Distribuição de satisfação por categoria',
      emptyText: 'Estrutura disponível aguardando categorização de feedbacks',
      linkNote: 'As categorias de satisfação ainda não possuem dados estruturados. Ver estudos em: {path}.'
    },
    recentFeedbacks: { title: 'Feedbacks Recentes', subtitle: 'Últimos feedbacks de satisfação' },
    seeAll: 'Ver Todos',
    item: { patient: 'Paciente' },
    badge: { procedure: 'Procedimento' },
    feedback: {
      sampleExcellentResults: 'Experiência excelente, resultados perceptíveis.'
    }
  },
  lookups: {
    appointment_status: {
      confirmed: 'Confirmado',
      pending: 'Pendente'
    },
    user_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    patient_origin: {
      indication: 'Indicações',
      google_ads: 'Google Ads',
      google_search: 'Google/Pesquisa',
      social_media: 'Redes Sociais',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Eventos',
      partnerships: 'Parcerias',
      website: 'Site',
      others: 'Outros'
    }
  },
  reports: {
    title: 'Relatórios',
    subtitle: 'Análises e exportações',
    exportPdf: 'Exportar PDF',
    cards: {
      totalRevenue: 'Receita Total',
      appointments: 'Agendamentos',
      newPatients: 'Novos Pacientes',
      averageTicket: 'Ticket Médio'
    },
    areaTitle: 'Receita Mensal',
    areaSubtitle: 'Evolução por mês',
    donutTitle: 'Procedimentos',
    donutSubtitle: 'Distribuição de procedimentos',
    topProcedures: 'Top Procedimentos',
    topProceduresSubtitle: 'Mais realizados',
    barTitle: 'Quantidade por Mês',
    barSubtitle: 'Total mensal',
    procedures: {
      limpezaPele: 'Limpeza de Pele',
      botox: 'Botox',
      drenagemLinfatica: 'Drenagem Linfática',
      modeladora360: 'Modeladora 360',
      massagemRelaxante: 'Massagem Relaxante',
      consultaPreventiva: 'Consulta Preventiva'
    },
    series: { revenue: 'Faturamento', sessions: 'Sessões', recurring: 'Recorrente', new: 'Nova' },
    paymentMethods: { credit_card: 'Cartão de Crédito', pix: 'Pix' },
    topBadge: 'Top',
    performedCount: '{count} procedimentos realizados'
  },

  // ... (rest of the code remains the same)

  common: {
    actions: 'Ações',
    name: 'Nome',
    image: 'Imagem',
    color: 'Cor',
    icon: 'Ícone',
    description: 'Descrição',
    search: 'Pesquisar...',
    searchPlaceholder: 'Pesquisar agendamentos e horários...',
    loading: 'Carregando...',
    noResults: 'Nenhum resultado encontrado',
    active: 'Ativo',
    inactive: 'Inativo',
    total_records: 'Total: {count} registros',
    loading_data: 'Carregando dados...',
    no_records: 'Nenhum registro encontrado',
    click_create_to_start: 'Clique em criar para começar',
    created_successfully: 'Criado com sucesso',
    updated_successfully: 'Atualizado com sucesso',
    deleted_successfully: 'Excluído com sucesso',
    error_occurred: 'Ocorreu um erro',
    noDataAvailable: 'Nenhum dado disponível',
    noTransactions: 'Nenhuma transação encontrada',
    noData: 'Sem dados',
    unavailable: 'Indisponível',
    user: 'Usuário',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    save: 'Salvar',
    sync: 'Sincronizar',
    edit: 'Editar',
    delete: 'Excluir',
    confirmDelete: 'Tem certeza que deseja excluir este item?',
    confirmDeletePermanent: 'Deseja realmente excluir? Esta ação não pode ser desfeita.',
    yes: 'Sim',
    no: 'Não',
    success: 'Sucesso',
    error: 'Erro',
    warning: 'Aviso',
    info: 'Informação',
    close: 'Fechar',
    back: 'Voltar',
    next: 'Próximo',
    previous: 'Anterior',
    of: 'de',
    itemsPerPage: 'Itens por página',
    selectAll: 'Selecionar todos',
    clearSelection: 'Limpar seleção',
    filter: 'Filtrar',
    filters: 'Filtros',
    clear: 'Limpar',
    apply: 'Aplicar',
    add: 'Adicionar',
    reset: 'Redefinir',
    show: 'Mostrar',
    hide: 'Ocultar',
    all: 'Todos',
    none: 'Nenhum',
    select: 'Selecionar',
    selected: 'selecionado',
    selectedItems: 'itens selecionados',
    actions: 'Ações',
    create: 'Criar',
    update: 'Atualizar',
    view: 'Visualizar',
    analyze: 'Analisar',
    remove: 'Remover',
    copy: 'Copiar',
    by: 'por',
    details: 'Detalhes',
    refresh: 'Atualizar',
    download: 'Baixar',
    upload: 'Enviar',
    print: 'Imprimir',
    export: 'Exportar',
    import: 'Importar',
    freeTextTitle: 'Texto livre',
    freeTextDescription: 'Descrição livre',
    generateReport: 'Gerar relatório',
    lastSync: 'Última sincronização',
    expand: 'Expandir',
    collapse: 'Recolher',
    status: 'Status',
    date: 'Data',
    time: 'Hora',
    datetime: 'Data e Hora',
    from: 'De',
    to: 'Até',
    range: 'Intervalo',
    today: 'Hoje',
    yesterday: 'Ontem',
    tomorrow: 'Amanhã',
    currency: 'R$',
    thisWeek: 'Esta semana',
    lastWeek: 'Semana passada',
    thisMonth: 'Este mês',
    lastMonth: 'Mês passado',
    thisYear: 'Este ano',
    lastYear: 'Ano passado',
    customRange: 'Período personalizado',
    monthsShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    dashboardV2: {
      emptyTitle: 'Sem dados por enquanto',
      emptyDesc: 'Conecte suas fontes de dados para ver os indicadores do dashboard.',
      currentBalance: 'Saldo atual',
      income: 'Receitas',
      expenses: 'Despesas',
      perPatient: 'Por paciente',
      lastAppointments: 'Últimos atendimentos',
      lastAppointmentsSubtitle: 'Veja rapidamente os atendimentos mais recentes',
      lineTitle: 'Evolução diária',
      lineSubtitle: 'Indicadores diários',
      nextBirthdays: 'Próximos aniversários',
      nextBirthdaysSubtitle: 'Pacientes que fazem aniversário em breve',
      financeBalance: 'Balanço financeiro',
      financeBalanceSubtitle: 'Entradas e saídas consolidadas',
      cashflowTitle: 'Fluxo de caixa',
      cashflowSubtitle: 'Receitas e despesas',
      donutTitle: 'Distribuição',
      donutSubtitle: 'Composição por categoria'
    },
    dashboard: {
      mobile: {
        normal: 'Normal',
        compact: 'Compacto'
      },
      upTo: 'Até',
      forecast: 'Previsão',
      points: 'Pontos',
      barTitle: 'Resumo mensal',
      barSubtitle: 'Indicadores por mês',
      cards: {
        confirmed: 'Confirmados',
        pending: 'Pendentes',
        cancelled: 'Cancelados',
        rescheduled: 'Reagendados',
        monthlyRevenue: 'Faturamento mensal',
        appointments: 'Atendimentos',
        nps: 'NPS',
        noShow: 'No-show',
        conversionRate: 'Taxa de conversão',
        newPatients: 'Novos pacientes'
      }
    },
    finance: {
      income: 'Entradas',
      expenses: 'Saídas',
      balance: 'Saldo'
    },
    weekdaysShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    weekdaysFull: {
      monday: 'Segunda-feira',
      tuesday: 'Terça-feira',
      wednesday: 'Quarta-feira',
      thursday: 'Quinta-feira',
      friday: 'Sexta-feira',
      saturday: 'Sábado',
      sunday: 'Domingo'
    },
    statusLabels: {
      confirmed: 'Confirmados',
      noShow: 'No-Show',
      pending: 'Pendentes',
      cancelled: 'Cancelados',
      rescheduled: 'Reagendados'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Preenchimento',
      lipo: 'Lipo',
      limpeza: 'Limpeza',
      drenagemLinfatica: 'Drenagem Linfática',
      massagemRelaxante: 'Massagem Relaxante',
      limpezaPele: 'Limpeza de Pele',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Drenagem Redutora com Termoterapia',
      consultaPreventiva: 'Consulta Preventiva',
      consultaPreventivaPele: 'Consulta Preventiva de Pele',
      laser: 'Laser',
      microagulhamento: 'Microagulhamento',
      peeling: 'Peeling',
      fiosPDO: 'Fios de PDO',
      bioestimulador: 'Bioestimulador',
      criolipolise: 'Criolipólise',
      harmonizacao: 'Harmonização',
      depilacaoLaser: 'Depilação a Laser',
      mesoterapia: 'Mesoterapia'
    },
    footerStats: {
      appointmentTotal: '{count} agendamentos',
      confirmedTotal: '{count} confirmados',
      noShowTotal: '{count} no-show',
      canceledTotal: '{count} cancelados'
    }
  },
  Commons: {
    button: {
      aplicar: 'Aplicar',
      editar: 'Editar',
      ver: 'Ver',
      salvar: 'Salvar',
      restaurar_padroes: 'Restaurar Padrões',
      gradiente: 'Gradiente',
      cor_solida: 'Cor Sólida',
      copiar_json: 'Copiar JSON',
      exportar_css: 'Exportar CSS',
      fechar: 'Fechar',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      enviar: 'Enviar',
      enviar_multiplos: 'Enviar múltiplos',
      inbox: 'Inbox',
      zero: 'Zero',
      overflow_10: 'Overflow 10',
      overflow_99: 'Overflow 99',
      notificacoes: 'Notificações',
      offset: 'Offset',
      custom_color: 'Cor personalizada',
      adicionar_item: 'Adicionar item',
      perfil_square: 'Perfil square',
      inicial_circular: 'Inicial circular',
      imagem_grande: 'Imagem grande',
      emoji_pequeno: 'Emoji pequeno'
    },
    text: {
      recomendacoes_pre_sessao: 'Recomendações Pré-Sessão',
      recomendacoes_pos_sessao: 'Recomendações Pós-Sessão',
      profissionais: 'Profissionais',
      sem_detalhes: 'Sem detalhes',
      tema_claro: 'Tema claro',
      tema_escuro: 'Tema escuro',
      resultado: 'Resultado',
      resultado_1: 'Resultado 1',
      resultado_2: 'Resultado 2',
      plano_ativo: 'Plano Ativo:'
    },
    heading: {
      resultado_final: 'Resultado Final'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Resultado da busca'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Sem Recomendações Pré/Pos Sessão',
              sem_recomendacoes_pre_sessao: 'Sem Recomendações Pré Sessão',
              sem_recomendacoes_pos_sessao: 'Sem Recomendações Pós Sessão'
            }
          }
        }
      }
    }
  },
  I18n: {
    Messages: {
      PtBR: {
        heading: {
          catalogo_de_componentes: 'Catálogo de Componentes',
          botoes_com_funcionalidades_especiais: 'Botões com funcionalidades especiais',
          aparencia_de_botoes_padronizados: 'Aparência de botões padronizados por função',
          variacoes_de_modais_drawers: 'Variações de Modais/Drawers',
          sm_sem_icone: 'SM Sem Ícone',
          resumo_das_variacoes: 'Resumo das Variações',
          construtor_de_tema: 'Construtor de Tema',
          experiencia_do_paciente: 'Experiência do Paciente',
          satisfacao_por_categoria: 'Satisfação por Categoria',
          painel_de_controle: 'Painel de Controle',
          detalhes_da_transacao: 'Detalhes da Transação',
          nenhum_procedimento_cadastrado: 'Nenhum procedimento cadastrado'
        },
        text: {
          descricao_do_tema: 'Descrição do tema',
          permissoes_administrativas: 'Permissões administrativas completas'
        }
      }
    }
  },
  NewPages: {
    Settings: {
      SettingsPage: {
        text: {
          periodo_de_teste: 'Período de Teste'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'Fundo do Login'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: 'Tem certeza que deseja excluir o período {start} - {end}?'
        }
      }
    }
  }
}
