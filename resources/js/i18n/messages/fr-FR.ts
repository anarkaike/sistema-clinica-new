import { MessageSchema } from '../index';

const frFR: MessageSchema = {
  validation: {
    required: 'Champ obligatoire',
    required_fields: 'Veuillez remplir les champs obligatoires',
    invalid: 'Valeur invalide',
    requiredField: '{field} est obligatoire',
    invalidType: 'Type invalide',
    invalidString: 'Texte invalide',
    invalidNumber: 'Nombre invalide',
    email: 'E-mail invalide',
    url: 'URL invalide',
    minChars: 'Minimum {count} caractères',
    maxChars: 'Maximum {count} caractères',
    minItems: 'Sélectionnez au moins {count} éléments',
    maxItems: 'Sélectionnez au plus {count} éléments',
    tooSmall: 'Valeur trop petite',
    tooBig: 'Valeur trop grande',
    passwordsMismatch: 'Les mots de passe ne correspondent pas'
  },
  pagination: {
    of: 'de',
    page: 'Página',
    prev: 'Anterior',
    itemsPerPage: 'Itens por página',
    next: 'Próximo'
  },
  Components: {
    CardAppearanceMatrix: {
      text: {
        conteudo_de_exemplo: 'Contenu exemple'
      }
    },
    CardsTab: {
      CardColor: {
        text: {
          conteudo_do_card: 'Conteudo do card'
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
          simulacao_de_progresso: 'Simulacao de progresso',
          progresso_com_multiple: 'Progresso com multiple'
        }
      }
    }
  },
  roles: {
    slug: 'Slug',
    placeholders: {
      roleName: 'Admin',
      slug: 'admin',
      description: 'Descrição do perfil'
    },
    searchPlaceholder: 'Search roles...',
    newRole: 'New Role',
    created: 'Role created successfully',
    updated: 'Role updated successfully',
    saveFailed: 'Failed to save',
    invalidData: 'Invalid data',
    title: 'Perfis',
    subtitle: 'Gerencie perfis e permissões',
    createTitle: 'Criar Perfil',
    createSubtitle: 'Cadastrar um novo perfil',
    editTitle: 'Editar Perfil',
    editSubtitle: 'Atualizar perfil',
    roleName: 'Nome do Perfil',
    description: 'Descrição'
  },
  sales: {
    fields: {
      date: 'Date',
      status: 'Status',
      amount: 'Amount',
      paymentMethod: 'Payment Method',
      quantity: 'Quantity',
      final: 'Valor Final',
      total: 'Total',
      discount: 'Desconto',
      notes: 'Observações',
      price: 'Price',
      professionals: 'Professionals',
      preSaleRecommendations: 'Pre sale recommendations',
      postSaleRecommendations: 'Post sale recommendations'
    },
    created: 'Sale created successfully',
    updated: 'Sale updated successfully',
    saveFailed: 'Failed to save',
    summaryTitle: 'Summary',
    itemsTotal: 'Items Total',
    discount: 'Discount',
    finalTotal: 'Final Total',
    paymentsTotal: 'Payments Total',
    balance: 'Balance',
    searchPlaceholder: 'Search sales by status or notes...',
    registerPayment: 'Register payment',
    title: 'Vendas',
    subtitle: 'Gerencie vendas e recibos',
    createTitle: 'Registrar Venda',
    createSubtitle: 'Cadastrar uma nova venda',
    editTitle: 'Editar Venda',
    editSubtitle: 'Atualizar dados da venda',
    titlePage: 'Vendas',
    subtitlePage: 'Gerencie vendas e recibos',
    newSale: 'New sale',
    creatingNewSale: 'Creating new sale',
    editSale: 'Edit sale',
    editingSale: 'Editing sale',
    filters: {
      status: 'Status',
      createdAt: 'Created at',
      createdPeriod: 'Created period'
    },
    tooltips: {
      saleValue: 'Sale value'
    }
  },
  entities: {
    service: {
      name: 'Procédure',
      title: 'Procédures',
      subtitle: 'Procédures',
      titlePage: 'Procédures',
      subtitlePage: 'Procédures'
    },
    user: {
      password: {
        placeholder: '••••••',
        label: 'Senha'
      },
      passwordChange: {
        placeholder: 'Laisser vide pour ne pas modifier'
      },
      passwordConfirmation: {
        placeholder: '••••••',
        label: 'Repetir Senha'
      },
      phone: {
        label: 'Téléphone',
        placeholder: '+00 (00) 00000-0000'
      },
      fullName: {
        label: 'Nom Complet',
        placeholder: 'Nom complet de l\'utilisateur'
      },
      cpf: {
        label: 'CPF',
        placeholder: '000.000.000-00'
      },
      birthDate: {
        label: 'Date de Naissance'
      },
      avatar: {
        label: 'Photo de Profil'
      },
      status: {
        label: 'Statut'
      },
      roles: {
        createTitle: 'Créer un Profil',
        createSubtitle: 'Enregistrer un nouveau profil',
        editTitle: 'Modifier le Profil',
        editSubtitle: 'Mettre à jour le profil',
        roleName: 'Nom du Profil',
        slug: 'Slug',
        description: 'Description',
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
      name: {
        label: 'Nome',
        placeholder: 'Tomares Fernanes'
      },
      email: {
        label: 'E-mail',
        placeholder: 'E-mail Profissional'
      }
    },
    marketVertical: {
      label: 'Mercado',
      placeholder: 'Selecione o mercado'
    },
    business: {
      name: {
        label: 'Empresa',
        placeholder: 'Clinica Care Ltda.'
      }
    }
  },
  auth: {
    resetPassword: 'Redefinir senha',
    registerSuccess: 'Registrado com sucesso!',
    loginFailed: 'Falha no login. Verifique suas credenciais.',
    yourEmail: 'Your Email',
    seuEmail: 'Ihre E-Mail',
    username: 'Username',
    password: 'Password',
    unitEmail: 'Unit Email',
    yourName: 'Your Name',
    passwordConfirm: 'Confirm Password',
    login: 'Entrar',
    registerBusiness: 'Registrar',
    backToLogin: 'Voltar ao login',
    register: 'Cadastre-se',
    forgotPassword: 'Esqueci minha senha',
    sendResetLink: 'Enviar link de reset de senha',
    creatingSession: 'Criando sessão...',
    resetLinkSent: 'Reset link sent',
    resetLinkError: 'Reset link error'
  },
  app: {
    footer: 'ClinicaCare 2023',
    title: 'ClinicaCare',
    welcome: 'Bem-vindo!'
  },
  menu: {
    agenda: 'Agenda',
    dashboard: 'Dashboard',
    dashboardV2: 'Dashboard V2',
    patients: 'Pacientes',
    components: 'Componentes',
    general: 'Geral',
    metrics: 'Métricas Operacionais',
    finance: 'Financeiro',
    reports: 'Relatórios',
    patientExperience: 'Experiência do Paciente',
    orders: 'Comandas',
    docs: 'Documentos',
    settings: 'Configurações',
    settingsGeneral: 'Geral',
    settingsPackages: 'Pacotes',
    settingsProcedures: 'Procedimentos',
    servicePackages: 'Pacotes de Serviços',
    settingsServices: 'Serviços',
    settingsUsers: 'Usuários',
    settingsApi: 'Referência da API',
    apiDocs: 'Docs da API',
    themeBuilder: 'Construtor de Tema',
    sales: 'Vendas',
    transactions: 'Transações',
    roles: 'Perfis'
  },
  appearance: {
    colors: {
      red: 'Red',
      orange: 'Orange',
      amber: 'Amber',
      yellow: 'Yellow',
      lime: 'Lime',
      green: 'Green',
      emerald: 'Emerald',
      teal: 'Teal',
      cyan: 'Cyan',
      sky: 'Sky',
      blue: 'Blue',
      indigo: 'Indigo',
      violet: 'Violet',
      purple: 'Purple',
      fuchsia: 'Fuchsia',
      pink: 'Pink',
      rose: 'Rose',
      slate: 'Slate',
      gray: 'Gray',
      zinc: 'Zinc',
      neutral: 'Neutral',
      stone: 'Stone'
    },
    light: 'Claro',
    dark: 'Escuro'
  },
  settings: {
    tabs: {
      notifications: 'Notifications',
      general: 'General',
      company: 'Company',
      apiKeys: 'API Keys',
      anamnesis: 'Anamnesis',
      proceduresCategory: 'Categorias de Procedimentos'
    },
    color: {
      gradientOpacity: 'Gradient Opacity',
      blendMode: 'Blend Mode',
      blendModes: {
        normal: 'Normal',
        overlay: 'Overlay',
        multiply: 'Multiply',
        screen: 'Screen',
        'soft-light': 'Soft Light',
        'hard-light': 'Hard Light',
        darken: 'Darken',
        lighten: 'Lighten',
        'color-dodge': 'Color Dodge',
        'color-burn': 'Color Burn'
      },
      brand: 'Brand Color',
      primary: 'Primary Color',
      secondary: 'Secondary Color',
      highlight: 'Highlight Color',
      textGeneral: 'General Text Color',
      textSoft: 'Soft Text Color',
      brandGradient: 'Brand Gradient',
      bgLogin: 'Login Background Gradient'
    },
    image: {
      logo: 'Logo',
      loginBackground: 'Login Screen Background'
    },
    timezones: {
      sao_paulo_utc3: 'São Paulo (UTC-3)'
    },
    anamnesis: {
      options: 'options',
      tabs: {
        global: 'Global',
        active: 'Active',
        business: 'Business',
        unit: 'Unit'
      },
      optional: 'Optional',
      types: {
        text: 'Text',
        longText: 'Long Text',
        yesNo: 'Yes/No',
        singleSelect: 'Single Select',
        multipleSelect: 'Multiple Select'
      },
      title: 'Anamnesis',
      subtitle: 'Manage anamnesis questions for your patients',
      active: {
        title: 'Active Questions',
        subtitle: 'Questions currently being used',
        empty: 'No active questions found'
      },
      global: {
        title: 'Global Questions',
        subtitle: 'Questions available globally in the system',
        empty: 'No global questions found'
      },
      business: {
        title: 'Business Questions',
        subtitle: 'Questions specific to this business',
        comingSoon: 'Coming soon'
      },
      unit: {
        title: 'Unit Questions',
        subtitle: 'Questions specific to this unit',
        comingSoon: 'Coming soon'
      },
      required: 'Required',
      activateForBusiness: 'Activate for Business',
      activateForUnit: 'Activate for Unit'
    },
    time: {
      selectTime: '時間を選択',
      rangeLabel: '時間範囲'
    },
    date: {
      selectLabel: '日付を選択'
    },
    title: 'Settings',
    subtitle: 'Manage your business settings',
    saveChanges: 'Save Changes',
    domain: 'Company Domain',
    loginScreenPreview: 'Login Screen Preview',
    brandIdentity: 'Business Identity',
    corporateName: 'Corporate Name',
    brandColors: 'Brand Colors',
    brandImages: 'Brand Images',
    clinicInfo: 'Business Information',
    unitName: 'Unit Name',
    contactEmail: 'Contact Email',
    phone: 'Phone',
    timezone: 'Timezone',
    address: 'Full Address',
    openingHours: 'Opening Hours',
    repeatHours: 'Repeat hours',
    replicateSchedule: 'Replicate to all days',
    scheduleReplicated: 'Schedule replicated to all days',
    days: {
      segunda: 'monday',
      'terça': 'tuesday',
      quarta: 'wednesday',
      quinta: 'thursday',
      sexta: 'friday',
      sabado: 'saturday',
      domingo: 'sunday'
    },
    open: 'Open',
    close: 'Close',
    closed: 'Closed',
    notificationPrefs: 'Notification Preferences',
    alertEmail: 'Email Alerts',
    alertEmailDesc: 'Receive important notifications by email',
    alertMessage: 'Message Alerts',
    alertMessageDesc: 'Receive urgent notifications by WhatsApp',
    alertReminders: 'Appointment Reminders',
    alertRemindersDesc: 'Send automatic reminders to patients',
    alertMarketing: 'Marketing Emails',
    alertMarketingDesc: 'Receive tips and news about aesthetics',
    proceduresCategory: {
      create_button: 'Cadastrar novo',
      create_title: 'Nova categoria de procedimento',
      create_subtitle: 'Organize seus procedimentos por categoria',
      edit_title: 'Editar categoria de procedimento',
      edit_subtitle: 'Atualize as informações da categoria'
    },
    procedures: {
      title: 'Title',
      subtitle: 'Subtitle',
      newCategory: 'New category',
      category: 'Category',
      count: 'Count',
      active: 'Active',
      actions: 'Actions',
      badgeActive: 'Badge active',
      badgeInactive: 'Badge inactive',
      procedures: 'Procedures'
    },
    notificationMatrix: 'Notification matrix',
    notificationEvent: 'Notification event',
    channelEmail: 'Channel email',
    channelWhatsapp: 'Channel whatsapp',
    channelPush: 'Channel push'
  },
  period: {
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
      placeholder: 'Selecione a data',
      todayButton: 'Hoje',
      nowButton: 'Agora',
      okButton: 'OK',
      timePicker: {
        placeholder: 'Selecionar hora',
        now: 'Agora',
        ok: 'OK',
        timeSelect: 'Selecionar hora',
        timeFormat: 'HH:mm',
        hour: 'Hora',
        minute: 'Minuto',
        second: 'Segundo',
        am: 'AM',
        pm: 'PM',
        rangePlaceholder: ["Hora inicial","Hora final"]
      },
      shortWeekDays: ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],
      shortMonths: ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"],
      rangePlaceholder: ["Data inicial","Data final"]
    },
    thisWeek: 'Esta Semana',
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
    endDate: 'Data final'
  },
  common: {
    density: {
      normal: {
        title: 'Normal',
        description: 'Equilíbrio entre conteúdo e espaçamento'
      },
      title: 'Densidade do Layout',
      compact: {
        title: 'Compacto',
        description: 'Mais informações em menos espaço'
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
    actions: 'Aktionen',
    name: 'Name',
    image: 'Bild',
    color: 'Farbe',
    icon: 'Symbol',
    description: 'Beschreibung',
    active: 'Aktiv',
    inactive: 'Inaktiv',
    total_records: 'Gesamt: {count} Einträge',
    loading_data: 'Daten werden geladen...',
    no_records: 'Keine Einträge gefunden',
    click_create_to_start: 'Klicken Sie auf Erstellen, um zu beginnen',
    searchPlaceholder: 'Termine und Zeiten suchen...',
    user: 'Benutzer',
    cancel: 'Abbrechen',
    save: 'Speichern',
    sync: 'Synchronisieren',
    update: 'Aktualisieren',
    generateReport: 'Bericht erstellen',
    today: 'Heute',
    create: 'Erstellen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    submit: 'Absenden',
    all: 'Alle',
    confirm: 'Bestätigen',
    confirmQuestion: 'Sind Sie sicher, dass Sie diese Aktion ausführen möchten?',
    confirmDelete: 'Sind Sie sicher, dass Sie dieses Element löschen möchten?',
    confirmDeletePermanent: 'Möchten Sie wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.',
    show: 'Anzeigen',
    clear: 'Löschen',
    apply: 'Anwenden',
    add: 'Hinzufügen',
    close: 'Schließen',
    view: 'Ansehen',
    analyze: 'Analysieren',
    remove: 'Entfernen',
    currency: '€',
    loading: 'Wird geladen...',
    noResults: 'Keine Ergebnisse gefunden',
    unavailable: 'Nicht verfügbar',
    alpha: 'Alpha',
    beta: 'Beta',
    gamma: 'Gamma',
    delta: 'Delta',
    statusLabels: {
      confirmed: 'Bestätigt',
      noShow: 'Nicht erschienen',
      pending: 'Ausstehend',
      cancelled: 'Abgesagt',
      rescheduled: 'Verschoben'
    },
    finance: {
      income: 'Einnahmen',
      expenses: 'Ausgaben',
      balance: 'Saldo'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Filler',
      lipo: 'Lipo',
      limpeza: 'Reinigung',
      drenagemLinfatica: 'Lymphdrainage',
      massagemRelaxante: 'Entspannungsmassage',
      limpezaPele: 'Hautreinigung',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Reduzierende Drainage mit Thermotherapie',
      consultaPreventiva: 'Präventive Beratung',
      consultaPreventivaPele: 'Präventive Hautberatung',
      laser: '[MISSING]',
      microagulhamento: '[MISSING]',
      peeling: '[MISSING]',
      fiosPDO: '[MISSING]',
      bioestimulador: '[MISSING]',
      criolipolise: '[MISSING]',
      harmonizacao: '[MISSING]',
      depilacaoLaser: '[MISSING]',
      mesoterapia: '[MISSING]'
    },
    footerStats: {
      appointmentTotal: '{count} Termine',
      confirmedTotal: '{count} bestätigt',
      noShowTotal: '{count} nicht erschienen',
      canceledTotal: '{count} storniert'
    },
    created_successfully: '[MISSING]',
    updated_successfully: '[MISSING]',
    deleted_successfully: '[MISSING]',
    error_occurred: '[MISSING]',
    select: '[MISSING]',
    weekdaysFull: {
      monday: '[MISSING]',
      tuesday: '[MISSING]',
      wednesday: '[MISSING]',
      thursday: '[MISSING]',
      friday: '[MISSING]',
      saturday: '[MISSING]',
      sunday: '[MISSING]'
    },
    lastSync: 'Letzte Synchronisation',
    monthsShort: ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],
    weekdaysShort: ["So","Mo","Di","Mi","Do","Fr","Sa"],
    error: 'Error',
    yes: 'Yes',
    no: 'No',
    copy: 'Copy',
    prev: 'Prev',
    page: 'Page',
    of: 'Of',
    next: 'Next',
    filter: 'Filter',
    collapse: 'Collapse',
    expand: 'Expand',
    upload: 'Upload',
    none: 'None',
    by: 'By',
    saveChanges: 'Save changes'
  },
  dashboard: {
    mobile: {
      normal: 'Normal',
      compact: 'Compacto'
    },
    title: 'Dashboard',
    tabs: {
      tab: 'Tab',
      presetDashboard: 'Dashboard',
      title: 'Tabs Playground',
      subtitle: 'Configure Tabs',
      centered: 'centered',
      animated: 'animated',
      count: 'Quantity',
      disableTab2: 'Disable Tab 2',
      content: 'Content',
      presetCardVertical: 'Card Vertical',
      presetMany: 'Many tabs',
      presetCentered: 'Centered line'
    },
    tags: {
      status: 'Status',
      title: 'Tags & Badges Playground',
      subtitle: 'Customize',
      tagText: 'Tag text',
      closable: 'closable',
      dot: 'dot',
      count: 'count',
      overflowCount: 'overflowCount',
      previewTag: 'Preview Tag',
      previewBadge: 'Preview Badge',
      badgeTarget: 'Badge target',
      presetSuccess: 'Success',
      presetWarningDot: 'Warning dot',
      presetCounter: 'Counter 120/99'
    },
    cards: {
      averageTicket: 'Average Ticket',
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
    },
    subtitle: 'Overview of your aesthetic clinic',
    lineTitle: 'Revenue vs Appointments',
    lineSubtitle: 'Monthly evolution of revenue and number of procedures',
    donutTitle: 'Most Performed Procedures (count)',
    donutSubtitle: 'Distribution by procedure type',
    upTo: 'Até',
    forecast: 'Previsão',
    points: 'Pontos',
    barTitle: 'Resumo mensal',
    barSubtitle: 'Indicadores por mês'
  },
  patients: {
    fields: {
      cpf: 'CPF',
      addressNumber: 'Número',
      addressComplement: 'Complemento',
      addressState: 'Estado',
      userId: 'Usuário',
      email: 'E-mail',
      phone: 'Telefone',
      emergencyContactName: 'Nome do Contato de Emergência',
      emergencyContactPhone: 'Telefone do Contato de Emergência',
      origin: 'Origem',
      originLookup: 'Origem (Lookup)',
      addressStreet: 'Rua',
      addressNeighborhood: 'Bairro',
      addressCity: 'Cidade',
      addressZipCode: 'CEP',
      notesPublic: 'Observações Públicas',
      notesPrivate: 'Observações Privadas'
    },
    placeholders: {
      emergencyContactPhone: '+00 (00) 00000-0000',
      addressNumber: '123',
      addressZipCode: '00000-000',
      selectUser: 'Selecione um usuário',
      origin: 'Ex: Indicação, Site, etc.',
      selectOrigin: 'Selecione a origem',
      emergencyContactName: 'Nome do contato',
      addressStreet: 'Rua, Avenida, etc.',
      addressComplement: 'Apto, Bloco, etc.',
      addressNeighborhood: 'Nome do bairro',
      addressCity: 'Nome da cidade',
      addressState: 'UF',
      notesPublic: 'Observações visíveis para o paciente',
      notesPrivate: 'Observações apenas para a equipe'
    },
    title: 'Pacientes',
    editTitle: 'Editar Paciente',
    tabs: {
      list: 'Lista de Pacientes',
      recentProcedures: 'Procedimentos Recentes'
    },
    metrics: {
      totalPatients: 'Total de Pacientes',
      totalSpend: 'Gasto Total',
      activePatients: 'Pacientes Ativos',
      averageSpend: 'Gasto Médio'
    },
    subtitle: 'Gerencie o cadastro e histórico dos seus pacientes',
    createTitle: 'Novo Paciente',
    createSubtitle: 'Cadastrar um novo paciente',
    editSubtitle: 'Atualizar dados do paciente',
    searchPlaceholder: 'Buscar pacientes por nome, email, telefone...',
    filters: {
      origin: 'Origem'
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
    filters: {
      admin: 'Admin',
      status: 'Status',
      profile: 'Perfil',
      searchProfiles: 'Buscar perfis',
      operator: 'Operador',
      reception: 'Recepção',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação',
      accessTime: 'Hora de acesso',
      accessTimeRange: 'Faixa de acesso'
    },
    fields: {
      email: 'E‑mail',
      name: 'Nome',
      phone: 'Phone',
      role: 'Papel'
    },
    placeholders: {
      role: 'admin',
      name: 'Fulano da Silva'
    },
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
    phone: 'Phone',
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
    },
    titlePage: 'Gestão de Usuários',
    subtitlePage: 'Gerencie contas e papéis de usuários',
    newUser: 'Novo Usuário',
    searchPlaceholder: 'Buscar usuários por nome, e‑mail, telefone...',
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
    selectUser: 'Selecionar usuário',
    created: 'Usuário criado com sucesso',
    updated: 'Usuário atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    title: 'Usuários',
    subtitle: 'Gerencie contas e papéis'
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
    creatingNewService: 'Criando um novo procedimento',
    editService: 'Editar Procedimento',
    editingService: 'Editando um procedimento',
    filters: {
      admin: 'Admin',
      status: 'Status',
      profile: 'Perfil',
      operator: 'Operador',
      searchProfiles: 'Buscar perfis',
      reception: 'Recepção',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação',
      accessTime: 'Hora de acesso',
      accessTimeRange: 'Faixa de acesso'
    },
    empty: {
      title: 'No users found',
      description: 'Invite your team by creating the first user.'
    },
    status: 'Status',
    fields: {
      status: 'Status',
      name: 'Nome',
      category: 'Categoria',
      description: 'Descrição',
      duration: 'Duração (em minutos)',
      price: 'Preço',
      pricePromotional: 'Preço Promocional',
      active: 'Ativo',
      packageOnly: 'Só em pacote',
      image: 'Imagem',
      minSessions: 'Mínimo de Sessões',
      maxSessions: 'Previsão de Sessões',
      preSessionRecommendations: 'Recomendações Pré-Sessão',
      postSessionRecommendations: 'Recomendações Pós-Sessão',
      professionals: 'Quais profissionais atendem este serviço?'
    },
    categoryPlaceholder: 'Categoria',
    title: 'Serviços',
    subtitle: 'Gerencie serviços e procedimentos',
    newService: 'Novo',
    searchPlaceholder: 'Buscar serviços...',
    createTitle: 'Criar Serviço',
    createSubtitle: 'Criar um novo serviço',
    editTitle: 'Editar Serviço',
    editSubtitle: 'Atualizar serviço',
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
    selectService: 'Selecionar serviço',
    created: 'Serviço criado com sucesso',
    updated: 'Serviço atualizado com sucesso',
    saveFailed: 'Falha ao salvar',
    emptyState: {
      title: 'Nenhum procedimento cadastrado',
      description: 'Comece a organizar seus serviços cadastrando o primeiro procedimento. Gerencie valores, durações, sessões e muito mais em um só lugar.',
      actionButton: 'Cadastrar primeiro procedimento'
    },
    categories: 'Categories',
    description: 'Description',
    duration: 'Duration',
    price: 'Price',
    pricePromotional: 'Price promotional',
    active: 'Active',
    packageOnly: 'Package only'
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
    fields: {
      active: 'Ativo',
      status: 'Status',
      name: 'Nome',
      description: 'Descrição',
      totalPrice: 'Preço Total',
      discount: 'Desconto',
      service: 'Procedimento',
      items: 'Items'
    },
    status: 'Status',
    filters: {
      status: 'Status',
      createdAt: 'Criado em',
      createdPeriod: 'Período de criação'
    },
    items: {
      item: 'item',
      fields: {
        subtotal: 'Subtotal',
        service: 'Procedimento',
        price: 'Preço',
        sessions: 'Sessões Incluídas'
      },
      title: 'Itens do Pacote',
      empty: 'Nenhum item adicionado ao pacote',
      addPrompt: 'Adicionar um procedimento ao pacote:',
      addButton: 'Adicionar Item',
      itemTotal: 'Total do item',
      items: 'itens',
      unknownService: 'Procedimento desconhecido'
    },
    newPackage: 'New Package',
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
    itemsLabel: 'Itens',
    addService: 'Adicionar',
    addNewService: 'Cadastrar novo procedimento',
    noDescription: 'Nenhuma descrição fornecida.',
    registeredNewPackage: 'Cadastrado Novo Pacote "<b>{name}</b>"',
    tooltips: {
      packageValue: 'Valor do pacote',
      discountAmount: 'Valor do desconto',
      itemsCount: 'Quantidade de itens no pacote'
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
    title: 'Agenda',
    statusNoShow: 'No-Show',
    recentAppointmentsCount: '{count} agendamentos recentes',
    status: 'Status',
    period: 'Período',
    category: 'Categoria',
    subtitle: 'Gerencie seus compromissos e disponibilidades',
    newAppointment: '+ Novo Agendamento',
    calendar: 'Calendário',
    dayOccupancy: 'Ocupação do Dia',
    viewDay: 'Visualização do Dia',
    viewWeek: 'Visualização da Semana',
    viewList: 'Lista de Agendamentos',
    summary: 'Resumo',
    professional: 'Profissional',
    searchProfessionals: 'Buscar profissionais...',
    procedure: 'Procedimento',
    searchProcedures: 'Buscar procedimentos...',
    thisWeek: 'Esta Semana',
    thisMonth: 'Este Mês',
    todayPill: 'Hoje',
    statusPending: 'Pendente',
    statusConfirmed: 'Confirmado',
    statusRescheduled: 'Reagendado',
    statusDone: 'Concluído',
    statusCanceled: 'Cancelado'
  },
  theme: {
    buttons: {
      info: 'Info',
      standardAppearance: 'Aparência padrão por função',
      standardSubtitle: 'Estilos padrão para botões com funções específicas',
      primary: 'Primário',
      secondary: 'Secundário',
      confirm: 'Confirmar',
      warning: 'Alerta',
      specialTitle: 'Botões com funcionalidades especiais',
      specialSubtitle: 'Botões que permitem seleções e várias opções',
      singleSelect: 'Seleção única',
      multiSelect: 'Seleção múltipla'
    },
    gradient: {
      result: 'Resultado:',
      brightness: 'Brilho:',
      saturation: 'Saturação:',
      background: 'Fundo do degradê:',
      addPointTitle: 'Adicionar novo ponto?',
      addPointContent: 'Deseja adicionar um ponto em {percent}%?',
      add: 'Adicionar',
      deletePointTitle: 'Remover ponto?',
      deletePointContent: 'Deseja remover o ponto em {percent}%?',
      customizeFromBase: 'Personalizar a partir da cor base',
      baseColor: 'Cor base:',
      darken: 'Escurecer:',
      lighten: 'Clarear:',
      saturate: 'Saturar:',
      desaturate: 'Dessaturar:'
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
    appearance: {
      light: 'Claro',
      dark: 'Escuro',
      highContrast: 'Alto Contraste',
      christmas: 'Natal',
      newYear: 'Ano Novo'
    }
  },
  metrics: {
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
    donutTitle: 'Métodos de Pagamento',
    donutSubtitle: 'Distribuição por método',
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
    recentAppointments: 'Recent Appointments',
    title: 'Métricas operacionais',
    subtitle: 'Monitore o desempenho operacional da clínica',
    areaTitle: 'Receita Recorrente vs Nova',
    areaSubtitle: 'Evolução por tipo',
    barTitle: 'Receita por Procedimento',
    barSubtitle: 'Receita e sessões por tipo'
  },
  lookups: {
    appointment_status: {
      rescheduled: 'Rescheduled',
      completed: 'Completed',
      canceled: 'Canceled',
      no_show: 'No-Show',
      confirmed: 'Confirmado',
      pending: 'Pendente'
    },
    patient_origin: {
      google_ads: 'Google Ads',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Eventos',
      indication: 'Indicações',
      google_search: 'Google/Pesquisa',
      social_media: 'Redes Sociais',
      partnerships: 'Parcerias',
      website: 'Site',
      others: 'Outros'
    },
    status: {
      active: 'Active',
      inactive: 'Inactive',
      draft: 'Draft'
    },
    role_status: {
      active: 'Active',
      inactive: 'Inactive'
    },
    service_status: {
      active: 'Active',
      inactive: 'Inactive'
    },
    service_category_status: {
      active: 'Active',
      inactive: 'Inactive'
    },
    transaction_status: {
      pending: 'Pending',
      paid: 'Paid',
      failed: 'Failed',
      refunded: 'Refunded'
    },
    plan_status: {
      active: 'Active',
      inactive: 'Inactive'
    },
    module_status: {
      active: 'Active',
      inactive: 'Inactive'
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
      active: 'Active',
      inactive: 'Inactive'
    },
    item_status: {
      active: 'Active',
      inactive: 'Inactive'
    },
    user_status: {
      active: 'Ativo',
      inactive: 'Inativo'
    }
  },
  reports: {
    procedures: {
      botox: 'Botox',
      modeladora360: 'Modeladora 360',
      consultaPreventiva: 'Consulta Preventiva',
      limpezaPele: 'Limpeza de Pele',
      drenagemLinfatica: 'Drenagem Linfática',
      massagemRelaxante: 'Massagem Relaxante'
    },
    paymentMethods: {
      pix: 'Pix',
      credit_card: 'Cartão de Crédito'
    },
    topBadge: 'Top',
    exportPdf: 'Exportar PDF',
    title: 'Relatórios',
    subtitle: 'Análises e exportações',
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
    series: {
      revenue: 'Faturamento',
      sessions: 'Sessões',
      recurring: 'Recorrente',
      new: 'Nova'
    },
    performedCount: '{count} procedimentos realizados'
  },
  Commons: {
    button: {
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      notificacoes: 'Notifications',
      gradiente: 'Gradient',
      cor_solida: 'Solid Color',
      copiar_json: 'Copy JSON',
      exportar_css: 'Export CSS',
      fechar: 'Close',
      enviar: 'Send',
      enviar_multiplos: 'Send multiple',
      inbox: 'Inbox',
      zero: 'Zero',
      overflow_10: 'Overflow 10',
      overflow_99: 'Overflow 99',
      offset: 'Offset',
      custom_color: 'Custom color',
      adicionar_item: 'Add item',
      perfil_square: 'Square profile',
      inicial_circular: 'Circular initial',
      imagem_grande: 'Large image',
      emoji_pequeno: 'Small emoji',
      aplicar: 'Aplicar',
      editar: 'Editar',
      ver: 'Ver',
      salvar: 'Salvar',
      restaurar_padroes: 'Restaurar Padrões'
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
      preview: 'Preview',
      erro_simples: 'Erro simples',
      erro_multiplo: 'Erro multiplo',
      upload: 'Upload',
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
      preco_unitario: 'Preco unitario',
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
    cards: {
      conversion: 'Conversion',
      totalRevenue: 'Total Revenue',
      recurringRevenue: 'Recurring Revenue',
      averageTicket: 'Average Ticket',
      growth: 'Growth',
      newRevenue: 'New Revenue',
      pendingValue: 'Pending Value',
      profitMargin: 'Profit Margin'
    },
    patient: 'Patient',
    paymentMethods: {
      pix: 'Pix',
      credit_card: 'Credit Card'
    },
    title: 'Financial Metrics',
    subtitle: 'Track your clinic financial performance',
    areaTitle: 'Recurring vs New Revenue',
    areaSubtitle: 'Monthly evolution by type',
    donutTitle: 'Payment Methods',
    donutSubtitle: 'Distribution by payment method',
    barTitle: 'Revenue by Procedure',
    barSubtitle: 'Revenue and sessions by type',
    recentTransactions: 'Recent Transactions',
    recentSubtitle: 'Latest movements',
    seeAll: 'See All',
    series: {
      recurring: 'Recurring',
      new: 'New',
      revenue: 'Revenue',
      sessions: 'Sessions'
    }
  },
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
    modeladora360: 'Modeladora 360',
    drenagemRedutoraTermoterapia: 'Drenagem Redutora com Termoterapia',
    laser: 'Laser',
    microagulhamento: 'Microagulhamento',
    peeling: 'Peeling',
    fiosPDO: 'Fios de PDO',
    bioestimulador: 'Bioestimulador',
    criolipolise: 'Criolipólise',
    harmonizacao: 'Harmonização',
    depilacaoLaser: 'Depilação a Laser',
    mesoterapia: 'Mesoterapia',
    drenagemLinfatica: 'Drenagem Linfática',
    massagemRelaxante: 'Massagem Relaxante',
    limpezaPele: 'Limpeza de Pele',
    consultaPreventiva: 'Consulta Preventiva',
    consultaPreventivaPele: 'Consulta Preventiva de Pele'
  },
  footerStats: {
    appointmentTotal: '{count} agendamentos',
    confirmedTotal: '{count} confirmados',
    noShowTotal: '{count} no-show',
    canceledTotal: '{count} cancelados'
  },
  components: {
    catalog: {
      tabs: {
        avatar: 'Avatar',
        tagsBadges: 'Tags & Badges',
        notifications: 'Notifications',
        buttons: 'Buttons',
        tabs: 'Tabs',
        icons: 'Icons',
        modals: 'Modals',
        form: 'Forms',
        collapse: 'Collapse',
        stats: 'Statistics',
        charts: 'Charts'
      },
      title: 'Component Catalog',
      subtitle: 'UI Components Overview'
    },
    buttons: {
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
        update: 'Update',
        primary: 'Primary',
        secondary: 'Secondary',
        confirm: 'Confirm',
        info: 'Info',
        warning: 'Warning'
      },
      title: 'Buttons',
      subtitle: 'Button variations and states'
    },
    notifications: {
      titleHeader: 'Notifications',
      types: 'Types',
      positions: 'Positions',
      auto4s: 'Auto 4s',
      warning: 'Attention',
      playgroundTitle: 'Notifications Playground',
      playgroundSubtitle: 'Configure and open',
      long: 'Long',
      category: 'Category',
      subcategory: 'Subcategory',
      actions: 'Actions',
      open3: 'Open 3',
      title: 'Title',
      description: 'Description',
      presetSuccess: 'Save success',
      presetError: 'Server error',
      presetInfo: 'Informative tip',
      presetWarning: 'Persistent warning',
      batch: 'Batch',
      positionOf: 'Position: {pos}',
      subtitleHeader: 'Examples and presets',
      typesSubtitle: 'Success, error, warning, info',
      positionsSubtitle: 'Screen corners',
      duration: 'Duration',
      durationSubtitle: 'Auto close time',
      long10s: 'Long 10s',
      noAutoClose: 'No auto close',
      closableStyle: 'Closable & Style',
      closableStyleSubtitle: 'Messages with X and custom style',
      closable: 'Closable',
      styled: 'Styled',
      updateByKey: 'Update by key',
      updateContent: 'Update content of open notification',
      open: 'Open',
      update: 'Update',
      multiple: 'Multiple',
      open5: 'Open 5',
      open5Long: 'Open 5 (long)',
      messageOf: 'Message of {type}',
      content: 'Sample content',
      durationOf: 'Duration: {d}s',
      closeableDesc: 'User can close',
      customStyle: 'With custom style',
      loading: 'Loading...',
      wait: 'Please wait...',
      done: 'Done',
      updated: 'Updated',
      saved: 'Saved successfully',
      savedDesc: 'Changes persisted',
      serverError: 'Server error',
      tryLater: 'Try again later',
      tip: 'Tip',
      useFilters: 'Use filters to refine search',
      pendingConfig: 'Pending configurations',
      deleted: 'Deleted',
      deletedDesc: 'Record deleted successfully',
      confirmSave: 'Confirm save?'
    },
    form: {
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
      yes: 'Yes',
      no: 'No',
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
      loading: 'Loading',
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
      uploadTitle: 'Upload',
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
        add: 'Add',
        infoContent: 'Dropdown with info content',
        selectItem: 'Select an item',
        endMenu: 'End of menu'
      },
      selectAdvanced: {
        title: 'Advanced Select',
        subtitle: 'Remote filters and states',
        remoteFilter: 'Remote filter',
        loading: 'Loading',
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
      uploadPreview: 'Preview',
      formLayout: {
        title: 'Form Layouts',
        subtitle: 'Horizontal and inline',
        horizontal: 'Horizontal',
        inline: 'Inline',
        search: 'Search',
        filter: 'Filter',
        active: 'Active',
        inactive: 'Inactive'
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
        search: 'Search',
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
        upload: 'Upload',
        placeholder: 'Placeholder',
        min: 'Min',
        max: 'Max',
        step: 'Step',
        preview: 'Preview',
        choose: 'Choose',
        accept: 'Accept',
        adjustProps: 'Adjust props'
      },
      formTab: {
        title: 'Form',
        subtitle: 'Global fields collection'
      },
      selectFile: 'Select',
      draggerClickOrDrag: 'Click or drag file to this area',
      draggerHint: 'Support for single or bulk upload',
      preview: 'Preview',
      confirmDeleteTitle: 'Are you sure?',
      confirmDeleteMessage: 'Do you want to remove this image permanently?',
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
            title: 'Title',
            subtitle: 'Subtitle',
            icon: 'Icon',
            actions: 'Actions',
            footer: 'Footer',
            closable: 'Closable',
            maskClosable: 'Mask Closable'
          },
          values: {
            yes: 'yes',
            no: 'no',
            default: 'default'
          }
        },
        customFooter: {
          text: 'Custom footer',
          cancel: 'Cancel',
          save: 'Save',
          actions: 'Actions'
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
      active: 'Active',
      openAll: 'Open all',
      closeAll: 'Close all',
      open23: 'Open 2 and 3',
      panel: 'Panel',
      content: 'Content',
      titleHeader: 'Title header',
      subtitleHeader: 'Subtitle header',
      standard: 'Standard',
      multipleOpen: 'Multiple open',
      accordionHeader: 'Accordion header',
      onlyOneOpen: 'Only one open',
      nested: 'Nested',
      nestedInside: 'Nested inside',
      noBorder: 'No border',
      customIcon: 'Custom icon',
      dynamic: 'Dynamic',
      tenPanels: 'Ten panels',
      actives: 'Actives',
      customStyle: 'Custom style',
      twoLayers: 'Two layers',
      doubleNested: 'Double nested'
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
      examples: 'Examples',
      softSubtitle: 'Soft subtitle',
      headerVsBody: 'Header vs body',
      headerVsBodySubtitle: 'Header vs body subtitle'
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
        procedures: 'Procedures',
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
      appearanceSoft: 'Appearance soft',
      appearanceSolid: 'Appearance solid',
      appearanceOutline: 'Appearance outline',
      appearanceGhost: 'Appearance ghost'
    },
    tabs: {
      title: 'Title',
      subtitle: 'Subtitle',
      centered: 'Centered',
      animated: 'Animated',
      count: 'Count',
      disableTab2: 'Disable tab2',
      tab: 'Tab',
      content: 'Content',
      presetDashboard: 'Preset dashboard',
      presetCardVertical: 'Preset card vertical',
      presetMany: 'Preset many',
      presetCentered: 'Preset centered'
    },
    tags: {
      title: 'Title',
      subtitle: 'Subtitle',
      tagText: 'Tag text',
      closable: 'Closable',
      dot: 'Dot',
      count: 'Count',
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
  recentAppointmentsCount: '{count} appointments',
  charts: {
    waterfall: {
      contributions: 'Contributions'
    },
    histogram: {
      distribution: 'Distribution'
    },
    candlestick: {
      price: 'Price'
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
  profile: {
    session: {
      statusLabel: 'Status: {status}',
      business: 'Empresa',
      neverSynced: 'Nunca sincronizado',
      title: 'Dados da sessão',
      subtitleEmpty: 'Nenhum tenant selecionado',
      refresh: 'Atualizar contexto',
      forceRefresh: 'Forçar sincronização',
      unit: 'Unidade',
      permissions: 'Permissões',
      lastSync: 'Última sincronização: {date}',
      unknownBusiness: 'Empresa sem nome'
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
    },
    title: 'Perfil',
    overview: {
      currentBusiness: 'Empresa',
      roleFallback: 'Colaborador',
      title: 'Visão geral da conta',
      lastAccess: 'Último acesso',
      memberSince: 'Membro desde',
      currentPlan: 'Plano atual',
      trialPlan: 'Período de teste'
    },
    preferences: {
      appearance: {
        options: {
          light: 'Claro',
          system: 'Seguir sistema',
          dark: 'Escuro'
        }
      },
      title: 'Preferências pessoais',
      subtitle: 'Idioma, densidade e tema',
      appearanceLabel: 'Modo de aparência',
      densityLabel: 'Densidade do layout',
      density: {
        compact: 'Compacto (listas e tabelas enxutas)',
        cozy: 'Confortável (espaçamento padrão)'
      },
      toggleDensity: 'Alternar densidade',
      localeLabel: 'Idioma da interface',
      localeHint: 'Aplica ao produto completo'
    },
    integrations: {
      copyToken: 'Copiar token',
      title: 'Integrações e tokens',
      subtitle: 'Gerencie tokens pessoais e chaves',
      graphqlDesc: 'Token para uso pessoal no GraphQL Playground.',
      webhookDesc: 'Assinatura usada para validar webhooks.',
      emptyState: 'Gere um token para integrar automações ou BI externo.'
    },
    subtitle: 'Ajuste preferências e segurança da sua conta',
    labels: {
      notAvailable: 'Não disponível'
    },
    security: {
      title: 'Segurança e acesso',
      lastPasswordChange: 'Última troca de senha',
      activeSessions: 'Sessões ativas',
      activeSessionsDescription: 'Sessões na web e integrações',
      changePassword: 'Alterar senha',
      revokeSessions: 'Revogar sessões'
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
    }
  },
  dashboardV2: {
    balance: 'Saldo',
    perPatient: 'por paciente',
    viewType: 'Tipo de visualização',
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
  experience: {
    actions: {
      feedback: 'Feedback',
      npsSurvey: 'Pesquisa NPS'
    },
    item: {
      patient: 'Paciente'
    },
    title: 'Experiência do Paciente',
    subtitle: 'Métricas de satisfação e relacionamento com pacientes',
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
    badge: {
      procedure: 'Procedimento'
    },
    feedback: {
      sampleExcellentResults: 'Experiência excelente, resultados perceptíveis.'
    }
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
  weekdaysShort: ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Search results'
      }
    }
  },
  validation: {
    minChars: 'Mínimo de {count} caracteres',
    maxChars: 'Máximo de {count} caracteres',
    required: 'Campo obrigatório',
    required_fields: 'Preencha os campos obrigatórios',
    invalid: 'Valor inválido',
    requiredField: '{field} é obrigatório',
    invalidType: 'Tipo inválido',
    invalidString: 'Texto inválido',
    invalidNumber: 'Número inválido',
    email: 'E-mail inválido',
    url: 'URL inválida',
    minItems: 'Selecione pelo menos {count} itens',
    maxItems: 'Selecione no máximo {count} itens',
    tooSmall: 'Valor muito pequeno',
    tooBig: 'Valor muito grande'
  },
  filters: {
    title: 'Filtros',
    searchPlaceholder: 'Buscar...',
    period: 'Período',
    aesthetic: 'Estética',
    dermatology: 'Dermatologia',
    clearAll: 'Limpar filtros',
    clear: 'Limpar',
    noneActive: 'Nenhum filtro ativo',
    selectCategoryHint: 'Selecione uma categoria ao lado para começar',
    summary: 'Resumo',
    select: 'Selecionar'
  },
  avatar: {
    profile: 'Perfil',
    settings: 'Configurações',
    logout: 'Sair'
  },
  themeBuilder: {
    tabs: {
      full: 'Tema completo',
      filtered: 'Por paleta e aparência'
    },
    themeLabel: 'Tema',
    copyJson: 'Copiar JSON',
    allPalettes: 'Todas',
    applyAdjustments: 'Aplicar Ajustes',
    appearances: {
      light: 'Claro',
      highContrast: 'Alto Contraste',
      solid: 'Sólido',
      outline: 'Contorno',
      soft: 'Suave',
      ghost: 'Fantasma',
      dark: 'Escuro',
      christmas: 'Natal',
      newYear: 'Ano Novo'
    },
    colorFields: {
      text: 'Texto:',
      shadow: 'Sombra:',
      title: 'Título:',
      subtitle: 'Subtítulo:',
      background: 'Fundo:',
      border: 'Borda:',
      icon: 'Ícone Principal:',
      emphasis: 'Ênfase:'
    },
    title: 'Construtor de Tema',
    paletteLabel: 'Paleta de Cores:',
    appearanceLabel: 'Aparência',
    bg1: 'Fundo 1',
    bg2: 'Fundo 2',
    bg3: 'Fundo 3',
    copied: 'Copiado!',
    globalAppearance: 'Aparência Global',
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
    }
  },
  stat: {
    vsPrevMonth: 'vs mês anterior',
    noChange: 'Sem variação',
    improved: 'Melhorou em relação ao período anterior',
    worsened: 'Piorou em relação ao período anterior'
  },
  time: {
    selectTime: 'Selecionar horário',
    rangeLabel: 'Intervalo de Horário'
  },
  date: {
    selectLabel: 'Selecionar data'
  },
  report: {
    label: 'Relatório'
  },
  business_units: {
    title: 'Unidade'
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
  appointments: {
    createTitle: 'Create title',
    createSubtitle: 'Create subtitle',
    fields: {
      startTime: 'Start time',
      endTime: 'End time',
      userPatientId: 'User patient id',
      userId: 'User id',
      serviceId: 'Service id',
      notesPublic: 'Notes public',
      notesPrivate: 'Notes private'
    },
    created: 'Created',
    saveFailed: 'Save failed',
    editTitle: 'Edit title',
    editSubtitle: 'Edit subtitle',
    updated: 'Updated',
    title: 'Title',
    subtitle: 'Subtitle',
    searchPlaceholder: 'Search placeholder'
  },
  api_keys: {
    newApiKey: 'New api key',
    editApiKey: 'Edit api key',
    editingApiKey: 'Editing api key',
    creatingNewApiKey: 'Creating new api key',
    secretCreated: 'Secret created',
    secretCreatedDescription: 'Secret created description',
    copySecret: 'Copy secret',
    secretWarning: 'Secret warning',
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
      title: 'Title',
      description: 'Description'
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
            conteudo_do_card: 'Conteudo do card'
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
    specialization: 'Specialization',
    licenseNumber: 'License number',
    bio: 'Bio'
  },
  Phone: 'Phone',
  'Enter phone': 'Enter phone'
};

export default frFR;
