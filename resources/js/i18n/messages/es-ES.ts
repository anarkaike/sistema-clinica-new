export default {
  entities: {
    business: {
      name: {
        label: 'Nombre de la empresa',
        placeholder: 'Clinica Care S.L.'
      }
    },
    marketVertical: {
      label: 'Mercado',
      placeholder: 'Seleccione el mercado'
    },
    user: {
      name: {
        label: 'Nombre completo',
        placeholder: 'Juan Pérez'
      },
      email: {
        label: 'Correo electrónico',
        placeholder: 'Correo electrónico',
      },
      password: {
        label: 'Contraseña',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: 'Confirmar contraseña',
        placeholder: '••••••',
      },
      role: {
        label: 'Rol',
        placeholder: 'Seleccionar rol'
      }
    }
  },
  period: {
    today: 'Hoy',
    yesterday: 'Ayer',
    beforeYesterday: 'Antes de Ayer',
    dayBeforeYesterday: 'Antes de Ayer',
    oneDay: '1 día',
    last3Days: 'Últimos 3 días',
    threeDays: '3 días',
    last5Days: 'Últimos 5 días',
    fiveDays: '5 días',
    last7Days: 'Últimos 7 días',
    sevenDays: '7 días',
    thisWeek: 'Esta Semana',
    lastWeek: 'Semana Pasada',
    twoWeeksAgo: 'Semana Anterior',
    monSun: 'Lun a Dom',
    last15Days: 'Últimos 15 días',
    fifteenDays: '15 días',
    last30Days: 'Últimos 30 días',
    thirtyDays: '30 días',
    last60Days: 'Últimos 60 días',
    sixtyDays: '60 días',
    last90Days: 'Últimos 90 días',
    ninetyDays: '90 días',
    thisMonth: 'Este Mes',
    lastMonth: 'Mes Pasado',
    twoMonthsAgo: 'Mes Anterior',
    firstLast: '1º al último día',
    thisYear: 'Este Año',
    janDec: 'Ene a Dic',
    select: 'Seleccionar período',
    startDate: 'Fecha inicial',
    endDate: 'Fecha final'
  },
  app: { title: 'ClinicaCare', welcome: '¡Bienvenido!' },
  filters: { title: 'Filtros', clearAll: 'Limpiar filtros', clear: 'Limpiar', searchPlaceholder: 'Buscar...', noneActive: 'Sin filtros activos', selectCategoryHint: 'Selecciona una categoría para comenzar', summary: 'Resumen', period: 'Período', dermatology: 'Dermatología', aesthetic: 'Estética', select: 'Seleccionar' },
  avatar: { profile: 'Perfil', settings: 'Configuración', logout: 'Cerrar sesión' },
  menu: {
    dashboard: 'Dashboard',
    general: 'General',
    dashboardV2: 'Dashboard V2',
    metrics: 'Métricas Operacionales',
    finance: 'Finanzas',
    reports: 'Informes',
    patientExperience: 'Experiencia del Paciente',
    agenda: 'Agenda',
    orders: 'Pedidos',
    patients: 'Pacientes',
    docs: 'Documentos',
    settings: 'Configuración',
    settingsGeneral: 'General',
    settingsPackages: 'Paquetes',
    settingsProcedures: 'Procedimientos',
    servicePackages: 'Paquetes de Servicios',
    settingsServices: 'Servicios',
    settingsUsers: 'Usuarios',
    settingsApi: 'Referencia de API',
    components: 'Componentes',
    apiDocs: 'Docs de API',
    themeBuilder: 'Constructor de Temas',
    sales: 'Ventas',
    transactions: 'Transacciones',
    roles: 'Roles'
  },
  appearance: { light: 'Claro', dark: 'Oscuro' },
  auth: {
    login: 'Iniciar sesión',
    register: 'Registrarse',
    username: 'Usuario',
    password: 'Contraseña',
    registerBusiness: 'Registrar Mi Empresa',
    backToLogin: 'Volver al Inicio',
    unitEmail: 'Correo de la Unidad',
    yourName: 'Tu Nombre',
    yourEmail: 'Tu Correo Electrónico',
    passwordConfirm: 'Confirmar Contraseña',
    sendResetLink: 'Restablecer contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    creatingSession: 'Creando sesión...'
  },
  common: {
    lastSync: 'Última sincronización',
    actions: 'Acciones',
    name: 'Nombre',
    image: 'Imagen',
    color: 'Color',
    icon: 'Icono',
    description: 'Descripción',
    active: 'Activo',
    inactive: 'Inactivo',
    total_records: 'Total: {count} registros',
    loading_data: 'Cargando datos...',
    no_records: 'No se encontraron registros',
    click_create_to_start: 'Haz clic en crear para comenzar',
    created_successfully: 'Creado con éxito',
    updated_successfully: 'Actualizado con éxito',
    deleted_successfully: 'Eliminado con éxito',
    error_occurred: 'Ocurrió un error',
    searchPlaceholder: 'Buscar citas y horarios...',
    user: 'Usuario',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    save: 'Guardar',
    sync: 'Sincronizar',
    update: 'Actualizar',
    generateReport: 'Generar Informe',
    lastSync: 'Última sincronización',
    today: 'Hoy',
    create: 'Crear',
    edit: 'Editar',
    delete: 'Eliminar',
    submit: 'Enviar',
    all: 'Todos',
    confirmQuestion: '¿Estás seguro de esta acción?',
    confirmDelete: '¿Estás seguro de que deseas eliminar este elemento?',
    confirmDeletePermanent: '¿Realmente deseas eliminar? Esta acción no se puede deshacer.',
    show: 'Mostrar',
    clear: 'Limpiar',
    apply: 'Aplicar',
    add: 'Añadir',
    close: 'Cerrar',
    view: 'Visualizar',
    analyze: 'Analizar',
    remove: 'Remover',
    currency: '€',
    loading: 'Cargando...',
    noResults: 'Sin resultados encontrados',
    unavailable: 'No disponible',
    select: 'Seleccionar',
    alpha: 'Alfa',
    beta: 'Beta',
    gamma: 'Gamma',
    delta: 'Delta',
    monthsShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    weekdaysShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    weekdaysFull: {
      monday: 'Lunes',
      tuesday: 'Martes',
      wednesday: 'Miércoles',
      thursday: 'Jueves',
      friday: 'Viernes',
      saturday: 'Sábado',
      sunday: 'Domingo'
    },
    statusLabels: {
      confirmed: 'Confirmadas',
      noShow: 'No-Show',
      pending: 'Pendientes',
      cancelled: 'Canceladas',
      rescheduled: 'Reprogramadas'
    },
    finance: {
      income: 'Ingresos',
      expenses: 'Gastos',
      balance: 'Saldo'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Relleno',
      lipo: 'Lipo',
      limpeza: 'Limpieza',
      drenagemLinfatica: 'Drenaje Linfático',
      massagemRelaxante: 'Masaje Relajante',
      limpezaPele: 'Limpieza de Piel',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Drenaje Reductor con Termoterapia',
      consultaPreventiva: 'Consulta Preventiva',
      consultaPreventivaPele: 'Consulta Preventiva de Piel',
      laser: 'Láser',
      microagulhamento: 'Microneedling',
      peeling: 'Peeling',
      fiosPDO: 'Hilos PDO',
      bioestimulador: 'Bioestimulador',
      criolipolise: 'Criolipólisis',
      harmonizacao: 'Armonización',
      depilacaoLaser: 'Depilación Láser',
      mesoterapia: 'Mesoterapia'
    },
    footerStats: {
      appointmentTotal: '{count} citas',
      confirmedTotal: '{count} confirmadas',
      noShowTotal: '{count} no-show',
      canceledTotal: '{count} canceladas'
    },
    density: {
      title: 'Densidad del diseño',
      compact: {
        title: 'Compacto',
        description: 'Más información en menos espacio'
      },
      normal: {
        title: 'Normal',
        description: 'Equilibrio entre contenido y espaciado'
      },
      spacious: {
        title: 'Espacioso',
        description: 'Más aire entre los elementos'
      },
      auto: {
        title: 'Automático',
        description: 'Usa la preferencia de tu perfil'
      }
    }
  },
  report: { label: 'Informe' },
  validation: {
    required: 'Campo obligatorio',
    required_fields: 'Rellena los campos obligatorios',
    invalid: 'Valor no válido',
    requiredField: '{field} es obligatorio',
    invalidType: 'Tipo no válido',
    invalidString: 'Texto no válido',
    invalidNumber: 'Número no válido',
    email: 'Correo electrónico no válido',
    url: 'URL no válida',
    minChars: 'Mínimo de {count} caracteres',
    maxChars: 'Máximo de {count} caracteres',
    minItems: 'Seleccione al menos {count} elementos',
    maxItems: 'Seleccione como máximo {count} elementos',
    tooSmall: 'Valor por debajo del mínimo',
    tooBig: 'Valor por encima del máximo'
  },
  common: {
    density: {
      title: 'Densidad del diseño',
      compact: {
        title: 'Compacto',
        description: 'Más información en menos espacio'
      },
      normal: {
        title: 'Normal',
        description: 'Equilibrio entre contenido y espaciado'
      },
      spacious: {
        title: 'Espacioso',
        description: 'Más aire entre los elementos'
      },
      auto: {
        title: 'Automático',
        description: 'Usa la preferencia de tu perfil'
      }
    }
  },
  navigation: {
    required: 'Campo obligatorio',
    required_fields: 'Completa los campos obligatorios',
    invalid: 'Valor inválido',
    requiredField: '{field} es obligatorio',
    invalidType: 'Tipo no válido',
    invalidString: 'Texto no válido',
    invalidNumber: 'Número no válido',
    email: 'Correo electrónico no válido',
    url: 'URL no válida',
    minChars: 'Mínimo de {count} caracteres',
    maxChars: 'Máximo de {count} caracteres',
    minItems: 'Seleccione al menos {count} elementos',
    maxItems: 'Seleccione como máximo {count} elementos',
    tooSmall: 'Valor por debajo del mínimo',
    tooBig: 'Valor demasiado grande'
  },
  menu: {
    dashboard: 'Panel',
    general: 'General',
    dashboardV2: 'Panel V2',
    metrics: 'Métricas Operativas',
    finance: 'Finanzas',
    reports: 'Informes',
    patientExperience: 'Experiencia del Paciente',
    agenda: 'Agenda',
    orders: 'Órdenes',
    patients: 'Pacientes',
    settings: 'Configuración',
    settingsGeneral: 'General',
    settingsPackages: 'Paquetes',
    settingsProcedures: 'Procedimientos',
    servicePackages: 'Paquetes de servicios',
    settingsServices: 'Servicios',
    settingsUsers: 'Usuarios',
    settingsApi: 'Referencia de API',
    components: 'Componentes',
    apiDocs: 'Documentación de API',
    themeBuilder: 'Generador de Temas',
    sales: 'Ventas',
    transactions: 'Transacciones',
    roles: 'Roles'
  },
  profile: {
    title: 'Perfil',
    subtitle: 'Ajusta las preferencias y seguridad de tu cuenta',
    labels: { notAvailable: 'No disponible' },
    overview: {
      title: 'Resumen de la cuenta',
      lastAccess: 'Último acceso',
      memberSince: 'Miembro desde',
      currentPlan: 'Plan actual',
      currentBusiness: 'Empresa',
      roleFallback: 'Colaborador',
      trialPlan: 'Período de prueba'
    },
    session: {
      title: 'Datos de la sesión',
      subtitleEmpty: 'Sin tenant seleccionado',
      refresh: 'Actualizar contexto',
      forceRefresh: 'Forzar sincronización',
      business: 'Empresa',
      unit: 'Unidad',
      permissions: 'Permisos',
      statusLabel: 'Estado: {status}',
      lastSync: 'Última sincronización: {date}',
      neverSynced: 'Nunca sincronizado',
      unknownBusiness: 'Empresa sin nombre'
    },
    security: {
      title: 'Seguridad y acceso',
      lastPasswordChange: 'Último cambio de contraseña',
      activeSessions: 'Sesiones activas',
      activeSessionsDescription: 'Sesiones web e integraciones',
      changePassword: 'Cambiar contraseña',
      revokeSessions: 'Revocar sesiones'
    },
    preferences: {
      title: 'Preferencias personales',
      subtitle: 'Idioma, densidad y tema',
      appearanceLabel: 'Modo de apariencia',
      appearance: {
        options: {
          system: 'Seguir el sistema',
          light: 'Claro',
          dark: 'Oscuro'
        }
      },
      densityLabel: 'Densidad del layout',
      density: {
        compact: 'Compacto (listas y tablas ajustadas)',
        cozy: 'Cómodo (espaciado estándar)'
      },
      toggleDensity: 'Alternar densidad',
      localeLabel: 'Idioma de la interfaz',
      localeHint: 'Se aplica a todo el producto'
    },
    notifications: {
      title: 'Notificaciones',
      subtitle: 'Controla alertas por correo y push',
      items: {
        security: 'Alertas de seguridad',
        securityDesc: 'Intentos de inicio de sesión, contraseña y cambios de MFA.',
        product: 'Novedades del producto',
        productDesc: 'Actualizaciones de roadmap y lanzamientos.',
        reminders: 'Recordatorios operativos',
        remindersDesc: 'Avisos diarios sobre agendas y pacientes.',
        marketing: 'Tips de marketing',
        marketingDesc: 'Playbooks de crecimiento y facturación.'
      }
    },
    integrations: {
      title: 'Integraciones y tokens',
      subtitle: 'Gestiona tokens personales y llaves',
      graphqlDesc: 'Token para uso personal en GraphQL Playground.',
      webhookDesc: 'Firma utilizada para validar webhooks.',
      copyToken: 'Copiar token',
      emptyState: 'Genera un token para integrar automatizaciones o BI externo.'
    },
    tooltips: {
      refreshButton: {
        title: 'Actualizar contexto',
        description: 'Sincroniza los datos del tenant actual antes de revisar la página.'
      },
      overviewRole: {
        title: 'Nivel de acceso',
        description: 'Muestra el perfil y los permisos asignados al usuario.'
      },
      overviewStatus: {
        title: 'Estado de la suscripción',
        description: 'Indica si el asiento está activo, pendiente o suspendido.'
      },
      overviewLastAccess: {
        title: 'Último inicio de sesión',
        description: 'Fecha y hora local del acceso más reciente.'
      },
      overviewMemberSince: {
        title: 'Miembro desde',
        description: 'Momento en que el usuario ingresó a la cuenta.'
      },
      overviewCurrentPlan: {
        title: 'Plan actual',
        description: 'Muestra el plan o período de prueba asociado al negocio.'
      },
      overviewBusiness: {
        title: 'Empresa predeterminada',
        description: 'Tenant vinculado a tu sesión actual.'
      },
      sessionBusiness: {
        title: 'Contexto de la empresa',
        description: 'Datos cargados del business para esta sesión.'
      },
      sessionUnit: {
        title: 'Unidad / filial',
        description: 'Ubicación que define el contexto operativo.'
      },
      sessionPermissions: {
        title: 'Alcance de permisos',
        description: 'Perfil y estado aplicados a las acciones de esta sesión.'
      },
      forceRefresh: {
        title: 'Forzar sincronización',
        description: 'Actualiza inmediatamente el contexto y los permisos.'
      },
      changePassword: {
        title: 'Cambiar contraseña',
        description: 'Abre la configuración de seguridad para actualizar la clave.'
      },
      revokeSessions: {
        title: 'Revocar sesiones',
        description: 'Cierra otras sesiones activas e integraciones autenticadas.'
      },
      localeSelect: {
        title: 'Idioma de la interfaz',
        description: 'Elige cómo se mostrarán menús, botones y notificaciones.'
      },
      notifications: {
        security: {
          title: 'Alertas de seguridad',
          description: 'Recibe avisos sobre inicios de sesión, MFA y cambios de contraseña.'
        },
        product: {
          title: 'Novedades del producto',
          description: 'Mantente al día con lanzamientos y actualizaciones clave.'
        },
        reminders: {
          title: 'Recordatorios operativos',
          description: 'Activa recordatorios sobre agendas, pacientes y tareas diarias.'
        },
        marketing: {
          title: 'Consejos de marketing',
          description: 'Ideas para campañas, adquisición y crecimiento de ingresos.'
        }
      }
    }
  },

  patients: {
    title: 'Pacientes',
    subtitle: 'Gestiona el registro e historial de tus pacientes',
    createTitle: 'Nuevo Paciente',
    createSubtitle: 'Crear un nuevo paciente',
    editTitle: 'Editar Paciente',
    editSubtitle: 'Actualizar datos del paciente',
    searchPlaceholder: 'Buscar pacientes por nombre, correo, teléfono...',
    tabs: { list: 'Lista de Pacientes', recentProcedures: 'Procedimientos Recientes' },
    metrics: { totalPatients: 'Total de Pacientes', activePatients: 'Pacientes Activos', totalSpend: 'Gasto Total', averageSpend: 'Gasto Medio' },
    filters: { origin: 'Origen' },
    fields: {
      userId: 'Usuario',
      email: 'Correo electrónico',
      phone: 'Teléfono',
      cpf: 'CPF',
      emergencyContactName: 'Nombre del Contacto de Emergencia',
      emergencyContactPhone: 'Teléfono del Contacto de Emergencia',
      origin: 'Origen',
      originLookup: 'Origen (Lookup)',
      addressStreet: 'Calle',
      addressNumber: 'Número',
      addressComplement: 'Complemento',
      addressNeighborhood: 'Barrio',
      addressCity: 'Ciudad',
      addressState: 'Estado',
      addressZipCode: 'Código Postal',
      notesPublic: 'Notas Públicas',
      notesPrivate: 'Notas Privadas'
    },
    placeholders: {
      selectUser: 'Seleccionar un usuario',
      origin: 'Ej: Referencia, Sitio web, etc.',
      selectOrigin: 'Seleccionar origen',
      emergencyContactName: 'Nombre del contacto',
      emergencyContactPhone: '(00) 00000-0000',
      addressStreet: 'Calle, Avenida, etc.',
      addressNumber: '123',
      addressComplement: 'Apto, Bloque, etc.',
      addressNeighborhood: 'Nombre del barrio',
      addressCity: 'Nombre de la ciudad',
      addressState: 'Estado',
      addressZipCode: '00000-000',
      notesPublic: 'Notas visibles para el paciente',
      notesPrivate: 'Notas solo para el personal'
    },
    sections: {
      userData: 'Datos del Usuario',
      emergencyContact: 'Contacto de Emergencia',
      origin: 'Origen',
      address: 'Dirección',
      notes: 'Notas'
    },
    messages: {
      userCannotBeChanged: 'El usuario no puede ser cambiado después de la creación'
    },
    created: 'Paciente creado con éxito',
    updated: 'Paciente actualizado con éxito',
    saveFailed: 'Error al guardar paciente',
    loadFailed: 'Error al cargar paciente',
    deleteConfirmTitle: 'Confirmar Eliminación',
    deleteConfirmMessage: '¿Está seguro de que desea eliminar al paciente "{name}"? Esta acción no se puede deshacer.',
    deleteFailed: 'Error al eliminar paciente'
  },
  users: {
    title: 'Usuarios',
    subtitle: 'Gestionar cuentas y roles',
    newUser: '+ Nuevo Usuario',
    searchPlaceholder: 'Buscar usuarios por nombre, correo, teléfono...',
    filters: {
      status: 'Estado',
      profile: 'Perfil',
      searchProfiles: 'Buscar perfiles',
      admin: 'Admin',
      operator: 'Operador',
      reception: 'Recepción',
      createdAt: 'Creado el',
      createdPeriod: 'Periodo de creación',
      accessTime: 'Hora de acceso',
      accessTimeRange: 'Rango de acceso'
    },
    empty: {
      title: 'No hay usuarios registrados',
      description: 'Invita a tu equipo creando el primer usuario.'
    },
    createTitle: 'Crear Usuario',
    createSubtitle: 'Crear un nuevo usuario',
    editTitle: 'Editar Usuario',
    editSubtitle: 'Actualizar datos del usuario',
    fields: { name: 'Nombre', email: 'Correo', phone: 'Teléfono', role: 'Rol' },
    placeholders: { name: 'Juan Pérez', role: 'admin' },
    selectUser: 'Seleccionar usuario',
    created: 'Usuario creado con éxito',
    updated: 'Usuario actualizado con éxito',
    saveFailed: 'Error al guardar'
  },
  business_units: {
    title: 'Unidad de negocio'
  },
  services: {
    title: 'Servicios',
    subtitle: 'Gestionar servicios y procedimientos',
    newService: '+ Nuevo Servicio',
    searchPlaceholder: 'Buscar servicios...',
    createTitle: 'Crear Servicio',
    createSubtitle: 'Crear un nuevo servicio',
    editTitle: 'Editar Servicio',
    editSubtitle: 'Actualizar servicio',
    status: 'Estado',
    fields: { name: 'Nombre', description: 'Descripción', duration: 'Duración', price: 'Precio', pricePromotional: 'Precio promocional', active: 'Activo', packageOnly: 'Solo en paquete', status: 'Estado', category: 'Categoría', image: 'Imagen', minSessions: 'Mínimo de Sesiones', maxSessions: 'Previsión de Sesiones', preSessionRecommendations: 'Recomendaciones Pre-Sesión', postSessionRecommendations: 'Recomendaciones Post-Sesión', professionals: '¿Qué profesionales atienden este servicio?' },
    registeredNewProcedure: 'Registrado Nuevo Procedimiento "<b>{name}</b>"',
    newProcedure: 'Nuevo Procedimiento',
    tooltips: {
      procedureValue: 'Valor del procedimiento',
      procedureDuration: 'Duración del Procedimiento',
      recommendedSessions: 'Cantidades de Sesiones Recomendadas/Previstas para el Tratamiento',
      additionalForPackages: 'Procedimiento adicional para paquetes de tratamiento'
    },
    sessions: {
      upTo: 'Hasta unas {count} sesiones',
      atLeast: 'Al menos {count} sesiones',
      range: '{min} a {max} sesiones',
      multiple: '{count} sesiones',
      single: '{count} sesión'
    },
    placeholders: { name: 'Drenaje linfático' },
    categoryPlaceholder: 'Categoría',
    selectService: 'Seleccionar servicio',
    created: 'Servicio creado con éxito',
    updated: 'Servicio actualizado con éxito',
    saveFailed: 'Error al guardar',
    filters: {
      status: 'Estado',
      profile: 'Perfil',
      searchProfiles: 'Buscar perfiles',
      admin: 'Admin',
      operator: 'Operador',
      reception: 'Recepción',
      createdAt: 'Creado en',
      createdPeriod: 'Período de creación',
      accessTime: 'Hora de acceso',
      accessTimeRange: 'Rango de tiempo de acceso'
    },
    emptyState: {
      title: 'Ningún procedimiento registrado',
      description: 'Comience a organizar sus servicios registrando el primer procedimiento. Gestione precios, duraciones, sesiones y mucho más en un solo lugar.',
      actionButton: 'Registrar primer procedimiento'
    }
  },
  servicePackages: {
    title: 'Paquetes de Servicios',
    subtitle: 'Gestionar paquetes de servicios y procedimientos',
    titlePage: 'Gestión de Paquetes de Servicios',
    subtitlePage: 'Gestionar paquetes de servicios y procedimientos',

    stats: {
      totalPackages: 'Paquetes Totales',
      topPackages: 'Principales Paquetes',
      topScheduled: 'Más Programados',
      topForgotten: 'Más Olvidados',
      deltaSuffix: 'usuarios inactivos'
    },

    newPackage: 'Nuevo Paquete',
    searchPlaceholder: 'Buscar paquetes por nombre o descripción...',
    createTitle: 'Crear Paquete',
    createSubtitle: 'Crear un nuevo paquete de servicios',
    creatingNewPackage: 'Creando un nuevo paquete de servicios',
    creatingNewService: 'Creando un nuevo procedimiento',
    editTitle: 'Editar Paquete',
    editSubtitle: 'Actualizar paquete de servicios',
    editPackage: 'Editar Paquete',
    editingPackage: 'Editando un paquete de servicios',
    status: 'Estado',
    itemsLabel: 'Items',
    addService: 'Añadir',
    addNewService: 'Registrar nuevo procedimiento',
    noDescription: 'No se proporcionó descripción.',
    fields: {
      name: 'Nombre',
      description: 'Descripción',
      totalPrice: 'Precio Total',
      discount: 'Descuento',
      status: 'Estado',
      service: 'Procedimiento'
    },
    items: {
      title: 'Items del Paquete',
      empty: 'Ningún item añadido al paquete',
      addPrompt: 'Añadir un procedimiento al paquete:',
      addButton: 'Añadir Item',
      itemTotal: 'Total del item',
      item: 'item',
      items: 'items',
      unknownService: 'Procedimiento desconocido',
      fields: {
        service: 'Procedimiento',
        price: 'Precio',
        sessions: 'Sesiones Incluidas',
        subtotal: 'Subtotal'
      }
    },
    registeredNewPackage: 'Registrado Nuevo Paquete "<b>{name}</b>"',
    tooltips: {
      packageValue: 'Valor del paquete',
      discountAmount: 'Valor del descuento',
      itemsCount: 'Cantidad de items en el paquete'
    },
    filters: {
      status: 'Estado',
      createdAt: 'Creado en',
      createdPeriod: 'Período de creación'
    },
    emptyState: {
      title: 'Ningún paquete registrado',
      description: 'Comience a organizar sus paquetes de servicios registrando el primer paquete. Gestione valores, descuentos e items en un solo lugar.',
      actionButton: 'Registrar primer paquete'
    },
    placeholders: { name: 'Paquete Promocional' },
    created: 'Paquete creado con éxito',
    updated: 'Paquete actualizado con éxito',
    saveFailed: 'Error al guardar'
  },
  agenda: {
    title: 'Agenda', subtitle: 'Gestionar citas y disponibilidades', newAppointment: '+ Nueva Cita',
    calendar: 'Calendario', dayOccupancy: 'Ocupación del día', status: 'Estado', viewDay: 'Vista diaria', viewWeek: 'Vista semanal', viewList: 'Lista de citas',
    summary: 'Resumen', professional: 'Profesional', searchProfessionals: 'Buscar profesionales...', category: 'Categoría', procedure: 'Procedimiento',
    searchProcedures: 'Buscar procedimientos...', period: 'Período', thisWeek: 'Esta semana', thisMonth: 'Este mes', todayPill: 'hoy'
  },
  experience: {
    title: 'Experiencia del paciente',
    subtitle: 'Métricas de satisfacción y relación con pacientes',
    actions: { feedback: 'Comentarios', npsSurvey: 'Encuesta NPS' },
    cards: {
      npsScore: 'Puntuación NPS',
      returnRate: 'Tasa de Retorno',
      averageRating: 'Valoración Media',
      recommendations: 'Recomendaciones',
      newPatients: 'Nuevos Pacientes',
      responseTime: 'Tiempo de Respuesta',
      complaints: 'Reclamaciones',
      loyalty: 'Fidelización'
    },
    deltaSuffix: 'puntos',
    metricsUnavailable: 'métrica no disponible',
    lineTitle: 'Evolución del NPS',
    lineSubtitle: 'Puntuación NPS mensual de satisfacción',
    donutTitle: 'Origen de los Pacientes',
    donutSubtitle: 'Cómo nos encuentran los pacientes',
    categorySatisfaction: {
      title: 'Satisfacción por categoría',
      subtitle: 'Distribución de satisfacción por categoría',
      emptyText: 'Estructura disponible a la espera de categorización de comentarios',
      linkNote: 'Las categorías de satisfacción aún no tienen datos estructurados. Ver estudios en: {path}.'
    },
    recentFeedbacks: { title: 'Comentarios Recientes', subtitle: 'Últimos comentarios de satisfacción' },
    seeAll: 'Ver todos',
    item: { patient: 'Paciente' },
    badge: { procedure: 'Procedimiento' },
    feedback: {
      sampleExcellentResults: 'Experiencia excelente, resultados perceptibles.'
    }
  },
  components: {
    catalog: {
      title: 'Catálogo de componentes',
      subtitle: 'Visión general de componentes UI',
      tabs: {
        buttons: 'Botones',
        modals: 'Modales',
        form: 'Formularios',
        avatar: 'Avatar',
        tabs: 'Pestañas',
        tagsBadges: 'Etiquetas e Insignias',
        notifications: 'Notificaciones',
        collapse: 'Colapso',
        stats: 'Estadísticas',
        charts: 'Gráficos',
        icons: 'Íconos'
      }
    },
    buttons: {
      title: 'Botones',
      subtitle: 'Variaciones de botones y estados',
      paletteTitle: 'Paleta de Colores ({appearance})',
      paletteSubtitle: 'Variaciones de colores para el estilo {appearance}',
      specialized: {
        title: 'Botones con funcionalidades especiales',
        subtitle: 'Botones que permiten selecciones de fecha, rango de fechas, hora, rango de horas, selección única y múltiple',
        singleSelection: 'Selección Única',
        multipleSelection: 'Selección Múltiple',
        types: {
          consultation: 'Consulta',
          procedure: 'Procedimiento'
        },
        categories: {
          promotions: 'Promociones',
          news: 'Novedades',
          aesthetic: 'Estéticos',
          surgical: 'Quirúrgicos',
          dermatological: 'Dermatológicos'
        }
      },
      default: {
        title: 'Apariencia de botones estandarizados',
        subtitle: 'Estilos estándar para botones con funcionalidades específicas',
        register: 'Registrar',
        update: 'Actualizar',
        primary: 'Primario',
        secondary: 'Secundario',
        confirm: 'Confirmar',
        info: 'Información',
        warning: 'Aviso'
      }
    },
    notifications: {
      titleHeader: 'Notificaciones',
      subtitleHeader: 'Ejemplos y presets',
      types: 'Tipos',
      typesSubtitle: 'Éxito, error, advertencia, información',
      positions: 'Posiciones',
      positionsSubtitle: 'Esquinas de la pantalla',
      duration: 'Duración',
      durationSubtitle: 'Tiempo de cierre automático',
      auto4s: 'Auto 4s',
      long10s: 'Largo 10s',
      noAutoClose: 'Sin cierre automático',
      closableStyle: 'Cerrable y Estilo',
      closableStyleSubtitle: 'Mensajes con X y estilo personalizado',
      closable: 'Cerrable',
      styled: 'Estilizado',
      updateByKey: 'Actualizar por clave',
      updateContent: 'Actualizar contenido de notificación abierta',
      open: 'Abrir',
      update: 'Actualizar',
      multiple: 'Múltiples',
      batch: 'Lote',
      open5: 'Abrir 5',
      open5Long: 'Abrir 5 (largas)',
      messageOf: 'Mensaje de {type}',
      positionOf: 'Posición: {pos}',
      content: 'Contenido de ejemplo',
      durationOf: 'Duración: {d}s',
      closeableDesc: 'El usuario puede cerrar',
      customStyle: 'Con estilo personalizado',
      loading: 'Cargando...',
      wait: 'Espere...',
      done: 'Hecho',
      updated: 'Actualizado',
      saved: 'Guardado con éxito',
      savedDesc: 'Cambios persistidos',
      serverError: 'Error del servidor',
      tryLater: 'Intente más tarde',
      tip: 'Consejo',
      useFilters: 'Use filtros para refinar la búsqueda',
      warning: 'Atención',
      pendingConfig: 'Configuraciones pendientes',
      deleted: 'Eliminado',
      deletedDesc: 'Registro eliminado con éxito',
      confirmSave: '¿Confirmar guardado?'
    },
    cards: {
      monthSales: 'Ventas del mes',
      content: 'Contenido de la tarjeta'
    },
    charts: {
      headerTitle: 'Gráficos',
      headerSubtitle: 'Tipos y variaciones de gráficos reutilizables',
      lineTitle: 'Gráfico de Líneas',
      donutRightTitle: 'Gráfico de Donut (derecha)',
      barTitle: 'Gráfico de Barras',
      mixedTitle: 'Gráfico Mixto (línea + barras)',
      areaTitle: 'Gráfico de Área',
      radialTitle: 'Gráfico Radial',
      heatmapTitle: 'Heatmap de Tráfico (semana × horas)',
      radarTitle: 'Gráfico Radar',
      histogramTitle: 'Distribución de Edad',
      scatterTitle: 'Gráfico Scatter',
      bubbleTitle: 'Gráfico Bubble',
      treemapTitle: 'Treemap de Ingresos',
      boxplotTitle: 'BoxPlot de Procedimientos',
      timelineTitle: 'Timeline de Ocupación',
      gaugeTitle: 'Meta de Ingresos (Mes)',
      waterfallTitle: 'Ingresos – Contribuciones',
      candleTitle: 'Precio Promedio por Día',
      annotations: {
        revenueGoal4000: 'Meta de ingresos 4000',
        octoberCampaign: 'Campaña de Octubre',
        peakIncomeAlert: 'Alerta de pico de ingresos',
        novemberCampaign: 'Campaña de Noviembre',
        appointmentsGoal100: 'Meta de citas 100',
        blackFriday: 'Black Friday',
        maintenanceWindow: 'Ventana de mantenimiento'
      },
      series: {
        consultations: 'Consultas',
        procedures: 'Procedimientos',
        revenue: 'Ingresos',
        appointments: 'Citas',
        completed: 'Completado',
        planned: 'Planificado',
        actual: 'Real',
        deltaRevenue: 'Δ Ingresos',
        patients: 'Pacientes'
      },
      labels: {
        aesthetics: 'Estética',
        health: 'Salud',
        marketing: 'Marketing',
        finance: 'Finanzas',
        operations: 'Operación',
        consulta: 'Consulta',
        procedimento: 'Procedimiento',
        retorno: 'Retorno',
        appointment: 'Atención',
        room1: 'Sala 1',
        room2: 'Sala 2',
        room3: 'Sala 3'
      },
      waterfallCategories: {
        base: 'Base',
        promotions: 'Promociones',
        noShow: 'No-Show',
        upSell: 'Up-sell',
        cancellations: 'Cancelaciones',
        campaigns: 'Campañas',
        adjustments: 'Ajustes'
      }
    },
    form: {
      selectFile: 'Seleccionar',
      draggerClickOrDrag: 'Haga clic o arrastre el archivo a esta área',
      draggerHint: 'Soporte para carga única o múltiple',
      preview: 'Vista previa',
      confirmDeleteTitle: '¿Estás seguro?',
      confirmDeleteMessage: '¿Deseas eliminar esta imagen permanentemente?'
    }
  },
  lookups: {
    patient_origin: {
      indication: 'Indicación',
      google_ads: 'Google Ads',
      google_search: 'Búsqueda de Google',
      social_media: 'Redes Sociales',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Eventos',
      partnerships: 'Alianzas',
      website: 'Sitio Web',
      others: 'Otros'
    }
  },
  // Adicione as outras seções conforme necessário, seguindo a estrutura dos arquivos pt-BR.ts e en-US.ts

  // Exemplo de outras seções (descomente e preencha conforme necessário):
  /*
  patients: {
    title: 'Pacientes',
    subtitle: 'Gestionar el registro y el historial de los pacientes',
    createTitle: 'Nuevo Paciente',
    createSubtitle: 'Crear un nuevo paciente',
    editTitle: 'Editar Paciente',
    editSubtitle: 'Actualizar datos del paciente',
    // ... outros campos
  },
  */

  // Seções específicas que você mencionou anteriormente
  sales: {
    title: 'Ventas',
    subtitle: 'Gestionar ventas',
    searchPlaceholder: 'Buscar ventas...',
    createTitle: 'Nueva Venta',
    createSubtitle: 'Crear nueva venta',
    editTitle: 'Editar Venta',
    editSubtitle: 'Actualizar datos de la venta',
    fields: {
      total: 'Valor Total',
      discount: 'Descuento',
      final: 'Valor Final',
      status: 'Estado',
      notes: 'Observaciones',
      date: 'Fecha',
      amount: 'Valor',
      paymentMethod: 'Método de Pago',
      quantity: 'Cantidad'
    },
    registerPayment: 'Registrar pago',
    created: 'Venta creada con éxito',
    updated: 'Venta actualizada con éxito',
    saveFailed: 'Error al guardar',
    summaryTitle: 'Resumen',
    itemsTotal: 'Total de Items',
    discount: 'Descuento',
    finalTotal: 'Total Final',
    paymentsTotal: 'Total de Pagos',
    balance: 'Saldo'
  },
  roles: {
    title: 'Roles',
    subtitle: 'Gestionar roles de acceso',
    searchPlaceholder: 'Buscar roles...',
    newRole: 'Nuevo Rol',
    createTitle: 'Crear Rol',
    createSubtitle: 'Crear un nuevo rol de acceso',
    editTitle: 'Editar Rol',
    editSubtitle: 'Actualizar rol de acceso',
    roleName: 'Nombre del Rol',
    slug: 'Slug',
    description: 'Descripción',
    placeholders: { roleName: 'Admin', slug: 'admin', description: 'Permisos administrativos' },
    created: 'Rol creado con éxito',
    updated: 'Rol actualizado con éxito',
    saveFailed: 'Error al guardar',
    invalidData: 'Datos inválidos'
  },
  transactions: {
    title: 'Transacciones',
    subtitle: 'Gestionar transacciones',
    searchPlaceholder: 'Buscar transacciones...'
  }
  ,
  dashboard: {
    title: 'Panel de control',
    subtitle: 'Vista general de métricas y rendimiento',
    cards: {
      monthlyRevenue: 'Ingresos Mensuales',
      appointments: 'Citas',
      averageTicket: 'Ticket Promedio',
      nps: 'Puntuación NPS',
      confirmed: 'Confirmadas',
      noShow: 'No-Show',
      conversionRate: 'Tasa de Conversión',
      newPatients: 'Nuevos Pacientes',
      pending: 'Pendientes',
      cancelled: 'Canceladas',
      rescheduled: 'Reprogramadas'
    },
    tabs: {
      title: 'Playground de Pestañas',
      subtitle: 'Configura variaciones de navegación',
      centered: 'centrada',
      animated: 'animada',
      count: 'Cantidad',
      disableTab2: 'Deshabilitar pestaña 2',
      tab: 'Pestaña',
      content: 'Contenido',
      presetDashboard: 'Panel',
      presetCardVertical: 'Tarjeta vertical',
      presetMany: 'Muchas pestañas',
      presetCentered: 'Línea centrada'
    },
    tags: {
      title: 'Playground de Tags & Badges',
      subtitle: 'Personaliza ejemplos visuales',
      tagText: 'Texto de la etiqueta',
      closable: 'cerrable',
      dot: 'punto',
      count: 'conteo',
      overflowCount: 'límite extra',
      previewTag: 'Etiqueta de ejemplo',
      previewBadge: 'Badge de ejemplo',
      badgeTarget: 'Objetivo del badge',
      status: 'Estado',
      presetSuccess: 'Éxito',
      presetWarningDot: 'Aviso con punto',
      presetCounter: 'Contador 120/99'
    },
    lineTitle: 'Ingresos vs Citas',
    lineSubtitle: 'Evolución mensual de ingresos y procedimientos',
    donutTitle: 'Procedimientos más realizados (cantidad)',
    donutSubtitle: 'Distribución por tipo de procedimiento',
    barTitle: 'Citas de la semana',
    barSubtitle: 'Confirmadas vs No-Show por día',
    points: 'pts',
    upTo: 'hasta',
    forecast: 'proyección',
    mobile: { normal: 'Normal', compact: 'Compacto' }
  },
  dashboardV2: {
    viewType: 'Tipo de visualización',
    perPatient: 'por paciente',
    lineTitle: 'Evolución de Ingresos y Citas',
    lineSubtitle: 'Análisis detallado de los últimos 6 meses',
    nextBirthdays: 'Próximos Cumpleaños',
    nextBirthdaysSubtitle: 'Lista de cumpleaños próximos',
    emptyTitle: '¡Nada por aquí!',
    emptyDesc: 'Sin cumpleaños en este período',
    financeBalance: 'Balance Financiero',
    financeBalanceSubtitle: 'Resumen anual de entradas y salidas',
    currentBalance: 'Saldo Actual',
    income: 'Ingresos',
    expenses: 'Gastos',
    balance: 'Saldo',
    cashflowTitle: 'Flujo de Caja',
    cashflowSubtitle: 'Resumen anual del flujo',
    donutTitle: 'Procedimientos más realizados',
    donutSubtitle: 'Análisis detallado por tipo',
    lastAppointments: 'Citas Recientes',
    lastAppointmentsSubtitle: 'Sigue el estado y valores de cada cita',
    unknown: 'Desconocido',
    viewFull: 'Vista Completa',
    viewCompact: 'Vista Compacta'
  },
  settings: {
    title: 'Configuración',
    subtitle: 'Personaliza la identidad y preferencias de la clínica',
    saveChanges: 'Guardar Cambios',
    domain: 'Dominio de la Empresa',
    tabs: {
      general: 'General',
      company: 'Empresa',
      notifications: 'Notificaciones',
      proceduresCategory: 'Categorías de Procedimientos',
      apiKeys: 'Claves de API',
      anamnesis: 'Anamnesis'
    },
    proceduresCategory: {
      create_button: '+ Crear nuevo',
      create_title: 'Nueva Categoría',
      create_subtitle: 'Crea una nueva categoría de procedimientos',
      edit_title: 'Editar Categoría',
      edit_subtitle: 'Actualiza la información de la categoría'
    },
    loginScreenPreview: 'Vista Previa de la Pantalla de Inicio de Sesión',
    brandIdentity: 'Identidad de Marca',
    corporateName: 'Razón Social',
    brandColors: 'Colores de la Marca',
    color: {
      brand: 'Color de Marca',
      primary: 'Primario',
      secondary: 'Secundario',
      highlight: 'Destacado',
      textGeneral: 'Texto (General)',
      textSoft: 'Texto (Suave)',
      brandGradient: 'Gradiente de Marca',
      bgLogin: 'Fondo de Login (Gradiente)'
    },
    brandImages: 'Imágenes de la Marca',
    image: {
      logo: 'Logo',
      loginBackground: 'Fondo de la pantalla de Inicio de Sesión'
    },
    clinicInfo: 'Información de la Clínica',
    unitName: 'Nombre de la Unidad',
    contactEmail: 'Correo de Contacto',
    phone: 'Teléfono',
    timezone: 'Zona Horaria',
    timezones: { sao_paulo_utc3: 'São Paulo (UTC-3)' },
    address: 'Dirección',
    openingHours: 'Horario de Atención',
    repeatHours: 'Repetir horarios',
    replicateSchedule: 'Replicar para todos los días',
    scheduleReplicated: 'Horario replicado para todos los días',
    days: {
      segunda: 'Lunes',
      terça: 'Martes',
      quarta: 'Miércoles',
      quinta: 'Jueves',
      sexta: 'Viernes',
      sabado: 'Sábado',
      domingo: 'Domingo'
    },
    open: 'Abrir',
    close: 'Cerrar',
    closed: 'Cerrado',
    notificationPrefs: 'Preferencias de Notificación',
    alertEmail: 'Alertas por Correo',
    alertEmailDesc: 'Recibir notificaciones por correo sobre eventos importantes.',
    alertMessage: 'Alertas por Mensajes',
    alertMessageDesc: 'Recibir notificaciones vía WhatsApp/SMS.',
    alertReminders: 'Recordatorios de Cita',
    alertRemindersDesc: 'Enviar recordatorios automáticos para citas.',
    alertMarketing: 'Comunicaciones de Marketing',
    alertMarketingDesc: 'Recibir campañas y promociones para pacientes.',
    anamnesis: {
      title: 'Anamnesis',
      subtitle: 'Gestione las preguntas de anamnesis para sus pacientes',
      tabs: {
        active: 'Activas',
        global: 'Globales',
        business: 'Negocio',
        unit: 'Unidad'
      },
      active: {
        title: 'Preguntas Activas',
        subtitle: 'Preguntas que se están utilizando actualmente',
        empty: 'No se encontraron preguntas activas'
      },
      global: {
        title: 'Preguntas Globales',
        subtitle: 'Preguntas disponibles globalmente en el sistema',
        empty: 'No se encontraron preguntas globales'
      },
      business: {
        title: 'Preguntas del Negocio',
        subtitle: 'Preguntas específicas para este negocio',
        comingSoon: 'Próximamente'
      },
      unit: {
        title: 'Preguntas de la Unidad',
        subtitle: 'Preguntas específicas para esta unidad',
        comingSoon: 'Próximamente'
      },
      required: 'Obligatoria',
      optional: 'Opcional',
      options: 'opciones',
      types: {
        text: 'Texto',
        longText: 'Texto Largo',
        yesNo: 'Sí/No',
        singleSelect: 'Selección Única',
        multipleSelect: 'Selección Múltiple'
      },
      activateForBusiness: 'Activar para Negocio',
      activateForUnit: 'Activar para Unidad'
    }
  },
  stat: {
    vsPrevMonth: 'vs mes anterior',
    noChange: 'Sin cambios',
    improved: 'Mejoró respecto al período anterior',
    worsened: 'Empeoró respecto al período anterior'
  }
  ,
  time: {
    selectTime: 'Seleccionar horario',
    rangeLabel: 'Intervalo de horario'
  },
  date: {
    selectLabel: 'Seleccionar fecha'
  },
  themeBuilder: {
    tabs: { full: 'Tema completo', filtered: 'Por paleta y apariencia' },
    title: 'Generador de tema',
    themeLabel: 'Tema',
    paletteLabel: 'Paleta de Colores:',
    appearanceLabel: 'Apariencia',
    bg1: 'Fondo 1', bg2: 'Fondo 2', bg3: 'Fondo 3',
    copyJson: 'Copiar JSON', copied: '¡Copiado!', globalAppearance: 'Apariencia Global',
    allPalettes: 'Todas',
    applyAdjustments: 'Aplicar Ajustes',
    appearances: { solid: 'Sólido', outline: 'Contorno', soft: 'Suave', ghost: 'Fantasma', light: 'Claro', dark: 'Oscuro', highContrast: 'Alto Contraste', christmas: 'Navidad', newYear: 'Año Nuevo' },
    componentExamples: {
      subtitle: 'Pruebas de visualización de componentes del tema',
      cardTitle: 'Título de la Tarjeta',
      cardSubtitle: 'Subtítulo de la Tarjeta',
      cardContent: 'Contenido de la Tarjeta',
      cardOtherContent: 'Otro contenido de la Tarjeta'
    },
    main: {
      name: 'Nombre del Tema:', description: 'Descripción del tema', status: 'Estado del Tema:',
      active: 'Activo', inactive: 'Inactivo',
      primary: 'Color Primario:', secondary: 'Color Secundario:', bright: 'Color de Destacado:', background: 'Color de Fondo:',
      reset: 'Reiniciar'
    },
    colorFields: { background: 'Fondo:', text: 'Texto:', border: 'Borde:', shadow: 'Sombra:', title: 'Título:', subtitle: 'Subtítulo:', icon: 'Ícono Principal:', emphasis: 'Énfasis:' }
  }
  ,
  finance: {
    title: 'Métricas Financieras',
    subtitle: 'Sigue el desempeño financiero de la clínica',
    cards: {
      totalRevenue: 'Ingresos Totales',
      recurringRevenue: 'Ingresos Recurrentes',
      averageTicket: 'Ticket Promedio',
      growth: 'Crecimiento',
      newRevenue: 'Ingresos Nuevos',
      conversion: 'Conversión',
      pendingValue: 'Valor Pendiente',
      profitMargin: 'Margen de Beneficio'
    },
    areaTitle: 'Recurrente vs Ingreso Nuevo',
    areaSubtitle: 'Evolución por tipo',
    donutTitle: 'Métodos de Pago',
    donutSubtitle: 'Distribución por método de pago',
    barTitle: 'Ingresos por Procedimiento',
    barSubtitle: 'Ingresos y sesiones por tipo',
    recentTransactions: 'Transacciones Recientes',
    recentSubtitle: 'Últimos movimientos',
    seeAll: 'Ver todos',
    patient: 'Paciente',
    series: { recurring: 'Recurrente', new: 'Nueva', revenue: 'Ingresos', sessions: 'Sesiones' },
    paymentMethods: { credit_card: 'Tarjeta de crédito', pix: 'Pix' }
  },
  metrics: {
    title: 'Métricas Operativas',
    subtitle: 'Sigue el desempeño operativo de tu clínica',
    cards: {
      totalAppointments: 'Total de Citas',
      confirmationRate: 'Tasa de Confirmación',
      noShowRate: 'Tasa de No-Show',
      reschedules: 'Reprogramaciones',
      cancellations: 'Cancelaciones',
      newPatients: 'Nuevos Pacientes',
      occupancyRate: 'Tasa de Ocupación',
      avgTimePerConsult: 'Tiempo Medio/Consulta'
    },
    deltaSuffix: 'p.p. vs semana anterior',
    areaTitle: 'Evolución Semanal',
    areaSubtitle: 'Seguimiento de citas por semana',
    barTitle: 'Distribución por Horario',
    barSubtitle: 'Citas por momento del día',
    recentAppointments: 'Citas Recientes',
    series: {
      appointments: 'Citas',
      confirmed: 'Confirmadas',
      noShow: 'No-Show',
      cancelled: 'Canceladas',
      rescheduled: 'Reprogramadas'
    }
  },
  reports: {
    title: 'Informes',
    subtitle: 'Análisis y exportaciones',
    exportPdf: 'Exportar PDF',
    cards: {
      totalRevenue: 'Ingresos Totales',
      appointments: 'Citas',
      newPatients: 'Nuevos Pacientes',
      averageTicket: 'Ticket Promedio'
    },
    areaTitle: 'Ingresos Mensuales',
    areaSubtitle: 'Evolución por mes',
    donutTitle: 'Procedimientos',
    donutSubtitle: 'Distribución de procedimientos',
    topProcedures: 'Top Procedimientos',
    topProceduresSubtitle: 'Más realizados',
    barTitle: 'Cantidad por Mes',
    barSubtitle: 'Total mensual',
    procedures: {
      modeladora360: 'Modeladora 360',
      limpezaPele: 'Limpieza de Piel',
      massagemRelaxante: 'Masaje Relajante',
      drenagemLinfatica: 'Drenaje Linfático',
      consultaPreventiva: 'Consulta Preventiva'
    },
    series: { revenue: 'Ingresos', sessions: 'Sesiones', recurring: 'Recurrente', new: 'Nueva' },
    paymentMethods: { credit_card: 'Tarjeta de crédito', pix: 'Pix' },
    topBadge: 'Top',
    performedCount: '{count} procedimientos realizados'
  },
  pagination: { page: 'Página', of: 'de', itemsPerPage: 'Elementos por página:', prev: 'Anterior', next: 'Siguiente' },
  Commons: {
    button: {
      aplicar: 'Aplicar',
      editar: 'Editar',
      ver: 'Ver',
      salvar: 'Guardar',
      restaurar_padroes: 'Restaurar Valores Predeterminados',
      gradiente: 'Gradiente',
      cor_solida: 'Color Sólido',
      copiar_json: 'Copiar JSON',
      exportar_css: 'Exportar CSS',
      fechar: 'Cerrar',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      enviar: 'Enviar',
      enviar_multiplos: 'Enviar múltiples',
      inbox: 'Bandeja de entrada',
      zero: 'Cero',
      overflow_10: 'Desbordamiento 10',
      overflow_99: 'Desbordamiento 99',
      notificacoes: 'Notificaciones',
      offset: 'Desplazamiento',
      custom_color: 'Color personalizado',
      adicionar_item: 'Agregar elemento',
      perfil_square: 'Perfil cuadrado',
      inicial_circular: 'Inicial circular',
      imagem_grande: 'Imagen grande',
      emoji_pequeno: 'Emoji pequeño'
    },
    text: {
      recomendacoes_pre_sessao: 'Recomendaciones Pre-Sesión',
      recomendacoes_pos_sessao: 'Recomendaciones Post-Sesión',
      profissionais: 'Profesionales',
      sem_detalhes: 'Sin detalles',
      tema_claro: 'Tema claro',
      tema_escuro: 'Tema oscuro',
      resultado: 'Resultado',
      resultado_1: 'Resultado 1',
      resultado_2: 'Resultado 2',
      plano_ativo: 'Plan Activo:'
    },
    heading: {
      resultado_final: 'Resultado Final'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Resultados de búsqueda'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Sin Recomendaciones Pre/Post Sesión',
              sem_recomendacoes_pre_sessao: 'Sin Recomendaciones Pre Sesión',
              sem_recomendacoes_pos_sessao: 'Sin Recomendaciones Post Sesión'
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
          periodo_de_teste: 'Período de Prueba'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'Fondo de Inicio de Sesión'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: '¿Está seguro de que desea eliminar el período {start} - {end}?'
        }
      }
    }
  }
}
