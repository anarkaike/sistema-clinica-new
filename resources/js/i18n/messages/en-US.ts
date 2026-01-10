import { MessageSchema } from '../index';

const enUS: MessageSchema = {
  Components: {
    CardAppearanceMatrix: {
      text: {
        conteudo_de_exemplo: 'Sample content'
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
      roleName: 'Administrator',
      slug: 'admin',
      description: 'Role description'
    },
    searchPlaceholder: 'Search roles...',
    newRole: 'New role',
    created: 'Role created successfully',
    updated: 'Role updated successfully',
    saveFailed: 'Failed to save role',
    invalidData: 'Invalid data',
    title: 'Roles',
    subtitle: 'Manage roles and permissions',
    createTitle: 'Create Role',
    createSubtitle: 'Register a new role',
    editTitle: 'Edit Role',
    editSubtitle: 'Update role',
    roleName: 'Role Name',
    description: 'Description'
  },
  sales: {
    fields: {
      status: 'Status',
      date: 'Date',
      amount: 'Amount',
      paymentMethod: 'Payment method',
      quantity: 'Quantity',
      final: 'Final amount',
      total: 'Total',
      discount: 'Discount',
      notes: 'Notes',
      price: 'Price',
      professionals: 'Professionals',
      preSaleRecommendations: 'Pre-sale recommendations',
      postSaleRecommendations: 'Post-sale recommendations'
    },
    searchPlaceholder: 'Search sales by status or notes...',
    registerPayment: 'Register payment',
    created: 'Sale created successfully',
    updated: 'Sale updated successfully',
    saveFailed: 'Failed to save sale',
    summaryTitle: 'Summary',
    itemsTotal: 'Items total',
    discount: 'Discount',
    finalTotal: 'Final total',
    paymentsTotal: 'Payments total',
    balance: 'Balance',
    title: 'Sales',
    subtitle: 'Manage sales and receipts',
    createTitle: 'Register Sale',
    createSubtitle: 'Create a new sale',
    editTitle: 'Edit Sale',
    editSubtitle: 'Update sale details',
    titlePage: 'Sales',
    subtitlePage: 'Manage sales and receipts',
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
      name: 'Procedure',
      title: 'Procedures',
      subtitle: 'Procedures',
      titlePage: 'Procedures',
      subtitlePage: 'Procedures'
    },
    user: {
      password: {
        placeholder: '••••••',
        label: 'Password'
      },
      passwordChange: {
        placeholder: 'Leave blank to keep unchanged'
      },
      passwordConfirmation: {
        placeholder: '••••••',
        label: 'Repeat password'
      },
      phone: {
        label: 'Phone',
        placeholder: '(00) 00000-0000'
      },
      fullName: {
        label: 'Full Name',
        placeholder: 'User\'s full name'
      },
      cpf: {
        label: 'CPF',
        placeholder: '000.000.000-00'
      },
      birthDate: {
        label: 'Birth Date'
      },
      avatar: {
        label: 'Profile Picture'
      },
      status: {
        label: 'Status'
      },
      roles: {
        createTitle: 'Create Role',
        createSubtitle: 'Register a new role',
        editTitle: 'Edit Role',
        editSubtitle: 'Update role',
        roleName: 'Role Name',
        slug: 'Slug',
        description: 'Description',
        placeholders: {
          roleName: 'Administrator',
          slug: 'admin',
          description: 'Role description'
        }
      },
      role: {
        label: 'Role',
        placeholder: 'Select a role'
      },
      name: {
        label: 'Name',
        placeholder: 'John Doe'
      },
      email: {
        label: 'Email',
        placeholder: 'Work email'
      }
    },
    marketVertical: {
      label: 'Market',
      placeholder: 'Select a market'
    },
    business: {
      name: {
        label: 'Business',
        placeholder: 'Clinic Care LLC'
      }
    }
  },
  auth: {
    resetPassword: 'Reset password',
    registerSuccess: 'Registered successfully!',
    loginFailed: 'Login failed. Check your credentials.',
    username: 'Username',
    password: 'Password',
    unitEmail: 'Unit Email',
    yourName: 'Your Name',
    seuEmail: 'Your Email',
    passwordConfirm: 'Confirm Password',
    yourEmail: 'Your Email',
    login: 'Login',
    registerBusiness: 'Register',
    backToLogin: 'Back to login',
    register: 'Register',
    forgotPassword: 'Forgot your password?',
    sendResetLink: 'Send reset link',
    creatingSession: 'Creating session...',
    resetLinkSent: 'Reset link sent',
    resetLinkError: 'Reset link error'
  },
  app: {
    title: 'ClinicaCare',
    footer: 'ClinicaCare 2023',
    welcome: 'Welcome!'
  },
  menu: {
    dashboard: 'Dashboard',
    dashboardV2: 'Dashboard V2',
    agenda: 'Schedule',
    patients: 'Patients',
    components: 'Components',
    general: 'General',
    metrics: 'Operational Metrics',
    finance: 'Finance',
    reports: 'Reports',
    patientExperience: 'Patient Experience',
    orders: 'Orders',
    docs: 'Documents',
    settings: 'Settings',
    settingsGeneral: 'General',
    settingsPackages: 'Packages',
    settingsProcedures: 'Procedures',
    servicePackages: 'Service Packages',
    settingsServices: 'Services',
    settingsUsers: 'Users',
    settingsApi: 'API Reference',
    apiDocs: 'API Docs',
    themeBuilder: 'Theme Builder',
    sales: 'Sales',
    transactions: 'Transactions',
    roles: 'Roles'
  },
  profile: {
    session: {
      statusLabel: 'Status: {status}',
      business: 'Business',
      neverSynced: 'Never synchronized',
      title: 'Session data',
      subtitleEmpty: 'No tenant selected',
      refresh: 'Refresh context',
      forceRefresh: 'Force synchronization',
      unit: 'Unit',
      permissions: 'Permissions',
      lastSync: 'Last sync: {date}',
      unknownBusiness: 'Unnamed business'
    },
    tooltips: {
      refreshButton: {
        title: 'Refresh context',
        description: 'Sync the current tenant data before reviewing the page.'
      },
      overviewRole: {
        title: 'Access level',
        description: 'Shows the user role and associated permissions.'
      },
      overviewStatus: {
        title: 'Subscription status',
        description: 'Indicates whether the seat is active, pending, or suspended.'
      },
      overviewLastAccess: {
        title: 'Last login',
        description: 'Local date and time of the most recent access.'
      },
      overviewMemberSince: {
        title: 'Member since',
        description: 'When the user joined the account.'
      },
      overviewCurrentPlan: {
        title: 'Current plan',
        description: 'Displays the plan or trial period associated with the business.'
      },
      overviewBusiness: {
        title: 'Default business',
        description: 'Tenant linked to your current session.'
      },
      sessionBusiness: {
        title: 'Business context',
        description: 'Data loaded from the business for this session.'
      },
      sessionUnit: {
        title: 'Unit/branch',
        description: 'Location or unit defining the operational context.'
      },
      sessionPermissions: {
        title: 'Permission scope',
        description: 'Role and status applied to actions within this session.'
      },
      forceRefresh: {
        title: 'Force synchronization',
        description: 'Immediately refreshes context and permissions.'
      },
      changePassword: {
        title: 'Change password',
        description: 'Navigates to security settings to change the password.'
      },
      revokeSessions: {
        title: 'End sessions',
        description: 'Revokes other active sessions and authenticated integrations.'
      },
      localeSelect: {
        title: 'Interface language',
        description: 'Choose how menus, buttons, and notifications are displayed.'
      },
      notifications: {
        security: {
          title: 'Security alerts',
          description: 'Receive warnings about logins, MFA, and password resets.'
        },
        product: {
          title: 'Product updates',
          description: 'Stay informed about releases and key updates.'
        },
        reminders: {
          title: 'Operational reminders',
          description: 'Enable reminders about schedules, patients, and daily tasks.'
        },
        marketing: {
          title: 'Marketing tips',
          description: 'Suggestions for campaigns, acquisition, and revenue growth.'
        }
      }
    },
    title: 'Profile',
    overview: {
      currentBusiness: 'Business',
      roleFallback: 'Collaborator',
      title: 'Account overview',
      lastAccess: 'Last access',
      memberSince: 'Member since',
      currentPlan: 'Current plan',
      trialPlan: 'Trial period'
    },
    preferences: {
      appearance: {
        options: {
          light: 'Light',
          system: 'Follow system',
          dark: 'Dark'
        }
      },
      title: 'Personal preferences',
      subtitle: 'Language, density, and theme',
      appearanceLabel: 'Appearance mode',
      densityLabel: 'Layout density',
      density: {
        compact: 'Compact (tight lists and tables)',
        cozy: 'Comfortable (standard spacing)'
      },
      toggleDensity: 'Toggle density',
      localeLabel: 'Interface language',
      localeHint: 'Applies to the entire product'
    },
    integrations: {
      copyToken: 'Copy token',
      title: 'Integrations and tokens',
      subtitle: 'Manage personal tokens and keys',
      graphqlDesc: 'Token for personal use in GraphQL Playground.',
      webhookDesc: 'Signature used to validate webhooks.',
      emptyState: 'Generate a token to integrate automations or external BI.'
    },
    subtitle: 'Adjust your account preferences and security',
    labels: {
      notAvailable: 'Not available'
    },
    security: {
      title: 'Security and access',
      lastPasswordChange: 'Last password change',
      activeSessions: 'Active sessions',
      activeSessionsDescription: 'Web sessions and integrations',
      changePassword: 'Change password',
      revokeSessions: 'Revoke sessions'
    },
    notifications: {
      title: 'Notifications',
      subtitle: 'Control email and push alerts',
      items: {
        security: 'Security alerts',
        securityDesc: 'Login attempts, password, and MFA changes.',
        product: 'Product updates',
        productDesc: 'Roadmap updates and releases.',
        reminders: 'Operational reminders',
        remindersDesc: 'Daily alerts about schedules and patients.',
        marketing: 'Marketing tips',
        marketingDesc: 'Growth and revenue playbooks.'
      }
    }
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
    light: 'Light',
    dark: 'Dark'
  },
  settings: {
    tabs: {
      general: 'General',
      company: 'Company',
      notifications: 'Notifications',
      apiKeys: 'API Keys',
      anamnesis: 'Anamnesis',
      proceduresCategory: 'Procedure Categories'
    },
    title: 'Settings',
    subtitle: 'Manage your business settings',
    saveChanges: 'Save Changes',
    domain: 'Company Domain',
    loginScreenPreview: 'Login Screen Preview',
    brandIdentity: 'Business Identity',
    corporateName: 'Corporate Name',
    brandColors: 'Brand Colors',
    color: {
      brand: 'Brand Color',
      primary: 'Primary Color',
      secondary: 'Secondary Color',
      highlight: 'Highlight Color',
      textGeneral: 'General Text Color',
      textSoft: 'Soft Text Color',
      brandGradient: 'Brand Gradient',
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
    brandImages: 'Brand Images',
    image: {
      logo: 'Logo',
      loginBackground: 'Login Screen Background'
    },
    clinicInfo: 'Business Information',
    unitName: 'Unit Name',
    contactEmail: 'Contact Email',
    phone: 'Phone',
    timezone: 'Timezone',
    timezones: {
      sao_paulo_utc3: 'São Paulo (UTC-3)'
    },
    address: 'Full Address',
    openingHours: 'Opening Hours',
    repeatHours: 'Repeat hours',
    replicateSchedule: 'Replicate to all days',
    scheduleReplicated: 'Schedule replicated to all days',
    days: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday'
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
    },
    time: {
      selectTime: 'Select time',
      rangeLabel: 'Time range'
    },
    date: {
      selectLabel: 'Select date'
    },
    proceduresCategory: {
      create_button: 'Add new',
      create_title: 'New procedure category',
      create_subtitle: 'Organize your procedures by category',
      edit_title: 'Edit procedure category',
      edit_subtitle: 'Update the category information'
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
      today: 'Today',
      yesterday: 'Yesterday',
      last7Days: 'Last 7 days',
      last30Days: 'Last 30 days',
      thisWeek: 'This week',
      lastWeek: 'Last week',
      thisMonth: 'This month',
      lastMonth: 'Last month',
      thisYear: 'This year',
      lastYear: 'Last year',
      customRange: 'Custom range',
      days: 'days',
      day: 'day',
      week: 'week',
      month: 'month',
      year: 'year',
      selectDate: 'Select date',
      startDate: 'Start date',
      endDate: 'End date',
      apply: 'Apply',
      cancel: 'Cancel',
      from: 'From',
      to: 'To',
      range: 'Range',
      custom: 'Custom',
      now: 'Now',
      selectTime: 'Select time',
      timeSelect: 'Select time',
      dateSelect: 'Select date',
      weekNumber: 'Week {0}',
      clear: 'Clear',
      ok: 'OK',
      monthSelect: 'Choose a month',
      yearSelect: 'Choose a year',
      decadeSelect: 'Choose a decade',
      yearFormat: 'YYYY',
      monthFormat: 'MMMM',
      dateFormat: 'D/M/YYYY',
      dayFormat: 'D',
      dateTimeFormat: 'D/M/YYYY HH:mm:ss',
      monthBeforeYear: true,
      previousMonth: 'Previous month (PageUp)',
      nextMonth: 'Next month (PageDown)',
      previousYear: 'Previous year (Control + left)',
      nextYear: 'Next year (Control + right)',
      previousDecade: 'Previous decade',
      nextDecade: 'Next decade',
      previousCentury: 'Previous century',
      nextCentury: 'Next century',
      shortWeekDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      shortMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      placeholder: 'Select date',
      rangePlaceholder: ['Start date', 'End date'],
      todayButton: 'Today',
      nowButton: 'Now',
      okButton: 'OK',
      timePicker: {
        placeholder: 'Select time',
        rangePlaceholder: ['Start time', 'End time'],
        now: 'Now',
        ok: 'OK',
        timeSelect: 'Select time',
        timeFormat: 'HH:mm',
        hour: 'Hour',
        minute: 'Minute',
        second: 'Second',
        am: 'AM',
        pm: 'PM'
      }
    },
    thisWeek: 'This Week',
    today: 'Today',
    yesterday: 'Yesterday',
    beforeYesterday: 'Day before yesterday',
    dayBeforeYesterday: 'Day before yesterday',
    oneDay: '1 day',
    last3Days: 'Last 3 days',
    threeDays: '3 days',
    last5Days: 'Last 5 days',
    fiveDays: '5 days',
    last7Days: 'Last 7 days',
    sevenDays: '7 days',
    lastWeek: 'Last Week',
    twoWeeksAgo: 'Two weeks ago',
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
    twoMonthsAgo: 'Two months ago',
    firstLast: '1st to last day',
    thisYear: 'This Year',
    janDec: 'Jan to Dec',
    select: 'Select period',
    startDate: 'Start date',
    endDate: 'End date'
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
    name: 'Name',
    alpha: 'Alpha',
    beta: 'Beta',
    gamma: 'Gamma',
    delta: 'Delta',
    procedures: {
      botox: 'Botox',
      preenchimento: 'Filler',
      lipo: 'Lipo',
      modeladora360: 'Modeladora 360',
      limpeza: 'Reinigung',
    },
    footerStats: {
      appointmentTotal: '{count} appointments',
      confirmedTotal: '{count} confirmed',
      noShowTotal: '{count} no-shows',
      canceledTotal: '{count} cancelled'
    },
    created_successfully: 'Created successfully',
    updated_successfully: 'Updated successfully',
    deleted_successfully: 'Deleted successfully',
    error_occurred: 'An error occurred',
    select: 'Select',
    weekdaysFull: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday'
    },
    error: 'Error',
    yes: 'Yes',
    no: 'No',
    copy: 'Copy',
    prev: 'Previous',
    page: 'Page',
    of: 'of',
    next: 'Next',
    filter: 'Filter',
    collapse: 'Collapse',
    expand: 'Expand',
    upload: 'Upload',
    none: 'None',
    by: 'By',
    saveChanges: 'Save changes'
  },
  navigation: {
    required: 'Required field',
    required_fields: 'Fill the required fields',
    invalid: 'Invalid value',
    requiredField: '{field} is required',
    invalidType: 'Invalid type',
    invalidString: 'Invalid text',
    invalidNumber: 'Invalid number',
    email: 'Invalid email',
    url: 'Invalid URL',
    minChars: 'Minimum of {count} characters',
    maxChars: 'Maximum of {count} characters',
    minItems: 'Select at least {count} items',
    maxItems: 'Select at most {count} items',
    tooSmall: 'Value is too small',
    tooBig: 'Value is too large'
  },
  dashboard: {
    mobile: {
      normal: 'Normal',
      compact: 'Compact'
    },
    cards: {
      averageTicket: 'Average Ticket',
      confirmed: 'Confirmed',
      pending: 'Pending',
      cancelled: 'Cancelled',
      rescheduled: 'Rescheduled',
      monthlyRevenue: 'Monthly revenue',
      appointments: 'Appointments',
      nps: 'NPS',
      noShow: 'No-show',
      conversionRate: 'Conversion rate',
      newPatients: 'New patients'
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
    upTo: 'Up to',
    forecast: 'Forecast',
    points: 'Points',
    barTitle: 'Monthly summary',
    barSubtitle: 'Indicators by month'
  },
  patients: {
    fields: {
      cpf: 'CPF',
      addressNumber: 'Number',
      addressComplement: 'Complement',
      addressState: 'State',
      userId: 'User',
      email: 'Email',
      phone: 'Phone',
      emergencyContactName: 'Emergency Contact Name',
      emergencyContactPhone: 'Emergency Contact Phone',
      origin: 'Origin',
      originLookup: 'Origin (Lookup)',
      addressStreet: 'Street',
      addressNeighborhood: 'Neighborhood',
      addressCity: 'City',
      addressZipCode: 'ZIP Code',
      notesPublic: 'Public Notes',
      notesPrivate: 'Private Notes'
    },
    placeholders: {
      emergencyContactPhone: '(00) 00000-0000',
      addressNumber: '123',
      addressZipCode: '00000-000',
      selectUser: 'Select a user',
      origin: 'Ex: Referral, Website, etc.',
      selectOrigin: 'Select origin',
      emergencyContactName: 'Contact name',
      addressStreet: 'Street, Avenue, etc.',
      addressComplement: 'Apartment, Block, etc.',
      addressNeighborhood: 'Neighborhood name',
      addressCity: 'City name',
      addressState: 'State',
      notesPublic: 'Notes visible to the patient',
      notesPrivate: 'Notes for the team only'
    },
    title: 'Patients',
    editTitle: 'Edit Patient',
    tabs: {
      list: 'Patient List',
      recentProcedures: 'Recent Procedures'
    },
    metrics: {
      totalPatients: 'Total Patients',
      totalSpend: 'Total Spend',
      activePatients: 'Active Patients',
      averageSpend: 'Average Spend'
    },
    subtitle: 'Manage patient records and history',
    createTitle: 'New Patient',
    createSubtitle: 'Register a new patient',
    editSubtitle: 'Update patient data',
    searchPlaceholder: 'Search patients by name, email, phone...',
    filters: {
      origin: 'Origin',
      status: 'Status'
    },
    status: {
      active: 'Active',
      inactive: 'Inactive'
    },
    sections: {
      userData: 'User Data',
      emergencyContact: 'Emergency Contact',
      origin: 'Origin',
      address: 'Address',
      notes: 'Notes'
    },
    messages: {
      userCannotBeChanged: 'The user cannot be changed after creation'
    },
    created: 'Patient created successfully',
    updated: 'Patient updated successfully',
    saveFailed: 'Failed to save patient',
    loadFailed: 'Failed to load patient',
    deleteConfirmTitle: 'Confirm Deletion',
    deleteConfirmMessage: 'Are you sure you want to delete patient "{name}"? This action cannot be undone.',
    deleteFailed: 'Failed to delete patient'
  },
  users: {
    titlePage: 'User Management',
    subtitlePage: 'Manage user accounts and roles',
    newUser: 'New User',
    searchPlaceholder: 'Search users by name, email, phone...',
    filters: {
      status: 'Status',
      profile: 'Role',
      searchProfiles: 'Search roles',
      admin: 'Admin',
      operator: 'Operator',
      reception: 'Reception',
      createdAt: 'Created at',
      createdPeriod: 'Creation period',
      accessTime: 'Access time',
      accessTimeRange: 'Access time range'
    },
    empty: {
      title: 'No users registered',
      description: 'Invite your team by creating the first user.'
    },
    createTitle: 'Create User',
    createSubtitle: 'Create a new user',
    editTitle: 'Edit User',
    editSubtitle: 'Update user data',
    editUser: 'Edit User',
    editingUser: 'Editing a user',
    fields: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      role: 'Role'
    },
    placeholders: {
      name: 'John Doe',
      role: 'admin'
    },
    selectUser: 'Select user',
    created: 'User created successfully',
    updated: 'User updated successfully',
    saveFailed: 'Failed to save user',
    registeredNewUser: 'Registered new user "<b>{name}</b>"',
    tooltips: {
      email: 'User email',
      phone: 'Contact phone',
      refreshButton: {
        title: 'Refresh context',
        description: 'Sync the current tenant data before reviewing the page.'
      },
      overviewRole: {
        title: 'Access level',
        description: 'Shows the user role and associated permissions.'
      },
      overviewStatus: {
        title: 'Subscription status',
        description: 'Indicates whether the seat is active, pending, or suspended.'
      },
      overviewLastAccess: {
        title: 'Last login',
        description: 'Local date and time of the most recent access.'
      },
      overviewMemberSince: {
        title: 'Member since',
        description: 'When the user joined the account.'
      },
      overviewCurrentPlan: {
        title: 'Current plan',
        description: 'Displays the plan or trial period associated with the business.'
      },
      overviewBusiness: {
        title: 'Default business',
        description: 'Tenant linked to the current session.'
      },
      sessionBusiness: {
        title: 'Business context',
        description: 'Data loaded from the business for this session.'
      },
      sessionUnit: {
        title: 'Unit/branch',
        description: 'Location or unit defining the operational context.'
      },
      sessionPermissions: {
        title: 'Permission scope',
        description: 'Role and status applied to actions within this session.'
      },
      forceRefresh: {
        title: 'Force synchronization',
        description: 'Immediately refreshes context and permissions.'
      },
      changePassword: {
        title: 'Change password',
        description: 'Navigates to security settings to change the password.'
      },
      revokeSessions: {
        title: 'End sessions',
        description: 'Revokes other active sessions and authenticated integrations.'
      },
      localeSelect: {
        title: 'Interface language',
        description: 'Choose how menus, buttons, and notifications are displayed.'
      },
      notifications: {
        security: {
          title: 'Security alerts',
          description: 'Receive warnings about logins, MFA, and password resets.'
        },
        product: {
          title: 'Product updates',
          description: 'Stay informed about releases and key updates.'
        },
        reminders: {
          title: 'Operational reminders',
          description: 'Enable reminders about schedules, patients, and daily tasks.'
        },
        marketing: {
          title: 'Marketing tips',
          description: 'Suggestions for campaigns, acquisition, and revenue growth.'
        }
      }
    },
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    role: 'Role',
    labels: {
      notAvailable: 'Not available'
    },
    overview: {
      title: 'Account overview',
      lastAccess: 'Last access',
      memberSince: 'Member since',
      currentPlan: 'Current plan',
      currentBusiness: 'Business',
      roleFallback: 'Collaborator',
      trialPlan: 'Trial period'
    },
    session: {
      title: 'Session data',
      subtitleEmpty: 'No tenant selected',
      refresh: 'Refresh context',
      forceRefresh: 'Force synchronization',
      business: 'Business',
      unit: 'Unit',
      permissions: 'Permissions',
      statusLabel: 'Status: {status}',
      lastSync: 'Last sync: {date}',
      neverSynced: 'Never synchronized',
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
      subtitle: 'Language, density, and theme',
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
        cozy: 'Comfortable (standard spacing)'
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
        securityDesc: 'Login attempts, password, and MFA changes.',
        product: 'Product updates',
        productDesc: 'Roadmap updates and releases.',
        reminders: 'Operational reminders',
        remindersDesc: 'Daily alerts about schedules and patients.',
        marketing: 'Marketing tips',
        marketingDesc: 'Growth and revenue playbooks.'
      }
    },
    integrations: {
      title: 'Integrations and tokens',
      subtitle: 'Manage personal tokens and keys',
      graphqlDesc: 'Token for personal use in GraphQL Playground.',
      webhookDesc: 'Signature used to validate webhooks.',
      copyToken: 'Copy token',
      emptyState: 'Generate a token to integrate automations or external BI.'
    },
    title: 'Users',
    subtitle: 'Manage accounts and roles'
  },
  docs: {
    title: 'Documents',
    subtitle: 'Manage documents and taxonomies',
    newDoc: 'New Document',
    searchPlaceholder: 'Search documents...',
    createTitle: 'Create Document',
    editTitle: 'Edit Document',
    fields: {
      title: 'Title',
      code: 'Code',
      type: 'Type',
      status: 'Status',
      category: 'Category'
    },
    placeholders: {
      title: 'Document name',
      code: 'Ex: DOC-001',
      search: 'Search by name, code...'
    },
    status: {
      active: 'Active',
      inactive: 'Inactive',
      archived: 'Archived'
    },
    tabs: {
      documents: 'Documents',
      taxonomies: 'Taxonomies'
    },
    participants: {
      title: 'Participants',
      selectUser: 'Select User',
      selectRole: 'Select Role',
      add: 'Add Participant',
      currentParticipants: 'Current Participants',
      noParticipants: 'No participants linked',
      unknownRole: 'Unknown role'
    },
    settings: {
      title: 'Settings'
    },
    tooltips: {
      participants: 'Number of participants linked to the document',
      accessControl: 'Document access control level'
    },
    services: {
      creatingNewService: 'Creating a new procedure',
      editService: 'Edit Procedure',
      editingService: 'Editing a procedure',
      status: 'Status',
      fields: {
        status: 'Status',
        name: 'Name',
        category: 'Category',
        description: 'Description',
        duration: 'Duration (minutes)',
        price: 'Price',
        pricePromotional: 'Promotional Price',
        active: 'Active',
        packageOnly: 'Package only',
        image: 'Image',
        minSessions: 'Minimum Sessions',
        maxSessions: 'Estimated Sessions',
        preSessionRecommendations: 'Pre-session Recommendations',
        postSessionRecommendations: 'Post-session Recommendations',
        professionals: 'Which professionals deliver this service?'
      },
      filters: {
        status: 'Status',
        admin: 'Admin',
        profile: 'Role',
        operator: 'Operator',
        searchProfiles: 'Search roles',
        reception: 'Reception',
        createdAt: 'Created at',
        createdPeriod: 'Creation period',
        accessTime: 'Access time',
        accessTimeRange: 'Access time range'
      },
      empty: {
        title: 'No services found',
        description: 'Start organizing your services by registering the first procedure.'
      },
      categoryPlaceholder: 'Category',
      title: 'Services',
      subtitle: 'Manage services and procedures',
      newService: 'New',
      searchPlaceholder: 'Search services...',
      createTitle: 'Create Service',
      createSubtitle: 'Register a new service',
      editTitle: 'Edit Service',
      editSubtitle: 'Update service',
      registeredNewProcedure: 'Registered new procedure "<b>{name}</b>"',
      newProcedure: 'New Procedure',
      tooltips: {
        procedureValue: 'Procedure value',
        procedureDuration: 'Procedure duration',
        recommendedSessions: 'Recommended sessions for the treatment',
        additionalForPackages: 'Additional procedure for treatment packages'
      },
      sessions: {
        upTo: 'Up to {count} sessions',
        atLeast: 'At least {count} sessions',
        range: '{min} to {max} sessions',
        multiple: '{count} sessions',
        single: '{count} session'
      },
      placeholders: {
        name: 'Lymphatic drainage'
      },
      selectService: 'Select service',
      created: 'Service created successfully',
      updated: 'Service updated successfully',
      saveFailed: 'Failed to save service',
      emptyState: {
        title: 'No procedures registered',
        description: 'Start organizing your services by registering the first procedure. Manage prices, durations, sessions and more in one place.',
        actionButton: 'Register first procedure'
      },
      categories: 'Categories',
      description: 'Description',
      duration: 'Duration',
      price: 'Price',
      pricePromotional: 'Promotional price',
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
      status: 'Status',
      fields: {
        status: 'Status',
        active: 'Active',
        name: 'Name',
        description: 'Description',
        totalPrice: 'Total Price',
        discount: 'Discount',
        service: 'Procedure',
        items: 'Items'
      },
      items: {
        item: 'Item',
        fields: {
          subtotal: 'Subtotal',
          service: 'Procedure',
          price: 'Price',
          sessions: 'Sessions Included'
        },
        title: 'Package Items',
        empty: 'No items added to the package',
        addPrompt: 'Add a procedure to the package:',
        addButton: 'Add Item',
        itemTotal: 'Item total',
        items: 'items',
        unknownService: 'Unknown procedure'
      },
      filters: {
        status: 'Status',
        createdAt: 'Created at',
        createdPeriod: 'Creation period'
      },
      newPackage: 'New Package',
      title: 'Service Packages',
      subtitle: 'Manage service packages and procedures',
      titlePage: 'Service Package Management',
      subtitlePage: 'Manage service packages and procedures',
      stats: {
        totalPackages: 'Total Packages',
        topPackages: 'Top Packages',
        topScheduled: 'Most Scheduled',
        topForgotten: 'Most Neglected',
        deltaSuffix: 'inactive users'
      },
      searchPlaceholder: 'Search packages by name or description...',
      createTitle: 'Create Package',
      createSubtitle: 'Register a new service package',
      creatingNewPackage: 'Creating a new service package',
      creatingNewService: 'Creating a new procedure',
      editTitle: 'Edit Package',
      editSubtitle: 'Update service package',
      editPackage: 'Edit Package',
      editingPackage: 'Editing a service package',
      itemsLabel: 'Items',
      addService: 'Add',
      addNewService: 'Register new procedure',
      noDescription: 'No description provided.',
      registeredNewPackage: 'Registered new package "<b>{name}</b>"',
      tooltips: {
        packageValue: 'Package value',
        discountAmount: 'Discount amount',
        itemsCount: 'Number of items in the package'
      },
      placeholders: {
        name: 'Promo Package'
      },
      created: 'Package created successfully',
      updated: 'Package updated successfully',
      saveFailed: 'Failed to save package',
      emptyState: {
        title: 'No packages registered',
        description: 'Start organizing your service packages by registering the first one. Manage prices, discounts, and items in one place.',
        actionButton: 'Register first package'
      }
    },
    agenda: {
      status: 'Status',
      statusNoShow: 'No-show',
      recentAppointmentsCount: '{count} recent appointments',
      title: 'Schedule',
      period: 'Period',
      category: 'Category',
      subtitle: 'Manage your appointments and availability',
      newAppointment: '+ New Appointment',
      calendar: 'Calendar',
      dayOccupancy: 'Day Occupancy',
      viewDay: 'Day View',
      viewWeek: 'Week View',
      viewList: 'Appointments List',
      summary: 'Summary',
      professional: 'Professional',
      searchProfessionals: 'Search professionals...',
      procedure: 'Procedure',
      searchProcedures: 'Search procedures...',
      thisWeek: 'This Week',
      thisMonth: 'This Month',
      todayPill: 'Today',
      statusPending: 'Pending',
      statusConfirmed: 'Confirmed',
      statusRescheduled: 'Rescheduled',
      statusDone: 'Completed',
      statusCanceled: 'Cancelled'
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
        new: 'New',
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
      notifications: {
        titleHeader: 'Notifications',
        subtitleHeader: 'Examples and presets',
        types: 'Types',
        typesSubtitle: 'Success, error, warning, info',
        positions: 'Positions',
        positionsSubtitle: 'Screen corners',
        duration: 'Duration',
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
        update: 'Update',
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
        confirmSave: 'Confirm save?',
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
        presetWarning: 'Persistent warning'
      },
      form: {
        selectFile: 'Select',
        draggerClickOrDrag: 'Click or drag file to this area',
        draggerHint: 'Support for single or bulk upload',
        preview: 'Preview',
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
    pagination: {
      page: 'Página',
      of: 'de',
      prev: 'Anterior',
      itemsPerPage: 'Itens por página',
      next: 'Próximo'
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
    }
  }
};

export default enUS;
