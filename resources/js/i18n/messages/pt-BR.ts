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
    tooBig: 'Valor muito grande',
    passwordsMismatch: 'As senhas não coincidem'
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
          background_f7f7f7_border_radius: 'Fundo f7f7f7 e arredondamento'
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
      label: 'Segmento de Mercado',
      placeholder: 'Selecione um segmento'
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
        placeholder: 'exemplo.email.com'
      },
      password: {
        label: 'Senha',
        placeholder: 'Sua senha'
      },
      passwordChange: {
        placeholder: 'Deixe em branco para não alterar'
      },
      passwordConfirmation: {
        label: 'Confirmar Senha',
        placeholder: 'Repita a senha'
      },
      phone: {
        label: 'Telefone',
        placeholder: '+00 (00) 00000-0000'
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
        title: 'Perfis de Usuário',
        createTitle: 'Criar Perfil',
        createSubtitle: 'Cadastrar um novo perfil de acesso',
        editTitle: 'Editar Perfil',
        editSubtitle: 'Editar permissões do perfil',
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
      },
      silent_attach_info: 'Usuário já cadastrado na plataforma. Será vinculado à sua clínica com as credenciais existentes.',
      silent_attach_credentials_info: 'Usuário já possui acesso. As credenciais atuais serão mantidas.'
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
  invite: {
    title: 'Aceitar convite',
    subtitle: 'Você foi convidado para participar de {business}.',
    subtitleGeneric: 'Você foi convidado para participar da equipe.',
    accept: 'Aceitar convite',
    invalidTitle: 'Convite inválido',
    invalid: 'Este convite é inválido, já foi utilizado ou expirou.',
    success: 'Convite aceito! Redirecionando para o login...',
    error: 'Não foi possível aceitar o convite. Tente novamente.',
    toLogin: 'Ir para o login'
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
    appointments: 'Agendamentos',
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
    created_at: 'Criado em',
    verified: 'Verificado',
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
      activePatients: 'Pacientes Ativos',
      averageTicket: 'Ticket Médio'
    },
    title: 'Dashboard',
    subtitle: 'Visão geral da sua clínica estética',
    tabs: {
      title: 'Playground de Abas',
      subtitle: 'Configure as abas',
      centered: 'centralizado',
      animated: 'animado',
      count: 'Quantidade',
      disableTab2: 'Desativar Aba 2',
      tab: 'Aba',
      content: 'Conteúdo',
      presetDashboard: 'Dashboard',
      presetCardVertical: 'Card Vertical',
      presetMany: 'Muitas abas',
      presetCentered: 'Linha centralizada'
    },
    tags: {
      title: 'Playground de Tags e Badges',
      subtitle: 'Personalize',
      tagText: 'Texto da tag',
      closable: 'fechável',
      dot: 'ponto',
      count: 'Contagem',
      overflowCount: 'limite de exibição',
      previewTag: 'Visualizar Tag',
      previewBadge: 'Visualizar Badge',
      badgeTarget: 'Alvo da badge',
      status: 'Status',
      presetSuccess: 'Sucesso',
      presetWarningDot: 'Ponto de aviso',
      presetCounter: 'Contador 120/99'
    },
    lineTitle: 'Receita vs Atendimentos',
    lineSubtitle: 'Evolução mensal de receita e número de procedimentos',
    donutTitle: 'Procedimentos mais realizados (contagem)',
    donutSubtitle: 'Distribuição por tipo de procedimento'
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
      emergencyContactPhone: '+00 (00) 00000-0000',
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
    details: {
      title: 'Detalhes do Usuário'
    },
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
        title: 'Atualizar contexto',
        description: 'Sincronizar os dados do tenant atual antes de revisar a página.'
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
    },
    name: 'Nome',
    email: 'E-mail',
    phone: 'Telefone',
    role: 'Papel',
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
      unknownBusiness: 'Empresa desconhecida'
    },
    security: {
      title: 'Segurança e acesso',
      lastPasswordChange: 'Última alteração de senha',
      activeSessions: 'Sessões ativas',
      activeSessionsDescription: 'Gerencie dispositivos e navegadores conectados.',
      changePassword: 'Alterar senha',
      revokeSessions: 'Encerrar outras sessões'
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
      title: 'Nenhum serviço encontrado',
      description: 'Comece a organizar seus serviços criando o primeiro serviço.'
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
      totalAppointments: 'Total de Agendamentos',
      confirmationRate: 'Taxa de Confirmação',
      noShowRate: 'Taxa de No-Show',
      reschedules: 'Reagendamentos',
      cancellations: 'Cancelamentos',
      newPatients: 'Novos Pacientes',
      occupancyRate: 'Taxa de Ocupação',
      avgTimePerConsult: 'Tempo Médio/Consulta'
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
      appointments: 'Agendamentos',
      confirmed: 'Confirmado',
      noShow: 'No-Show',
      cancelled: 'Cancelados',
      rescheduled: 'Reagendados'
    },
    paymentMethods: {
      credit_card: 'Cartão de Crédito',
      pix: 'Pix'
    },
    deltaSuffix: 'p.p. vs semana anterior',
    recentAppointments: 'Agendamentos Recentes'
  },
  experience: {
    title: 'Experiência do Paciente',
    subtitle: 'Métricas de satisfação e relacionamento com pacientes',
    actions: {
      feedback: 'Feedback',
      npsSurvey: 'Pesquisa NPS'
    },
    feedbackModal: {
      title: 'Registrar feedback',
      subtitle: 'Registre o feedback recebido de um paciente',
      patient: 'Paciente',
      patientPlaceholder: 'Selecione o paciente',
      nps: 'NPS (0 a 10)',
      npsPlaceholder: 'Quão provável é recomendar?',
      rating: 'Avaliação',
      comment: 'Comentário',
      commentPlaceholder: 'Comentário do paciente (opcional)',
      isComplaint: 'Marcar como reclamação'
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
      rescheduled: 'Reagendado',
      completed: 'Concluído',
      canceled: 'Cancelado',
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
      pending: 'Pendente',
      paid: 'Pago',
      failed: 'Falhou',
      refunded: 'Reembolsado'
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
      unread: 'Não lida',
      read: 'Lida'
    },
    notification_category: {
      appointments: 'Agendamentos',
      financial: 'Financeiro',
      system: 'Sistema',
      compliance: 'Conformidade'
    },
    notification_subcategory: {
      generic: 'Genérico',
      'booking-created': 'Agendamento criado',
      'booking-updated': 'Agendamento atualizado',
      'booking-cancelled': 'Agendamento cancelado',
      'payment-received': 'Pagamento recebido',
      'invoice-overdue': 'Fatura vencida',
      'system-alert': 'Alerta do sistema',
      'security-warning': 'Aviso de segurança'
    },
    schedule_status: {
      available: 'Disponível',
      unavailable: 'Indisponível'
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
      gradiente: 'Gradiente',
      cor_solida: 'Cor Sólida',
      copiar_json: 'Copiar JSON',
      exportar_css: 'Exportar CSS',
      fechar: 'Fechar',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      enviar: 'Enviar',
      enviar_multiplos: 'Enviar Múltiplos',
      inbox: 'Caixa de Entrada',
      zero: 'Zero',
      overflow_10: 'Transbordo 10',
      overflow_99: 'Transbordo 99',
      notificacoes: 'Notificações',
      offset: 'Deslocamento',
      custom_color: 'Cor personalizada',
      adicionar_item: 'Adicionar item',
      perfil_square: 'Perfil quadrado',
      inicial_circular: 'Inicial circular',
      imagem_grande: 'Imagem grande',
      emoji_pequeno: 'Emoji pequeno'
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
      recomendacoes_pre_sessao: 'Recomendações pré-sessão',
      recomendacoes_pos_sessao: 'Recomendações pós-sessão',
      profissionais: 'Profissionais',
      sem_detalhes: 'Sem detalhes',
      tema_claro: 'Tema claro',
      tema_escuro: 'Tema escuro',
      resultado: 'Resultado',
      resultado_1: 'Resultado 1',
      resultado_2: 'Resultado 2',
      plano_ativo: 'Plano Ativo:',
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
      recomendacoes_pre_venda: 'Recomendações pré-venda',
      recomendacoes_pos_venda: 'Recomendações pós-venda',
      no_professionals: 'Nenhum profissional'
    },
    heading: {
      resultado_final: 'Resultado Final',
      modal_xs: 'Modal Extra Pequeno (xs)',
      modal_sm: 'Modal Pequeno (sm)',
      md_completo: 'Modal Completo',
      tela_cheia: 'Tela Cheia',
      rodape_custom: 'Rodapé Customizado',
      sem_rodape: 'Sem Rodapé',
      drawer_direita: 'Drawer Direita',
      drawer_esquerda: 'Drawer Esquerda',
      drawer_topo: 'Drawer Topo',
      drawer_fundo: 'Drawer Fundo',
      drawer_acoes: 'Drawer de Ações',
      md_sub: 'Modal Secundário',
      modal_api: 'Modal API',
      drawer_api: 'Drawer API',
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
    title: 'Métricas Financeiras',
    subtitle: 'Acompanhe o desempenho financeiro da sua clínica',
    cards: {
      totalRevenue: 'Receita Total',
      recurringRevenue: 'Receita Recorrente',
      averageTicket: 'Ticket Médio',
      growth: 'Crescimento',
      newRevenue: 'Nova Receita',
      conversion: 'Conversão',
      pendingValue: 'Valor Pendente',
      profitMargin: 'Margem de Lucro'
    },
    areaTitle: 'Receita Recorrente vs Nova',
    areaSubtitle: 'Evolução mensal por tipo',
    donutTitle: 'Métodos de Pagamento',
    donutSubtitle: 'Distribuição por método',
    barTitle: 'Receita por Procedimento',
    barSubtitle: 'Faturamento por tipo de serviço',
    recentTransactions: 'Transações Recentes',
    recentSubtitle: 'Últimas movimentações',
    seeAll: 'Ver Tudo',
    patient: 'Paciente',
    series: {
      recurring: 'Recorrente',
      new: 'Novo',
      revenue: 'Receita',
      sessions: 'Sessões'
    },
    paymentMethods: {
      credit_card: 'Cartão de Crédito',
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
              sem_recomendacoes_pre_pos: 'Sem recomendações pré/pós',
              sem_recomendacoes_pre_venda: 'Sem recomendações pré-venda',
              sem_recomendacoes_pos_venda: 'Sem recomendações pós-venda'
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
      title: 'Catálogo de Componentes',
      subtitle: 'Componentes reutilizáveis e documentação',
      tabs: {
        buttons: 'Botões',
        modals: 'Modais',
        form: 'Formulários',
        avatar: 'Avatar',
        tabs: 'Abas',
        tagsBadges: 'Tags e Badges',
        notifications: 'Notificações',
        collapse: 'Colapso',
        stats: 'Estatísticas',
        charts: 'Gráficos',
        icons: 'Ícones',
        tags: 'Tags',
        cards: 'Cards'
      }
    },
    buttons: {
      title: 'Botões',
      subtitle: 'Variações e estados de botões',
      paletteTitle: 'Paleta de Cores ({appearance})',
      paletteSubtitle: 'Variações de cor para o estilo {appearance}',
      specialized: {
        title: 'Especializados',
        subtitle: 'Botões que permitem seleção de data, intervalo de datas, hora, intervalo de horas, seletor de opção única e múltipla',
        singleSelection: 'Seleção Única',
        multipleSelection: 'Seleção Múltipla',
        types: {
          consultation: 'Consulta',
          procedure: 'Procedimento'
        },
        categories: {
          promotions: 'Promoções',
          news: 'Notícias',
          aesthetic: 'Estética',
          surgical: 'Cirúrgico',
          dermatological: 'Dermatológico'
        }
      },
      default: {
        title: 'Aparência padrão de botão por função',
        subtitle: 'Estilos padrão para botões com funcionalidades específicas',
        register: 'Cadastrar',
        update: 'Atualizar',
        primary: 'Primário',
        secondary: 'Secundário',
        confirm: 'Confirmar',
        info: 'Info',
        warning: 'Aviso'
      }
    },
    notifications: {
      titleHeader: 'Notificações',
      subtitleHeader: 'Exemplos e predefinições',
      types: 'Tipos',
      typesSubtitle: 'Sucesso, erro, aviso, info',
      positions: 'Posições',
      positionsSubtitle: 'Cantos da tela',
      duration: 'Duração',
      durationSubtitle: 'Tempo para fechamento automático',
      auto4s: 'Auto 4s',
      long10s: 'Longo 10s',
      noAutoClose: 'Sem fechamento automático',
      closableStyle: 'Fechável e Estilo',
      closableStyleSubtitle: 'Mensagens com X e estilo personalizado',
      closable: 'Fechável',
      styled: 'Estilizado',
      updateByKey: 'Atualizar por chave',
      updateContent: 'Atualizar conteúdo de notificação aberta',
      open: 'Abrir',
      update: 'Atualizar',
      multiple: 'Múltiplas',
      batch: 'Lote',
      open5: 'Abrir 5',
      open5Long: 'Abrir 5 (longas)',
      messageOf: 'Mensagem de {type}',
      positionOf: 'Posição: {pos}',
      content: 'Conteúdo de exemplo',
      durationOf: 'Duração: {d}s',
      closeableDesc: 'Usuário pode fechar',
      customStyle: 'Com estilo personalizado',
      loading: 'Carregando...',
      wait: 'Por favor, aguarde...',
      done: 'Concluído',
      updated: 'Atualizado',
      saved: 'Salvo com sucesso',
      savedDesc: 'Alterações persistidas',
      serverError: 'Erro de servidor',
      tryLater: 'Tente novamente mais tarde',
      tip: 'Dica',
      useFilters: 'Use filtros para refinar a busca',
      warning: 'Atenção',
      pendingConfig: 'Configurações pendentes',
      deleted: 'Excluído',
      deletedDesc: 'Registro excluído com sucesso',
      confirmSave: 'Confirmar salvamento?',
      playgroundTitle: 'Playground de Notificações',
      playgroundSubtitle: 'Configure e abra',
      long: 'Longo',
      category: 'Categoria',
      subcategory: 'Subcategoria',
      actions: 'Ações',
      open3: 'Abrir 3',
      title: 'Título',
      description: 'Descrição',
      presetSuccess: 'Sucesso ao salvar',
      presetError: 'Erro de servidor',
      presetInfo: 'Dica informativa',
      presetWarning: 'Aviso persistente'
    },
    form: {
      selectFile: 'Selecionar',
      draggerClickOrDrag: 'Clique ou arraste o arquivo para esta área',
      draggerHint: 'Suporte para upload único ou em lote',
      preview: 'Visualizar',
      confirmDeleteTitle: 'Você tem certeza?',
      confirmDeleteMessage: 'Deseja remover esta imagem permanentemente?',
      validation: 'Validação',
      validationSubtitle: 'Formulário, regras e estados',
      name: 'Nome',
      yourName: 'Seu nome',
      email: 'E-mail',
      emailPlaceholder: "email{'@'}exemplo.com",
      age: 'Idade',
      errorName: 'Insira o nome',
      errorEmail: 'E-mail inválido',
      errorAge: 'Idade inválida',
      feedbackTitle: 'Feedback do Formulário',
      feedbackSubtitle: 'ajuda e validateStatus',
      user: 'Usuário',
      ok: 'Ok',
      min3: 'Mínimo de 3 caracteres',
      emailSuggested: "Formato de e-mail sugerido: nome{'@'}dominio",
      dependenciesTitle: 'Dependências de Formulário',
      dependenciesSubtitle: 'Campos condicionais e regras dinâmicas',
      hasPet: 'Tem um animal de estimação?',
      yes: 'Sim',
      no: 'Não',
      petName: 'Nome do pet',
      errorPetName: 'Insira o nome do pet',
      petNamePlaceholder: 'ex: Rex',
      petAge: 'Idade do pet',
      errorPetAge: 'Insira a idade',
      advancedTitle: 'Validação Avançada',
      advancedSubtitle: 'Validar e feedback',
      password: 'Senha',
      validate: 'Validar',
      errorUser: 'Insira o usuário',
      errorPassMin6: 'Mínimo de 6 caracteres',
      formValid: 'Formulário válido',
      fixErrors: 'Corrija os erros',
      uploadBeforeTitle: 'Antes do Upload',
      uploadBeforeSubtitle: 'Validações antes de enviar',
      onlyImagesUnder2mb: 'Apenas imagens menores que 2MB',
      onlyPdf: 'Apenas PDF',
      errorNotImage: 'O arquivo não é uma imagem',
      errorImageTooBig: 'Imagem maior que 2MB',
      errorOnlyPdf: 'Apenas PDF permitido',
      rateAdvancedTitle: 'Avaliação Avançada',
      rateAdvancedSubtitle: 'Tooltips e contagem',
      tooltipsCustom: 'Tooltips personalizados',
      rateWorst: 'muito ruim',
      rateBad: 'ruim',
      rateOk: 'ok',
      rateGood: 'bom',
      rateExcellent: 'excelente',
      count10: 'Contagem=10',
      switchAdvancedTitle: 'Interruptor Avançado',
      switchAdvancedSubtitle: 'Estados e carregamento',
      loading: 'Carregando',
      disabled: 'Desativado',
      sizeSmall: 'Tamanho pequeno',
      withLabels: 'Com rótulos',
      inputTitle: 'Entrada',
      inputSubtitle: 'Texto, Número, Data/Hora e AutoComplete',
      text: 'Texto',
      textPlaceholder: 'Digitar',
      textarea: 'Área de texto',
      describePlaceholder: 'Descrever',
      number: 'Número',
      date: 'Data',
      datetime: 'Data/Hora',
      time: 'Hora',
      autocomplete: 'AutoComplete',
      autocompleteSubtitle: 'Busca assistida',
      basic: 'Básico',
      manyOptions: 'Com muitas opções',
      noOptionsFree: 'Sem opções (livre)',
      typeFreely: 'Digite livremente',
      placeholderCustom: 'Marcador personalizado',
      searchTechnologies: 'Buscar tecnologias',
      toggleTitle: 'Alternar',
      toggleSubtitle: 'Checkbox e Interruptor',
      checkboxBasic: 'Checkbox básico',
      acceptTerms: 'Aceitar termos',
      checkboxDisabled: 'Checkbox desativado',
      option: 'Opção',
      switchBasic: 'Interruptor básico',
      switchWithLabels: 'Interruptor com rótulos',
      on: 'Ligado',
      off: 'Desligado',
      switchSmall: 'Interruptor pequeno',
      choiceTitle: 'Escolha',
      choiceSubtitle: 'Grupo de Radio e Checkbox',
      radioHorizontal: 'Radio horizontal',
      radioVertical: 'Radio vertical',
      radioButtons: 'Radio com botões',
      checkboxGroup: 'Grupo de Checkbox',
      checkboxGroupVertical: 'Grupo de Checkbox (vertical)',
      optionA: 'Opção A',
      optionB: 'Opção B',
      optionC: 'Opção C',
      scaleTitle: 'Escala',
      scaleSubtitle: 'Avaliação e Slider',
      rateBasic: 'Avaliação básica',
      rateAllowHalf: 'Permitir meia estrela',
      sliderBasic: 'Slider básico',
      sliderRange: 'Slider de intervalo',
      sliderWithMarks: 'Controle deslizante com marcas',
      uploadTitle: 'Enviar',
      uploadSubtitle: 'Variações de envio',
      uploadSimple: 'Envio simples (botão)',
      uploadMultiple: 'Envio múltiplo',
      uploadPictureCard: 'Envio de cartão de foto',
      uploadWithAccept: 'Envio com restrição de tipo',
      uploadWithMaxCount: 'Envio com limite de quantidade',
      selectMaxTag: {
        title: 'Selecionar com limite de tags',
        subtitle: 'Limites de tags',
        count2: 'maxTagCount=2',
        textLength4: 'maxTagTextLength=4',
        placeholder: 'maxTagPlaceholder',
        more: '+ mais'
      },
      selectResponsive: {
        title: 'Seleção Responsiva',
        subtitle: 'Largura controlada pelo contêiner',
        container: 'Contêiner responsivo',
        fullWidth: 'Largura total'
      },
      selectVirtual: {
        title: 'Largura e virtualização de seleção',
        subtitle: 'Largura correspondente e virtualização',
        noMatchWidth: 'Largura correspondente desativada',
        noVirtual: 'Virtualização desativada',
        item: 'Item'
      },
      selectTag: {
        title: 'Seleção com renderização de tag',
        subtitle: 'Personalização de tags',
        multipleRender: 'Renderização múltipla',
        removable: 'Tags removíveis'
      },
      selectLabelInValue: {
        title: 'Seleção com rótulo no valor',
        subtitle: 'Valores acoplados ao rótulo',
        single: 'Simples com rótulo no valor',
        multiple: 'Múltipla com rótulo no valor',
        searchLabel: 'Buscar por rótulo',
        searchValue: 'Buscar por valor',
        allowClear: 'Com opção de limpar'
      },
      select: {
        title: 'Selecionar',
        subtitle: 'Seleção, Árvore de Seleção e Cascata',
        simple: 'Seleção Simples',
        multiple: 'Seleção Múltipla',
        tags: 'Seleção de Tags',
        tree: 'TreeSelect',
        cascader: 'Cascader',
        placeholder: 'Escolher',
        multiPlaceholder: 'Múltiplo',
        tagsPlaceholder: 'Tags',
        treePlaceholder: 'Árvore',
        cascaderPlaceholder: 'Cascata'
      },
      selectDropdown: {
        title: 'Seleção com renderização de menu',
        subtitle: 'Menu suspenso personalizado',
        extraAction: 'Menu com ação extra',
        newItemPlaceholder: 'Novo item',
        add: 'Adicionar',
        infoContent: 'Menu com conteúdo informativo',
        selectItem: 'Selecione um item',
        endMenu: 'Fim do menu'
      },
      selectAdvanced: {
        title: 'Seleção Avançada',
        subtitle: 'Filtros remotos e estados',
        remoteFilter: 'Filtro remoto',
        loading: 'Carregando',
        none: 'Nenhum resultado',
        errorState: 'Estado de erro',
        fieldWithError: 'Campo com erro',
        warningState: 'Estado de aviso',
        fieldWithWarning: 'Campo com aviso',
        inputWithAddons: 'Entrada com complementos',
        site: 'Site',
        inputWithPrefixSuffix: 'Entrada com prefixo/sufixo',
        value: 'Valor'
      },
      datesTitle: 'Datas',
      datesSubtitle: 'Entrada de Data, Hora e Intervalo',
      dateDay: 'Data (Dia)',
      range: 'Intervalo',
      week: 'Semana',
      month: 'Mês',
      quarter: 'Trimestre',
      year: 'Ano',
      dateAdvancedTitle: 'Datas Avançadas',
      dateAdvancedSubtitle: 'Datas com regras e predefinições',
      dateDisabledWeekends: 'Data (Finais de semana desativados)',
      datetimeDisabledTime: 'Data e Hora (Horários desativados)',
      rangeQuickPresets: 'Intervalo com Predefinições',
      yearDisabledPast: 'Ano (Passado desativado)',
      last30Days: 'Últimos 30 dias',
      timeTitle: 'Hora',
      timeSubtitle: 'Entrada de Hora',
      timeBasic: 'Hora básica',
      withSeconds: 'Com segundos',
      twelveHours: '12 Horas',
      minuteStep: 'Passo de minuto',
      uploadDraggerTitle: 'Arrastar para Enviar',
      uploadDraggerSubtitle: 'Área de arrastar e soltar',
      draggerSimple: 'Arrastar Simples',
      draggerMultiple: 'Arrastar Múltiplo',
      draggerWithAccept: 'Arrastar com restrição de tipo',
      draggerWithMaxCount: 'Arrastar com limite de quantidade',
      draggerWithPictureList: 'Arrastar com lista de fotos',
      uploadPreviewTitle: 'Visualização de Envio',
      uploadPreviewSubtitle: 'Visualização de imagem',
      pictureListWithPreview: 'Lista de fotos com visualização',
      pictureCardWithPreview: 'Cartão de foto com visualização',
      uploadPreview: 'Visualizar',
      formLayout: {
        title: 'Layouts de Formulário',
        subtitle: 'Horizontal e em linha',
        horizontal: 'Horizontal',
        inline: 'Em linha',
        search: 'Buscar',
        filter: 'Filtrar',
        active: 'Ativo',
        inactive: 'Inativo'
      },
      transfer: {
        title: 'Transferência',
        subtitle: 'Mover itens entre listas',
        disabledItems: 'Transferência com itens desativados',
        noSearch: 'Transferência sem busca',
        manyItems: 'Transferência com muitos itens',
        customTitles: 'Títulos personalizados de transferência',
        source: 'Origem',
        target: 'Destino',
        available: 'Disponível',
        selected: 'Selecionado'
      },
      cascader: {
        title: 'Cascata',
        subtitle: 'Seleção em cascata',
        basic: 'Básico',
        withSearch: 'Com busca',
        disabled: 'Desativado',
        clear: 'Limpar',
        expandOnHover: 'Expandir ao passar o mouse',
        advancedTitle: 'Cascata Avançada',
        advancedSubtitle: 'Seleção avançada',
        changeOnSelect: 'Alterar ao selecionar',
        showSearchFilter: 'Mostrar filtro de busca',
        displayRenderCustom: 'Renderização de exibição personalizada'
      },
      treeSelect: {
        title: 'Árvore de Seleção',
        subtitle: 'Seleção em árvore',
        basic: 'Básico',
        multiple: 'Múltiplo',
        checkable: 'Com checkbox',
        search: 'Buscar',
        labelInValue: 'Label In Value',
        advancedTitle: 'Árvore de Seleção Avançada',
        advancedSubtitle: 'Árvore avançada',
        showLine: 'Mostrar linha',
        treeDefaultExpandAll: 'Expandir tudo por padrão',
        treeNodeFilterTitle: 'Filtrar por título',
        dropdownStyleCustom: 'Estilo de menu personalizado'
      },
      sliderAdvanced: {
        title: 'Slider Avançado',
        subtitle: 'Variações de slider',
        vertical: 'Vertical',
        reverse: 'Invertido'
      },
      formPlayground: {
        title: 'Playground de Campos',
        subtitle: 'Ajuste propriedades e visualize',
        input: 'Input',
        select: 'Selecionar',
        toggle: 'Alternar',
        upload: 'Enviar',
        placeholder: 'Marcador',
        min: 'Mín',
        max: 'Máx',
        step: 'Passo',
        preview: 'Visualizar',
        choose: 'Escolher',
        accept: 'Aceitar',
        adjustProps: 'Ajustar propriedades'
      },
      formTab: {
        title: 'Formulário',
        subtitle: 'Coleção global de campos'
      },
      status: 'Status'
    },
    modals: {
      title: 'Modais',
      subtitle: 'Encapsulamentos e variações de Modal/Drawer',
      quickRegister: 'Cadastro Rápido',
      variants: {
        card: {
          title: 'Variações de Modal/Drawer',
          subtitle: 'Demonstração de tamanhos, cabeçalho, rodapé e posicionamentos'
        },
        buttons: {
          modalApi: 'Modal API',
          drawerApi: 'Drawer API'
        },
        items: {
          xsIcon: {
            label: 'Modal XS (ícone)',
            title: 'Modal XS',
            subtitle: 'Com ícone'
          },
          sm: {
            label: 'Modal SM',
            title: 'Modal SM'
          },
          mdSubActions: {
            label: 'Modal MD (sub+ações)',
            title: 'MD Completo',
            subtitle: 'Com subtítulo'
          },
          lgMaskOff: {
            label: 'Modal LG (máscara desativada)',
            title: 'LG'
          },
          xlClosableOff: {
            label: 'Modal XL (fechamento desativado)',
            title: 'XL'
          },
          fullLong: {
            label: 'Modal CHEIO',
            title: 'Tela Cheia'
          },
          mdFooterCustom: {
            label: 'Modal MD (rodapé personalizado)',
            title: 'Rodapé personalizado'
          },
          mdNoFooter: {
            label: 'Modal MD (sem rodapé)',
            title: 'Sem rodapé'
          },
          drawerRightSm: {
            label: 'Drawer Direita SM',
            title: 'Drawer Direita'
          },
          drawerLeftSm: {
            label: 'Drawer Esquerda SM',
            title: 'Drawer Esquerda'
          },
          drawerTopMd: {
            label: 'Drawer Topo MD',
            title: 'Drawer Topo'
          },
          drawerBottomMd: {
            label: 'Drawer Fundo MD (máscara desativada)',
            title: 'Drawer Fundo'
          },
          drawerRightLg: {
            label: 'Drawer Direita LG (ações)',
            title: 'Ações do Drawer'
          },
          mdSubtitleOnly: {
            label: 'Modal MD (sub)',
            title: 'MD Sub',
            subtitle: 'Apenas subtítulo'
          },
          smNoIcon: {
            label: 'Modal SM (sem ícone)',
            title: 'SM Sem Ícone'
          }
        },
        table: {
          title: 'Resumo das Variações',
          subtitle: 'Tabela de propriedades usadas em cada exemplo',
          columns: {
            key: 'Chave',
            type: 'Tipo',
            size: 'Tamanho',
            placement: 'Posição',
            title: 'Título',
            subtitle: 'Subtítulo',
            icon: 'Ícone',
            actions: 'Ações',
            footer: 'Rodapé',
            closable: 'Fechável',
            maskClosable: 'Fechar pela máscara'
          },
          values: {
            yes: 'Sim',
            no: 'Não',
            default: 'padrão'
          }
        },
        customFooter: {
          text: 'Rodapé personalizado',
          cancel: 'Cancelar',
          save: 'Salvar',
          actions: 'Ações'
        },
        api: {
          modal: {
            label: 'Digite algo',
            placeholder: 'Texto',
            title: 'Modal API',
            subtitle: 'Aberto via composable',
            close: 'Fechar'
          },
          drawer: {
            label: 'Conteúdo',
            placeholder: 'Texto',
            title: 'Drawer API',
            subtitle: 'Direita',
            close: 'Fechar'
          }
        }
      },
      newUserModal: 'Modal novo usuário',
      newUserDrawer: 'Drawer novo usuário',
      openViaApi: 'Abrir via API',
      newUser: 'Novo usuário',
      formDemo: 'Demonstração de formulário',
      drawerDemo: 'Demonstração de drawer',
      programmaticApi: 'API Programática',
      api: 'Api'
    },
    collapse: {
      title: 'Playground de Colapso',
      subtitle: 'Configurar e visualizar',
      accordion: 'acordeão',
      bordered: 'com borda',
      panelsPlaceholder: 'painéis',
      expandIcon: 'ícone de expansão personalizado',
      active: 'Ativo',
      openAll: 'Abrir todos',
      closeAll: 'Fechar todos',
      open23: 'Abrir 2 e 3',
      panel: 'Painel',
      content: 'Conteúdo',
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
      title: 'Cards e Estatísticas',
      subtitle: 'Variações e tipos de cards de estatísticas reutilizáveis'
    },
    cards: {
      headerGridSubtitle: 'Todas as combinações de aparência entre corpo e cabeçalho',
      example: 'Exemplo',
      content: 'Conteúdo',
      paletteCombos: 'Combinações sobre a paleta de cores',
      paletteTitle: 'Aparência {appearance}',
      paletteSubtitle: 'Aparência mais intensa com destaque visual',
      monthSales: 'Vendas mensais',
      examples: 'Exemplos',
      softSubtitle: 'Subtítulo suave',
      headerVsBody: 'Cabeçalho vs corpo',
      headerVsBodySubtitle: 'Subtítulo cabeçalho vs corpo'
    },
    charts: {
      headerTitle: 'Gráficos',
      headerSubtitle: 'Tipos e variações de gráficos reutilizáveis',
      lineTitle: 'Gráfico de Linha',
      donutRightTitle: 'Gráfico de Rosca (direita)',
      barTitle: 'Gráfico de Barras',
      mixedTitle: 'Gráfico Misto (linha + barras)',
      areaTitle: 'Gráfico de Área',
      radialTitle: 'Gráfico Radial',
      heatmapTitle: 'Mapa de Calor (semana × horas)',
      radarTitle: 'Gráfico de Radar',
      histogramTitle: 'Distribuição por Idade',
      scatterTitle: 'Gráfico de Dispersão',
      bubbleTitle: 'Gráfico de Bolhas',
      treemapTitle: 'Treemap de Receita',
      boxplotTitle: 'BoxPlot de Procedimentos',
      timelineTitle: 'Linha do Tempo de Ocupação',
      gaugeTitle: 'Meta de Receita (Mês)',
      waterfallTitle: 'Receita – Contribuições',
      candleTitle: 'Preço Médio por Dia',
      annotations: {
        revenueGoal4000: 'Meta de Receita 4000',
        octoberCampaign: 'Campanha de Outubro',
        peakIncomeAlert: 'Alerta de pico de renda',
        novemberCampaign: 'Campanha de Novembro',
        appointmentsGoal100: 'Meta de Agendamentos 100',
        blackFriday: 'Black Friday',
        maintenanceWindow: 'Janela de manutenção'
      },
      series: {
        consultations: 'Consultas',
        procedures: 'Procedimentos',
        revenue: 'Receita',
        appointments: 'Agendamentos',
        completed: 'Concluído',
        planned: 'Planejado',
        actual: 'Real',
        deltaRevenue: 'Δ Receita',
        patients: 'Pacientes'
      },
      labels: {
        aesthetics: 'Estética',
        health: 'Saúde',
        marketing: 'Marketing',
        finance: 'Finanças',
        operations: 'Operações',
        consulta: 'Consulta',
        procedimento: 'Procedimento',
        retorno: 'Retorno',
        appointment: 'Agendamento',
        room1: 'Sala 1',
        room2: 'Sala 2',
        room3: 'Sala 3'
      },
      waterfallCategories: {
        base: 'Base',
        promotions: 'Promoções',
        noShow: 'Faltas',
        upSell: 'Up-sell',
        cancellations: 'Cancelamentos',
        campaigns: 'Campanhas',
        adjustments: 'Ajustes'
      }
    },
    icons: {
      title: 'Ícones',
      subtitle: 'Variações e tipos de ícones de sistema reutilizáveis',
      search: 'Buscar ícone...',
      copied: 'Copiado: {name}'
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
      centered: 'Centralizado',
      animated: 'Animado',
      count: 'Contagem',
      disableTab2: 'Desativar aba 2',
      tab: 'Aba',
      content: 'Conteúdo',
      presetDashboard: 'Predefinição dashboard',
      presetCardVertical: 'Predefinição card vertical',
      presetMany: 'Predefinição muitas',
      presetCentered: 'Predefinição centralizada'
    },
    tags: {
      title: 'Título',
      subtitle: 'Subtítulo',
      tagText: 'Texto da tag',
      closable: 'Fechável',
      dot: 'Ponto',
      count: 'Contagem',
      overflowCount: 'Contagem de estouro',
      previewTag: 'Visualizar tag',
      previewBadge: 'Visualizar badge',
      badgeTarget: 'Alvo da badge',
      status: 'Status',
      presetSuccess: 'Sucesso predefinido',
      presetWarningDot: 'Aviso predefinido ponto',
      presetCounter: 'Contador predefinido'
    }
  },
  transactions: {
    title: 'Transações',
    subtitle: 'Gerencie pagamentos e recebimentos de vendas',
    searchPlaceholder: 'Buscar transações por método ou status...'
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Resultados da busca'
      }
    }
  },
  recentAppointmentsCount: '{count} agendamentos',
  charts: {
    waterfall: {
      contributions: 'Contribuições'
    },
    histogram: {
      distribution: 'Distribuição'
    },
    candlestick: {
      price: 'Preço'
    },
    timeline: {
      events: 'Eventos'
    },
    common: {
      series: 'Série {idx}'
    }
  },
  orders: {
    title: 'Pedidos',
    listTitle: 'Lista de Pedidos',
    listSubtitle: 'Estrutura inicial para filtros e tabela.'
  },
  appointments: {
    createTitle: 'Novo Agendamento',
    createSubtitle: 'Cadastrar novo atendimento',
    fields: {
      startTime: 'Hora de início',
      endTime: 'Hora de término',
      userPatientId: 'Paciente',
      userId: 'Profissional',
      serviceId: 'Serviço',
      notesPublic: 'Observações públicas',
      notesPrivate: 'Observações privadas'
    },
    created: 'Agendamento criado com sucesso',
    saveFailed: 'Falha ao salvar agendamento',
    editTitle: 'Editar Agendamento',
    editSubtitle: 'Atualizar dados do atendimento',
    updated: 'Agendamento atualizado com sucesso',
    title: 'Agendamentos',
    subtitle: 'Gerencie sua agenda',
    searchPlaceholder: 'Buscar agendamentos...'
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
      name: 'Nome',
      namePlaceholder: 'Ex: Integração BI',
      expiresAt: 'Expira em',
      expiresAtHelp: 'Data de validade da chave'
    },
    fullApiKey: 'Chave API completa',
    scopes: 'Escopos',
    emptyState: {
      actionButton: 'Gerar Chave',
      title: 'Nenhuma chave encontrada',
      description: 'Crie chaves API para integrar com outros sistemas.'
    },
    revoked: 'Revogada'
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
          cria_uma_copia_exata: 'Cria uma cópia exata',
          camada_e_a_insere: 'camada e a insere',
          copia_as_configuracoes_desta: 'Copia as configurações desta',
          para_a_area_de: 'Para a área de',
          aplica_o_estilo_copiado: 'Aplica o estilo copiado',
          camada_substituindo_configuracoes: 'camada substituindo configurações',
          mover_para_cima: 'Mover para cima',
          move_esta_camada_para: 'Move esta camada para',
          superior_alterando_a_renderizacao: 'superior alterando a renderização',
          mover_para_baixo: 'Mover para baixo',
          inferior_alterando_a_renderizacao: 'inferior alterando a renderização',
          alterna_a_exibicao_desta: 'Alterna a exibição desta',
          no_resultado_final: 'No resultado final',
          remove_permanentemente_esta: 'Remove permanentemente esta',
          camada_da_composicao: 'camada da composição',
          nenhuma_camada_adicionada: 'Nenhuma camada adicionada',
          clique_para_enviar: 'Clique para enviar',
          selecione_uma_camada_para: 'Selecione uma camada para',
          use_o_menu_lateral: 'Use o menu lateral',
          voce_tem_certeza_que: 'Você tem certeza que',
          esta_acao_nao_pode: 'esta ação não pode',
          voce_esta_prestes_a: 'Você está prestes a'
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
            configuracao_padrao_do_componente: 'Configuração padrão do componente'
          }
        }
      },
      GradientPicker: {
        text: {
          transparencia_do_ponto: 'Transparência do ponto',
          preview_do_gradiente: 'Visualização do gradiente'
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
  }
};

export default ptBR;
