export default {
  app: {
    title: 'ClinicaCare',
    welcome: 'Welcome!'
  },
  auth: {
    login: 'Login',
    register: 'Register',
    username: 'Username',
    password: 'Password',
    registerClinic: 'Register My Clinic',
    backToLogin: 'Back to Login'
  },
  common: {
    user: 'User',
    cancel: 'Cancel',
    save: 'Save',
    sync: 'Sync',
    update: 'Update',
    generateReport: 'Generate Report',
    lastSync: 'Last sync',
    today: 'Today'
  },
  menu: {
    dashboard: 'Dashboard',
    general: 'General',
    dashboardV2: 'Dashboard V2',
    metrics: 'Operational Metrics',
    finance: 'Finance',
    reports: 'Reports',
    patientExperience: 'Patient Experience',
    agenda: 'Schedule',
    orders: 'Orders',
    patients: 'Patients',
    settings: 'Settings',
    settingsGeneral: 'General',
    settingsPackages: 'Packages',
    settingsProcedures: 'Procedures',
    settingsServices: 'Services',
    settingsUsers: 'Users',
    settingsApi: 'API Reference',
    components: 'Components',
    apiDocs: 'API Docs',
    themeBuilder: 'Theme Builder'
  },
  avatar: {
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout'
  },
  users: {
    title: 'Users',
    subtitle: 'Manage registry and history of your users',
    newUser: 'New User',
    searchPlaceholder: 'Search users by name, email or phone...'
  },
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Overview of your aesthetic clinic',
    cards: {
      monthlyRevenue: 'Monthly Revenue',
      appointments: 'Appointments',
      averageTicket: 'Average Ticket',
      nps: 'NPS Score',
      confirmed: 'Confirmed',
      noShow: 'No-Show',
      conversionRate: 'Conversion Rate',
      newPatients: 'New Patients'
    },
    lineTitle: 'Revenue vs Appointments',
    lineSubtitle: 'Monthly evolution of revenue and number of procedures',
    donutTitle: 'Most Performed Procedures (count)',
    donutSubtitle: 'Distribution by procedure type',
    barTitle: 'Appointments of the Week',
    barSubtitle: 'Confirmed vs No-Show per day'
  }
  ,
  dashboardV2: {
    viewType: 'View Type',
    perPatient: 'per patient',
    lineTitle: 'Revenue and Appointments Evolution',
    lineSubtitle: 'Detailed analysis of the last 6 months',
    nextBirthdays: 'Upcoming birthdays',
    nextBirthdaysSubtitle: 'List of upcoming birthdays',
    emptyTitle: 'Nothing here!',
    emptyDesc: 'No birthdays in this period',
    financeBalance: 'Financial Balance',
    financeBalanceSubtitle: 'Annual financial balance summary',
    currentBalance: 'Current Balance',
    income: 'Income',
    expenses: 'Expenses',
    cashflowTitle: 'Cash flow',
    cashflowSubtitle: 'Annual cash flow summary',
    donutTitle: 'Most Performed Procedures',
    donutSubtitle: 'Detailed analysis by procedure type',
    lastAppointments: 'Last appointments',
    lastAppointmentsSubtitle: 'Track status and values of each appointment',
    viewFull: 'Full View',
    viewCompact: 'Compact View'
  }
  ,
  agenda: {
    title: 'Schedule',
    subtitle: 'Manage appointments and available times',
    newAppointment: '+ New Appointment',
    calendar: 'Calendar',
    dayOccupancy: 'Day occupancy',
    status: 'Status',
    viewDay: 'Day View',
    viewWeek: 'Week View',
    viewList: 'Appointments List',
    summary: 'Summary',
    professional: 'Professional',
    searchProfessionals: 'Search professionals...',
    category: 'Category',
    procedure: 'Procedure',
    searchProcedures: 'Search procedures...',
    period: 'Period',
    thisWeek: 'This Week',
    thisMonth: 'This Month',
    todayPill: 'today',
    statusPending: 'Pending',
    statusConfirmed: 'Confirmed',
    statusRescheduled: 'Rescheduled',
    statusDone: 'Done',
    statusCanceled: 'Canceled',
    statusNoShow: 'No-Show'
  },
  finance: {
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
    patient: 'Patient'
  },
  reports: {
    title: 'Reports',
    subtitle: 'Detailed analysis and insights of your business',
    cards: {
      totalRevenue: 'Total Revenue',
      appointments: 'Appointments',
      newPatients: 'New Patients',
      averageTicket: 'Average Ticket'
    },
    areaTitle: 'Revenue Evolution',
    areaSubtitle: 'Monthly revenue',
    donutTitle: 'Procedures Distribution (Quantity)',
    donutSubtitle: 'Participation by type',
    topProcedures: 'Top Procedures',
    topProceduresSubtitle: 'Most performed procedures',
    barTitle: 'Monthly Performance',
    barSubtitle: 'Quantity per month',
    exportPdf: 'Export PDF'
  }
  ,
  metrics: {
    title: 'Operational Metrics',
    subtitle: 'Track operational performance of your clinic',
    cards: {
      totalAppointments: 'Total Appointments',
      confirmationRate: 'Confirmation Rate',
      noShowRate: 'No-Show Rate',
      reschedules: 'Reschedules',
      cancellations: 'Cancellations',
      newPatients: 'New Patients',
      occupancyRate: 'Occupancy Rate',
      avgTimePerConsult: 'Average Time/Consult'
    },
    deltaSuffix: 'p.p. vs previous week',
    areaTitle: 'Weekly Evolution',
    areaSubtitle: 'Weekly appointments tracking',
    barTitle: 'Distribution by Time',
    barSubtitle: 'Appointments by time of day',
    recentAppointments: 'Recent Appointments'
  },
  pagination: {
    page: 'Page',
    of: 'of',
    itemsPerPage: 'Items per page:'
  }
}
