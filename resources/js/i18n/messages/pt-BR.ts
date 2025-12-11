export default {
  app: { title: 'ClinicaCare', welcome: 'Bem-vindo!' },
  auth: {
    login: 'Login', register: 'Cadastrar', username: 'Usuário', password: 'Senha',
    registerClinic: 'Cadastrar Minha Clínica', backToLogin: 'Voltar para Login',
    unitEmail: 'Email da Unidade', yourName: 'Seu Nome', yourEmail: 'Seu Email', passwordConfirm: 'Confirmar Senha'
  },
  common: {
    searchPlaceholder: 'Buscar agendamentos e horários...',
    user: 'Usuário', cancel: 'Cancelar', save: 'Salvar', sync: 'Sincronizar', update: 'Atualizar',
    generateReport: 'Gerar Relatório', lastSync: 'Última sync', today: 'Hoje', create: 'Cadastrar',
    edit: 'Editar', delete: 'Excluir', submit: 'Enviar', all: 'Todas', confirm: 'Confirmar', confirmQuestion: 'Tem certeza desta ação?', clear: 'Limpar', apply: 'Aplicar', add: 'Adicionar', close: 'Fechar',
    loading: 'Carregando...',
    alpha: 'Alpha', beta: 'Beta', gamma: 'Gamma', delta: 'Delta'
  },
  validation: {
    invalid: 'Valor inválido', invalidType: 'Tipo inválido', invalidString: 'Texto inválido', invalidNumber: 'Número inválido',
    email: 'Email inválido', url: 'URL inválida', minChars: 'Mínimo de {count} caracteres', maxChars: 'Máximo de {count} caracteres',
    minItems: 'Selecione pelo menos {count} itens', maxItems: 'Selecione no máximo {count} itens', tooSmall: 'Valor abaixo do mínimo', tooBig: 'Valor acima do máximo'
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
    globalAppearance: 'Aparência Global',
    appearances: { solid: 'Sólido', outline: 'Contorno', soft: 'Suave', ghost: 'Fantasma' },
    componentExamples: {
      subtitle: 'Testes de visualização de componentes do tema',
      cardTitle: 'Título do Card',
      cardSubtitle: 'Subtítulo do Card',
      cardContent: 'Conteúdo do Card',
      cardOtherContent: 'Outro Conteúdo do Card'
    },
    main: {
      name: 'Nome do Tema:', description: 'Descrição do Tema', status: 'Status do Tema:', active: 'Ativo', inactive: 'Inativo',
      primary: 'Cor Principal:', secondary: 'Cor Secundária:', bright: 'Cor Brilhante:', background: 'Cor de Fundo:',
      reset: 'Resetar'
    }
    ,
    colorFields: {
      background: 'Fundo:', text: 'Texto:', border: 'Borda:', shadow: 'Sombra:', title: 'Título:', subtitle: 'Subtítulo:', icon: 'Ícone Principal:', emphasis: 'Destaque:'
    }
  },
  avatar: { profile: 'Perfil', settings: 'Configurações', logout: 'Sair' },
  users: {
    title: 'Usuários', subtitle: 'Gerencie o cadastro e histórico dos seus usuários',
    newUser: 'Novo Usuário', searchPlaceholder: 'Buscar usuários por nome, email ou telefone...',
    createTitle: 'Novo Usuário', createSubtitle: 'Criar um novo usuário',
    editTitle: 'Editar Usuário', editSubtitle: 'Atualizar dados do usuário',
    name: 'Nome', email: 'Email', phone: 'Telefone', role: 'Perfil',
    placeholders: { name: 'Ana', role: 'operador' },
    selectUser: 'Selecione um usuário',
    created: 'Usuário criado com sucesso', updated: 'Usuário atualizado com sucesso', saveFailed: 'Falha ao salvar',
    filters: {
      status: 'Status', profile: 'Perfil', searchProfiles: 'Buscar perfis...',
      admin: 'Administrador', operator: 'Operador', reception: 'Recepção',
      createdAt: 'Criado em', createdPeriod: 'Período de criação', accessTime: 'Hora de acesso', accessTimeRange: 'Intervalo de hora de acesso'
    }
  },
  roles: {
    createTitle: 'Novo Perfil', createSubtitle: 'Criar um novo perfil de acesso',
    editTitle: 'Editar Perfil', editSubtitle: 'Atualizar perfil de acesso',
    roleName: 'Nome do perfil', slug: 'Slug', description: 'Descrição',
    placeholders: { roleName: 'Admin', slug: 'admin', description: 'Permissões administrativas' },
    created: 'Perfil criado com sucesso', updated: 'Perfil atualizado com sucesso', saveFailed: 'Falha ao salvar'
  },
  patients: {
    title: 'Pacientes', subtitle: 'Gerencie o cadastro e histórico dos pacientes',
    createTitle: 'Novo Paciente', createSubtitle: 'Criar um novo paciente',
    editTitle: 'Editar Paciente', editSubtitle: 'Atualizar dados do paciente',
    fields: { userId: 'Usuário (ID)', emergencyContactName: 'Contato de Emergência', emergencyContactPhone: 'Telefone de Emergência', origin: 'Origem' },
    placeholders: { userId: '1', origin: 'indicação' },
    created: 'Paciente criado com sucesso', updated: 'Paciente atualizado com sucesso', saveFailed: 'Falha ao salvar'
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
  orders: {
    title: 'Comandas', listTitle: 'Listagem de Comandas', listSubtitle: 'Estrutura inicial para filtros e tabela.'
  },
  charts: {
    waterfall: { contributions: 'Contribuições' },
    histogram: { distribution: 'Distribuição' },
    candlestick: { price: 'Preço' },
    timeline: { events: 'Eventos' },
    common: { series: 'Série {idx}' }
  },
  procedures: {
    modeladora360: 'Modeladora 360', limpezaPele: 'Limpeza de Pele', massagemRelaxante: 'Massagem Relaxante',
    drenagemLinfatica: 'Drenagem Linfática', consultaPreventiva: 'Consulta Preventiva', consultaPreventivaPele: 'Consulta Preventiva de Pele', botox: 'Botox'
  },
  services: {
    title: 'Serviços',
    subtitle: 'Gerencie os serviços disponíveis',
    newService: 'Novo Serviço',
    createTitle: 'Novo Serviço',
    createSubtitle: 'Criar novo serviço',
    editTitle: 'Editar Serviço',
    editSubtitle: 'Atualizar dados do serviço',
    status: 'Status',
    searchPlaceholder: 'Buscar serviços por nome, código ou descrição...',
    name: 'Nome', description: 'Descrição', duration: 'Duração (min)', price: 'Preço', pricePromotional: 'Preço Promocional', active: 'Ativo', packageOnly: 'Somente pacote',
    placeholders: { name: 'Consulta' },
    selectService: 'Selecione um serviço',
    created: 'Serviço criado com sucesso', updated: 'Serviço atualizado com sucesso', saveFailed: 'Falha ao salvar'
  },
  lookups: {
    status: { active: 'Ativo', inactive: 'Inativo', draft: 'Rascunho' },
    user_status: { active: 'Ativo', inactive: 'Inativo' },
    role_status: { active: 'Ativo', inactive: 'Inativo' },
    service_status: { active: 'Ativo', inactive: 'Inativo' },
    service_category_status: { active: 'Ativo', inactive: 'Inativo' },
    appointment_status: { pending: 'Pendente', confirmed: 'Confirmado', rescheduled: 'Reagendado', completed: 'Concluído', canceled: 'Cancelado', no_show: 'No-Show' },
    transaction_status: { pending: 'Pendente', paid: 'Pago', failed: 'Falhou', refunded: 'Estornado' },
    plan_status: { active: 'Ativo', inactive: 'Inativo' },
    module_status: { active: 'Ativo', inactive: 'Inativo' },
    notification_status: { unread: 'Não lida', read: 'Lida' },
    notification_category: { appointments: 'Agenda', financial: 'Financeiro', system: 'Sistema', compliance: 'Compliance' },
    notification_subcategory: { generic: 'Genérica', 'booking-created': 'Agendamento criado', 'booking-updated': 'Agendamento atualizado', 'booking-cancelled': 'Agendamento cancelado', 'payment-received': 'Pagamento recebido', 'invoice-overdue': 'Fatura em atraso', 'system-alert': 'Alerta do sistema', 'security-warning': 'Aviso de segurança' },
    patient_origin: { indication: 'Indicação', google_ads: 'Google Ads', google_search: 'Google/Busca', social_media: 'Redes Sociais', instagram: 'Instagram', facebook: 'Facebook', whatsapp: 'WhatsApp', events: 'Eventos', partnerships: 'Parcerias', website: 'Website', others: 'Outros' },
    schedule_status: { available: 'Disponível', unavailable: 'Indisponível' },
    package_status: { active: 'Ativo', inactive: 'Inativo' },
    item_status: { active: 'Ativo', inactive: 'Inativo' }
  },
  servicePackages: {
    title: 'Pacotes de Serviço', subtitle: 'Agrupamentos de serviços com preço total', searchPlaceholder: 'Buscar pacotes...',
    createTitle: 'Novo Pacote', createSubtitle: 'Criar pacote de serviços', editTitle: 'Editar Pacote', editSubtitle: 'Atualizar pacote de serviços',
    fields: { name: 'Nome', description: 'Descrição', totalPrice: 'Preço Total', discount: 'Desconto', active: 'Ativo' },
    placeholders: { name: 'Pacote Promo' },
    itemsLabel: 'Itens',
    created: 'Pacote criado com sucesso', updated: 'Pacote atualizado com sucesso', saveFailed: 'Falha ao salvar'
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
      add: 'Adicionar', deletePointTitle: 'Excluir ponto?', deletePointContent: 'Deseja excluir o ponto em {percent}%?',
      customizeFromBase: 'Personalizar a partir da cor base', baseColor: 'Cor Base:', darken: 'Escurecer:', lighten: 'Clarear:', saturate: 'Colorir:', desaturate: 'Descolorir:'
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
  stat: { vsPrevMonth: 'vs mês anterior', noChange: 'Sem variação', improved: 'Melhora em relação ao período anterior', worsened: 'Piora em relação ao período anterior' },
  period: {
    today: 'Hoje', yesterday: 'Ontem', beforeYesterday: 'Antes de ontem', last3Days: 'Últimos 3 dias', last7Days: 'Últimos 7 dias', last15Days: 'Últimos 15 dias',
    thisWeek: 'Esta semana', thisMonth: 'Este mês', thisYear: 'Este ano', oneDay: '1 dia', threeDays: '3 dias', sevenDays: '7 dias', fifteenDays: '15 dias', monSun: 'seg-dom', firstLast: '1º-último', janDec: 'jan-dez', select: 'Selecionar período'
  },
  pagination: { page: 'Página', of: 'de', itemsPerPage: 'Itens por página:', prev: 'Anterior', next: 'Próxima' },
  
  components: {
    form: {
      validation: 'Validação', validationSubtitle: 'Form, regras e estados', name: 'Nome', yourName: 'Seu nome', email: 'Email', emailPlaceholder: 'email@exemplo.com', age: 'Idade',
      errorName: 'Informe o nome', errorEmail: 'Email inválido', errorAge: 'Idade inválida',
      feedbackTitle: 'Feedback do Form', feedbackSubtitle: 'help e validateStatus', user: 'Usuário', ok: 'Ok', min3: 'Mínimo 3 caracteres', emailSuggested: 'Formato de email sugerido: nome@domínio',
      dependenciesTitle: 'Dependências de Form', dependenciesSubtitle: 'Campos condicionais e regras dinâmicas', hasPet: 'Possui pet?', yes: 'Sim', no: 'Não', petName: 'Nome do pet', errorPetName: 'Informe o nome do pet', petNamePlaceholder: 'Ex: Rex', petAge: 'Idade do pet', errorPetAge: 'Informe a idade',
      advancedTitle: 'Validação Avançada', advancedSubtitle: 'Validate e feedback', password: 'Senha', validate: 'Validar', errorUser: 'Informe o usuário', errorPassMin6: 'Mínimo 6 caracteres', formValid: 'Form válido', fixErrors: 'Corrija os erros',
      uploadBeforeTitle: 'Upload Before', uploadBeforeSubtitle: 'Validações antes do upload', onlyImagesUnder2mb: 'Somente imagens menores que 2MB', onlyPdf: 'Somente PDF', selectFile: 'Selecionar', errorNotImage: 'Arquivo não é imagem', errorImageTooBig: 'Imagem maior que 2MB', errorOnlyPdf: 'Somente PDF',
      rateAdvancedTitle: 'Rate Avançado', rateAdvancedSubtitle: 'Tooltips e count', tooltipsCustom: 'Tooltips custom', rateWorst: 'péssimo', rateBad: 'ruim', rateOk: 'ok', rateGood: 'bom', rateExcellent: 'excelente', count10: 'Count=10',
      switchAdvancedTitle: 'Switch Avançado', switchAdvancedSubtitle: 'Estados e loading', loading: 'Loading', disabled: 'Disabled', sizeSmall: 'Tamanho small', withLabels: 'Com labels',
      inputTitle: 'Input', inputSubtitle: 'Input, Número, Data/Hora e AutoComplete', text: 'Texto', textPlaceholder: 'Digite', textarea: 'Textarea', describePlaceholder: 'Descreva', number: 'Número', date: 'Data', datetime: 'Data/Hora', time: 'Hora', autocomplete: 'AutoComplete',
      autocompleteSubtitle: 'Busca assistida', basic: 'Básico', manyOptions: 'Com muitas opções', noOptionsFree: 'Sem opções (livre)', typeFreely: 'Digite livremente', placeholderCustom: 'Placeholder custom', searchTechnologies: 'Pesquise tecnologias',
      toggleTitle: 'Toggle', toggleSubtitle: 'Checkbox e Switch', checkboxBasic: 'Checkbox básico', acceptTerms: 'Aceito termos', checkboxDisabled: 'Checkbox desabilitado', option: 'Opção', switchBasic: 'Switch básico', switchWithLabels: 'Switch com rótulos', on: 'On', off: 'Off', switchSmall: 'Switch pequeno',
      choiceTitle: 'Escolha', choiceSubtitle: 'Radio e Checkbox Group', radioHorizontal: 'Radio horizontal', radioVertical: 'Radio vertical', radioButtons: 'Radio com botões', checkboxGroup: 'Checkbox Group', checkboxGroupVertical: 'Checkbox Group (vertical)', optionA: 'Opção A', optionB: 'Opção B', optionC: 'Opção C',
      scaleTitle: 'Escala', scaleSubtitle: 'Rate e Slider', rateBasic: 'Rate básico', rateAllowHalf: 'Rate com meio', sliderBasic: 'Slider básico', sliderRange: 'Slider range', sliderWithMarks: 'Slider com marks',
      uploadTitle: 'Upload', uploadSubtitle: 'Variações de upload', uploadSimple: 'Upload simples (botão)', uploadMultiple: 'Upload múltiplo', uploadPictureCard: 'Upload picture-card', uploadWithAccept: 'Upload com accept', uploadWithMaxCount: 'Upload com maxCount',
      selectMaxTag: {
        title: 'Select maxTag', subtitle: 'Limites de tags', count2: 'maxTagCount=2', textLength4: 'maxTagTextLength=4', placeholder: 'maxTagPlaceholder', more: '+ mais'
      },
      selectResponsive: {
        title: 'Select Responsivo', subtitle: 'Largura controlada por container', container: 'Container responsivo', fullWidth: 'Full width'
      },
      selectVirtual: {
        title: 'Select largura/virtual', subtitle: 'dropdownMatchSelectWidth e virtual', noMatchWidth: 'dropdownMatchSelectWidth=false', noVirtual: 'virtual=false', item: 'Item'
      },
      selectTag: {
        title: 'Select Tag Render', subtitle: 'Customização de tags', multipleRender: 'Renderização múltipla', removable: 'Tags removíveis'
      },
      selectLabelInValue: {
        title: 'Select labelInValue', subtitle: 'Valores com label acoplado', single: 'Single com labelInValue', multiple: 'Multiple com labelInValue', searchLabel: 'Busca por label', searchValue: 'Busca por value', allowClear: 'Com allowClear'
      },
      select: {
        title: 'Select', subtitle: 'Select, TreeSelect e Cascader', simple: 'Select simples', multiple: 'Select múltiplo', tags: 'Select tags', tree: 'TreeSelect', cascader: 'Cascader', placeholder: 'Escolha', multiPlaceholder: 'Multi', tagsPlaceholder: 'Tags', treePlaceholder: 'Árvore', cascaderPlaceholder: 'Cascata'
      },
      selectDropdown: {
        title: 'Select dropdownRender', subtitle: 'Dropdown customizado', extraAction: 'Dropdown com ação extra', newItemPlaceholder: 'Novo item', add: 'Adicionar', infoContent: 'Dropdown com conteúdo informativo', selectItem: 'Selecione um item', endMenu: 'Fim do menu'
      },
      selectAdvanced: {
        title: 'Select Avançado', subtitle: 'Filtros remotos e estados', remoteFilter: 'Filtro remoto', loading: 'Carregando', none: 'Nenhum resultado', errorState: 'Estado de erro', fieldWithError: 'Campo com erro', warningState: 'Estado de aviso', fieldWithWarning: 'Campo com aviso', inputWithAddons: 'Input com addons', site: 'Site', inputWithPrefixSuffix: 'Input com prefix/suffix', value: 'Valor'
      },
      datesTitle: 'Datas', datesSubtitle: 'Input de Data, Hora e Intervalos', dateDay: 'Data (Dia)', range: 'Intervalo', week: 'Semana', month: 'Mês', quarter: 'Trimestre', year: 'Ano',
      dateAdvancedTitle: 'Datas Avançadas', dateAdvancedSubtitle: 'Datas com regras e presets', dateDisabledWeekends: 'Data (Fins de semana desabilitados)', datetimeDisabledTime: 'Data e Hora (Horários desabilitados)', rangeQuickPresets: 'Intervalo com Presets', yearDisabledPast: 'Ano (Passado desabilitado)', last30Days: 'Últimos 30 dias',
      timeTitle: 'Hora', timeSubtitle: 'Input de Hora', timeBasic: 'Hora básica', withSeconds: 'Com segundos', twelveHours: '12 Horas', minuteStep: 'Passo de minutos',
      uploadDraggerTitle: 'Upload Dragger', uploadDraggerSubtitle: 'Área de arrastar e soltar', draggerSimple: 'Dragger simples', draggerMultiple: 'Dragger múltiplo', draggerWithAccept: 'Dragger com accept', draggerWithMaxCount: 'Dragger com maxCount', draggerWithPictureList: 'Dragger com picture list',
      uploadPreviewTitle: 'Upload Preview', uploadPreviewSubtitle: 'Visualização de imagens', pictureListWithPreview: 'Lista de imagens com preview', pictureCardWithPreview: 'Cartão de imagens com preview', preview: 'Visualização',
      formLayout: {
        title: 'Layouts de Form', subtitle: 'Horizontal e inline', horizontal: 'Horizontal', inline: 'Inline', search: 'Busca', filter: 'Filtrar', active: 'Ativo', inactive: 'Inativo'
      },
      transfer: {
        title: 'Transfer', subtitle: 'Mover itens entre listas', disabledItems: 'Transfer com itens desabilitados', noSearch: 'Transfer sem busca', manyItems: 'Transfer com muitos itens', customTitles: 'Transfer títulos customizados', source: 'Origem', target: 'Destino', available: 'Disponíveis', selected: 'Selecionados'
      },
      cascader: {
        title: 'Cascader', subtitle: 'Seleção em cascata', basic: 'Básico', withSearch: 'Com busca', disabled: 'Desabilitado', clear: 'Limpar', expandOnHover: 'Expandir ao passar mouse', advancedTitle: 'Cascader Avançado', advancedSubtitle: 'Seleção avançada', changeOnSelect: 'Change on select', showSearchFilter: 'Show search filter', displayRenderCustom: 'Display render custom'
      },
      treeSelect: {
        title: 'TreeSelect', subtitle: 'Seleção em árvore', basic: 'Básico', multiple: 'Múltiplo', checkable: 'Checkable', search: 'Busca', labelInValue: 'Label In Value', advancedTitle: 'TreeSelect Avançado', advancedSubtitle: 'Árvore avançada', showLine: 'Mostrar linha', treeDefaultExpandAll: 'Expandir tudo por padrão', treeNodeFilterTitle: 'Filtro por título', dropdownStyleCustom: 'Estilo dropdown custom'
      },
      sliderAdvanced: {
        title: 'Slider Avançado', subtitle: 'Variações de slider', vertical: 'Vertical', reverse: 'Reverso'
      },
      formPlayground: {
        title: 'Playground de Campos', subtitle: 'Ajuste props e visualize', input: 'Input', select: 'Select', toggle: 'Toggle', upload: 'Upload', placeholder: 'Placeholder', min: 'Min', max: 'Max', step: 'Step', preview: 'Preview', choose: 'Escolha', accept: 'Aceito', adjustProps: 'Ajuste props'
      },
      formTab: {
        title: 'Formulário', subtitle: 'Coleção de campos globais'
      }
    },
    collapse: {
      titleHeader: 'Collapse', subtitleHeader: 'Áreas colapsáveis', standard: 'Padrão', multipleOpen: 'múltiplos abertos', accordionHeader: 'Accordion', onlyOneOpen: 'apenas um aberto', nested: 'Aninhado', nestedInside: 'Collapse dentro de Collapse', noBorder: 'Sem borda', customIcon: 'Ícone custom', dynamic: 'Dinâmico', tenPanels: '10 painéis', actives: 'Ativos', customStyle: 'Estilo custom', twoLayers: 'Duas camadas', doubleNested: 'Aninhado duplo'
    },
    // merged advanced form/collapse keys into existing blocks above
    tabs: {
      title: 'Playground Abas', subtitle: 'Configure Tabs', centered: 'centered', animated: 'animated',
      count: 'Quantidade', disableTab2: 'Desabilitar Tab 2', tab: 'Tab', content: 'Conteúdo',
      presetDashboard: 'Dashboard', presetCardVertical: 'Card Vertical', presetMany: 'Muitas abas', presetCentered: 'Centered line'
    },
    tags: {
      title: 'Playground Tags & Badges', subtitle: 'Customizar', tagText: 'Texto da tag', closable: 'closable', dot: 'dot',
      count: 'count', overflowCount: 'overflowCount', previewTag: 'Preview Tag', previewBadge: 'Preview Badge', badgeTarget: 'Badge alvo', status: 'Status',
      presetSuccess: 'Success', presetWarningDot: 'Warning dot', presetCounter: 'Counter 120/99'
    },
    modals: {
      title: 'Modais e Drawers', subtitle: 'Encapsulamento global do Ant Design Vue',
      newUserModal: 'Novo Usuário (Modal)', newUserDrawer: 'Novo Usuário (Drawer)', openViaApi: 'Abrir via API',
      newUser: 'Novo Usuário', quickRegister: 'Cadastro rápido', programmaticApi: 'API programática',
      formDemo: 'Form demo', drawerDemo: 'Drawer demo', api: 'API'
    },
    cardsTab: { title: 'Cards & Estatisticas', subtitle: 'Variações e tipos de cards de estatisticas reutilizaveis do sistema' },
    cards: {
      headerGridSubtitle: 'Todas as combinações de aparência entre corpo e header',
      example: 'Exemplo', content: 'Conteúdo', paletteCombos: 'Combinações sobre paleta de cores',
      paletteTitle: 'Aparência {appearance}', paletteSubtitle: 'Aparência mais intensa, com destaque visual', monthSales: 'Vendas do mês'
    },
    buttons: { title: 'Botões', subtitle: 'Variações e tipos de botões reutilizaveis do sistema', paletteTitle: "Botões com paleta '{appearance}'", paletteSubtitle: "Estilos '{appearance}' para botões com funcionalidades específicas" },
    catalog: {
      title: 'Catálogo de Componentes Globais', subtitle: 'Amostra dos elementos visuais reutilizáveis do sistema',
      tabs: { buttons: 'Botões', modals: 'Modais', form: 'Formulário', avatar: 'Avatar', tabs: 'Abas', tagsBadges: 'Tags & Badges', notifications: 'Notificações', collapse: 'Collapse', stats: 'Estatisticas', charts: 'Gráficos', icons: 'Ícones' }
    },
    notifications: {
      playgroundTitle: 'Playground Notificações', playgroundSubtitle: 'Configure e abra', category: 'Categoria', subcategory: 'Subcategoria', duration: 'duração', actions: 'Ações', open: 'Abrir', open3: 'Abrir 3',
      presetSuccess: 'Salvar sucesso', presetError: 'Erro servidor', presetInfo: 'Dica informativa', presetWarning: 'Aviso persistente',
      title: 'Título', description: 'Descrição', saved: 'Salvo com sucesso', savedDesc: 'Suas alterações foram salvas', serverError: 'Erro no servidor', tryLater: 'Tente novamente mais tarde', tip: 'Dica', useFilters: 'Use filtros para refinar resultados', warning: 'Aviso', pendingConfig: 'Configuração pendente',
      titleHeader: 'Notificações', subtitleHeader: 'Tipos, posição e duração', types: 'Tipos', typesSubtitle: 'success, info, warning, error', positions: 'Posições', positionsSubtitle: 'topLeft/topRight/bottomLeft/bottomRight', durationHeader: 'Duração', durationSubtitle: 'auto/long/infinite', auto4s: 'Auto (4s)', long10s: 'Longa (10s)', noAutoClose: 'Sem auto close',
      closableStyle: 'Closable e estilo', closableStyleSubtitle: 'closable e style', closable: 'Closable', styled: 'Estilizada', updateByKey: 'Atualização por chave', updateContent: 'update content', update: 'Atualizar', multiple: 'Múltiplas', batch: 'Lotes', open5: 'Abrir 5', open5Long: 'Abrir 5 longas',
      messageOf: 'Mensagem de {type}', positionOf: 'Posição {pos}', content: 'Conteúdo', closeableDesc: 'Fechável', customStyle: 'Custom style', loading: 'Carregando', wait: 'Aguarde...', done: 'Concluído', updated: 'Atualizado', long: 'Long',
      deleted: 'Excluído', deletedDesc: 'Registro removido com sucesso'
    },
    icons: {
      title: 'Ícones', subtitle: 'Variações e tipos de ícones reutilizáveis do sistema', search: 'Buscar ícone...', copied: 'Copiado: {name}'
    }
  },
  filters: { title: 'Filtros', clearAll: 'Limpar filtros', clear: 'Limpar', searchPlaceholder: 'Buscar...', noneActive: 'Nenhum filtro ativo', selectCategoryHint: 'Selecione uma categoria ao lado para começar', summary: 'Resumo', period: 'Período', dermatology: 'Dermatologia', aesthetic: 'Estética' },
  
  report: { label: 'Relatório' },
  time: { selectTime: 'Selecionar horário', rangeLabel: 'Intervalo de Horário' },
  appearance: {
    light: 'Claro', dark: 'Escuro', highContrast: 'Alto Contraste', christmas: 'Natal', newYear: 'Ano Novo',
    colors: {
      red: 'Vermelho', orange: 'Laranja', amber: 'Âmbar', yellow: 'Amarelo', lime: 'Lima', green: 'Verde', emerald: 'Esmeralda', teal: 'Azul-petróleo', cyan: 'Ciano', sky: 'Sky', blue: 'Azul', indigo: 'Índigo', violet: 'Violeta', purple: 'Roxo', fuchsia: 'Fúcsia', pink: 'Rosa', rose: 'Rose', slate: 'Ardósia', gray: 'Cinza', zinc: 'Zinco', neutral: 'Neutro', stone: 'Pedra'
    }
  }
}
