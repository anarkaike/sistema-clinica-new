export default {
  app: { title: 'ClinicaCare', welcome: 'Bem-vindo!' },
  auth: {
    login: 'Login', register: 'Cadastrar', username: 'Usuário', password: 'Senha',
    registerClinic: 'Cadastrar Minha Clínica', backToLogin: 'Voltar para Login'
  },
  common: {
    user: 'Usuário', cancel: 'Cancelar', save: 'Salvar', sync: 'Sincronizar', update: 'Atualizar',
    generateReport: 'Gerar Relatório', lastSync: 'Última sync', today: 'Hoje', create: 'Cadastrar',
    edit: 'Editar', delete: 'Excluir', submit: 'Enviar', all: 'Todas', confirm: 'Confirmar', confirmQuestion: 'Tem certeza desta ação?', clear: 'Limpar', apply: 'Aplicar'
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
  stat: { vsPrevMonth: 'vs mês anterior', noChange: 'Sem variação', improved: 'Melhora em relação ao período anterior', worsened: 'Piora em relação ao período anterior' },
  period: {
    today: 'Hoje', yesterday: 'Ontem', beforeYesterday: 'Antes de ontem', last3Days: 'Últimos 3 dias', last7Days: 'Últimos 7 dias', last15Days: 'Últimos 15 dias',
    thisWeek: 'Esta semana', thisMonth: 'Este mês', thisYear: 'Este ano', oneDay: '1 dia', threeDays: '3 dias', sevenDays: '7 dias', fifteenDays: '15 dias', monSun: 'seg-dom', firstLast: '1º-último', janDec: 'jan-dez', select: 'Selecionar período'
  },
  pagination: { page: 'Página', of: 'de', itemsPerPage: 'Itens por página:' },
  components: {
    form: {
      validation: 'Validação', validationSubtitle: 'Form, regras e estados', name: 'Nome', yourName: 'Seu nome', email: 'Email', emailPlaceholder: 'email@exemplo.com', age: 'Idade',
      errorName: 'Informe o nome', errorEmail: 'Email inválido', errorAge: 'Idade inválida',
      feedbackTitle: 'Feedback do Form', feedbackSubtitle: 'help e validateStatus', user: 'Usuário', ok: 'Ok', min3: 'Mínimo 3 caracteres', emailSuggested: 'Formato de email sugerido: nome@domínio',
      dependenciesTitle: 'Dependências de Form', dependenciesSubtitle: 'Campos condicionais e regras dinâmicas', hasPet: 'Possui pet?', yes: 'Sim', no: 'Não', petName: 'Nome do pet', errorPetName: 'Informe o nome do pet', petNamePlaceholder: 'Ex: Rex', petAge: 'Idade do pet', errorPetAge: 'Informe a idade',
      advancedTitle: 'Validação Avançada', advancedSubtitle: 'Validate e feedback', password: 'Senha', validate: 'Validar', errorUser: 'Informe o usuário', errorPassMin6: 'Mínimo 6 caracteres', formValid: 'Form válido', fixErrors: 'Corrija os erros',
      uploadBeforeTitle: 'Upload Before', uploadBeforeSubtitle: 'Validações antes do upload', onlyImagesUnder2mb: 'Somente imagens menores que 2MB', onlyPdf: 'Somente PDF', select: 'Selecionar', errorNotImage: 'Arquivo não é imagem', errorImageTooBig: 'Imagem maior que 2MB', errorOnlyPdf: 'Somente PDF',
      rateAdvancedTitle: 'Rate Avançado', rateAdvancedSubtitle: 'Tooltips e count', tooltipsCustom: 'Tooltips custom', rateWorst: 'péssimo', rateBad: 'ruim', rateOk: 'ok', rateGood: 'bom', rateExcellent: 'excelente', count10: 'Count=10',
      switchAdvancedTitle: 'Switch Avançado', switchAdvancedSubtitle: 'Estados e loading', loading: 'Loading', disabled: 'Disabled', sizeSmall: 'Tamanho small', withLabels: 'Com labels'
    },
    collapse: {
      titleHeader: 'Collapse', subtitleHeader: 'Áreas colapsáveis', standard: 'Padrão', multipleOpen: 'múltiplos abertos', accordionHeader: 'Accordion', onlyOneOpen: 'apenas um aberto', nested: 'Aninhado', nestedInside: 'Collapse dentro de Collapse', noBorder: 'Sem borda', customIcon: 'Ícone custom', dynamic: 'Dinâmico', tenPanels: '10 painéis', actives: 'Ativos', customStyle: 'Estilo custom', twoLayers: 'Duas camadas', doubleNested: 'Aninhado duplo'
    },
    form: {
      dateAdvancedTitle: 'Datas Avançado', dateAdvancedSubtitle: 'Restrições e presets', dateDisabledWeekends: 'Date com disabledDate (sem fins de semana)', datetimeDisabledTime: 'DateTime com disabledTime', rangeQuickPresets: 'Range com presets rápidos', yearDisabledPast: 'Year com disabledDate (somente anos atuais/futuros)', last30Days: 'Últimos 30 dias',
      timeTitle: 'Horário', timeSubtitle: 'TimePicker e variações', timeBasic: 'Time básico', withSeconds: 'Com segundos', twelveHours: '12 horas', minuteStep: 'Passo de minuto',
      datesTitle: 'Datas', datesSubtitle: 'DatePicker, RangePicker e variações', dateDay: 'Date (dia)', datetime: 'DateTime', range: 'Range (daterange)', week: 'Week', month: 'Month', quarter: 'Quarter', year: 'Year',
      sliderAdvancedTitle: 'Slider Avançado', sliderAdvancedSubtitle: 'Vertical e reverse', vertical: 'Vertical', reverse: 'Reverse',
      cascaderAdvancedTitle: 'Cascader Avançado', cascaderAdvancedSubtitle: 'Interação e exibição', changeOnSelect: 'changeOnSelect', showSearchFilter: 'showSearch com filtro', displayRenderCustom: 'displayRender custom',
      treeAdvancedTitle: 'TreeSelect Avançado', treeAdvancedSubtitle: 'Exibição e filtros', showLine: 'showLine', treeDefaultExpandAll: 'treeDefaultExpandAll', treeNodeFilterTitle: "treeNodeFilterProp='title'", dropdownStyleCustom: 'dropdownStyle custom',
      transferTitle: 'Transfer Render', transferSubtitle: 'Renderização customizada', selectTagTitle: 'Select TagRender', selectTagSubtitle: 'Renderização customizada de tags', multipleTagRender: 'Múltiplo com tagRender', removableTags: 'Tags removíveis',
      selectAdvancedTitle: 'Select Avançado', selectAdvancedSubtitle: 'Busca remota e estados', remoteFilter: 'Filtro remoto', none: 'Nenhum', errorState: 'Estado erro', fieldWithError: 'Campo com erro', warningState: 'Estado aviso', fieldWithWarning: 'Campo com aviso', inputWithAddons: 'Input com addons', site: 'site', inputWithPrefixSuffix: 'Input com prefix/suffix', value: 'valor', withSearch: 'Com busca', basic: 'Básico', multiple: 'Múltiplo', checkable: 'Checkable', search: 'Busca', labelInValue: 'LabelInValue', cascaderTitle: 'Cascader', cascaderSubtitle: 'Seleção em cascata', treeSelectTitle: 'TreeSelect', treeSelectSubtitle: 'Seleção em árvore', clear: 'Clear', expandOnHover: 'Expand on hover'
    },
    collapse: {
      title: 'Playground Collapse', subtitle: 'Configure e visualize', accordion: 'accordion', bordered: 'bordered', panelsPlaceholder: 'painéis', expandIcon: 'expandIcon custom',
      active: 'Ativos', openAll: 'Abrir todos', closeAll: 'Fechar todos', open23: 'Abrir 2 e 3', panel: 'Painel', content: 'Conteúdo'
    },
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
    }
  },
  filters: { title: 'Filtros', clearAll: 'Limpar filtros', clear: 'Limpar', searchPlaceholder: 'Buscar...', noneActive: 'Nenhum filtro ativo', selectCategoryHint: 'Selecione uma categoria ao lado para começar', summary: 'Resumo', period: 'Período', dermatology: 'Dermatologia', aesthetic: 'Estética' },
  report: { label: 'Relatório' },
  time: { selectTime: 'Selecionar horário', rangeLabel: 'Intervalo de Horário' },
  appearance: { light: 'Claro', dark: 'Escuro', highContrast: 'Alto Contraste', christmas: 'Natal', newYear: 'Ano Novo' }
}
