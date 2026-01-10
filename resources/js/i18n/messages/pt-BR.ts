import { MessageSchema } from '../index';

const ptBR: MessageSchema = {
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
    itemsPerPage: 'Itens por página',
    prev: 'Anterior',
    next: 'Próximo'
  },
  Components: {
    CardAppearanceMatrix: {
      text: {
        conteudo_de_exemplo: 'Conteúdo de exemplo'
      }
    },
    CardsTab: {
      CardColor: {
        text: {
          conteudo_do_card: 'Conteúdo do card'
        }
      }
    },
    CollapseTab: {
      CollapseTab: {
        text: {
          background_f7f7f7_border_radius: 'Background f7f7f7 border radius'
        }
      }
    },
    FormTab: {
      UploadProgressExamples: {
        text: {
          simulacao_de_progresso: 'Simulação de progresso',
          progresso_com_multiple: 'Progresso com múltiplos'
        }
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
      roleName: 'Administrador',
      slug: 'admin',
      description: 'Descrição do perfil'
    },
    searchPlaceholder: 'Buscar perfis...',
    newRole: 'Novo perfil',
    created: 'Perfil criado com sucesso',
    updated: 'Perfil atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    invalidData: 'Dados inválidos'
  },
  sales: {
    title: 'Vendas',
    subtitle: 'Gerencie vendas e recibos',
    titlePage: 'Vendas',
    subtitlePage: 'Gerencie vendas e recibos',
    createTitle: 'Registrar Venda',
    createSubtitle: 'Cadastrar uma nova venda',
    editTitle: 'Editar Venda',
    editSubtitle: 'Atualizar dados da venda',
    fields: {
      total: 'Total',
      discount: 'Desconto',
      final: 'Valor Final',
      status: 'Status',
      notes: 'Observações',
      date: 'Data',
      amount: 'Valor',
      paymentMethod: 'Forma de pagamento',
      quantity: 'Quantidade',
      price: 'Preço',
      professionals: 'Profissionais',
      preSaleRecommendations: 'Recomendações pré-venda',
      postSaleRecommendations: 'Recomendações pós-venda'
    },
    searchPlaceholder: 'Buscar vendas por status ou observações...',
    registerPayment: 'Registrar pagamento',
    created: 'Venda criada com sucesso',
    updated: 'Venda atualizada com sucesso',
    saveFailed: 'Falha ao salvar venda',
    summaryTitle: 'Resumo',
    itemsTotal: 'Total de itens',
    discount: 'Desconto',
    finalTotal: 'Total final',
    paymentsTotal: 'Total pago',
    balance: 'Saldo',
    newSale: 'Nova venda',
    creatingNewSale: 'Criando nova venda',
    editSale: 'Editar venda',
    editingSale: 'Editando venda',
    filters: {
      status: 'Status',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação'
    },
    tooltips: {
      saleValue: 'Valor da venda'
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
      name: 'Procedimento',
      title: 'Procedimentos',
      subtitle: 'Procedimentos',
      titlePage: 'Procedimentos',
      subtitlePage: 'Procedimentos'
    },
    user: {
      name: {
        label: 'Nome',
        placeholder: 'Tomares Fernanes'
      },
      email: {
        label: 'E-mail',
        placeholder: 'E-mail Profissional'
      },
      password: {
        label: 'Senha',
        placeholder: '••••••'
      },
      passwordChange: {
        placeholder: 'Deixe em branco para não alterar'
      },
      passwordConfirmation: {
        label: 'Repetir Senha',
        placeholder: '••••••'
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
    creatingSession: 'Criando sessão...',
    username: 'Usuário',
    password: 'Senha',
    unitEmail: 'E-mail da unidade',
    yourName: 'Seu nome',
    seuEmail: 'Seu e-mail',
    passwordConfirm: 'Confirmar senha',
    yourEmail: 'Seu e-mail',
    resetLinkSent: 'Link de redefinição enviado',
    resetLinkError: 'Erro ao enviar link de redefinição'
  },
  app: {
    title: 'ClinicaCare',
    welcome: 'Bem-vindo!',
    footer: 'ClinicaCare 2023'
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
  time: {
    selectTime: 'Selecionar horário',
    rangeLabel: 'Intervalo de Horário'
  },
  date: {
    selectLabel: 'Selecionar data'
  },
  filters: {
    title: 'Filtros',
    clearAll: 'Limpar filtros',
    clear: 'Limpar',
    searchPlaceholder: 'Buscar...',
    noneActive: 'Nenhum filtro ativo',
    selectCategoryHint: 'Selecione uma categoria ao lado para começar',
    summary: 'Resumo',
    period: 'Período',
    dermatology: 'Dermatologia',
    aesthetic: 'Estética',
    select: 'Selecionar'
  },
  profile: {
    title: 'Perfil',
    subtitle: 'Ajuste preferências e segurança da sua conta',
    labels: {
      notAvailable: 'Não disponível'
    },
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
    },
    tooltips: {
      refreshButton: {
        title: 'Atualizar contexto',
        description: 'Sincronize os dados do tenant atual antes de revisar a página.'
      },
      overviewRole: {
        title: 'Nível de acesso',
        description: 'Mostra o perfil e as permissões associadas ao usuário.'
      },
      overviewStatus: {
        title: 'Status da assinatura',
        description: 'Indica se o assento está ativo, pendente ou suspenso.'
      },
      overviewLastAccess: {
        title: 'Último login',
        description: 'Data e hora local do acesso mais recente.'
      },
      overviewMemberSince: {
        title: 'Membro desde',
        description: 'Momento em que o usuário entrou na conta.'
      },
      overviewCurrentPlan: {
        title: 'Plano atual',
        description: 'Exibe o plano ou período de teste associado ao business.'
      },
      overviewBusiness: {
        title: 'Empresa padrão',
        description: 'Tenant que está vinculado à sua sessão atual.'
      },
      sessionBusiness: {
        title: 'Contexto da empresa',
        description: 'Dados carregados do business para esta sessão.'
      },
      sessionUnit: {
        title: 'Unidade/filial',
        description: 'Local ou unidade que define o contexto operacional.'
      },
      sessionPermissions: {
        title: 'Escopo de permissões',
        description: 'Perfil e status aplicados às ações desta sessão.'
      },
      forceRefresh: {
        title: 'Forçar sincronização',
        description: 'Atualiza imediatamente o contexto e permissões.'
      },
      changePassword: {
        title: 'Alterar senha',
        description: 'Leva para as configurações de segurança para atualizar a senha.'
      },
      revokeSessions: {
        title: 'Encerrar sessões',
        description: 'Revoga outras sessões ativas e integrações autenticadas.'
      },
      localeSelect: {
        title: 'Idioma da interface',
        description: 'Escolha como menus, botões e notificações serão exibidos.'
      },
      notifications: {
        security: {
          title: 'Alertas de segurança',
          description: 'Receba avisos sobre logins, MFA e redefinições de senha.'
        },
        product: {
          title: 'Novidades do produto',
          description: 'Fique por dentro de lançamentos e atualizações importantes.'
        },
        reminders: {
          title: 'Lembretes operacionais',
          description: 'Habilite lembretes sobre agendas, pacientes e tarefas diárias.'
        },
        marketing: {
          title: 'Dicas de marketing',
          description: 'Sugestões para campanhas, aquisição e aumento de receita.'
        }
      }
    }
  },
  avatar: {
    profile: 'Perfil',
    settings: 'Configurações',
    logout: 'Sair'
  },
  appearance: {
    light: 'Claro',
    dark: 'Escuro',
    colors: {
      red: 'Vermelho',
      orange: 'Laranja',
      amber: 'Âmbar',
      yellow: 'Amarelo',
      lime: 'Limão',
      green: 'Verde',
      emerald: 'Esmeralda',
      teal: 'Azul-petróleo',
      cyan: 'Ciano',
      sky: 'Azul-céu',
      blue: 'Azul',
      indigo: 'Índigo',
      violet: 'Violeta',
      purple: 'Roxo',
      fuchsia: 'Fúcsia',
      pink: 'Rosa',
      rose: 'Rosa-choque',
      slate: 'Ardósia',
      gray: 'Cinza',
      zinc: 'Zinco',
      neutral: 'Neutro',
      stone: 'Pedra'
    }
  },
  settings: {
    tabs: {
      proceduresCategory: 'Categorias de Procedimentos',
      general: 'Geral',
      company: 'Empresa',
      notifications: 'Notificações',
      apiKeys: 'Chaves API',
      anamnesis: 'Anamnese'
    },
    proceduresCategory: {
      create_button: 'Cadastrar novo',
      create_title: 'Nova categoria de procedimento',
      create_subtitle: 'Organize seus procedimentos por categoria',
      edit_title: 'Editar categoria de procedimento',
      edit_subtitle: 'Atualize as informações da categoria'
    },
    title: 'Configurações',
    subtitle: 'Gerencie as configurações do seu negócio',
    saveChanges: 'Salvar alterações',
    domain: 'Domínio da empresa',
    loginScreenPreview: 'Prévia da tela de login',
    brandIdentity: 'Identidade do negócio',
    corporateName: 'Razão social',
    brandColors: 'Cores da marca',
    color: {
      brand: 'Cor da marca',
      primary: 'Cor primária',
      secondary: 'Cor secundária',
      highlight: 'Cor de destaque',
      textGeneral: 'Texto principal',
      textSoft: 'Texto suave',
      brandGradient: 'Degradê da marca',
      bgLogin: 'Degradê do fundo do login',
      gradientOpacity: 'Opacidade do degradê',
      blendMode: 'Modo de mesclagem',
      blendModes: {
        normal: 'Normal',
        overlay: 'Overlay',
        multiply: 'Multiplicar',
        screen: 'Screen',
        'soft-light': 'Luz suave',
        'hard-light': 'Luz forte',
        darken: 'Escurecer',
        lighten: 'Clarear',
        'color-dodge': 'Color dodge',
        'color-burn': 'Color burn'
      }
    },
    brandImages: 'Imagens da marca',
    image: {
      logo: 'Logo',
      loginBackground: 'Fundo da tela de login'
    },
    clinicInfo: 'Informações do negócio',
    unitName: 'Nome da unidade',
    contactEmail: 'E-mail de contato',
    phone: 'Telefone',
    timezone: 'Fuso horário',
    timezones: {
      sao_paulo_utc3: 'São Paulo (UTC-3)'
    },
    address: 'Endereço completo',
    openingHours: 'Horário de funcionamento',
    repeatHours: 'Repetir horários',
    replicateSchedule: 'Replicar para todos os dias',
    scheduleReplicated: 'Agenda replicada para todos os dias',
    days: {
      segunda: 'segunda-feira',
      'terça': 'terça-feira',
      quarta: 'quarta-feira',
      quinta: 'quinta-feira',
      sexta: 'sexta-feira',
      sabado: 'sábado',
      domingo: 'domingo'
    },
    open: 'Abrir',
    close: 'Fechar',
    closed: 'Fechado',
    notificationPrefs: 'Preferências de notificação',
    alertEmail: 'Alertas por e-mail',
    alertEmailDesc: 'Receba notificações importantes por e-mail',
    alertMessage: 'Alertas por mensagem',
    alertMessageDesc: 'Receba avisos urgentes via WhatsApp',
    alertReminders: 'Lembretes de agendamento',
    alertRemindersDesc: 'Envie lembretes automáticos aos pacientes',
    alertMarketing: 'E-mails de marketing',
    alertMarketingDesc: 'Receba dicas e novidades sobre estética',
    anamnesis: {
      title: 'Anamnese',
      subtitle: 'Gerencie perguntas de anamnese para seus pacientes',
      tabs: {
        active: 'Ativo',
        global: 'Global',
        business: 'Negócio',
        unit: 'Unidade'
      },
      active: {
        title: 'Perguntas ativas',
        subtitle: 'Perguntas atualmente em uso',
        empty: 'Nenhuma pergunta ativa encontrada'
      },
      global: {
        title: 'Perguntas globais',
        subtitle: 'Perguntas disponíveis globalmente no sistema',
        empty: 'Nenhuma pergunta global encontrada'
      },
      business: {
        title: 'Perguntas do negócio',
        subtitle: 'Perguntas específicas deste negócio',
        comingSoon: 'Em breve'
      },
      unit: {
        title: 'Perguntas da unidade',
        subtitle: 'Perguntas específicas desta unidade',
        comingSoon: 'Em breve'
      },
      required: 'Obrigatória',
      optional: 'Opcional',
      options: 'opções',
      types: {
        text: 'Texto',
        longText: 'Texto longo',
        yesNo: 'Sim/Não',
        singleSelect: 'Seleção única',
        multipleSelect: 'Seleção múltipla'
      },
      activateForBusiness: 'Ativar para o negócio',
      activateForUnit: 'Ativar para a unidade'
    },
    time: {
      selectTime: 'Selecionar horário',
      rangeLabel: 'Intervalo de horário'
    },
    date: {
      selectLabel: 'Selecionar data'
    },
    procedures: {
      title: 'Título',
      subtitle: 'Subtítulo',
      newCategory: 'Nova categoria',
      category: 'Categoria',
      count: 'Contagem',
      active: 'Ativo',
      actions: 'Ações',
      badgeActive: 'Emblema ativo',
      badgeInactive: 'Emblema inativo',
      procedures: 'Procedimentos'
    },
    notificationMatrix: 'Matriz de notificações',
    notificationEvent: 'Evento de notificação',
    channelEmail: 'Canal e-mail',
    channelWhatsapp: 'Canal WhatsApp',
    channelPush: 'Canal push'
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
      shortWeekDays: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
      shortMonths: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      placeholder: 'Selecione a data',
      rangePlaceholder: ["Data inicial", "Data final"],
      todayButton: 'Hoje',
      nowButton: 'Agora',
      okButton: 'OK',
      timePicker: {
        placeholder: 'Selecionar hora',
        rangePlaceholder: ["Hora inicial", "Hora final"],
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
  report: {
    label: 'Relatório'
  },
  common: {
    density: {
      title: 'Densidade do Layout',
      compact: {
        title: 'Compacto',
        description: 'Mais informações em menos espaço'
      },
      normal: {
        title: 'Normal',
        description: 'Equilíbrio entre conteúdo e espaçamento'
      },
      spacious: {
        title: 'Espaçoso',
        description: 'Mais espaço entre elementos'
      },
      auto: {
        title: 'Automático',
        description: 'Usa a preferência do seu perfil'
      }
    },
    actions: 'Ações',
    name: 'Nome',
    image: 'Imagem',
    color: 'Cor',
    icon: 'Ícone',
    description: 'Descrição',
    active: 'Ativo',
    inactive: 'Inativo',
    total_records: 'Total: {count} registros',
    loading_data: 'Carregando dados...',
    no_records: 'Nenhum registro encontrado',
    click_create_to_start: 'Clique em Criar para começar',
    searchPlaceholder: 'Buscar horários e compromissos...',
    user: 'Usuário',
    cancel: 'Cancelar',
    save: 'Salvar',
    sync: 'Sincronizar',
    update: 'Atualizar',
    generateReport: 'Gerar relatório',
    lastSync: 'Última sincronização',
    today: 'Hoje',
    create: 'Criar',
    edit: 'Editar',
    delete: 'Excluir',
    submit: 'Enviar',
    all: 'Todos',
    confirm: 'Confirmar',
    confirmQuestion: 'Tem certeza de que deseja executar esta ação?',
    confirmDelete: 'Tem certeza de que deseja excluir este item?',
    confirmDeletePermanent: 'Deseja realmente excluir? Esta ação não pode ser desfeita.',
    show: 'Mostrar',
    clear: 'Limpar',
    apply: 'Aplicar',
    add: 'Adicionar',
    close: 'Fechar',
    view: 'Visualizar',
    analyze: 'Analisar',
    remove: 'Remover',
    currency: 'R$',
    loading: 'Carregando...',
    noResults: 'Nenhum resultado encontrado',
    unavailable: 'Indisponível',
    alpha: 'Alpha',
    beta: 'Beta',
    gamma: 'Gamma',
    delta: 'Delta',
    monthsShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    weekdaysShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    statusLabels: {
      confirmed: 'Confirmado',
      noShow: 'Não compareceu',
      pending: 'Pendente',
      cancelled: 'Cancelado',
      rescheduled: 'Reagendado'
    },
    finance: {
      income: 'Receitas',
      expenses: 'Despesas',
      balance: 'Saldo'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Preenchimento',
      lipo: 'Lipo',
      limpeza: 'Limpeza',
      drenagemLinfatica: 'Drenagem linfática',
      massagemRelaxante: 'Massagem relaxante',
      limpezaPele: 'Limpeza de pele',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Drenagem redutora com termoterapia',
      consultaPreventiva: 'Consulta preventiva',
      consultaPreventivaPele: 'Consulta preventiva de pele',
      laser: 'Laser',
      microagulhamento: 'Microagulhamento',
      peeling: 'Peeling',
      fiosPDO: 'Fios de PDO',
      bioestimulador: 'Bioestimulador',
      criolipolise: 'Criolipólise',
      harmonizacao: 'Harmonização',
      depilacaoLaser: 'Depilação a laser',
      mesoterapia: 'Mesoterapia'
    },
    footerStats: {
      appointmentTotal: '{count} agendamentos',
      confirmedTotal: '{count} confirmados',
      noShowTotal: '{count} não comparecimentos',
      canceledTotal: '{count} cancelados'
    },
    created_successfully: 'Criado com sucesso',
    updated_successfully: 'Atualizado com sucesso',
    deleted_successfully: 'Excluído com sucesso',
    error_occurred: 'Ocorreu um erro',
    select: 'Selecionar',
    weekdaysFull: {
      monday: 'Segunda-feira',
      tuesday: 'Terça-feira',
      wednesday: 'Quarta-feira',
      thursday: 'Quinta-feira',
      friday: 'Sexta-feira',
      saturday: 'Sábado',
      sunday: 'Domingo'
    },
    error: 'Erro',
    yes: 'Sim',
    no: 'Não',
    copy: 'Copiar',
    prev: 'Anterior',
    page: 'Página',
    of: 'de',
    next: 'Próximo',
    filter: 'Filtrar',
    collapse: 'Recolher',
    expand: 'Expandir',
    upload: 'Enviar',
    none: 'Nenhum',
    by: 'Por',
    saveChanges: 'Salvar alterações'
  },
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
      newPatients: 'Novos pacientes',
      averageTicket: 'Average Ticket'
    },
    title: 'Dashboard',
    subtitle: 'Overview of your aesthetic clinic',
    tabs: {
      title: 'Tabs Playground',
      subtitle: 'Configure Tabs',
      centered: 'centered',
      animated: 'animated',
      count: 'Quantity',
      disableTab2: 'Disable Tab 2',
      tab: 'Tab',
      content: 'Content',
      presetDashboard: 'Dashboard',
      presetCardVertical: 'Card Vertical',
      presetMany: 'Many tabs',
      presetCentered: 'Centered line'
    },
    tags: {
      title: 'Tags & Badges Playground',
      subtitle: 'Customize',
      tagText: 'Tag text',
      closable: 'closable',
      dot: 'dot',
      count: 'Contagem',
      overflowCount: 'overflowCount',
      previewTag: 'Preview Tag',
      previewBadge: 'Preview Badge',
      badgeTarget: 'Badge target',
      status: 'Status',
      presetSuccess: 'Success',
      presetWarningDot: 'Warning dot',
      presetCounter: 'Counter 120/99'
    },
    lineTitle: 'Revenue vs Appointments',
    lineSubtitle: 'Monthly evolution of revenue and number of procedures',
    donutTitle: 'Most Performed Procedures (count)',
    donutSubtitle: 'Distribution by procedure type'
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
    tabs: {
      list: 'Lista de Pacientes',
      recentProcedures: 'Procedimentos Recentes'
    },
    metrics: {
      totalPatients: 'Total de Pacientes',
      activePatients: 'Pacientes Ativos',
      totalSpend: 'Gasto Total',
      averageSpend: 'Gasto Médio'
    },
    filters: {
      origin: 'Origem',
      status: 'Status'
    },
    status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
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
    fields: {
      name: 'Nome',
      email: 'E‑mail',
      phone: 'Telefone',
      role: 'Papel'
    },
    placeholders: {
      name: 'Fulano da Silva',
      role: 'admin'
    },
    selectUser: 'Selecionar usuário',
    created: 'Usuário criado com sucesso',
    updated: 'Usuário atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    registeredNewUser: 'Cadastrado Novo Usuário "<b>{name}</b>"',
    tooltips: {
      email: 'E-mail do usuário',
      phone: 'Telefone de contato',
      refreshButton: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      overviewRole: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      overviewStatus: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      overviewLastAccess: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      overviewMemberSince: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      overviewCurrentPlan: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      overviewBusiness: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      sessionBusiness: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      sessionUnit: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      sessionPermissions: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      forceRefresh: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      changePassword: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      revokeSessions: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      localeSelect: {
        title: '[MISSING]',
        description: '[MISSING]'
      },
      notifications: {
        security: {
          title: '[MISSING]',
          description: '[MISSING]'
        },
        product: {
          title: '[MISSING]',
          description: '[MISSING]'
        },
        reminders: {
          title: '[MISSING]',
          description: '[MISSING]'
        },
        marketing: {
          title: '[MISSING]',
          description: '[MISSING]'
        }
      }
    },
    name: 'Name',
    email: 'Email',
    phone: 'Telefone',
    role: 'Role',
    labels: {
      notAvailable: '[MISSING]'
    },
    overview: {
      title: '[MISSING]',
      lastAccess: '[MISSING]',
      memberSince: '[MISSING]',
      currentPlan: '[MISSING]',
      currentBusiness: '[MISSING]',
      roleFallback: '[MISSING]',
      trialPlan: '[MISSING]'
    },
    session: {
      title: '[MISSING]',
      subtitleEmpty: '[MISSING]',
      refresh: '[MISSING]',
      forceRefresh: '[MISSING]',
      business: '[MISSING]',
      unit: '[MISSING]',
      permissions: '[MISSING]',
      statusLabel: '[MISSING]',
      lastSync: '[MISSING]',
      neverSynced: '[MISSING]',
      unknownBusiness: '[MISSING]'
    },
    security: {
      title: '[MISSING]',
      lastPasswordChange: '[MISSING]',
      activeSessions: '[MISSING]',
      activeSessionsDescription: '[MISSING]',
      changePassword: '[MISSING]',
      revokeSessions: '[MISSING]'
    },
    preferences: {
      title: '[MISSING]',
      subtitle: '[MISSING]',
      appearanceLabel: '[MISSING]',
      appearance: {
        options: {
          system: '[MISSING]',
          light: '[MISSING]',
          dark: '[MISSING]'
        }
      },
      densityLabel: '[MISSING]',
      density: {
        compact: '[MISSING]',
        cozy: '[MISSING]'
      },
      toggleDensity: '[MISSING]',
      localeLabel: '[MISSING]',
      localeHint: '[MISSING]'
    },
    notifications: {
      title: '[MISSING]',
      subtitle: '[MISSING]',
      items: {
        security: '[MISSING]',
        securityDesc: '[MISSING]',
        product: '[MISSING]',
        productDesc: '[MISSING]',
        reminders: '[MISSING]',
        remindersDesc: '[MISSING]',
        marketing: '[MISSING]',
        marketingDesc: '[MISSING]'
      }
    },
    integrations: {
      title: '[MISSING]',
      subtitle: '[MISSING]',
      graphqlDesc: '[MISSING]',
      webhookDesc: '[MISSING]',
      copyToken: '[MISSING]',
      emptyState: '[MISSING]'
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
    placeholders: {
      name: 'Drenagem linfática'
    },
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
    },
    empty: {
      title: 'No users found',
      description: 'Invite your team by creating the first user.'
    },
    categories: 'Categorias',
    description: 'Descrição',
    duration: 'Duração',
    price: 'Preço',
    pricePromotional: 'Preço promocional',
    active: 'Ativo',
    packageOnly: 'Apenas pacote'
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
      active: 'Ativo',
      items: 'Items'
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
    },
    newPackage: 'New Package'
  },
  agenda: {
    title: 'Agenda',
    subtitle: 'Gerencie seus compromissos e disponibilidades',
    newAppointment: '+ Novo Agendamento',
    calendar: 'Calendário',
    dayOccupancy: 'Ocupação do Dia',
    status: 'Status',
    viewDay: 'Visualização do Dia',
    viewWeek: 'Visualização da Semana',
    viewList: 'Lista de Agendamentos',
    summary: 'Resumo',
    professional: 'Profissional',
    searchProfessionals: 'Buscar profissionais...',
    category: 'Categoria',
    procedure: 'Procedimento',
    searchProcedures: 'Buscar procedimentos...',
    period: 'Período',
    thisWeek: 'Esta Semana',
    thisMonth: 'Este Mês',
    todayPill: 'Hoje',
    statusPending: 'Pendente',
    statusConfirmed: 'Confirmado',
    statusRescheduled: 'Reagendado',
    statusDone: 'Concluído',
    statusCanceled: 'Cancelado',
    statusNoShow: 'No-Show',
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
    types: {
      consultation: 'Consulta',
      procedure: 'Procedimento'
    },
    categories: {
      promotions: 'Promoções',
      news: 'Novidades',
      aesthetic: 'Estética',
      surgery: 'Cirurgia',
      derm: 'Dermatologia'
    },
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
    appearance: {
      light: 'Claro',
      dark: 'Escuro',
      highContrast: 'Alto Contraste',
      christmas: 'Natal',
      newYear: 'Ano Novo'
    }
  },
  themeBuilder: {
    tabs: {
      full: 'Tema completo',
      filtered: 'Por paleta e aparência'
    },
    title: 'Construtor de Tema',
    themeLabel: 'Tema',
    paletteLabel: 'Paleta de Cores:',
    appearanceLabel: 'Aparência',
    bg1: 'Fundo 1',
    bg2: 'Fundo 2',
    bg3: 'Fundo 3',
    copyJson: 'Copiar JSON',
    copied: 'Copiado!',
    globalAppearance: 'Aparência Global',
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
      name: 'Nome do Tema:',
      description: 'Descrição do tema',
      status: 'Status do Tema:',
      active: 'Ativo',
      inactive: 'Inativo',
      primary: 'Cor Primária:',
      secondary: 'Cor Secundária:',
      bright: 'Cor de Destaque:',
      background: 'Cor de Fundo:',
      reset: 'Redefinir'
    },
    colorFields: {
      background: 'Fundo:',
      text: 'Texto:',
      border: 'Borda:',
      shadow: 'Sombra:',
      title: 'Título:',
      subtitle: 'Subtítulo:',
      icon: 'Ícone Principal:',
      emphasis: 'Ênfase:'
    }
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
      profitMargin: 'Margem de Lucro',
      totalAppointments: 'Total Appointments',
      confirmationRate: 'Confirmation Rate',
      noShowRate: 'No-Show Rate',
      reschedules: 'Reschedules',
      cancellations: 'Cancellations',
      newPatients: 'New Patients',
      occupancyRate: 'Occupancy Rate',
      avgTimePerConsult: 'Average Time/Consult'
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
    series: {
      recurring: 'Recorrente',
      new: 'Nova',
      revenue: 'Faturamento',
      sessions: 'Sessões',
      appointments: 'Appointments',
      confirmed: 'Confirmed',
      noShow: 'No-Show',
      cancelled: 'Cancellations',
      rescheduled: 'Reschedules'
    },
    paymentMethods: {
      credit_card: 'Cartão de Crédito',
      pix: 'Pix'
    },
    deltaSuffix: 'p.p. vs previous week',
    recentAppointments: 'Recent Appointments'
  },
  experience: {
    title: 'Experiência do Paciente',
    subtitle: 'Métricas de satisfação e relacionamento com pacientes',
    actions: {
      feedback: 'Feedback',
      npsSurvey: 'Pesquisa NPS'
    },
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
    recentFeedbacks: {
      title: 'Feedbacks Recentes',
      subtitle: 'Últimos feedbacks de satisfação'
    },
    seeAll: 'Ver Todos',
    item: {
      patient: 'Paciente'
    },
    badge: {
      procedure: 'Procedimento'
    },
    feedback: {
      sampleExcellentResults: 'Experiência excelente, resultados perceptíveis.'
    }
  },
  lookups: {
    appointment_status: {
      confirmed: 'Confirmado',
      pending: 'Pendente',
      rescheduled: 'Rescheduled',
      completed: 'Completed',
      canceled: 'Canceled',
      no_show: 'No-Show'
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
    },
    status: {
      active: 'Ativo',
      inactive: 'Inativo',
      draft: 'Draft'
    },
    role_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    service_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    service_category_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    transaction_status: {
      pending: 'Pending',
      paid: 'Paid',
      failed: 'Failed',
      refunded: 'Refunded'
    },
    plan_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    module_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    notification_status: {
      unread: 'Unread',
      read: 'Read'
    },
    notification_category: {
      appointments: 'Schedule',
      financial: 'Finance',
      system: 'System',
      compliance: 'Compliance'
    },
    notification_subcategory: {
      generic: 'Generic',
      'booking-created': 'Booking created',
      'booking-updated': 'Booking updated',
      'booking-cancelled': 'Booking cancelled',
      'payment-received': 'Payment received',
      'invoice-overdue': 'Invoice overdue',
      'system-alert': 'System alert',
      'security-warning': 'Security warning'
    },
    schedule_status: {
      available: 'Available',
      unavailable: 'Unavailable'
    },
    package_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    },
    item_status: {
      active: 'Ativo',
      inactive: 'Inativo'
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
    series: {
      revenue: 'Faturamento',
      sessions: 'Sessões',
      recurring: 'Recorrente',
      new: 'Nova'
    },
    paymentMethods: {
      credit_card: 'Cartão de Crédito',
      pix: 'Pix'
    },
    topBadge: 'Top',
    performedCount: '{count} procedimentos realizados'
  },
  Commons: {
    button: {
      aplicar: 'Aplicar',
      editar: 'Editar',
      ver: 'Ver',
      salvar: 'Salvar',
      restaurar_padroes: 'Restaurar Padrões',
      gradiente: 'Gradient',
      cor_solida: 'Solid Color',
      copiar_json: 'Copy JSON',
      exportar_css: 'Export CSS',
      fechar: 'Close',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      enviar: 'Send',
      enviar_multiplos: 'Send multiple',
      inbox: 'Inbox',
      zero: 'Zero',
      overflow_10: 'Overflow 10',
      overflow_99: 'Overflow 99',
      notificacoes: 'Notifications',
      offset: 'Offset',
      custom_color: 'Custom color',
      adicionar_item: 'Add item',
      perfil_square: 'Square profile',
      inicial_circular: 'Circular initial',
      imagem_grande: 'Large image',
      emoji_pequeno: 'Small emoji'
    },
    nextBirthdays: 'Próximos aniversários',
    nextBirthdaysSubtitle: 'Pacientes que fazem aniversário em breve',
    financeBalance: 'Balanço financeiro',
    financeBalanceSubtitle: 'Entradas e saídas consolidadas',
    cashflowTitle: 'Fluxo de caixa',
    cashflowSubtitle: 'Receitas e despesas',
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
    donutTitle: 'Distribuição',
    donutSubtitle: 'Composição por categoria',
    text: {
      recomendacoes_pre_sessao: 'Pre-Session Recommendations',
      recomendacoes_pos_sessao: 'Post-Session Recommendations',
      profissionais: 'Professionals',
      sem_detalhes: 'No details',
      tema_claro: 'Light theme',
      tema_escuro: 'Dark theme',
      resultado: 'Result',
      resultado_1: 'Result 1',
      resultado_2: 'Result 2',
      plano_ativo: 'Active Plan:',
      carregando: 'Carregando',
      preview: 'Visualizar',
      erro_simples: 'Erro simples',
      erro_multiplo: 'Erro múltiplo',
      upload: 'Enviar',
      tag: 'Tag',
      sucesso: 'Sucesso',
      processando: 'Processando',
      erro: 'Erro',
      aviso: 'Aviso',
      nenhuma_camada: 'Nenhuma camada',
      duplicar_camada: 'Duplicar camada',
      copiar_estilo: 'Copiar estilo',
      colar_estilo: 'Colar estilo',
      visibilidade: 'Visibilidade',
      excluir_camada: 'Excluir camada',
      escuro: 'Escuro',
      claro: 'Claro',
      nome_completo: 'Nome completo',
      telefone: 'Telefone',
      profissionais_associados: 'Profissionais associados',
      nenhum_profissional_associado: 'Nenhum profissional associado',
      recomendacoes_pre_venda: 'Recomendacoes pre venda',
      recomendacoes_pos_venda: 'Recomendacoes pos venda',
      no_professionals: 'No professionals'
    },
    heading: {
      resultado_final: 'Final Result',
      modal_xs: 'Modal xs',
      modal_sm: 'Modal sm',
      md_completo: 'Md completo',
      tela_cheia: 'Tela cheia',
      rodape_custom: 'Rodape custom',
      sem_rodape: 'Sem rodape',
      drawer_direita: 'Drawer direita',
      drawer_esquerda: 'Drawer esquerda',
      drawer_topo: 'Drawer topo',
      drawer_fundo: 'Drawer fundo',
      drawer_acoes: 'Drawer acoes',
      md_sub: 'Md sub',
      modal_api: 'Modal api',
      drawer_api: 'Drawer api',
      layout: 'Layout',
      efeitos: 'Efeitos'
    },
    label: {
      quantidade: 'Quantidade',
      preco_unitario: 'Preço unitário',
      valor: 'Valor',
      status: 'Status',
      mesclagem: 'Mesclagem',
      hex_code: 'Hex code'
    },
    placeholder: {
      repetir: 'Repetir'
    }
  },
  finance: {
    income: 'Entradas',
    expenses: 'Saídas',
    balance: 'Saldo',
    title: 'Financial Metrics',
    subtitle: 'Track your clinic financial performance',
    cards: {
      totalRevenue: 'Total Revenue',
      recurringRevenue: 'Recurring Revenue',
      averageTicket: 'Average Ticket',
      growth: 'Growth',
      newRevenue: 'New Revenue',
      conversion: 'Conversion',
      pendingValue: 'Pending Value',
      profitMargin: 'Profit Margin'
    },
    areaTitle: 'Recurring vs New Revenue',
    areaSubtitle: 'Monthly evolution by type',
    donutTitle: 'Payment Methods',
    donutSubtitle: 'Distribution by payment method',
    barTitle: 'Revenue by Procedure',
    barSubtitle: 'Revenue and sessions by type',
    recentTransactions: 'Recent Transactions',
    recentSubtitle: 'Latest movements',
    seeAll: 'See All',
    patient: 'Patient',
    series: {
      recurring: 'Recurring',
      new: 'Novo',
      revenue: 'Revenue',
      sessions: 'Sessions'
    },
    paymentMethods: {
      credit_card: 'Credit Card',
      pix: 'Pix'
    }
  },
  weekdaysShort: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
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
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Sem Recomendações Pré/Pós Sessão',
              sem_recomendacoes_pre_sessao: 'Sem Recomendações Pré Sessão',
              sem_recomendacoes_pos_sessao: 'Sem Recomendações Pós Sessão'
            }
          }
        }
      }
    },
    Sales: {
      Ui: {
        Forms: {
          SaleRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Sem recomendacoes pre pos',
              sem_recomendacoes_pre_venda: 'Sem recomendacoes pre venda',
              sem_recomendacoes_pos_venda: 'Sem recomendacoes pos venda'
            }
          }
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
  },
  components: {
    catalog: {
      title: 'Component Catalog',
      subtitle: 'UI Components Overview',
      tabs: {
        buttons: 'Buttons',
        modals: 'Modals',
        form: 'Forms',
        avatar: 'Avatar',
        tabs: 'Tabs',
        tagsBadges: 'Tags & Badges',
        notifications: 'Notifications',
        collapse: 'Collapse',
        stats: 'Statistics',
        charts: 'Charts',
        icons: 'Icons'
      }
    },
    buttons: {
      title: 'Buttons',
      subtitle: 'Button variations and states',
      paletteTitle: 'Color Palette ({appearance})',
      paletteSubtitle: 'Color variations for {appearance} style',
      specialized: {
        title: 'Buttons with special features',
        subtitle: 'Buttons that allow selection of date, date range, time, time range, single and multiple option selector',
        singleSelection: 'Single Selection',
        multipleSelection: 'Multiple Selection',
        types: {
          consultation: 'Consultation',
          procedure: 'Procedure'
        },
        categories: {
          promotions: 'Promotions',
          news: 'News',
          aesthetic: 'Aesthetic',
          surgical: 'Surgical',
          dermatological: 'Dermatological'
        }
      },
      default: {
        title: 'Standard button appearance by function',
        subtitle: 'Standard styles for buttons with specific functionalities',
        register: 'Register',
        update: 'Atualizar',
        primary: 'Primary',
        secondary: 'Secondary',
        confirm: 'Confirm',
        info: 'Info',
        warning: 'Warning'
      }
    },
    notifications: {
      titleHeader: 'Notifications',
      subtitleHeader: 'Examples and presets',
      types: 'Types',
      typesSubtitle: 'Success, error, warning, info',
      positions: 'Positions',
      positionsSubtitle: 'Screen corners',
      duration: 'Duração',
      durationSubtitle: 'Auto close time',
      auto4s: 'Auto 4s',
      long10s: 'Long 10s',
      noAutoClose: 'No auto close',
      closableStyle: 'Closable & Style',
      closableStyleSubtitle: 'Messages with X and custom style',
      closable: 'Closable',
      styled: 'Styled',
      updateByKey: 'Update by key',
      updateContent: 'Update content of open notification',
      open: 'Open',
      update: 'Atualizar',
      multiple: 'Multiple',
      batch: 'Batch',
      open5: 'Open 5',
      open5Long: 'Open 5 (long)',
      messageOf: 'Message of {type}',
      positionOf: 'Position: {pos}',
      content: 'Sample content',
      durationOf: 'Duration: {d}s',
      closeableDesc: 'User can close',
      customStyle: 'With custom style',
      loading: 'Loading...',
      wait: 'Please wait...',
      done: 'Done',
      updated: 'Atualizado',
      saved: 'Saved successfully',
      savedDesc: 'Changes persisted',
      serverError: 'Server error',
      tryLater: 'Try again later',
      tip: 'Tip',
      useFilters: 'Use filters to refine search',
      warning: 'Attention',
      pendingConfig: 'Pending configurations',
      deleted: 'Deleted',
      deletedDesc: 'Record deleted successfully',
      confirmSave: 'Confirm save?',
      playgroundTitle: 'Notifications Playground',
      playgroundSubtitle: 'Configure and open',
      long: 'Long',
      category: 'Categoria',
      subcategory: 'Subcategory',
      actions: 'Ações',
      open3: 'Open 3',
      title: 'Título',
      description: 'Descrição',
      presetSuccess: 'Save success',
      presetError: 'Server error',
      presetInfo: 'Informative tip',
      presetWarning: 'Persistent warning'
    },
    form: {
      selectFile: 'Select',
      draggerClickOrDrag: 'Click or drag file to this area',
      draggerHint: 'Support for single or bulk upload',
      preview: 'Visualizar',
      confirmDeleteTitle: 'Are you sure?',
      confirmDeleteMessage: 'Do you want to remove this image permanently?',
      validation: 'Validation',
      validationSubtitle: 'Form, rules and states',
      name: 'Name',
      yourName: 'Your name',
      email: 'Email',
      emailPlaceholder: 'email@example.com',
      age: 'Age',
      errorName: 'Enter the name',
      errorEmail: 'Invalid email',
      errorAge: 'Invalid age',
      feedbackTitle: 'Form Feedback',
      feedbackSubtitle: 'help and validateStatus',
      user: 'User',
      ok: 'Ok',
      min3: 'Minimum 3 characters',
      emailSuggested: 'Suggested email format: name@domain',
      dependenciesTitle: 'Form Dependencies',
      dependenciesSubtitle: 'Conditional fields and dynamic rules',
      hasPet: 'Has a pet?',
      yes: 'Sim',
      no: 'Não',
      petName: 'Pet name',
      errorPetName: 'Enter the pet name',
      petNamePlaceholder: 'e.g., Rex',
      petAge: 'Pet age',
      errorPetAge: 'Enter the age',
      advancedTitle: 'Advanced Validation',
      advancedSubtitle: 'Validate and feedback',
      password: 'Password',
      validate: 'Validate',
      errorUser: 'Enter the user',
      errorPassMin6: 'Minimum 6 characters',
      formValid: 'Form valid',
      fixErrors: 'Fix the errors',
      uploadBeforeTitle: 'Upload Before',
      uploadBeforeSubtitle: 'Validations before upload',
      onlyImagesUnder2mb: 'Only images under 2MB',
      onlyPdf: 'Only PDF',
      errorNotImage: 'File is not an image',
      errorImageTooBig: 'Image bigger than 2MB',
      errorOnlyPdf: 'Only PDF',
      rateAdvancedTitle: 'Advanced Rate',
      rateAdvancedSubtitle: 'Tooltips and count',
      tooltipsCustom: 'Custom tooltips',
      rateWorst: 'worst',
      rateBad: 'bad',
      rateOk: 'ok',
      rateGood: 'good',
      rateExcellent: 'excellent',
      count10: 'Count=10',
      switchAdvancedTitle: 'Advanced Switch',
      switchAdvancedSubtitle: 'States and loading',
      loading: 'Carregando',
      disabled: 'Disabled',
      sizeSmall: 'Size small',
      withLabels: 'With labels',
      inputTitle: 'Input',
      inputSubtitle: 'Input, Number, Date/Time and AutoComplete',
      text: 'Text',
      textPlaceholder: 'Type',
      textarea: 'Textarea',
      describePlaceholder: 'Describe',
      number: 'Number',
      date: 'Date',
      datetime: 'Date/Time',
      time: 'Time',
      autocomplete: 'AutoComplete',
      autocompleteSubtitle: 'Assisted search',
      basic: 'Basic',
      manyOptions: 'With many options',
      noOptionsFree: 'No options (free)',
      typeFreely: 'Type freely',
      placeholderCustom: 'Custom placeholder',
      searchTechnologies: 'Search technologies',
      toggleTitle: 'Toggle',
      toggleSubtitle: 'Checkbox and Switch',
      checkboxBasic: 'Basic checkbox',
      acceptTerms: 'Accept terms',
      checkboxDisabled: 'Disabled checkbox',
      option: 'Option',
      switchBasic: 'Basic switch',
      switchWithLabels: 'Switch with labels',
      on: 'On',
      off: 'Off',
      switchSmall: 'Small switch',
      choiceTitle: 'Choice',
      choiceSubtitle: 'Radio and Checkbox Group',
      radioHorizontal: 'Horizontal radio',
      radioVertical: 'Vertical radio',
      radioButtons: 'Radio with buttons',
      checkboxGroup: 'Checkbox Group',
      checkboxGroupVertical: 'Checkbox Group (vertical)',
      optionA: 'Option A',
      optionB: 'Option B',
      optionC: 'Option C',
      scaleTitle: 'Scale',
      scaleSubtitle: 'Rate and Slider',
      rateBasic: 'Basic rate',
      rateAllowHalf: 'Rate allow half',
      sliderBasic: 'Basic slider',
      sliderRange: 'Slider range',
      sliderWithMarks: 'Slider with marks',
      uploadTitle: 'Enviar',
      uploadSubtitle: 'Upload variations',
      uploadSimple: 'Simple upload (button)',
      uploadMultiple: 'Multiple upload',
      uploadPictureCard: 'Upload picture-card',
      uploadWithAccept: 'Upload with accept',
      uploadWithMaxCount: 'Upload with maxCount',
      selectMaxTag: {
        title: 'Select maxTag',
        subtitle: 'Tag limits',
        count2: 'maxTagCount=2',
        textLength4: 'maxTagTextLength=4',
        placeholder: 'maxTagPlaceholder',
        more: '+ more'
      },
      selectResponsive: {
        title: 'Responsive Select',
        subtitle: 'Width controlled by container',
        container: 'Responsive container',
        fullWidth: 'Full width'
      },
      selectVirtual: {
        title: 'Select width & virtual',
        subtitle: 'dropdownMatchSelectWidth and virtual',
        noMatchWidth: 'dropdownMatchSelectWidth=false',
        noVirtual: 'virtual=false',
        item: 'Item'
      },
      selectTag: {
        title: 'Select tag render',
        subtitle: 'Tag customization',
        multipleRender: 'Multiple render',
        removable: 'Removable tags'
      },
      selectLabelInValue: {
        title: 'Select labelInValue',
        subtitle: 'Values with coupled label',
        single: 'Single with labelInValue',
        multiple: 'Multiple with labelInValue',
        searchLabel: 'Search by label',
        searchValue: 'Search by value',
        allowClear: 'With allowClear'
      },
      select: {
        title: 'Select',
        subtitle: 'Select, TreeSelect and Cascader',
        simple: 'Simple Select',
        multiple: 'Multiple Select',
        tags: 'Tags Select',
        tree: 'TreeSelect',
        cascader: 'Cascader',
        placeholder: 'Choose',
        multiPlaceholder: 'Multi',
        tagsPlaceholder: 'Tags',
        treePlaceholder: 'Tree',
        cascaderPlaceholder: 'Cascade'
      },
      selectDropdown: {
        title: 'Select dropdownRender',
        subtitle: 'Custom Dropdown',
        extraAction: 'Dropdown with extra action',
        newItemPlaceholder: 'New item',
        add: 'Adicionar',
        infoContent: 'Dropdown with info content',
        selectItem: 'Select an item',
        endMenu: 'End of menu'
      },
      selectAdvanced: {
        title: 'Advanced Select',
        subtitle: 'Remote filters and states',
        remoteFilter: 'Remote filter',
        loading: 'Carregando',
        none: 'No result',
        errorState: 'Error state',
        fieldWithError: 'Field with error',
        warningState: 'Warning state',
        fieldWithWarning: 'Field with warning',
        inputWithAddons: 'Input with addons',
        site: 'Site',
        inputWithPrefixSuffix: 'Input with prefix/suffix',
        value: 'Value'
      },
      datesTitle: 'Dates',
      datesSubtitle: 'Date, Time and Range Input',
      dateDay: 'Date (Day)',
      range: 'Range',
      week: 'Week',
      month: 'Month',
      quarter: 'Quarter',
      year: 'Year',
      dateAdvancedTitle: 'Advanced Dates',
      dateAdvancedSubtitle: 'Dates with rules and presets',
      dateDisabledWeekends: 'Date (Weekends disabled)',
      datetimeDisabledTime: 'Date and Time (Disabled times)',
      rangeQuickPresets: 'Range with Presets',
      yearDisabledPast: 'Year (Past disabled)',
      last30Days: 'Last 30 days',
      timeTitle: 'Time',
      timeSubtitle: 'Time Input',
      timeBasic: 'Basic time',
      withSeconds: 'With seconds',
      twelveHours: '12 Hours',
      minuteStep: 'Minute step',
      uploadDraggerTitle: 'Upload Dragger',
      uploadDraggerSubtitle: 'Drag and drop area',
      draggerSimple: 'Simple Dragger',
      draggerMultiple: 'Multiple Dragger',
      draggerWithAccept: 'Dragger with accept',
      draggerWithMaxCount: 'Dragger with maxCount',
      draggerWithPictureList: 'Dragger with picture list',
      uploadPreviewTitle: 'Upload Preview',
      uploadPreviewSubtitle: 'Image preview',
      pictureListWithPreview: 'Picture list with preview',
      pictureCardWithPreview: 'Picture card with preview',
      uploadPreview: 'Visualizar',
      formLayout: {
        title: 'Form Layouts',
        subtitle: 'Horizontal and inline',
        horizontal: 'Horizontal',
        inline: 'Inline',
        search: 'Buscar',
        filter: 'Filtrar',
        active: 'Ativo',
        inactive: 'Inativo'
      },
      transfer: {
        title: 'Transfer',
        subtitle: 'Move items between lists',
        disabledItems: 'Transfer with disabled items',
        noSearch: 'Transfer without search',
        manyItems: 'Transfer with many items',
        customTitles: 'Transfer custom titles',
        source: 'Source',
        target: 'Target',
        available: 'Available',
        selected: 'Selected'
      },
      cascader: {
        title: 'Cascader',
        subtitle: 'Cascade selection',
        basic: 'Basic',
        withSearch: 'With search',
        disabled: 'Disabled',
        clear: 'Clear',
        expandOnHover: 'Expand on hover',
        advancedTitle: 'Advanced Cascader',
        advancedSubtitle: 'Advanced selection',
        changeOnSelect: 'Change on select',
        showSearchFilter: 'Show search filter',
        displayRenderCustom: 'Display render custom'
      },
      treeSelect: {
        title: 'TreeSelect',
        subtitle: 'Tree selection',
        basic: 'Basic',
        multiple: 'Multiple',
        checkable: 'Checkable',
        search: 'Buscar',
        labelInValue: 'Label In Value',
        advancedTitle: 'Advanced TreeSelect',
        advancedSubtitle: 'Advanced tree',
        showLine: 'Show line',
        treeDefaultExpandAll: 'Expand all by default',
        treeNodeFilterTitle: 'Filter by title',
        dropdownStyleCustom: 'Custom dropdown style'
      },
      sliderAdvanced: {
        title: 'Advanced Slider',
        subtitle: 'Slider variations',
        vertical: 'Vertical',
        reverse: 'Reverse'
      },
      formPlayground: {
        title: 'Fields Playground',
        subtitle: 'Adjust props and visualize',
        input: 'Input',
        select: 'Select',
        toggle: 'Toggle',
        upload: 'Enviar',
        placeholder: 'Placeholder',
        min: 'Min',
        max: 'Max',
        step: 'Step',
        preview: 'Visualizar',
        choose: 'Choose',
        accept: 'Accept',
        adjustProps: 'Adjust props'
      },
      formTab: {
        title: 'Form',
        subtitle: 'Global fields collection'
      },
      status: 'Status'
    },
    modals: {
      title: 'Modals',
      subtitle: 'Encapsulations and Modal/Drawer variations',
      quickRegister: 'Quick Register',
      variants: {
        card: {
          title: 'Modal/Drawer variations',
          subtitle: 'Demonstration of sizes, header, footer and placements'
        },
        buttons: {
          modalApi: 'Modal API',
          drawerApi: 'Drawer API'
        },
        items: {
          xsIcon: {
            label: 'Modal XS (icon)',
            title: 'Modal XS',
            subtitle: 'With icon'
          },
          sm: {
            label: 'Modal SM',
            title: 'Modal SM'
          },
          mdSubActions: {
            label: 'Modal MD (sub+actions)',
            title: 'MD Complete',
            subtitle: 'With subtitle'
          },
          lgMaskOff: {
            label: 'Modal LG mask off',
            title: 'LG'
          },
          xlClosableOff: {
            label: 'Modal XL closable off',
            title: 'XL'
          },
          fullLong: {
            label: 'Modal FULL',
            title: 'Full Screen'
          },
          mdFooterCustom: {
            label: 'Modal MD footer custom',
            title: 'Footer custom'
          },
          mdNoFooter: {
            label: 'Modal MD no footer',
            title: 'No footer'
          },
          drawerRightSm: {
            label: 'Drawer Right SM',
            title: 'Drawer Right'
          },
          drawerLeftSm: {
            label: 'Drawer Left SM',
            title: 'Drawer Left'
          },
          drawerTopMd: {
            label: 'Drawer Top MD',
            title: 'Drawer Top'
          },
          drawerBottomMd: {
            label: 'Drawer Bottom MD mask off',
            title: 'Drawer Bottom'
          },
          drawerRightLg: {
            label: 'Drawer Right LG (actions)',
            title: 'Drawer Actions'
          },
          mdSubtitleOnly: {
            label: 'Modal MD (sub)',
            title: 'MD Sub',
            subtitle: 'Subtitle only'
          },
          smNoIcon: {
            label: 'Modal SM (no icon)',
            title: 'SM No Icon'
          }
        },
        table: {
          title: 'Variations Summary',
          subtitle: 'Table of props used in each example',
          columns: {
            key: 'Key',
            type: 'Type',
            size: 'Size',
            placement: 'Placement',
            title: 'Título',
            subtitle: 'Subtítulo',
            icon: 'Icon',
            actions: 'Ações',
            footer: 'Footer',
            closable: 'Closable',
            maskClosable: 'Mask Closable'
          },
          values: {
            yes: 'Sim',
            no: 'Não',
            default: 'default'
          }
        },
        customFooter: {
          text: 'Custom footer',
          cancel: 'Cancelar',
          save: 'Salvar',
          actions: 'Ações'
        },
        api: {
          modal: {
            label: 'Type something',
            placeholder: 'Text',
            title: 'Modal API',
            subtitle: 'Opened via composable',
            close: 'Close'
          },
          drawer: {
            label: 'Content',
            placeholder: 'Text',
            title: 'Drawer API',
            subtitle: 'Right',
            close: 'Close'
          }
        }
      },
      newUserModal: 'New user modal',
      newUserDrawer: 'New user drawer',
      openViaApi: 'Open via api',
      newUser: 'New user',
      formDemo: 'Form demo',
      drawerDemo: 'Drawer demo',
      programmaticApi: 'Programmatic api',
      api: 'Api'
    },
    collapse: {
      title: 'Collapse Playground',
      subtitle: 'Configure and preview',
      accordion: 'accordion',
      bordered: 'bordered',
      panelsPlaceholder: 'panels',
      expandIcon: 'expandIcon custom',
      active: 'Ativo',
      openAll: 'Open all',
      closeAll: 'Close all',
      open23: 'Open 2 and 3',
      panel: 'Panel',
      content: 'Content',
      titleHeader: 'Título do cabeçalho',
      subtitleHeader: 'Subtítulo do cabeçalho',
      standard: 'Padrão',
      multipleOpen: 'Múltiplos abertos',
      accordionHeader: 'Cabeçalho do acordeão',
      onlyOneOpen: 'Apenas um aberto',
      nested: 'Aninhado',
      nestedInside: 'Aninhado dentro',
      noBorder: 'Sem borda',
      customIcon: 'Ícone personalizado',
      dynamic: 'Dinâmico',
      tenPanels: 'Dez painéis',
      actives: 'Ativos',
      customStyle: 'Estilo personalizado',
      twoLayers: 'Duas camadas',
      doubleNested: 'Duplamente aninhado'
    },
    cardsTab: {
      title: 'Cards & Statistics',
      subtitle: 'Variations and types of reusable statistics cards'
    },
    cards: {
      headerGridSubtitle: 'All appearance combinations between body and header',
      example: 'Example',
      content: 'Content',
      paletteCombos: 'Combinations over color palette',
      paletteTitle: 'Appearance {appearance}',
      paletteSubtitle: 'More intense appearance with visual highlight',
      monthSales: 'Monthly sales',
      examples: 'Exemplos',
      softSubtitle: 'Subtítulo suave',
      headerVsBody: 'Cabeçalho vs corpo',
      headerVsBodySubtitle: 'Subtítulo cabeçalho vs corpo'
    },
    charts: {
      headerTitle: 'Charts',
      headerSubtitle: 'Reusable chart types and variations',
      lineTitle: 'Line Chart',
      donutRightTitle: 'Donut Chart (right)',
      barTitle: 'Bar Chart',
      mixedTitle: 'Mixed Chart (line + bars)',
      areaTitle: 'Area Chart',
      radialTitle: 'Radial Chart',
      heatmapTitle: 'Traffic Heatmap (week × hours)',
      radarTitle: 'Radar Chart',
      histogramTitle: 'Age Distribution',
      scatterTitle: 'Scatter Chart',
      bubbleTitle: 'Bubble Chart',
      treemapTitle: 'Revenue Treemap',
      boxplotTitle: 'Procedures BoxPlot',
      timelineTitle: 'Occupancy Timeline',
      gaugeTitle: 'Revenue Goal (Month)',
      waterfallTitle: 'Revenue – Contributions',
      candleTitle: 'Average Price per Day',
      annotations: {
        revenueGoal4000: 'Revenue Goal 4000',
        octoberCampaign: 'October Campaign',
        peakIncomeAlert: 'Peak income alert',
        novemberCampaign: 'November Campaign',
        appointmentsGoal100: 'Appointments Goal 100',
        blackFriday: 'Black Friday',
        maintenanceWindow: 'Maintenance window'
      },
      series: {
        consultations: 'Consultations',
        procedures: 'Procedimentos',
        revenue: 'Revenue',
        appointments: 'Appointments',
        completed: 'Completed',
        planned: 'Planned',
        actual: 'Actual',
        deltaRevenue: 'Δ Revenue',
        patients: 'Patients'
      },
      labels: {
        aesthetics: 'Aesthetics',
        health: 'Health',
        marketing: 'Marketing',
        finance: 'Finance',
        operations: 'Operations',
        consulta: 'Consultation',
        procedimento: 'Procedure',
        retorno: 'Return',
        appointment: 'Appointment',
        room1: 'Room 1',
        room2: 'Room 2',
        room3: 'Room 3'
      },
      waterfallCategories: {
        base: 'Base',
        promotions: 'Promotions',
        noShow: 'No-Show',
        upSell: 'Up-sell',
        cancellations: 'Cancellations',
        campaigns: 'Campaigns',
        adjustments: 'Adjustments'
      }
    },
    icons: {
      title: 'Icons',
      subtitle: 'Variations and types of reusable system icons',
      search: 'Search icon...',
      copied: 'Copied: {name}'
    },
    dashboard: {
      appearanceSoft: 'Aparência suave',
      appearanceSolid: 'Aparência sólida',
      appearanceOutline: 'Aparência contorno',
      appearanceGhost: 'Aparência fantasma'
    },
    tabs: {
      title: 'Título',
      subtitle: 'Subtítulo',
      centered: 'Centered',
      animated: 'Animated',
      count: 'Contagem',
      disableTab2: 'Disable tab2',
      tab: 'Tab',
      content: 'Content',
      presetDashboard: 'Preset dashboard',
      presetCardVertical: 'Preset card vertical',
      presetMany: 'Preset many',
      presetCentered: 'Preset centered'
    },
    tags: {
      title: 'Título',
      subtitle: 'Subtítulo',
      tagText: 'Tag text',
      closable: 'Closable',
      dot: 'Dot',
      count: 'Contagem',
      overflowCount: 'Overflow count',
      previewTag: 'Preview tag',
      previewBadge: 'Preview badge',
      badgeTarget: 'Badge target',
      status: 'Status',
      presetSuccess: 'Preset success',
      presetWarningDot: 'Preset warning dot',
      presetCounter: 'Preset counter'
    }
  },
  transactions: {
    title: 'Transactions',
    subtitle: 'Manage sale payments and receipts',
    searchPlaceholder: 'Search transactions by method or status...'
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Search results'
      }
    }
  },
  recentAppointmentsCount: '{count} appointments',
  charts: {
    waterfall: {
      contributions: 'Contributions'
    },
    histogram: {
      distribution: 'Distribution'
    },
    candlestick: {
      price: 'Preço'
    },
    timeline: {
      events: 'Events'
    },
    common: {
      series: 'Series {idx}'
    }
  },
  orders: {
    title: 'Orders',
    listTitle: 'Orders List',
    listSubtitle: 'Initial structure for filters and table.'
  },
  appointments: {
    createTitle: 'Criar título',
    createSubtitle: 'Criar subtítulo',
    fields: {
      startTime: 'Hora de início',
      endTime: 'Hora de término',
      userPatientId: 'ID do paciente',
      userId: 'ID do usuário',
      serviceId: 'ID do serviço',
      notesPublic: 'Observações públicas',
      notesPrivate: 'Observações privadas'
    },
    created: 'Criado',
    saveFailed: 'Falha ao salvar',
    editTitle: 'Editar título',
    editSubtitle: 'Editar subtítulo',
    updated: 'Atualizado',
    title: 'Título',
    subtitle: 'Subtítulo',
    searchPlaceholder: 'Digite para buscar'
  },
  api_keys: {
    newApiKey: 'Nova chave API',
    editApiKey: 'Editar chave API',
    editingApiKey: 'Editando chave API',
    creatingNewApiKey: 'Criando nova chave API',
    secretCreated: 'Segredo criado',
    secretCreatedDescription: 'Guarde este segredo em local seguro. Ele não será exibido novamente.',
    copySecret: 'Copiar segredo',
    secretWarning: 'Aviso de segredo',
    form: {
      name: 'Name',
      namePlaceholder: 'Name placeholder',
      expiresAt: 'Expires at',
      expiresAtHelp: 'Expires at help'
    },
    fullApiKey: 'Full api key',
    scopes: 'Scopes',
    emptyState: {
      actionButton: 'Action button',
      title: 'Título',
      description: 'Descrição'
    },
    revoked: 'Revoked'
  },
  Sales: {
    Edit: {
      text: {
        itens_da_venda: 'Itens da venda'
      }
    }
  },
  ThemeBuilder: {
    Components: {
      BackgroundPicker: {
        text: {
          cria_uma_copia_exata: 'Cria uma copia exata',
          camada_e_a_insere: 'Camada e a insere',
          copia_as_configuracoes_desta: 'Copia as configuracoes desta',
          para_a_area_de: 'Para a area de',
          aplica_o_estilo_copiado: 'Aplica o estilo copiado',
          camada_substituindo_configuracoes: 'Camada substituindo configuracoes',
          mover_para_cima: 'Mover para cima',
          move_esta_camada_para: 'Move esta camada para',
          superior_alterando_a_renderizacao: 'Superior alterando a renderizacao',
          mover_para_baixo: 'Mover para baixo',
          inferior_alterando_a_renderizacao: 'Inferior alterando a renderizacao',
          alterna_a_exibicao_desta: 'Alterna a exibicao desta',
          no_resultado_final: 'No resultado final',
          remove_permanentemente_esta: 'Remove permanentemente esta',
          camada_da_composicao: 'Camada da composicao',
          nenhuma_camada_adicionada: 'Nenhuma camada adicionada',
          clique_para_enviar: 'Clique para enviar',
          selecione_uma_camada_para: 'Selecione uma camada para',
          use_o_menu_lateral: 'Use o menu lateral',
          voce_tem_certeza_que: 'Voce tem certeza que',
          esta_acao_nao_pode: 'Esta acao nao pode',
          voce_esta_prestes_a: 'Voce esta prestes a'
        },
        heading: {
          resumo_das_camadas: 'Resumo das camadas'
        },
        label: {
          arquivo_de_imagem: 'Arquivo de imagem',
          seletor_de_cor: 'Seletor de cor',
          editor_de_gradiente: 'Editor de gradiente'
        }
      },
      CardsTab: {
        CardColor: {
          text: {
            conteudo_do_card: 'Conteúdo do card'
          }
        }
      },
      Components2: {
        ComponentExamples: {
          text: {
            configuracao_padrao_do_componente: 'Configuracao padrao do componente'
          }
        }
      },
      GradientPicker: {
        text: {
          transparencia_do_ponto: 'Transparencia do ponto',
          preview_do_gradiente: 'Preview do gradiente'
        }
      }
    }
  },
  passwords: {
    token: 'Token'
  },
  userProfessionals: {
    specialization: 'Especialização',
    licenseNumber: 'Número de registro',
    bio: 'Biografia'
  },
  Phone: 'Telefone',
  'Enter phone': 'Digite o telefone'
};

export default ptBR;
