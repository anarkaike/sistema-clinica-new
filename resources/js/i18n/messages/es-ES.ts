export default {
  period: {
    today: 'Hoy',
    yesterday: 'Ayer',
    beforeYesterday: 'Anteayer',
    oneDay: '1 día',
    last3Days: 'Últimos 3 días',
    threeDays: '3 días',
    last7Days: 'Últimos 7 días',
    sevenDays: '7 días',
    thisWeek: 'Esta semana',
    monSun: 'Lun a Dom',
    last15Days: 'Últimos 15 días',
    fifteenDays: '15 días',
    thisMonth: 'Este mes',
    firstLast: '1º al último día',
    thisYear: 'Este año',
    janDec: 'Ene a Dic',
    select: 'Seleccionar período',
    startDate: 'Fecha inicial',
    endDate: 'Fecha final'
  },
  app: { title: 'ClinicaCare', welcome: '¡Bienvenido!' },
  avatar: { profile: 'Perfil', settings: 'Configuración', logout: 'Salir' },
  appearance: { light: 'Claro', dark: 'Oscuro' },
  auth: {
    login: 'Iniciar sesión', 
    register: 'Registrarse', 
    username: 'Usuario', 
    password: 'Contraseña',
    registerClinic: 'Registrar Mi Clínica', 
    backToLogin: 'Volver al Inicio de Sesión',
    unitEmail: 'Correo de la Unidad', 
    yourName: 'Tu Nombre', 
    yourEmail: 'Tu Correo Electrónico', 
    passwordConfirm: 'Confirmar Contraseña'
  },
  common: {
    searchPlaceholder: 'Buscar citas y horarios...',
    user: 'Usuario', 
    cancel: 'Cancelar', 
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
    confirm: 'Confirmar', 
    confirmQuestion: '¿Estás seguro de esta acción?', 
    clear: 'Limpiar', 
    apply: 'Aplicar', 
    add: 'Añadir', 
    close: 'Cerrar',
    loading: 'Cargando...',
    alpha: 'Alfa', 
    beta: 'Beta', 
    gamma: 'Gamma', 
    delta: 'Delta'
  },
  validation: {
    invalid: 'Valor no válido', 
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
    searchPlaceholder: 'Buscar ventas...' 
  }, 
  transactions: { 
    title: 'Transacciones', 
    subtitle: 'Gestionar transacciones', 
    searchPlaceholder: 'Buscar transacciones...' 
  }
  ,
  dashboard: {
    title: 'Panel de Control',
    subtitle: 'Vista general de métricas y rendimiento',
    cards: {
      monthlyRevenue: 'Ingresos Mensuales',
      appointments: 'Citas',
      averageTicket: 'Ticket Promedio',
      nps: 'Puntuación NPS',
      confirmed: 'Confirmadas',
      noShow: 'No-Show',
      conversionRate: 'Tasa de Conversión',
      newPatients: 'Nuevos Pacientes'
    },
    lineTitle: 'Ingresos por Mes',
    lineSubtitle: 'Evolución mensual',
    donutTitle: 'Servicios',
    donutSubtitle: 'Distribución de servicios',
    barTitle: 'Citas por Día',
    barSubtitle: 'Confirmadas y No-Show por día',
    points: 'pt',
    upTo: 'hasta',
    forecast: 'proyección'
  }
  ,
  stat: {
    vsPrevMonth: 'vs mes anterior',
    noChange: 'Sin cambios',
    improved: 'Mejoró respecto al período anterior',
    worsened: 'Empeoró respecto al período anterior'
  }
}
