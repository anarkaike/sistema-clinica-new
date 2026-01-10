export default {
  entities: {
    business: {
      name: {
        label: 'Company Name',
        placeholder: 'Clinica Care LLC'
      }
    },
    marketVertical: {
      label: 'Market',
      placeholder: 'Select market'
    },
    user: {
      name: {
        label: 'Full Name',
        placeholder: 'John Doe'
      },
      email: {
        label: 'Email',
        placeholder: 'Email',
      },
      password: {
        label: 'Password',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: 'Confirm Password',
        placeholder: '••••••',
      }
    }
  },
  period: {
    today: 'Today',
    yesterday: 'Yesterday',
    beforeYesterday: 'Before Yesterday',
    dayBeforeYesterday: 'Before Yesterday',
    oneDay: '1 day',
    last3Days: 'Last 3 days',
    threeDays: '3 days',
    last5Days: 'Last 5 days',
    fiveDays: '5 days',
    last7Days: 'Last 7 days',
    sevenDays: '7 days',
    thisWeek: 'This Week',
    lastWeek: 'Last Week',
    twoWeeksAgo: 'Two Weeks Ago',
    monSun: 'Mon to Sun',
    last15Days: 'Last 15 days',
    fifteenDays: '15 days',
    last30Days: 'Last 30 days',
    thirtyDays: '30 days',
    last60Days: 'Last 60 days',
    sixtyDays: '60 days',
    last90Days: 'Last 90 days',
    ninetyDays: '90 days',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    twoMonthsAgo: 'Two Months Ago',
    firstLast: '1st to last day',
    thisYear: 'This Year',
    janDec: 'Jan to Dec',
    select: 'Select period',
    startDate: 'Start date',
    endDate: 'End date'
  },
  app: { title: 'ClinicaCare', welcome: 'Welcome!' },
  auth: {
    login: 'Login', register: 'Register', username: 'Username', password: 'Password',
    registerBusiness: 'Register My Business', backToLogin: 'Back to Login',
    unitEmail: 'Unit Email', yourName: 'Your Name', yourEmail: 'Your Email', passwordConfirm: 'Confirm Password',
    sendResetLink: 'Reset password',
    forgotPassword: 'Forgot password',
    creatingSession: 'Creating session...'
  },
  filters: { title: 'Filters', clearAll: 'Clear filters', clear: 'Clear', searchPlaceholder: 'Search...', noneActive: 'No active filters', selectCategoryHint: 'Select a category on the side to start', summary: 'Summary', period: 'Period', dermatology: 'Dermatology', aesthetic: 'Aesthetic', select: 'Select' },
  report: { label: 'Report' },
  time: { selectTime: 'Select time', rangeLabel: 'Time Range' },
  date: { selectLabel: 'Select date' },
  common: {
    lastSync: 'Last sync',
    density: {
      title: 'Layout Density',
      compact: {
        title: 'Compact',
        description: 'Show more information in less space'
      },
      normal: {
        title: 'Standard',
        description: 'Balanced spacing for most layouts'
      },
      spacious: {
        title: 'Spacious',
        description: 'More breathing room between elements'
      },
      auto: {
        title: 'Automatic',
        description: 'Uses your profile preference'
      }
    }
  },
  profile: {
    title: 'Profile',
    subtitle: 'Customize your preferences and security details',
    labels: {
      notAvailable: 'Not available'
    },
    overview: {
      title: 'Account overview',
      lastAccess: 'Last access',
      memberSince: 'Member since',
      currentPlan: 'Current plan',
      currentBusiness: 'Business',
      roleFallback: 'Member',
      trialPlan: 'Trial period'
    },
    session: {
      title: 'Session data',
      subtitleEmpty: 'No tenant selected',
      refresh: 'Refresh context',
      forceRefresh: 'Force sync',
      business: 'Business',
      unit: 'Business unit',
      permissions: 'Permissions',
      statusLabel: 'Status: {status}',
      lastSync: 'Last sync: {date}',
      neverSynced: 'Never synchronized',
      unknownBusiness: 'Unnamed business'
    },
    security: {
      title: 'Security & Access',
      lastPasswordChange: 'Last password change',
      activeSessions: 'Active sessions',
      activeSessionsDescription: 'Sessions on web and integrations',
      changePassword: 'Change password',
      revokeSessions: 'Revoke others'
    },
    preferences: {
      title: 'Personal preferences',
      subtitle: 'Language, density and theme',
      appearanceLabel: 'Appearance mode',
      appearance: {
        options: {
          system: 'Follow system',
          light: 'Light',
          dark: 'Dark'
        }
      },
      densityLabel: 'Layout density',
      density: {
        compact: 'Compact (lists and tables tighter)',
        cozy: 'Comfortable (default spacing)'
      },
      toggleDensity: 'Toggle density',
      localeLabel: 'Interface language',
      localeHint: 'Applies to the entire platform'
    },
    notifications: {
      title: 'Notifications',
      subtitle: 'Control email/push alerts',
      items: {
        security: 'Security alerts',
        securityDesc: 'Login attempts, password updates and MFA changes.',
        product: 'Product news',
        productDesc: 'Roadmap updates, release notes and early features.',
        reminders: 'Operational reminders',
        remindersDesc: 'Daily reminders about agendas and patients.',
        marketing: 'Marketing tips',
        marketingDesc: 'Growth tips and revenue playbooks.'
      }
    },
    integrations: {
      title: 'Integrations & tokens',
      subtitle: 'Manage personal tokens and keys',
      graphqlDesc: 'Access token for personal use in GraphQL Playground.',
      webhookDesc: 'Signature used to validate incoming webhook events.',
      copyToken: 'Copy token',
      emptyState: 'Generate a token to integrate automations or external BI.'
    }
  },
  common: {
    actions: 'Actions',
    name: 'Name',
    image: 'Image',
    color: 'Color',
    icon: 'Icon',
    description: 'Description',
    active: 'Active',
    inactive: 'Inactive',
    total_records: 'Total: {count} records',
    loading_data: 'Loading data...',
    no_records: 'No records found',
    click_create_to_start: 'Click create to start',
    created_successfully: 'Created successfully',
    updated_successfully: 'Updated successfully',
    deleted_successfully: 'Deleted successfully',
    error_occurred: 'An error occurred',
    searchPlaceholder: 'Search appointments and times...',
    user: 'User',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    sync: 'Sync',
    update: 'Update',
    generateReport: 'Generate Report', lastSync: 'Last sync', today: 'Today',
    create: 'Create', edit: 'Edit', delete: 'Delete', submit: 'Submit', all: 'All', confirmQuestion: 'Are you sure about this action?', confirmDelete: 'Are you sure you want to delete this item?', confirmDeletePermanent: 'Do you really want to delete? This action cannot be undone.', clear: 'Clear', apply: 'Apply', add: 'Add', close: 'Close', show: 'Show', view: 'View', analyze: 'Analyze', remove: 'Remove',
    currency: '$',
    loading: 'Loading...', noResults: 'No results found',
    unavailable: 'Unavailable',
    select: 'Select',
    alpha: 'Alpha', beta: 'Beta', gamma: 'Gamma', delta: 'Delta',
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weekdaysFull: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday'
    },
    statusLabels: {
      confirmed: 'Confirmed',
      noShow: 'No-Show',
      pending: 'Pending',
      cancelled: 'Cancelled',
      rescheduled: 'Rescheduled'
    },
    finance: {
      income: 'Income',
      expenses: 'Expenses',
      balance: 'Balance'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Filler',
      lipo: 'Lipo',
      limpeza: 'Cleaning',
      drenagemLinfatica: 'Lymphatic Drainage',
      massagemRelaxante: 'Relaxing Massage',
      limpezaPele: 'Skin Cleaning',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Reducing Drainage with Thermotherapy',
      consultaPreventiva: 'Preventive Consultation',
      consultaPreventivaPele: 'Preventive Skin Consultation',
      laser: 'Laser',
      microagulhamento: 'Microneedling',
      peeling: 'Peeling',
      fiosPDO: 'PDO Threads',
      bioestimulador: 'Biostimulator',
      criolipolise: 'Cryolipolysis',
      harmonizacao: 'Harmonization',
      depilacaoLaser: 'Laser Hair Removal',
      mesoterapia: 'Mesotherapy'
    },
    footerStats: {
      appointmentTotal: '{count} appointments',
      confirmedTotal: '{count} confirmed',
      noShowTotal: '{count} no-show',
      canceledTotal: '{count} cancelled'
    }
  },
  validation: {
    required: 'Required field',
    required_fields: 'Fill in the required fields',
    invalid: 'Invalid value', requiredField: '{field} is required', invalidType: 'Invalid type', invalidString: 'Invalid text', invalidNumber: 'Invalid number',
    email: 'Invalid email', url: 'Invalid URL', minChars: 'Minimum of {count} characters', maxChars: 'Maximum of {count} characters',
    minItems: 'Select at least {count} items', maxItems: 'Select at most {count} items', tooSmall: 'Value below minimum', tooBig: 'Value above maximum'
  },
  menu: {
    dashboard: 'Dashboard',
    general: 'General',
    dashboardV2: 'Dashboard V2',
    metrics: 'Operational Metrics',
    finance: 'Finance',
    reports: 'Reports',
    patientExperience: 'Patient Experience',
    agenda: 'Agenda',
    orders: 'Orders',
    patients: 'Patients',
    docs: 'Documents',
    settings: 'Settings',
    settingsGeneral: 'General',
    settingsPackages: 'Packages',
    settingsProcedures: 'Procedures',
    servicePackages: 'Service Packages',
    settingsServices: 'Services',
    settingsUsers: 'Users',
    settingsApi: 'API Reference',
    components: 'Components',
    apiDocs: 'API Docs',
    themeBuilder: 'Theme Builder',
    sales: 'Sales',
    transactions: 'Transactions',
    roles: 'Roles'
  },
  avatar: { profile: 'Profile', settings: 'Settings', logout: 'Logout' },
  users: {
    title: 'Users', subtitle: 'Manage registry and history of your users', newUser: 'New User',
    titlePage: 'User Management',
    subtitlePage: 'Manage user accounts and roles',
    searchPlaceholder: 'Search users by name, email or phone...',
    createTitle: 'New User', createSubtitle: 'Create a new user',
    editTitle: 'Edit User', editSubtitle: 'Update user data',
    editUser: 'Edit User',
    editingUser: 'Editing a user',
    name: 'Name', email: 'Email', phone: 'Phone', role: 'Role',
    placeholders: { name: 'Ana', role: 'operator' },
    selectUser: 'Select a user',
    created: 'User created successfully', updated: 'User updated successfully', saveFailed: 'Failed to save',
    filters: {
      status: 'Status', profile: 'Profile', searchProfiles: 'Search profiles...',
      admin: 'Administrator', operator: 'Operator', reception: 'Reception',
      createdAt: 'Created at', createdPeriod: 'Creation period', accessTime: 'Access time', accessTimeRange: 'Access time range'
    }
  },
  business_units: {
    title: 'Business Unit'
  },
  lookups: {
    status: { active: 'Active', inactive: 'Inactive', draft: 'Draft' },
    user_status: { active: 'Active', inactive: 'Inactive' },
    role_status: { active: 'Active', inactive: 'Inactive' },
    service_status: { active: 'Active', inactive: 'Inactive' },
    service_category_status: { active: 'Active', inactive: 'Inactive' },
    appointment_status: { pending: 'Pending', confirmed: 'Confirmed', rescheduled: 'Rescheduled', completed: 'Completed', canceled: 'Canceled', no_show: 'No-Show' },
    transaction_status: { pending: 'Pending', paid: 'Paid', failed: 'Failed', refunded: 'Refunded' },
    plan_status: { active: 'Active', inactive: 'Inactive' },
    module_status: { active: 'Active', inactive: 'Inactive' },
    notification_status: { unread: 'Unread', read: 'Read' },
    notification_category: { appointments: 'Schedule', financial: 'Finance', system: 'System', compliance: 'Compliance' },
    notification_subcategory: { generic: 'Generic', 'booking-created': 'Booking created', 'booking-updated': 'Booking updated', 'booking-cancelled': 'Booking cancelled', 'payment-received': 'Payment received', 'invoice-overdue': 'Invoice overdue', 'system-alert': 'System alert', 'security-warning': 'Security warning' },
    patient_origin: { indication: 'Indication', google_ads: 'Google Ads', google_search: 'Google/Search', social_media: 'Social Media', instagram: 'Instagram', facebook: 'Facebook', whatsapp: 'WhatsApp', events: 'Events', partnerships: 'Partnerships', website: 'Website', others: 'Others' },
    schedule_status: { available: 'Available', unavailable: 'Unavailable' },
    package_status: { active: 'Active', inactive: 'Inactive' },
    item_status: { active: 'Active', inactive: 'Inactive' }
  },
  roles: {
    title: 'Roles',
    subtitle: 'Manage access roles',
    searchPlaceholder: 'Search roles...',
    newRole: 'New Role',
    createTitle: 'Create Role',
    createSubtitle: 'Create a new access role',
    editTitle: 'Edit Role',
    editSubtitle: 'Update access role',
    roleName: 'Role name',
    slug: 'Slug',
    description: 'Description',
    placeholders: { roleName: 'Admin', slug: 'admin', description: 'Full administrative permissions' },
    created: 'Role created successfully',
    updated: 'Role updated successfully',
    saveFailed: 'Failed to save',
    invalidData: 'Invalid data'
  },
  patients: {
    title: 'Patients',
    subtitle: 'Manage patient registry and history',
    createTitle: 'New Patient',
    createSubtitle: 'Create a new patient',
    editTitle: 'Edit Patient',
    editSubtitle: 'Update patient data',
    searchPlaceholder: 'Search patients by name, email, phone...',
    tabs: { list: 'Patients List', recentProcedures: 'Recent Procedures' },
    metrics: { totalPatients: 'Total Patients', activePatients: 'Active Patients', totalSpend: 'Total Spend', averageSpend: 'Average Spend' },
    filters: { origin: 'Origin' },
    fields: {
      userId: 'User',
      email: 'Email',
      phone: 'Phone',
      cpf: 'CPF',
      emergencyContactName: 'Emergency Contact Name',
      emergencyContactPhone: 'Emergency Contact Phone',
      origin: 'Origin',
      originLookup: 'Origin (Lookup)',
      addressStreet: 'Street',
      addressNumber: 'Number',
      addressComplement: 'Complement',
      addressNeighborhood: 'Neighborhood',
      addressCity: 'City',
      addressState: 'State',
      addressZipCode: 'Zip Code',
      notesPublic: 'Public Notes',
      notesPrivate: 'Private Notes'
    },
    placeholders: {
      selectUser: 'Select a user',
      origin: 'e.g., Referral, Website, etc.',
      selectOrigin: 'Select origin',
      emergencyContactName: 'Contact name',
      emergencyContactPhone: '(00) 00000-0000',
      addressStreet: 'Street, Avenue, etc.',
      addressNumber: '123',
      addressComplement: 'Apt, Block, etc.',
      addressNeighborhood: 'Neighborhood name',
      addressCity: 'City name',
      addressState: 'State',
      addressZipCode: '00000-000',
      notesPublic: 'Notes visible to patient',
      notesPrivate: 'Notes only for staff'
    },
    sections: {
      userData: 'User Data',
      emergencyContact: 'Emergency Contact',
      origin: 'Origin',
      address: 'Address',
      notes: 'Notes'
    },
    messages: {
      userCannotBeChanged: 'User cannot be changed after creation'
    },
    created: 'Patient created successfully',
    updated: 'Patient updated successfully',
    saveFailed: 'Failed to save patient',
    loadFailed: 'Failed to load patient',
    deleteConfirmTitle: 'Confirm Deletion',
    deleteConfirmMessage: 'Are you sure you want to delete patient "{name}"? This action cannot be undone.',
    deleteFailed: 'Failed to delete patient'
  },
  common: {
    density: {
      title: 'Layout Density',
      compact: {
        title: 'Compact',
        description: 'More information in less space'
      },
      normal: {
        title: 'Normal',
        description: 'Balance between content and spacing'
      },
      spacious: {
        title: 'Spacious',
        description: 'More space between elements'
      },
      auto: {
        title: 'Auto',
        description: 'Uses your profile preference'
      }
    }
  },
  profile: {
    title: 'Profile',
    subtitle: 'Adjust account preferences and security',
    labels: { notAvailable: 'Not available' },
    overview: {
      title: 'Account overview',
      lastAccess: 'Last access',
      memberSince: 'Member since',
      currentPlan: 'Current plan',
      currentBusiness: 'Business',
      roleFallback: 'Member',
      trialPlan: 'Trial period'
    },
    session: {
      title: 'Session data',
      subtitleEmpty: 'No tenant selected',
      refresh: 'Refresh context',
      forceRefresh: 'Force sync',
      business: 'Business',
      unit: 'Unit',
      permissions: 'Permissions',
      statusLabel: 'Status: {status}',
      lastSync: 'Last sync: {date}',
      neverSynced: 'Never synced',
      unknownBusiness: 'Unnamed business'
    },
    security: {
      title: 'Security and access',
      lastPasswordChange: 'Last password change',
      activeSessions: 'Active sessions',
      activeSessionsDescription: 'Web sessions and integrations',
      changePassword: 'Change password',
      revokeSessions: 'Revoke sessions'
    },
    preferences: {
      title: 'Personal preferences',
      subtitle: 'Language, density and theme',
      appearanceLabel: 'Appearance mode',
      appearance: {
        options: {
          system: 'Follow system',
          light: 'Light',
          dark: 'Dark'
        }
      },
      densityLabel: 'Layout density',
      density: {
        compact: 'Compact (tight lists and tables)',
        cozy: 'Comfortable (default spacing)'
      },
      toggleDensity: 'Toggle density',
      localeLabel: 'Interface language',
      localeHint: 'Applies to the entire product'
    },
    notifications: {
      title: 'Notifications',
      subtitle: 'Control email and push alerts',
      items: {
        security: 'Security alerts',
        securityDesc: 'Login attempts, password and MFA changes.',
        product: 'Product updates',
        productDesc: 'Roadmap news and releases.',
        reminders: 'Operational reminders',
        remindersDesc: 'Daily notices about schedules and patients.',
        marketing: 'Marketing tips',
        marketingDesc: 'Growth and revenue playbooks.'
      }
    },
    integrations: {
      title: 'Integrations and tokens',
      subtitle: 'Manage personal tokens and keys',
      graphqlDesc: 'Token for personal use in the GraphQL Playground.',
      webhookDesc: 'Signature used to validate webhooks.',
      copyToken: 'Copy token',
      emptyState: 'Generate a token to connect automations or external BI.'
    },
    tooltips: {
      refreshButton: {
        title: 'Refresh context',
        description: 'Sync the current tenant data before reviewing the page.'
      },
      overviewRole: {
        title: 'Access level',
        description: 'Shows the user profile and granted permissions.'
      },
      overviewStatus: {
        title: 'Subscription status',
        description: 'Indicates whether this seat is active, pending or suspended.'
      },
      overviewLastAccess: {
        title: 'Last login',
        description: 'Local date and time of the most recent access.'
      },
      overviewMemberSince: {
        title: 'Member since',
        description: 'When the user first joined this account.'
      },
      overviewCurrentPlan: {
        title: 'Current plan',
        description: 'Displays the subscription or trial linked to the business.'
      },
      overviewBusiness: {
        title: 'Default business',
        description: 'Tenant currently attached to your session.'
      },
      sessionBusiness: {
        title: 'Business context',
        description: 'Data loaded from this business for the session.'
      },
      sessionUnit: {
        title: 'Unit / location',
        description: 'Branch or location defining the operational context.'
      },
      sessionPermissions: {
        title: 'Permission scope',
        description: 'Profile and status applied to this session’s actions.'
      },
      forceRefresh: {
        title: 'Force sync',
        description: 'Immediately refreshes context and permissions.'
      },
      changePassword: {
        title: 'Change password',
        description: 'Opens the security settings to update your password.'
      },
      revokeSessions: {
        title: 'Revoke sessions',
        description: 'Ends other active sessions and authenticated integrations.'
      },
      localeSelect: {
        title: 'Interface language',
        description: 'Choose how menus, buttons and notifications appear.'
      },
      notifications: {
        security: {
          title: 'Security alerts',
          description: 'Receive notices about logins, MFA and password changes.'
        },
        product: {
          title: 'Product updates',
          description: 'Stay informed about launches and roadmap news.'
        },
        reminders: {
          title: 'Operational reminders',
          description: 'Enable reminders for schedules, patients and routines.'
        },
        marketing: {
          title: 'Marketing tips',
          description: 'Ideas to boost campaigns, acquisition and revenue.'
        }
      }
    }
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
      newPatients: 'New Patients',
      pending: 'Pending',
      cancelled: 'Canceled',
      rescheduled: 'Rescheduled'
    },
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
      count: 'count',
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
    donutSubtitle: 'Distribution by procedure type',
    barTitle: 'Appointments of the Week',
    barSubtitle: 'Confirmed vs No-Show per day',
    points: 'pts',
    upTo: 'up to',
    forecast: 'forecast',
    mobile: { normal: 'Normal', compact: 'Compact' }
  },
  dashboardV2: {
    viewType: 'View Type',
    perPatient: 'per patient',
    lineTitle: 'Revenue and Appointments Evolution',
    lineSubtitle: 'Detailed analysis of the last 6 months',
    nextBirthdays: 'Upcoming Birthdays',
    nextBirthdaysSubtitle: 'List of upcoming birthdays',
    emptyTitle: 'Nothing here!',
    emptyDesc: 'No birthdays in this period',
    financeBalance: 'Financial Balance',
    financeBalanceSubtitle: 'Annual financial balance summary',
    currentBalance: 'Current Balance',
    income: 'Income',
    expenses: 'Expenses',
    balance: 'Balance',
    cashflowTitle: 'Cash flow',
    cashflowSubtitle: 'Annual cash flow summary',
    donutTitle: 'Most Performed Procedures',
    donutSubtitle: 'Detailed analysis by procedure type',
    lastAppointments: 'Last appointments',
    lastAppointmentsSubtitle: 'Track status and values of each appointment',
    unknown: 'Unknown',
    viewFull: 'Full View',
    viewCompact: 'Compact View'
  },
  agenda: {
    title: 'Schedule', subtitle: 'Manage appointments and available times', newAppointment: '+ New Appointment',
    calendar: 'Calendar', dayOccupancy: 'Day occupancy', status: 'Status', viewDay: 'Day View', viewWeek: 'Week View', viewList: 'Appointments List',
    summary: 'Summary', professional: 'Professional', searchProfessionals: 'Search professionals...', category: 'Category', procedure: 'Procedure',
    searchProcedures: 'Search procedures...', period: 'Period', thisWeek: 'This Week', thisMonth: 'This Month', todayPill: 'today',
    statusPending: 'Pending', statusConfirmed: 'Confirmed', statusRescheduled: 'Rescheduled', statusDone: 'Done', statusCanceled: 'Canceled', statusNoShow: 'No-Show'
  },
  recentAppointmentsCount: '{count} appointments',
  finance: {
    title: 'Financial Metrics', subtitle: 'Track your clinic financial performance',
    cards: {
      totalRevenue: 'Total Revenue', recurringRevenue: 'Recurring Revenue', averageTicket: 'Average Ticket',
      growth: 'Growth', newRevenue: 'New Revenue', conversion: 'Conversion', pendingValue: 'Pending Value', profitMargin: 'Profit Margin'
    },
    areaTitle: 'Recurring vs New Revenue', areaSubtitle: 'Monthly evolution by type',
    donutTitle: 'Payment Methods', donutSubtitle: 'Distribution by payment method',
    barTitle: 'Revenue by Procedure', barSubtitle: 'Revenue and sessions by type',
    recentTransactions: 'Recent Transactions', recentSubtitle: 'Latest movements', seeAll: 'See All', patient: 'Patient',
    series: { recurring: 'Recurring', new: 'New', revenue: 'Revenue', sessions: 'Sessions' },
    paymentMethods: { credit_card: 'Credit Card', pix: 'Pix' }
  },
  experience: {
    title: 'Patient Experience',
    subtitle: 'Satisfaction and patient relationship metrics',
    actions: { feedback: 'Feedback', npsSurvey: 'NPS Survey' },
    cards: {
      npsScore: 'NPS Score',
      returnRate: 'Return Rate',
      averageRating: 'Average Rating',
      recommendations: 'Recommendations',
      newPatients: 'New Patients',
      responseTime: 'Response Time',
      complaints: 'Complaints',
      loyalty: 'Loyalty'
    },
    deltaSuffix: 'points',
    metricsUnavailable: 'metric unavailable',
    lineTitle: 'NPS Evolution',
    lineSubtitle: 'Monthly satisfaction NPS score',
    donutTitle: 'Patients Origin',
    donutSubtitle: 'How patients find us',
    categorySatisfaction: {
      title: 'Satisfaction by Category',
      subtitle: 'Satisfaction distribution by category',
      emptyText: 'Structure available, awaiting feedback categorization',
      linkNote: 'Satisfaction categories do not have structured data yet. See studies at: {path}.'
    },
    recentFeedbacks: { title: 'Recent Feedbacks', subtitle: 'Latest satisfaction feedbacks' },
    seeAll: 'See All',
    item: { patient: 'Patient' },
    badge: { procedure: 'Procedure' },
    feedback: {
      sampleExcellentResults: 'Excellent experience, noticeable results.'
    }
  },
  reports: {
    title: 'Reports', subtitle: 'Detailed analysis and insights of your business',
    cards: {
      totalRevenue: 'Total Revenue', appointments: 'Appointments', newPatients: 'New Patients', averageTicket: 'Average Ticket'
    },
    areaTitle: 'Revenue Evolution', areaSubtitle: 'Monthly revenue',
    donutTitle: 'Procedures Distribution (Quantity)', donutSubtitle: 'Participation by type',
    topProcedures: 'Top Procedures', topProceduresSubtitle: 'Most performed procedures',
    barTitle: 'Monthly Performance', barSubtitle: 'Quantity per month', exportPdf: 'Export PDF',
    procedures: {
      modeladora360: 'Modeladora 360',
      limpezaPele: 'Skin Cleaning',
      massagemRelaxante: 'Relaxing Massage',
      drenagemLinfatica: 'Lymphatic Drainage',
      consultaPreventiva: 'Preventive Consultation'
    },
    series: { revenue: 'Revenue', sessions: 'Sessions', recurring: 'Recurring', new: 'New' },
    paymentMethods: { credit_card: 'Credit Card', pix: 'Pix' },
    topBadge: 'Top',
    performedCount: '{count} procedures performed'
  },
  charts: {
    waterfall: { contributions: 'Contributions' },
    histogram: { distribution: 'Distribution' },
    candlestick: { price: 'Price' },
    timeline: { events: 'Events' },
    common: { series: 'Series {idx}' }
  },
  orders: {
    title: 'Orders', listTitle: 'Orders List', listSubtitle: 'Initial structure for filters and table.'
  },
  procedures: {
    modeladora360: 'Modeladora 360', limpezaPele: 'Skin Cleaning', massagemRelaxante: 'Relaxing Massage',
    drenagemLinfatica: 'Lymphatic Drainage', consultaPreventiva: 'Preventive Consultation', consultaPreventivaPele: 'Preventive Skin Consultation', botox: 'Botox'
  },
  services: {
    title: 'Services',
    subtitle: 'Manage available services',
    newService: 'New Service',
    createTitle: 'New Service',
    createSubtitle: 'Create new service',
    editTitle: 'Edit Service',
    editSubtitle: 'Update service data',
    status: 'Status',
    searchPlaceholder: 'Search services by name, code or description...',
    fields: {
      name: 'Name',
      description: 'Description',
      duration: 'Duration (min)',
      price: 'Price',
      pricePromotional: 'Promotional Price',
      active: 'Active',
      packageOnly: 'Package only',
      status: 'Status',
      category: 'Category',
      image: 'Image',
      minSessions: 'Minimum Sessions',
      maxSessions: 'Expected Sessions',
      preSessionRecommendations: 'Pre-Session Recommendations',
      postSessionRecommendations: 'Post-Session Recommendations',
      professionals: 'Which professionals provide this service?'
    },
    registeredNewProcedure: 'Registered New Procedure "<b>{name}</b>"',
    newProcedure: 'New Procedure',
    tooltips: {
      procedureValue: 'Procedure value',
      procedureDuration: 'Procedure Duration',
      recommendedSessions: 'Recommended/Expected Session Quantities for Treatment',
      additionalForPackages: 'Additional procedure for treatment packages'
    },
    sessions: {
      upTo: 'Up to about {count} sessions',
      atLeast: 'At least {count} sessions',
      range: '{min} to {max} sessions',
      multiple: '{count} sessions',
      single: '{count} session'
    },
    placeholders: { name: 'Consultation' },
    categoryPlaceholder: 'Category',
    selectService: 'Select a service',
    created: 'Service created successfully', updated: 'Service updated successfully', saveFailed: 'Failed to save',
    filters: {
      status: 'Status',
      profile: 'Profile',
      searchProfiles: 'Search profiles',
      admin: 'Admin',
      operator: 'Operator',
      reception: 'Reception',
      createdAt: 'Created at',
      createdPeriod: 'Creation period',
      accessTime: 'Access time',
      accessTimeRange: 'Access time range'
    },
    empty: {
      title: 'No users found',
      description: 'Invite your team by creating the first user.'
    },
    emptyState: {
      title: 'No procedures registered',
      description: 'Start organizing your services',
      actionButton: 'Register first procedure'
    }
  },
  sales: {
    title: 'Sales',
    subtitle: 'Manage completed sales and transactions',
    searchPlaceholder: 'Search sales by status or notes...',
    createTitle: 'New Sale',
    createSubtitle: 'Create a new sale',
    editTitle: 'Edit Sale',
    editSubtitle: 'Update sale data',
    fields: { total: 'Total Amount', discount: 'Discount', final: 'Final Amount', status: 'Status', notes: 'Notes', date: 'Date', amount: 'Amount', paymentMethod: 'Payment Method', quantity: 'Quantity' },
    registerPayment: 'Register payment',
    created: 'Sale created successfully',
    updated: 'Sale updated successfully',
    saveFailed: 'Failed to save',
    summaryTitle: 'Summary',
    itemsTotal: 'Items Total',
    discount: 'Discount',
    finalTotal: 'Final Total',
    paymentsTotal: 'Payments Total',
    balance: 'Balance'
  },
  transactions: {
    title: 'Transactions',
    subtitle: 'Manage sale payments and receipts',
    searchPlaceholder: 'Search transactions by method or status...'
  },
  servicePackages: {
    title: 'Service Packages',
    subtitle: 'Manage service packages and procedures',
    titlePage: 'Service Package Management',
    subtitlePage: 'Manage service packages and procedures',

    stats: {
      totalPackages: 'Total Packages',
      topPackages: 'Top Packages',
      topScheduled: 'Most Scheduled',
      topForgotten: 'Most Forgotten',
      deltaSuffix: 'inactive users'
    },

    newPackage: 'New Package',
    searchPlaceholder: 'Search packages by name or description...',
    createTitle: 'Create Package',
    createSubtitle: 'Create a new service package',
    creatingNewPackage: 'Creating a new service package',
    creatingNewService: 'Creating a new procedure',
    editTitle: 'Edit Package',
    editSubtitle: 'Update service package',
    editPackage: 'Edit Package',
    editingPackage: 'Editing a service package',
    status: 'Status',
    itemsLabel: 'Items',
    addService: 'Add',
    addNewService: 'Register new procedure',
    noDescription: 'No description provided.',
    fields: {
      name: 'Name',
      description: 'Description',
      totalPrice: 'Total Price',
      discount: 'Discount',
      status: 'Status',
      service: 'Procedure'
    },
    items: {
      title: 'Package Items',
      empty: 'No items added to package',
      addPrompt: 'Add a procedure to package:',
      addButton: 'Add Item',
      itemTotal: 'Item total',
      item: 'item',
      items: 'items',
      unknownService: 'Unknown procedure',
      fields: {
        service: 'Procedure',
        price: 'Price',
        sessions: 'Sessions Included',
        subtotal: 'Subtotal'
      }
    },
    registeredNewPackage: 'Registered New Package "<b>{name}</b>"',
    tooltips: {
      packageValue: 'Package value',
      discountAmount: 'Discount amount',
      itemsCount: 'Number of items in package'
    },
    filters: {
      status: 'Status',
      createdAt: 'Created at',
      createdPeriod: 'Creation period'
    },
    emptyState: {
      title: 'No packages registered',
      description: 'Start organizing your service packages by registering the first package. Manage values, discounts and items in one place.',
      actionButton: 'Register first package'
    },
    placeholders: { name: 'Promo Package' },
    created: 'Package created successfully',
    updated: 'Package updated successfully',
    saveFailed: 'Failed to save'
  },
  settings: {
    title: 'Settings', subtitle: 'Manage your business settings', saveChanges: 'Save Changes',
    domain: 'Company Domain',
    tabs: { general: 'General', company: 'Company', notifications: 'Notifications', proceduresCategory: 'Procedure Category', apiKeys: 'API Keys', anamnesis: 'Anamnesis' },
    proceduresCategory: {
      create_button: '+ Create new',
      create_title: 'New Category',
      create_subtitle: 'Create a new procedure category',
      edit_title: 'Edit Category',
      edit_subtitle: 'Update category information'
    },
    loginScreenPreview: 'Login Screen Preview',
    brandIdentity: 'Business Identity', corporateName: 'Corporate Name', brandColors: 'Brand Colors', brandImages: 'Brand Images',
    image: { logo: 'Logo', loginBackground: 'Login Screen Background' },
    color: {
      brand: 'Brand Color', primary: 'Primary Color', secondary: 'Secondary Color', highlight: 'Highlight Color', textGeneral: 'General Text Color', textSoft: 'Soft Text Color', brandGradient: 'Brand Gradient',
      bgLogin: 'Login Background Gradient',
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
      }
    },
    clinicInfo: 'Business Information', unitName: 'Unit Name', contactEmail: 'Contact Email', phone: 'Phone', timezone: 'Timezone', address: 'Full Address',
    timezones: { sao_paulo_utc3: 'São Paulo (UTC-3)' },
    openingHours: 'Opening Hours', repeatHours: 'Repeat hours',
    replicateSchedule: 'Replicate to all days',
    scheduleReplicated: 'Schedule replicated to all days',
    days: { segunda: 'monday', terça: 'tuesday', quarta: 'wednesday', quinta: 'thursday', sexta: 'friday', sabado: 'saturday', domingo: 'sunday' },
    open: 'Open', close: 'Close', closed: 'Closed',
    notificationPrefs: 'Notification Preferences',
    alertEmail: 'Email Alerts', alertEmailDesc: 'Receive important notifications by email',
    alertMessage: 'Message Alerts', alertMessageDesc: 'Receive urgent notifications by WhatsApp',
    alertReminders: 'Appointment Reminders', alertRemindersDesc: 'Send automatic reminders to patients',
    alertMarketing: 'Marketing Emails', alertMarketingDesc: 'Receive tips and news about aesthetics',
    anamnesis: {
      title: 'Anamnesis',
      subtitle: 'Manage anamnesis questions for your patients',
      tabs: {
        active: 'Active',
        global: 'Global',
        business: 'Business',
        unit: 'Unit'
      },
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
      optional: 'Optional',
      options: 'options',
      types: {
        text: 'Text',
        longText: 'Long Text',
        yesNo: 'Yes/No',
        singleSelect: 'Single Select',
        multipleSelect: 'Multiple Select'
      },
      activateForBusiness: 'Activate for Business',
      activateForUnit: 'Activate for Unit'
    }
  },
  theme: {
    buttons: {
      standardAppearance: 'Standard button appearance by function', standardSubtitle: 'Default styles for buttons with specific functions',
      primary: 'Primary', secondary: 'Secondary', confirm: 'Confirm', info: 'Info', warning: 'Warning',
      specialTitle: 'Buttons with special functionalities', specialSubtitle: 'Buttons that allow selections and various options',
      singleSelect: 'Single Select', multiSelect: 'Multi Select'
    },
    types: { consultation: 'Consultation', procedure: 'Procedure' },
    categories: { promotions: 'Promotions', news: 'News', aesthetic: 'Aesthetic', surgery: 'Surgery', derm: 'Dermatological' },
    gradient: {
      background: 'Gradient Background:', addPointTitle: 'Add new point?', addPointContent: 'Do you want to add a point at {percent}%?',
      add: 'Add', deletePointTitle: 'Delete point?', deletePointContent: 'Do you want to delete the point at {percent}%?',
      customizeFromBase: 'Customize from base color', baseColor: 'Base Color:', darken: 'Darken:', lighten: 'Lighten:', saturate: 'Saturate:', desaturate: 'Desaturate:'
    },
    appearance: { light: 'Light', dark: 'Dark', highContrast: 'High Contrast', christmas: 'Christmas', newYear: 'New Year' }
  },
  themeBuilder: {
    tabs: { full: 'Full theme', filtered: 'By palette and appearance' }, title: 'Theme Builder', themeLabel: 'Theme',
    paletteLabel: 'Color Palette:', appearanceLabel: 'Appearance', bg1: 'Background 1', bg2: 'Background 2', bg3: 'Background 3',
    copyJson: 'Copy JSON', copied: 'Copied!', globalAppearance: 'Global Appearance',
    allPalettes: 'All',
    applyAdjustments: 'Apply Adjustments',
    appearances: { solid: 'Solid', outline: 'Outline', soft: 'Soft', ghost: 'Ghost', light: 'Light', dark: 'Dark', highContrast: 'High Contrast', christmas: 'Christmas', newYear: 'New Year' },
    componentExamples: {
      subtitle: 'Theme components visualization tests',
      cardTitle: 'Card Title',
      cardSubtitle: 'Card Subtitle',
      cardContent: 'Card Content',
      cardOtherContent: 'Other Card Content'
    },
    main: {
      name: 'Theme Name:', description: 'Theme Description', status: 'Theme Status:', active: 'Active', inactive: 'Inactive',
      primary: 'Primary Color:', secondary: 'Secondary Color:', bright: 'Bright Color:', background: 'Background Color:',
      reset: 'Reset'
    }
    ,
    colorFields: {
      background: 'Background:', text: 'Text:', border: 'Border:', shadow: 'Shadow:', title: 'Title:', subtitle: 'Subtitle:', icon: 'Main Icon:', emphasis: 'Emphasis:'
    }
  },
  metrics: {
    title: 'Operational Metrics', subtitle: 'Track operational performance of your business',
    cards: {
      totalAppointments: 'Total Appointments', confirmationRate: 'Confirmation Rate', noShowRate: 'No-Show Rate',
      reschedules: 'Reschedules', cancellations: 'Cancellations', newPatients: 'New Patients', occupancyRate: 'Occupancy Rate', avgTimePerConsult: 'Average Time/Consult'
    },
    deltaSuffix: 'p.p. vs previous week', areaTitle: 'Weekly Evolution', areaSubtitle: 'Weekly appointments tracking',
    barTitle: 'Distribution by Time', barSubtitle: 'Appointments by time of day', recentAppointments: 'Recent Appointments',
    series: {
      appointments: 'Appointments',
      confirmed: 'Confirmed',
      noShow: 'No-Show',
      cancelled: 'Cancellations',
      rescheduled: 'Reschedules'
    }
  },
  stat: { vsPrevMonth: 'vs previous month', noChange: 'No change', improved: 'Improved over previous period', worsened: 'Worsened over previous period' },
  pagination: { page: 'Page', of: 'of', itemsPerPage: 'Items per page:', prev: 'Previous', next: 'Next' },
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
        update: 'Update',
        primary: 'Primary',
        secondary: 'Secondary',
        confirm: 'Confirm',
        info: 'Info',
        warning: 'Warning'
      }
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
          xsIcon: { label: 'Modal XS (icon)', title: 'Modal XS', subtitle: 'With icon' },
          sm: { label: 'Modal SM', title: 'Modal SM' },
          mdSubActions: { label: 'Modal MD (sub+actions)', title: 'MD Complete', subtitle: 'With subtitle' },
          lgMaskOff: { label: 'Modal LG mask off', title: 'LG' },
          xlClosableOff: { label: 'Modal XL closable off', title: 'XL' },
          fullLong: { label: 'Modal FULL', title: 'Full Screen' },
          mdFooterCustom: { label: 'Modal MD footer custom', title: 'Footer custom' },
          mdNoFooter: { label: 'Modal MD no footer', title: 'No footer' },
          drawerRightSm: { label: 'Drawer Right SM', title: 'Drawer Right' },
          drawerLeftSm: { label: 'Drawer Left SM', title: 'Drawer Left' },
          drawerTopMd: { label: 'Drawer Top MD', title: 'Drawer Top' },
          drawerBottomMd: { label: 'Drawer Bottom MD mask off', title: 'Drawer Bottom' },
          drawerRightLg: { label: 'Drawer Right LG (actions)', title: 'Drawer Actions' },
          mdSubtitleOnly: { label: 'Modal MD (sub)', title: 'MD Sub', subtitle: 'Subtitle only' },
          smNoIcon: { label: 'Modal SM (no icon)', title: 'SM No Icon' }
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
      }
    },
    notifications: {
      titleHeader: 'Notifications',
      subtitleHeader: 'Examples and presets',
      playgroundTitle: 'Notifications Playground',
      playgroundSubtitle: 'Configure and open',
      types: 'Types',
      typesSubtitle: 'Success, error, warning, info',
      positions: 'Positions',
      positionsSubtitle: 'Screen corners',
      duration: 'Duration',
      durationSubtitle: 'Auto close time',
      auto4s: 'Auto 4s',
      long10s: 'Long 10s',
      long: 'Long',
      noAutoClose: 'No auto close',
      closableStyle: 'Closable & Style',
      closableStyleSubtitle: 'Messages with X and custom style',
      closable: 'Closable',
      styled: 'Styled',
      updateByKey: 'Update by key',
      updateContent: 'Update content of open notification',
      category: 'Category',
      subcategory: 'Subcategory',
      actions: 'Actions',
      open: 'Open',
      open3: 'Open 3',
      update: 'Update',
      multiple: 'Multiple',
      batch: 'Batch',
      open5: 'Open 5',
      open5Long: 'Open 5 (long)',
      title: 'Title',
      description: 'Description',
      presetSuccess: 'Save success',
      presetError: 'Server error',
      presetInfo: 'Informative tip',
      presetWarning: 'Persistent warning',
      messageOf: 'Message of {type}',
      positionOf: 'Position: {pos}',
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
      warning: 'Attention',
      pendingConfig: 'Pending configurations',
      deleted: 'Deleted',
      deletedDesc: 'Record deleted successfully',
      confirmSave: 'Confirm save?'
    },
    form: {
      validation: 'Validation', validationSubtitle: 'Form, rules and states', name: 'Name', yourName: 'Your name',
      email: 'Email', emailPlaceholder: 'email@example.com', age: 'Age', errorName: 'Enter the name', errorEmail: 'Invalid email', errorAge: 'Invalid age',
      feedbackTitle: 'Form Feedback', feedbackSubtitle: 'help and validateStatus', user: 'User', ok: 'Ok', min3: 'Minimum 3 characters', emailSuggested: 'Suggested email format: name@domain',
      dependenciesTitle: 'Form Dependencies', dependenciesSubtitle: 'Conditional fields and dynamic rules', hasPet: 'Has a pet?', yes: 'Yes', no: 'No', petName: 'Pet name', errorPetName: 'Enter the pet name', petNamePlaceholder: 'e.g., Rex', petAge: 'Pet age', errorPetAge: 'Enter the age',
      advancedTitle: 'Advanced Validation', advancedSubtitle: 'Validate and feedback', password: 'Password', validate: 'Validate', errorUser: 'Enter the user', errorPassMin6: 'Minimum 6 characters', formValid: 'Form valid', fixErrors: 'Fix the errors',
      uploadBeforeTitle: 'Upload Before', uploadBeforeSubtitle: 'Validations before upload', onlyImagesUnder2mb: 'Only images under 2MB', onlyPdf: 'Only PDF', selectFile: 'Select', errorNotImage: 'File is not an image', errorImageTooBig: 'Image bigger than 2MB', errorOnlyPdf: 'Only PDF',
      rateAdvancedTitle: 'Advanced Rate', rateAdvancedSubtitle: 'Tooltips and count', tooltipsCustom: 'Custom tooltips', rateWorst: 'worst', rateBad: 'bad', rateOk: 'ok', rateGood: 'good', rateExcellent: 'excellent', count10: 'Count=10',
      switchAdvancedTitle: 'Advanced Switch', switchAdvancedSubtitle: 'States and loading', loading: 'Loading', disabled: 'Disabled', sizeSmall: 'Size small', withLabels: 'With labels',
      inputTitle: 'Input', inputSubtitle: 'Input, Number, Date/Time and AutoComplete', text: 'Text', textPlaceholder: 'Type', textarea: 'Textarea', describePlaceholder: 'Describe', number: 'Number', date: 'Date', datetime: 'Date/Time', time: 'Time', autocomplete: 'AutoComplete',
      draggerClickOrDrag: 'Click or drag file to this area',
      draggerHint: 'Support for single or bulk upload',
      preview: 'Preview',
      confirmDeleteTitle: 'Are you sure?',
      confirmDeleteMessage: 'Do you want to remove this image permanently?',
      autocompleteSubtitle: 'Assisted search', basic: 'Basic', manyOptions: 'With many options', noOptionsFree: 'No options (free)', typeFreely: 'Type freely', placeholderCustom: 'Custom placeholder', searchTechnologies: 'Search technologies',
      toggleTitle: 'Toggle', toggleSubtitle: 'Checkbox and Switch', checkboxBasic: 'Basic checkbox', acceptTerms: 'Accept terms', checkboxDisabled: 'Disabled checkbox', option: 'Option', switchBasic: 'Basic switch', switchWithLabels: 'Switch with labels', on: 'On', off: 'Off', switchSmall: 'Small switch',
      choiceTitle: 'Choice', choiceSubtitle: 'Radio and Checkbox Group', radioHorizontal: 'Horizontal radio', radioVertical: 'Vertical radio', radioButtons: 'Radio with buttons', checkboxGroup: 'Checkbox Group', checkboxGroupVertical: 'Checkbox Group (vertical)', optionA: 'Option A', optionB: 'Option B', optionC: 'Option C',
      scaleTitle: 'Scale', scaleSubtitle: 'Rate and Slider', rateBasic: 'Basic rate', rateAllowHalf: 'Rate allow half', sliderBasic: 'Basic slider', sliderRange: 'Slider range', sliderWithMarks: 'Slider with marks',
      uploadTitle: 'Upload', uploadSubtitle: 'Upload variations', uploadSimple: 'Simple upload (button)', uploadMultiple: 'Multiple upload', uploadPictureCard: 'Upload picture-card', uploadWithAccept: 'Upload with accept', uploadWithMaxCount: 'Upload with maxCount',
      selectMaxTag: {
        title: 'Select maxTag', subtitle: 'Tag limits', count2: 'maxTagCount=2', textLength4: 'maxTagTextLength=4', placeholder: 'maxTagPlaceholder', more: '+ more'
      },
      selectResponsive: {
        title: 'Responsive Select', subtitle: 'Width controlled by container', container: 'Responsive container', fullWidth: 'Full width'
      },
      selectVirtual: {
        title: 'Select width & virtual', subtitle: 'dropdownMatchSelectWidth and virtual', noMatchWidth: 'dropdownMatchSelectWidth=false', noVirtual: 'virtual=false', item: 'Item'
      },
      selectTag: {
        title: 'Select tag render', subtitle: 'Tag customization', multipleRender: 'Multiple render', removable: 'Removable tags'
      },
      selectLabelInValue: {
        title: 'Select labelInValue', subtitle: 'Values with coupled label', single: 'Single with labelInValue', multiple: 'Multiple with labelInValue', searchLabel: 'Search by label', searchValue: 'Search by value', allowClear: 'With allowClear'
      },
      select: {
        title: 'Select', subtitle: 'Select, TreeSelect and Cascader', simple: 'Simple Select', multiple: 'Multiple Select', tags: 'Tags Select', tree: 'TreeSelect', cascader: 'Cascader', placeholder: 'Choose', multiPlaceholder: 'Multi', tagsPlaceholder: 'Tags', treePlaceholder: 'Tree', cascaderPlaceholder: 'Cascade'
      },
      selectDropdown: {
        title: 'Select dropdownRender', subtitle: 'Custom Dropdown', extraAction: 'Dropdown with extra action', newItemPlaceholder: 'New item', add: 'Add', infoContent: 'Dropdown with info content', selectItem: 'Select an item', endMenu: 'End of menu'
      },
      selectAdvanced: {
        title: 'Advanced Select', subtitle: 'Remote filters and states', remoteFilter: 'Remote filter', loading: 'Loading', none: 'No result', errorState: 'Error state', fieldWithError: 'Field with error', warningState: 'Warning state', fieldWithWarning: 'Field with warning', inputWithAddons: 'Input with addons', site: 'Site', inputWithPrefixSuffix: 'Input with prefix/suffix', value: 'Value'
      },
      datesTitle: 'Dates', datesSubtitle: 'Date, Time and Range Input', dateDay: 'Date (Day)', range: 'Range', week: 'Week', month: 'Month', quarter: 'Quarter', year: 'Year',
      dateAdvancedTitle: 'Advanced Dates', dateAdvancedSubtitle: 'Dates with rules and presets', dateDisabledWeekends: 'Date (Weekends disabled)', datetimeDisabledTime: 'Date and Time (Disabled times)', rangeQuickPresets: 'Range with Presets', yearDisabledPast: 'Year (Past disabled)', last30Days: 'Last 30 days',
      timeTitle: 'Time', timeSubtitle: 'Time Input', timeBasic: 'Basic time', withSeconds: 'With seconds', twelveHours: '12 Hours', minuteStep: 'Minute step',
      uploadDraggerTitle: 'Upload Dragger', uploadDraggerSubtitle: 'Drag and drop area', draggerSimple: 'Simple Dragger', draggerMultiple: 'Multiple Dragger', draggerWithAccept: 'Dragger with accept', draggerWithMaxCount: 'Dragger with maxCount', draggerWithPictureList: 'Dragger with picture list',
      uploadPreviewTitle: 'Upload Preview', uploadPreviewSubtitle: 'Image preview', pictureListWithPreview: 'Picture list with preview', pictureCardWithPreview: 'Picture card with preview', uploadPreview: 'Preview',
      formLayout: {
        title: 'Form Layouts', subtitle: 'Horizontal and inline', horizontal: 'Horizontal', inline: 'Inline', search: 'Search', filter: 'Filter', active: 'Active', inactive: 'Inactive'
      },
      transfer: {
        title: 'Transfer', subtitle: 'Move items between lists', disabledItems: 'Transfer with disabled items', noSearch: 'Transfer without search', manyItems: 'Transfer with many items', customTitles: 'Transfer custom titles', source: 'Source', target: 'Target', available: 'Available', selected: 'Selected'
      },
      cascader: {
        title: 'Cascader', subtitle: 'Cascade selection', basic: 'Basic', withSearch: 'With search', disabled: 'Disabled', clear: 'Clear', expandOnHover: 'Expand on hover', advancedTitle: 'Advanced Cascader', advancedSubtitle: 'Advanced selection', changeOnSelect: 'Change on select', showSearchFilter: 'Show search filter', displayRenderCustom: 'Display render custom'
      },
      treeSelect: {
        title: 'TreeSelect', subtitle: 'Tree selection', basic: 'Basic', multiple: 'Multiple', checkable: 'Checkable', search: 'Search', labelInValue: 'Label In Value', advancedTitle: 'Advanced TreeSelect', advancedSubtitle: 'Advanced tree', showLine: 'Show line', treeDefaultExpandAll: 'Expand all by default', treeNodeFilterTitle: 'Filter by title', dropdownStyleCustom: 'Custom dropdown style'
      },
      sliderAdvanced: {
        title: 'Advanced Slider', subtitle: 'Slider variations', vertical: 'Vertical', reverse: 'Reverse'
      },
      formPlayground: {
        title: 'Fields Playground', subtitle: 'Adjust props and visualize', input: 'Input', select: 'Select', toggle: 'Toggle', upload: 'Upload', placeholder: 'Placeholder', min: 'Min', max: 'Max', step: 'Step', preview: 'Preview', choose: 'Choose', accept: 'Accept', adjustProps: 'Adjust props'
      },
      formTab: {
        title: 'Form', subtitle: 'Global fields collection'
      }
    },
    collapse: {
      title: 'Collapse Playground', subtitle: 'Configure and preview', accordion: 'accordion', bordered: 'bordered',
      panelsPlaceholder: 'panels', expandIcon: 'expandIcon custom', active: 'Active', openAll: 'Open all', closeAll: 'Close all', open23: 'Open 2 and 3', panel: 'Panel', content: 'Content'
    },
    cardsTab: { title: 'Cards & Statistics', subtitle: 'Variations and types of reusable statistics cards' },
    cards: {
      headerGridSubtitle: 'All appearance combinations between body and header',
      example: 'Example', content: 'Content', paletteCombos: 'Combinations over color palette',
      paletteTitle: 'Appearance {appearance}', paletteSubtitle: 'More intense appearance with visual highlight', monthSales: 'Monthly sales'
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
      title: 'Icons', subtitle: 'Variations and types of reusable system icons', search: 'Search icon...', copied: 'Copied: {name}'
    }
  },
  appearance: {
    light: 'Light',
    dark: 'Dark',
    colors: {
      red: 'Red', orange: 'Orange', amber: 'Amber', yellow: 'Yellow', lime: 'Lime', green: 'Green', emerald: 'Emerald', teal: 'Teal', cyan: 'Cyan', sky: 'Sky', blue: 'Blue', indigo: 'Indigo', violet: 'Violet', purple: 'Purple', fuchsia: 'Fuchsia', pink: 'Pink', rose: 'Rose', slate: 'Slate', gray: 'Gray', zinc: 'Zinc', neutral: 'Neutral', stone: 'Stone'
    }
  },
  Commons: {
    button: {
      aplicar: 'Apply',
      editar: 'Edit',
      ver: 'View',
      salvar: 'Save',
      restaurar_padroes: 'Restore Defaults',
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
      plano_ativo: 'Active Plan:'
    },
    heading: {
      resultado_final: 'Final Result'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Search results'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'No Pre/Post Session Recommendations',
              sem_recomendacoes_pre_sessao: 'No Pre-Session Recommendations',
              sem_recomendacoes_pos_sessao: 'No Post-Session Recommendations'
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
          periodo_de_teste: 'Trial Period'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'Login Background'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: 'Are you sure you want to delete the period {start} - {end}?'
        }
      }
    }
  }
}
