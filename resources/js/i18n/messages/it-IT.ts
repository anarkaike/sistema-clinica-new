import { MessageSchema } from '../index';
const itIT: MessageSchema = {
  entities: {
    business: {
      name: {
        label: "Nome dell'azienda",
        placeholder: 'Clinica Care S.r.l.'
      }
    },
    marketVertical: {
      label: 'Mercato',
      placeholder: 'Seleziona il mercato'
    },
    user: {
      name: {
        label: 'Nome completo',
        placeholder: 'Mario Rossi'
      },
      email: {
        label: 'E‑mail',
        placeholder: 'E‑mail',
      },
      password: {
        label: 'Password',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: 'Conferma password',
        placeholder: '••••••',
      },
      role: {
        label: 'Ruolo',
        placeholder: 'Seleziona ruolo'
      }
    }
  },
  period: {
    today: 'Oggi',
    yesterday: 'Ieri',
    beforeYesterday: 'L\'altro ieri',
    dayBeforeYesterday: 'L\'altro ieri',
    oneDay: '1 giorno',
    last3Days: 'Ultimi 3 giorni',
    threeDays: '3 giorni',
    last5Days: 'Ultimi 5 giorni',
    fiveDays: '5 giorni',
    last7Days: 'Ultimi 7 giorni',
    sevenDays: '7 giorni',
    thisWeek: 'Questa Settimana',
    lastWeek: 'Settimana Scorsa',
    twoWeeksAgo: 'Due Settimane Fa',
    monSun: 'Lun a Dom',
    last15Days: 'Ultimi 15 giorni',
    fifteenDays: '15 giorni',
    last30Days: 'Ultimi 30 giorni',
    thirtyDays: '30 giorni',
    last60Days: 'Ultimi 60 giorni',
    sixtyDays: '60 giorni',
    last90Days: 'Ultimi 90 giorni',
    ninetyDays: '90 giorni',
    thisMonth: 'Questo Mese',
    lastMonth: 'Mese Scorso',
    twoMonthsAgo: 'Due Mesi Fa',
    firstLast: '1° all\'ultimo giorno',
    thisYear: 'Quest\'Anno',
    janDec: 'Gen a Dic',
    select: 'Seleziona periodo',
    startDate: 'Data iniziale',
    endDate: 'Data finale'
  },
  app: {
    title: 'Nome Applicazione',
    welcome: 'Benvenuto',
  },
  filters: { title: 'Filtri', clearAll: 'Pulisci filtri', clear: 'Pulisci', searchPlaceholder: 'Cerca...', noneActive: 'Nessun filtro attivo', selectCategoryHint: 'Seleziona una categoria per iniziare', summary: 'Riepilogo', period: 'Periodo', dermatology: 'Dermatologia', aesthetic: 'Estetica', select: 'Seleziona' },
  profile: {
    title: 'Profilo',
    subtitle: 'Personalizza preferenze e sicurezza',
    labels: { notAvailable: 'Non disponibile' },
    overview: {
      title: 'Panoramica account',
      lastAccess: 'Ultimo accesso',
      memberSince: 'Membro dal',
      currentPlan: 'Piano attuale',
      currentBusiness: 'Clinica',
      roleFallback: 'Membro',
      trialPlan: 'Periodo di prova'
    },
    session: {
      title: 'Dati della sessione',
      subtitleEmpty: 'Nessun tenant selezionato',
      refresh: 'Aggiorna contesto',
      forceRefresh: 'Forza sincronizzazione',
      business: 'Azienda',
      unit: 'Unità',
      permissions: 'Permessi',
      statusLabel: 'Stato: {status}',
      lastSync: 'Ultima sincronizzazione: {date}',
      neverSynced: 'Mai sincronizzato',
      unknownBusiness: 'Azienda senza nome'
    },
    security: {
      title: 'Sicurezza e accesso',
      lastPasswordChange: 'Ultimo cambio password',
      activeSessions: 'Sessioni attive',
      activeSessionsDescription: 'Sessioni sul web e integrazioni',
      changePassword: 'Modifica password',
      revokeSessions: 'Revoca sessioni'
    },
    preferences: {
      title: 'Preferenze personali',
      subtitle: 'Lingua, densità e tema',
      appearanceLabel: 'Modalità di visualizzazione',
      appearance: {
        options: {
          system: 'Segui sistema',
          light: 'Chiaro',
          dark: 'Scuro'
        }
      },
      densityLabel: 'Densità layout',
      density: {
        compact: 'Compatta (liste e tabelle ridotte)',
        cozy: 'Confortevole (spaziatura standard)'
      },
      toggleDensity: 'Cambia densità',
      localeLabel: 'Lingua interfaccia',
      localeHint: 'Si applica a tutta la piattaforma'
    },
    notifications: {
      title: 'Notifiche',
      subtitle: 'Gestisci avvisi email/push',
      items: {
        security: 'Avvisi di sicurezza',
        securityDesc: 'Accessi, password e modifiche MFA.',
        product: 'Novità prodotto',
        productDesc: 'Roadmap, release e accessi anticipati.',
        reminders: 'Promemoria operativi',
        remindersDesc: 'Avvisi quotidiani su agende e pazienti.',
        marketing: 'Suggerimenti marketing',
        marketingDesc: 'Playbook di crescita e fatturato.'
      }
    },
    integrations: {
      title: 'Integrazioni e token',
      subtitle: 'Gestisci token personali e chiavi',
      graphqlDesc: 'Token personale per GraphQL Playground.',
      webhookDesc: 'Firma per convalidare i webhook in ingresso.',
      copyToken: 'Copia token',
      emptyState: 'Genera un token per automazioni o BI esterna.'
    }
  },
  avatar: { profile: 'Profilo', settings: 'Impostazioni', logout: 'Esci' },
  menu: {
    dashboard: 'Dashboard',
    general: 'Generale',
    dashboardV2: 'Dashboard V2',
    metrics: 'Metriche Operative',
    finance: 'Finanza',
    reports: 'Report',
    patientExperience: 'Esperienza Paziente',
    agenda: 'Agenda',
    orders: 'Ordini',
    patients: 'Pazienti',
    docs: 'Documenti',
    settings: 'Impostazioni',
    settingsGeneral: 'Generale',
    settingsPackages: 'Pacchetti',
    settingsProcedures: 'Procedure',
    servicePackages: 'Pacchetti di Servizi',
    settingsServices: 'Servizi',
    settingsUsers: 'Utenti',
    settingsApi: 'Riferimento API',
    components: 'Componenti',
    apiDocs: 'Documentazione API',
    themeBuilder: 'Generatore di Temi',
    sales: 'Vendite',
    transactions: 'Transazioni',
    roles: 'Ruoli'
  },
  appearance: { light: 'Chiaro', dark: 'Scuro' },
  auth: {
    login: 'Accedi',
    register: 'Registrati',
    username: 'Nome utente',
    password: 'Password',
    registerBusiness: 'Registra la mia azienda',
    backToLogin: 'Torna al login',
    unitEmail: 'Email dell\'unità',
    yourName: 'Il tuo nome',
    seuEmail: 'La tua email',
    passwordConfirm: 'Conferma password',
    sendResetLink: 'Reimposta password',
    forgotPassword: 'Hai dimenticato la password',
    creatingSession: 'Creazione della sessione...'
  },
  common: {
    lastSync: 'Ultima sincronizzazione',
    actions: 'Azioni',
    name: 'Nome',
    image: 'Immagine',
    color: 'Colore',
    icon: 'Icona',
    description: 'Descrizione',
    active: 'Attivo',
    inactive: 'Inattivo',
    total_records: 'Totale: {count} record',
    loading_data: 'Caricamento dati...',
    no_records: 'Nessun record trovato',
    click_create_to_start: 'Fai clic su crea per iniziare',
    searchPlaceholder: 'Cerca appuntamenti e orari...',
    user: 'Utente',
    cancel: 'Annulla',
    confirm: 'Conferma',
    save: 'Salva',
    sync: 'Sincronizza',
    update: 'Aggiorna',
    generateReport: 'Genera report',
    lastSync: 'Ultima sincronizzazione',
    today: 'Oggi',
    create: 'Crea',
    edit: 'Modifica',
    delete: 'Elimina',
    submit: 'Invia',
    all: 'Tutti',
    confirmQuestion: 'Sei sicuro di voler eseguire questa azione?',
    confirmDelete: 'Sei sicuro di voler eliminare questo elemento?',
    confirmDeletePermanent: 'Vuoi davvero eliminare? Questa azione non può essere annullata.',
    show: 'Mostra',
    clear: 'Cancella',
    apply: 'Applica',
    add: 'Aggiungi',
    close: 'Chiudi',
    view: 'Visualizza',
    analyze: 'Analizza',
    remove: 'Rimuovi',
    currency: '€',
    loading: 'Caricamento...',
    noResults: 'Nessun risultato trovato',
    unavailable: 'Non disponibile',
    alpha: 'Alfa',
    beta: 'Beta',
    gamma: 'Gamma',
    delta: 'Delta',
    monthsShort: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
    weekdaysShort: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
    statusLabels: {
      confirmed: 'Confermati',
      noShow: 'Assenti',
      pending: 'In attesa',
      cancelled: 'Annullati',
      rescheduled: 'Riprogrammati'
    },
    finance: {
      income: 'Entrate',
      expenses: 'Uscite',
      balance: 'Saldo'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Filler',
      lipo: 'Lipo',
      limpeza: 'Pulizia',
      drenagemLinfatica: 'Drenaggio linfatico',
      massagemRelaxante: 'Massaggio rilassante',
      limpezaPele: 'Pulizia della pelle',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Drenaggio riduttivo con termoterapia',
      consultaPreventiva: 'Consulto Preventivo',
      consultaPreventivaPele: 'Consulto Preventivo della Pelle'
    },
    footerStats: {
      appointmentTotal: '{count} appuntamenti',
      confirmedTotal: '{count} confermati',
      noShowTotal: '{count} no-show',
      canceledTotal: '{count} cancellati'
    }
  },
  report: { label: 'Report' },
  time: {
    selectTime: 'Seleziona orario',
    rangeLabel: 'Intervallo di orario'
  },
  date: {
    selectLabel: 'Seleziona data'
  },
  common: {
    density: {
      title: 'Densità del layout',
      compact: {
        title: 'Compatta',
        description: 'Più informazioni nello stesso spazio'
      },
      normal: {
        title: 'Normale',
        description: 'Equilibrio tra contenuto e spaziatura'
      },
      spacious: {
        title: 'Ampia',
        description: 'Più aria tra gli elementi'
      },
      auto: {
        title: 'Automatica',
        description: 'Usa la preferenza del tuo profilo'
      }
    }
  },
  validation: {
    required: 'Campo obbligatorio',
    required_fields: 'Compila i campi obbligatori',
    invalid: 'Valore non valido',
    requiredField: '{field} è obbligatorio',
    invalidType: 'Tipo non valido',
    invalidString: 'Stringa non valida',
    invalidNumber: 'Numero non valido',
    email: 'Indirizzo email non valido',
    url: 'URL non valido',
    minChars: 'Minimo {count} caratteri richiesti',
    maxChars: 'Massimo {count} caratteri consentiti',
    minItems: 'Seleziona almeno {count} elementi',
    maxItems: 'Seleziona al massimo {count} elementi',
    tooSmall: 'Valore troppo piccolo',
    tooBig: 'Valore troppo grande'
  },
  navigation: {
    required: 'Campo obbligatorio',
    required_fields: 'Compila i campi obbligatori',
    invalid: 'Valore non valido',
    requiredField: '{field} è obbligatorio',
    invalidType: 'Tipo non valido',
    invalidString: 'Stringa non valida',
    invalidNumber: 'Numero non valido',
    email: 'Indirizzo email non valido',
    url: 'URL non valido',
    minChars: 'Minimo {count} caratteri richiesti',
    maxChars: 'Massimo {count} caratteri consentiti',
    minItems: 'Seleziona almeno {count} elementi',
    maxItems: 'Seleziona al massimo {count} elementi',
    tooSmall: 'Valore troppo piccolo',
    tooBig: 'Valore troppo grande'
  },
  components: {
    catalog: {
      title: 'Catalogo Componenti',
      subtitle: 'Panoramica componenti UI',
      tabs: {
        buttons: 'Pulsanti',
        modals: 'Modali',
        form: 'Moduli',
        avatar: 'Avatar',
        tabs: 'Schede',
        tagsBadges: 'Tag e Badge',
        notifications: 'Notifiche',
        collapse: 'Comprimi',
        stats: 'Statistiche',
        charts: 'Grafici',
        icons: 'Icone'
      }
    },
    buttons: {
      title: 'Pulsanti',
      subtitle: 'Variazioni pulsanti e stati'
    },
    notifications: {
      titleHeader: 'Notifiche',
      subtitleHeader: 'Esempi e preset',
      types: 'Tipi',
      typesSubtitle: 'Successo, errore, avviso, info',
      positions: 'Posizioni',
      positionsSubtitle: 'Angoli dello schermo',
      duration: 'Durata',
      durationSubtitle: 'Tempo di chiusura automatica',
      auto4s: 'Auto 4s',
      long10s: 'Lungo 10s',
      noAutoClose: 'Senza chiusura auto',
      closableStyle: 'Chiudibile & Stile',
      closableStyleSubtitle: 'Messaggi con X e stile personalizzato',
      closable: 'Chiudibile',
      styled: 'Stilizzato',
      updateByKey: 'Aggiorna per chiave',
      updateContent: 'Aggiorna contenuto di notifica aperta',
      open: 'Apri',
      update: 'Aggiorna',
      multiple: 'Multiple',
      batch: 'Lotto',
      open5: 'Apri 5',
      open5Long: 'Apri 5 (lunghe)',
      messageOf: 'Messaggio di {type}',
      positionOf: 'Posizione: {pos}',
      content: 'Contenuto di esempio',
      durationOf: 'Durata: {d}s',
      closeableDesc: 'Può essere chiusa dall’utente',
      customStyle: 'Con stile personalizzato',
      loading: 'Caricamento...',
      wait: 'Attendere...',
      done: 'Fatto',
      updated: 'Aggiornato',
      saved: 'Salvato con successo',
      savedDesc: 'Modifiche persistite',
      serverError: 'Errore del server',
      tryLater: 'Riprovare più tardi',
      tip: 'Suggerimento',
      useFilters: 'Usa i filtri per affinare la ricerca',
      warning: 'Attenzione',
      pendingConfig: 'Configurazioni in sospeso',
      deleted: 'Eliminato',
      deletedDesc: 'Record eliminato con successo',
      confirmSave: 'Confermare il salvataggio?'
    }
  },
  menu: {
    dashboard: 'Dashboard',
    general: 'Generale',
    dashboardV2: 'Dashboard V2',
    metrics: 'Metriche operative',
    finance: 'Finanza',
    reports: 'Report',
    patientExperience: 'Esperienza paziente',
    agenda: 'Agenda',
    orders: 'Ordini',
    patients: 'Pazienti',
    settings: 'Impostazioni',
    settingsGeneral: 'Impostazioni generali',
    settingsPackages: 'Pacchetti',
    settingsProcedures: 'Procedure',
    servicePackages: 'Pacchetti di servizi',
    settingsServices: 'Servizi',
    settingsUsers: 'Utenti',
    settingsApi: 'Riferimento API',
    components: 'Componenti',
    apiDocs: 'Documentazione API',
    themeBuilder: 'Generatore di temi',
    sales: 'Vendite',
    transactions: 'Transazioni',
    roles: 'Ruoli'
  },
  profile: {
    title: 'Profilo',
    subtitle: 'Personalizza preferenze e sicurezza dell’account',
    labels: { notAvailable: 'Non disponibile' },
    overview: {
      title: 'Panoramica account',
      lastAccess: 'Ultimo accesso',
      memberSince: 'Membro dal',
      currentPlan: 'Piano attuale',
      currentBusiness: 'Azienda',
      roleFallback: 'Membro',
      trialPlan: 'Periodo di prova'
    },
    session: {
      title: 'Dati della sessione',
      subtitleEmpty: 'Nessun tenant selezionato',
      refresh: 'Aggiorna contesto',
      forceRefresh: 'Forza sincronizzazione',
      business: 'Azienda',
      unit: 'Unità',
      permissions: 'Permessi',
      statusLabel: 'Stato: {status}',
      lastSync: 'Ultima sincronizzazione: {date}',
      neverSynced: 'Mai sincronizzato',
      unknownBusiness: 'Azienda senza nome'
    },
    security: {
      title: 'Sicurezza e accessi',
      lastPasswordChange: 'Ultimo cambio password',
      activeSessions: 'Sessioni attive',
      activeSessionsDescription: 'Sessioni web e integrazioni',
      changePassword: 'Cambia password',
      revokeSessions: 'Revoca sessioni'
    },
    preferences: {
      title: 'Preferenze personali',
      subtitle: 'Lingua, densità e tema',
      appearanceLabel: 'Modalità di visualizzazione',
      appearance: {
        options: {
          system: 'Segui il sistema',
          light: 'Chiaro',
          dark: 'Scuro'
        }
      },
      densityLabel: 'Densità layout',
      density: {
        compact: 'Compatta (liste e tabelle strette)',
        cozy: 'Confortevole (spaziatura predefinita)'
      },
      toggleDensity: 'Alterna densità',
      localeLabel: 'Lingua dell’interfaccia',
      localeHint: 'Si applica a tutto il prodotto'
    },
    notifications: {
      title: 'Notifiche',
      subtitle: 'Controlla avvisi email e push',
      items: {
        security: 'Avvisi di sicurezza',
        securityDesc: 'Tentativi di login, password e modifiche MFA.',
        product: 'Novità prodotto',
        productDesc: 'Aggiornamenti roadmap e release.',
        reminders: 'Promemoria operativi',
        remindersDesc: 'Avvisi quotidiani su agende e pazienti.',
        marketing: 'Suggerimenti marketing',
        marketingDesc: 'Playbook di crescita e fatturato.'
      }
    },
    integrations: {
      title: 'Integrazioni e token',
      subtitle: 'Gestisci token personali e chiavi',
      graphqlDesc: 'Token per uso personale nel GraphQL Playground.',
      webhookDesc: 'Firma utilizzata per validare i webhook.',
      copyToken: 'Copia token',
      emptyState: 'Genera un token per automazioni o BI esterni.'
    },
    tooltips: {
      refreshButton: {
        title: 'Aggiorna contesto',
        description: 'Sincronizza i dati del tenant corrente prima di analizzare la pagina.'
      },
      overviewRole: {
        title: 'Livello di accesso',
        description: 'Mostra il profilo utente e le autorizzazioni concesse.'
      },
      overviewStatus: {
        title: 'Stato dell’abbonamento',
        description: 'Indica se la licenza è attiva, in attesa o sospesa.'
      },
      overviewLastAccess: {
        title: 'Ultimo accesso',
        description: 'Data e ora locale dell’ultima autenticazione.'
      },
      overviewMemberSince: {
        title: 'Membro dal',
        description: 'Quando l’utente è stato aggiunto a questo account.'
      },
      overviewCurrentPlan: {
        title: 'Piano attuale',
        description: 'Mostra l’abbonamento o il periodo di prova dell’azienda.'
      },
      overviewBusiness: {
        title: 'Azienda predefinita',
        description: 'Tenant attualmente collegato alla tua sessione.'
      },
      sessionBusiness: {
        title: 'Contesto aziendale',
        description: 'Dati caricati per questa azienda nella sessione.'
      },
      sessionUnit: {
        title: 'Unità / sede',
        description: 'Sede operativa che definisce il contesto di lavoro.'
      },
      sessionPermissions: {
        title: 'Ambito dei permessi',
        description: 'Profilo e stato applicati alle azioni della sessione.'
      },
      forceRefresh: {
        title: 'Forza sincronizzazione',
        description: 'Aggiorna immediatamente contesto e permessi.'
      },
      changePassword: {
        title: 'Cambia password',
        description: 'Apri le impostazioni di sicurezza per aggiornare la password.'
      },
      revokeSessions: {
        title: 'Revoca sessioni',
        description: 'Chiude altre sessioni attive e integrazioni autorizzate.'
      },
      localeSelect: {
        title: 'Lingua dell’interfaccia',
        description: 'Scegli la lingua di menu, pulsanti e notifiche.'
      },
      notifications: {
        security: {
          title: 'Avvisi di sicurezza',
          description: 'Ricevi notifiche su login, MFA e cambi password.'
        },
        product: {
          title: 'Novità prodotto',
          description: 'Rimani aggiornato su release e roadmap.'
        },
        reminders: {
          title: 'Promemoria operativi',
          description: 'Abilita promemoria quotidiani su agende e pazienti.'
        },
        marketing: {
          title: 'Suggerimenti marketing',
          description: 'Idee per campagne, acquisizione e crescita dei ricavi.'
        }
      }
    }
  },
  patients: {
    title: 'Pazienti',
    subtitle: 'Gestisci registro e cronologia dei pazienti',
    createTitle: '+ Nuovo Paziente',
    tabs: { list: 'Elenco Pazienti', recentProcedures: 'Procedure Recenti' },
    metrics: { totalPatients: 'Pazienti Totali', activePatients: 'Pazienti Attivi', totalSpend: 'Spesa Totale', averageSpend: 'Spesa Media' },
    searchPlaceholder: 'Cerca pazienti per nome, e‑mail, telefono...',
    filters: { origin: 'Origine' }
  },
  users: {
    title: 'Utenti',
    subtitle: 'Gestire account e ruoli',
    newUser: '+ Nuovo Utente',
    searchPlaceholder: 'Cerca utenti per nome, e‑mail, telefono...',
    filters: {
      status: 'Stato',
      profile: 'Profilo',
      searchProfiles: 'Cerca profili',
      admin: 'Admin',
      operator: 'Operatore',
      reception: 'Reception',
      createdAt: 'Creato il',
      createdPeriod: 'Periodo di creazione',
      accessTime: 'Ora di accesso',
      accessTimeRange: 'Intervallo di accesso'
    },
    createTitle: 'Crea Utente',
    createSubtitle: 'Crea un nuovo utente',
    editTitle: 'Modifica Utente',
    editSubtitle: 'Aggiorna dati utente',
    fields: { name: 'Nome', email: 'E‑mail', phone: 'Telefono', role: 'Ruolo' },
    placeholders: { name: 'Mario Rossi', role: 'admin' },
    selectUser: 'Seleziona utente',
    created: 'Utente creato con successo',
    updated: 'Utente aggiornato con successo',
    saveFailed: 'Salvataggio non riuscito'
  },
  services: {
    title: 'Servizi',
    subtitle: 'Gestire servizi e procedure',
    newService: '+ Nuovo Servizio',
    searchPlaceholder: 'Cerca servizi...',
    createTitle: 'Crea Servizio',
    createSubtitle: 'Crea un nuovo servizio',
    editTitle: 'Modifica Servizio',
    editSubtitle: 'Aggiorna servizio',
    status: 'Stato',
    fields: { name: 'Nome', description: 'Descrizione', duration: 'Durata', price: 'Prezzo', pricePromotional: 'Prezzo promozionale', active: 'Attivo', packageOnly: 'Solo in pacchetto', status: 'Stato', category: 'Categoria', image: 'Immagine', minSessions: 'Sessioni minime', maxSessions: 'Sessioni previste', preSessionRecommendations: 'Raccomandazioni pre-sessione', postSessionRecommendations: 'Raccomandazioni post-sessione', professionals: 'Quali professionisti forniscono questo servizio?' },
    registeredNewProcedure: 'Nuova procedura registrata "<b>{name}</b>"',
    newProcedure: 'Nuova procedura',
    tooltips: {
      procedureValue: 'Valore della procedura',
      procedureDuration: 'Durata della procedura',
      recommendedSessions: 'Quantità di sessioni raccomandate/previste per il trattamento',
      additionalForPackages: 'Procedura aggiuntiva per pacchetti di trattamento'
    },
    sessions: {
      upTo: 'Fino a circa {count} sessioni',
      atLeast: 'Almeno {count} sessioni',
      range: '{min} a {max} sessioni',
      multiple: '{count} sessioni',
      single: '{count} sessione'
    },
    placeholders: { name: 'Drenaggio linfatico' },
    categoryPlaceholder: 'Categoria',
    selectService: 'Seleziona servizio',
    created: 'Servizio creato con successo',
    updated: 'Servizio aggiornato con successo',
    saveFailed: 'Salvataggio non riuscito',
    filters: {
      status: 'Stato',
      profile: 'Profilo',
      searchProfiles: 'Cerca profili',
      admin: 'Admin',
      operator: 'Operatore',
      reception: 'Reception',
      createdAt: 'Creato il',
      createdPeriod: 'Periodo di creazione',
      accessTime: 'Ora di accesso',
      accessTimeRange: 'Intervallo di accesso'
    },
    emptyState: {
      title: 'Nessuna procedura registrata',
      description: 'Inizia a organizzare i tuoi servizi registrando la prima procedura. Gestisci prezzi, durate, sessioni e molto altro in un unico posto.',
      actionButton: 'Registra prima procedura'
    }
  },
  servicePackages: {
    title: 'Pacchetti di Servizi',
    subtitle: 'Gestisci pacchetti di servizi e procedure',
    titlePage: 'Gestione Pacchetti di Servizi',
    subtitlePage: 'Gestisci pacchetti di servizi e procedure',
    stats: {
      totalPackages: 'Pacchetti Totali',
      topPackages: 'Pacchetti Top',
      topScheduled: 'Più Pianificati',
      topForgotten: 'Più Dimenticati',
      deltaSuffix: 'utenti inattivi'
    },
    newPackage: 'Nuovo Pacchetto',
    searchPlaceholder: 'Cerca pacchetti per nome o descrizione...',
    createTitle: 'Crea Pacchetto',
    createSubtitle: 'Crea un nuovo pacchetto di servizi',
    creatingNewPackage: 'Creando un nuovo pacchetto di servizi',
    creatingNewService: 'Creando una nuova procedura',
    editTitle: 'Modifica Pacchetto',
    editSubtitle: 'Aggiorna pacchetto di servizi',
    editPackage: 'Modifica Pacchetto',
    editingPackage: 'Modificando un pacchetto di servizi',
    status: 'Stato',
    itemsLabel: 'Elementi',
    addService: 'Aggiungi',
    addNewService: 'Registra nuova procedura',
    noDescription: 'Nessuna descrizione fornita.',
    fields: {
      name: 'Nome',
      description: 'Descrizione',
      totalPrice: 'Prezzo Totale',
      discount: 'Sconto',
      status: 'Stato',
      service: 'Procedura'
    },
    items: {
      title: 'Elementi del Pacchetto',
      empty: 'Nessun elemento aggiunto al pacchetto',
      addPrompt: 'Aggiungi una procedura al pacchetto:',
      addButton: 'Aggiungi Elemento',
      itemTotal: 'Totale elemento',
      item: 'elemento',
      items: 'elementi',
      unknownService: 'Procedura sconosciuta',
      fields: {
        service: 'Procedura',
        price: 'Prezzo',
        sessions: 'Sessioni Incluse',
        subtotal: 'Subtotale'
      }
    },
    registeredNewPackage: 'Registrato Nuovo Pacchetto «<b>{name}</b>»',
    tooltips: {
      packageValue: 'Valore del pacchetto',
      discountAmount: 'Importo dello sconto',
      itemsCount: 'Numero di elementi nel pacchetto'
    },
    filters: {
      status: 'Stato',
      createdAt: 'Creato il',
      createdPeriod: 'Periodo di creazione'
    },
    emptyState: {
      title: 'Nessun pacchetto registrato',
      description: 'Inizia a organizzare i tuoi pacchetti di servizi registrando il primo pacchetto. Gestisci valori, sconti ed elementi in un unico posto.',
      actionButton: 'Registra primo pacchetto'
    },
    placeholders: { name: 'Pacchetto Promozionale' },
    created: 'Pacchetto creato con successo',
    updated: 'Pacchetto aggiornato con successo',
    saveFailed: 'Salvataggio fallito'
  },
  agenda: {
    title: 'Agenda', subtitle: 'Gestire appuntamenti e disponibilità', newAppointment: '+ Nuovo Appuntamento',
    calendar: 'Calendario', dayOccupancy: 'Occupazione del giorno', status: 'Stato', viewDay: 'Vista giorno', viewWeek: 'Vista settimana', viewList: 'Elenco appuntamenti',
    summary: 'Riepilogo', professional: 'Professionista', searchProfessionals: 'Cerca professionisti...', category: 'Categoria', procedure: 'Procedura',
    searchProcedures: 'Cerca procedure...', period: 'Periodo', thisWeek: 'Questa settimana', thisMonth: 'Questo mese', todayPill: 'oggi'
  },
  experience: {
    title: 'Esperienza del paziente',
    subtitle: 'Metriche di soddisfazione e relazione con i pazienti',
    actions: { feedback: 'Feedback', npsSurvey: 'Sondaggio NPS' },
    cards: {
      npsScore: 'Punteggio NPS',
      returnRate: 'Tasso di Ritorno',
      averageRating: 'Valutazione Media',
      recommendations: 'Raccomandazioni',
      newPatients: 'Nuovi Pazienti',
      responseTime: 'Tempo di Risposta',
      complaints: 'Reclami',
      loyalty: 'Fidelizzazione'
    },
    deltaSuffix: 'punti',
    metricsUnavailable: 'metrica non disponibile',
    lineTitle: 'Evoluzione del NPS',
    lineSubtitle: 'Punteggio NPS mensile di soddisfazione',
    donutTitle: 'Origine dei Pazienti',
    donutSubtitle: 'Come i pazienti ci trovano',
    categorySatisfaction: {
      title: 'Soddisfazione per categoria',
      subtitle: 'Distribuzione della soddisfazione per categoria',
      emptyText: 'Struttura disponibile in attesa di categorizzazione dei feedback',
      linkNote: 'Le categorie di soddisfazione non hanno ancora dati strutturati. Vedi studi: {path}.'
    },
    recentFeedbacks: { title: 'Feedback Recenti', subtitle: 'Ultimi feedback di soddisfazione' },
    seeAll: 'Vedi tutto',
    item: { patient: 'Paziente' },
    badge: { procedure: 'Procedura' },
    feedback: {
      sampleExcellentResults: 'Esperienza eccellente, risultati percepibili.'
    }
  },
  lookups: {
    patient_origin: {
      indication: 'Indicazione',
      google_ads: 'Google Ads',
      google_search: 'Ricerca Google',
      social_media: 'Social Media',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Eventi',
      partnerships: 'Partnership',
      website: 'Sito Web',
      others: 'Altro'
    }
  },
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Panoramica della tua clinica estetica',
    cards: {
      monthlyRevenue: 'Ricavi Mensili',
      appointments: 'Appuntamenti',
      averageTicket: 'Ticket Medio',
      nps: 'Punteggio NPS',
      confirmed: 'Confermati',
      noShow: 'Assenti',
      conversionRate: 'Tasso di Conversione',
      newPatients: 'Nuovi Pazienti',
      pending: 'In attesa',
      cancelled: 'Annullati',
      rescheduled: 'Riprogrammati'
    },
    tabs: {
      title: 'Playground delle schede',
      subtitle: 'Configura varianti di navigazione',
      centered: 'centrata',
      animated: 'animata',
      count: 'Quantità',
      disableTab2: 'Disabilita scheda 2',
      tab: 'Scheda',
      content: 'Contenuto',
      presetDashboard: 'Dashboard',
      presetCardVertical: 'Card verticale',
      presetMany: 'Molte schede',
      presetCentered: 'Linea centrata'
    },
    tags: {
      title: 'Playground di Tag & Badge',
      subtitle: 'Personalizza esempi visivi',
      tagText: 'Testo del tag',
      closable: 'chiudibile',
      dot: 'punto',
      count: 'conteggio',
      overflowCount: 'limite extra',
      previewTag: 'Tag di esempio',
      previewBadge: 'Badge di esempio',
      badgeTarget: 'Target del badge',
      status: 'Stato',
      presetSuccess: 'Successo',
      presetWarningDot: 'Avviso con punto',
      presetCounter: 'Contatore 120/99'
    },
    lineTitle: 'Ricavi vs Appuntamenti',
    lineSubtitle: 'Evoluzione mensile di ricavi e procedure',
    donutTitle: 'Procedure più eseguite (quantità)',
    donutSubtitle: 'Distribuzione per tipo di procedura',
    barTitle: 'Appuntamenti della settimana',
    barSubtitle: 'Confermati vs Assenti al giorno',
    points: 'pt',
    upTo: 'fino a',
    forecast: 'previsione',
    mobile: { normal: 'Normale', compact: 'Compatto' }
  },
  dashboardV2: {
    viewType: 'Tipo di visualizzazione',
    perPatient: 'per paziente',
    lineTitle: 'Evoluzione di Ricavi e Appuntamenti',
    lineSubtitle: 'Dettaglio degli ultimi 6 mesi',
    nextBirthdays: 'Prossimi Compleanni',
    nextBirthdaysSubtitle: 'Elenco dei compleanni in arrivo',
    emptyTitle: 'Niente qui!',
    emptyDesc: 'Nessun compleanno in questo periodo',
    financeBalance: 'Bilancio Finanziario',
    financeBalanceSubtitle: 'Riepilogo annuale di entrate e uscite',
    currentBalance: 'Saldo Attuale',
    income: 'Entrate',
    expenses: 'Uscite',
    balance: 'Saldo',
    cashflowTitle: 'Flusso di Cassa',
    cashflowSubtitle: 'Sintesi annuale del flusso',
    donutTitle: 'Procedure più eseguite',
    donutSubtitle: 'Analisi dettagliata per tipo',
    lastAppointments: 'Ultimi appuntamenti',
    lastAppointmentsSubtitle: 'Stato e valori degli appuntamenti',
    viewFull: 'Vista Completa',
    viewCompact: 'Vista Compatta',
    unknown: 'Sconosciuto'
  },
  settings: {
    title: 'Impostazioni',
    subtitle: 'Personalizza identità e preferenze della clinica',
    saveChanges: 'Salva modifiche',
    domain: 'Dominio Aziendale',
    tabs: {
      general: 'Generale',
      company: 'Azienda',
      notifications: 'Notifiche',
      proceduresCategory: 'Categorie di Procedure',
      apiKeys: 'Chiavi API',
      anamnesis: 'Anamnesi'
    },
    proceduresCategory: {
      create_button: '+ Crea nuovo',
      create_title: 'Nuova categoria',
      create_subtitle: 'Crea una nuova categoria di procedure',
      edit_title: 'Modifica categoria',
      edit_subtitle: 'Aggiorna le informazioni della categoria'
    },
    loginScreenPreview: 'Anteprima schermata di accesso',
    brandIdentity: 'Identità del Brand',
    corporateName: 'Ragione Sociale',
    brandColors: 'Colori del Brand',
    color: {
      brand: 'Colore del Brand',
      primary: 'Primario',
      secondary: 'Secondario',
      highlight: 'Evidenziazione',
      textGeneral: 'Testo (Generale)',
      textSoft: 'Testo (Soft)',
      brandGradient: 'Gradiente del Brand',
      bgLogin: 'Sfondo Login (Gradiente)'
    },
    brandImages: 'Immagini del Brand',
    image: {
      logo: 'Logo',
      loginBackground: 'Sfondo della schermata di Login'
    },
    clinicInfo: 'Informazioni della Clinica',
    unitName: 'Nome dell’Unità',
    contactEmail: 'Email di Contatto',
    phone: 'Telefono',
    timezone: 'Fuso orario',
    timezones: { sao_paulo_utc3: 'San Paolo (UTC-3)' },
    address: 'Indirizzo',
    openingHours: 'Orari di Apertura',
    repeatHours: 'Ripeti orari',
    replicateSchedule: 'Replica a tutti i giorni',
    scheduleReplicated: 'Orario replicato a tutti i giorni',
    days: {
      segunda: 'Lunedì',
      terça: 'Martedì',
      quarta: 'Mercoledì',
      quinta: 'Giovedì',
      sexta: 'Venerdì',
      sabado: 'Sabato',
      domingo: 'Domenica'
    },
    open: 'Apri',
    close: 'Chiudi',
    closed: 'Chiuso',
    notificationPrefs: 'Preferenze di Notifica',
    alertEmail: 'Avvisi via Email',
    alertEmailDesc: 'Ricevi notifiche via email su eventi importanti.',
    alertMessage: 'Avvisi via Messaggi',
    alertMessageDesc: 'Ricevi notifiche tramite WhatsApp/SMS.',
    alertReminders: 'Promemoria Appuntamenti',
    alertRemindersDesc: 'Invia promemoria automatici per gli appuntamenti.',
    alertMarketing: 'Comunicazioni di Marketing',
    alertMarketingDesc: 'Ricevi campagne e promozioni per i pazienti.',
    anamnesis: {
      title: 'Anamnesi',
      subtitle: 'Gestisci le domande di anamnesi per i tuoi pazienti',
      tabs: {
        active: 'Attive',
        global: 'Globali',
        business: 'Azienda',
        unit: 'Unità'
      },
      active: {
        title: 'Domande Attive',
        subtitle: 'Domande attualmente in uso',
        empty: 'Nessuna domanda attiva trovata'
      },
      global: {
        title: 'Domande Globali',
        subtitle: 'Domande disponibili globalmente nel sistema',
        empty: 'Nessuna domanda globale trovata'
      },
      business: {
        title: 'Domande dell\'Azienda',
        subtitle: 'Domande specifiche per questa azienda',
        comingSoon: 'Prossimamente'
      },
      unit: {
        title: 'Domande dell\'Unità',
        subtitle: 'Domande specifiche per questa unità',
        comingSoon: 'Prossimamente'
      },
      required: 'Obbligatoria',
      optional: 'Opzionale',
      options: 'opzioni',
      types: {
        text: 'Testo',
        longText: 'Testo Lungo',
        yesNo: 'Sì/No',
        singleSelect: 'Selezione Singola',
        multipleSelect: 'Selezione Multipla'
      },
      activateForBusiness: 'Attiva per Azienda',
      activateForUnit: 'Attiva per Unità'
    }
  },
  stat: {
    vsPrevMonth: 'rispetto al mese precedente',
    noChange: 'Senza variazioni',
    improved: 'Migliorato rispetto al periodo precedente',
    worsened: 'Peggiorato rispetto al periodo precedente'
  },
  themeBuilder: {
    tabs: {
      full: 'Tema completo',
      filtered: 'Filtrato per tavolozza e aspetto',
    },
    title: 'Generatore di temi',
    themeLabel: 'Tema',
    paletteLabel: 'Tavolozza colori:',
    appearanceLabel: 'Aspetto',
    bg1: 'Sfondo 1',
    bg2: 'Sfondo 2',
    bg3: 'Sfondo 3',
    copyJson: 'Copia JSON',
    copied: 'Copiato!',
    globalAppearance: 'Aspetto globale',
    allPalettes: 'Tutte',
    applyAdjustments: 'Applica regolazioni',
    appearances: {
      solid: 'Solido',
      outline: 'Contorno',
      soft: 'Morbido',
      ghost: 'Fantasma',
      light: 'Chiaro',
      dark: 'Scuro',
      highContrast: 'Alto contrasto',
      christmas: 'Natale',
      newYear: 'Anno Nuovo',
    },
    componentExamples: {
      subtitle: 'Test di anteprima dei componenti del tema',
      cardTitle: 'Titolo della scheda',
      cardSubtitle: 'Sottotitolo della scheda',
      cardContent: 'Contenuto della scheda',
      cardOtherContent: 'Altro contenuto della scheda',
    },
    main: {
      name: 'Nome del tema:',
      description: 'Descrizione del tema',
      status: 'Stato del tema:',
      active: 'Attivo',
      inactive: 'Inattivo',
      primary: 'Colore primario:',
      secondary: 'Colore secondario:',
      bright: 'Colore luminoso:',
      background: 'Colore di sfondo:',
      reset: 'Reimposta',
    },
    colorFields: {
      background: 'Sfondo:',
      text: 'Testo:',
      border: 'Bordo:',
      shadow: 'Ombra:',
      title: 'Titolo:',
      subtitle: 'Sottotitolo:',
      icon: 'Icona principale:',
      emphasis: 'Enfasi:',
    },
  },
  finance: {
    title: 'Metriche finanziarie',
    subtitle: 'Monitora le prestazioni finanziarie della clinica',
    cards: {
      totalRevenue: 'Ricavi Totali',
      recurringRevenue: 'Ricavi Ricorrenti',
      averageTicket: 'Ticket Medio',
      growth: 'Crescita',
      newRevenue: 'Nuovi Ricavi',
      conversion: 'Conversione',
      pendingValue: 'Valore in Sospeso',
      profitMargin: 'Margine di Profitto'
    },
    areaTitle: 'Ricavi Ricorrenti vs Nuovi',
    areaSubtitle: 'Evoluzione per tipologia',
    donutTitle: 'Metodi di Pagamento',
    donutSubtitle: 'Distribuzione per metodo di pagamento',
    barTitle: 'Ricavi per Procedura',
    barSubtitle: 'Ricavi e sessioni per tipologia',
    recentTransactions: 'Transazioni Recenti',
    recentSubtitle: 'Ultimi movimenti',
    seeAll: 'Vedi tutto',
    patient: 'Paziente',
    series: { recurring: 'Ricorrente', new: 'Nuovo', revenue: 'Fatturato', sessions: 'Sessioni' },
    paymentMethods: { credit_card: 'Carta di credito', pix: 'Pix' }
  },
  reports: {
    title: 'Report',
    subtitle: 'Analisi ed esportazioni',
    exportPdf: 'Esporta PDF',
    cards: {
      totalRevenue: 'Ricavi Totali',
      appointments: 'Appuntamenti',
      newPatients: 'Nuovi Pazienti',
      averageTicket: 'Ticket Medio'
    },
    areaTitle: 'Ricavi Mensili',
    areaSubtitle: 'Evoluzione per mese',
    donutTitle: 'Procedure',
    donutSubtitle: 'Distribuzione delle procedure',
    topProcedures: 'Top Procedure',
    topProceduresSubtitle: 'Più eseguite',
    barTitle: 'Quantità per Mese',
    barSubtitle: 'Totale mensile',
    procedures: {
      modeladora360: 'Modeladora 360',
      limpezaPele: 'Pulizia della Pelle',
      massagemRelaxante: 'Massaggio Rilassante',
      drenagemLinfatica: 'Drenaggio Linfatico',
      consultaPreventiva: 'Consulto Preventivo'
    },
    series: { revenue: 'Fatturato', sessions: 'Sessioni', recurring: 'Ricorrente', new: 'Nuovo' },
    paymentMethods: { credit_card: 'Carta di credito', pix: 'Pix' },
    topBadge: 'Top',
    performedCount: '{count} procedure eseguite'
  },
  metrics: {
    title: 'Metriche operative',
    subtitle: 'Monitora le prestazioni operative della clinica',
    cards: {
      totalAppointments: 'Appuntamenti Totali',
      confirmationRate: 'Tasso di Conferma',
      noShowRate: 'Tasso di No-Show',
      reschedules: 'Riprogrammazioni',
      cancellations: 'Annullamenti',
      newPatients: 'Nuovi Pazienti',
      occupancyRate: 'Tasso di Occupazione',
      avgTimePerConsult: 'Tempo Medio/Consultazione'
    },
    deltaSuffix: 'p.p. vs settimana precedente',
    areaTitle: 'Evoluzione Settimanale',
    areaSubtitle: 'Monitoraggio settimanale degli appuntamenti',
    barTitle: 'Distribuzione per Orario',
    barSubtitle: 'Appuntamenti per fascia oraria',
    recentAppointments: 'Appuntamenti Recenti',
    series: {
      appointments: 'Appuntamenti',
      confirmed: 'Confermati',
      noShow: 'No-Show',
      cancelled: 'Annullati',
      rescheduled: 'Riprogrammati'
    }
  },
  roles: {
    title: 'Ruoli',
    subtitle: 'Gestisci i ruoli di accesso',
    searchPlaceholder: 'Cerca ruoli...',
    newRole: 'Nuovo Ruolo',
    createTitle: 'Crea Ruolo',
    createSubtitle: 'Crea un nuovo ruolo di accesso',
    editTitle: 'Modifica Ruolo',
    editSubtitle: 'Aggiorna ruolo di accesso',
    roleName: 'Nome del Ruolo',
    slug: 'Slug',
    description: 'Descrizione',
    placeholders: { roleName: 'Admin', slug: 'admin', description: 'Permessi amministrativi' },
    created: 'Ruolo creato con successo',
    updated: 'Ruolo aggiornato con successo',
    saveFailed: 'Salvataggio fallito',
    invalidData: 'Dati non validi'
  },
  pagination: { page: 'Pagina', of: 'di', itemsPerPage: 'Elementi per pagina:', prev: 'Precedente', next: 'Successivo' },
  Commons: {
    button: {
      aplicar: 'Applica',
      editar: 'Modifica',
      ver: 'Visualizza',
      salvar: 'Salva',
      restaurar_padroes: 'Ripristina impostazioni predefinite',
      gradiente: 'Sfumatura',
      cor_solida: 'Colore solido',
      copiar_json: 'Copia JSON',
      exportar_css: 'Esporta CSS',
      fechar: 'Chiudi',
      horizontal: 'Orizzontale',
      vertical: 'Verticale',
      enviar: 'Invia',
      enviar_multiplos: 'Invia multipli',
      inbox: 'Posta in arrivo',
      zero: 'Zero',
      overflow_10: 'Overflow 10',
      overflow_99: 'Overflow 99',
      notificacoes: 'Notifiche',
      offset: 'Offset',
      custom_color: 'Colore personalizzato',
      adicionar_item: 'Aggiungi elemento',
      perfil_square: 'Profilo quadrato',
      inicial_circular: 'Iniziale circolare',
      imagem_grande: 'Immagine grande',
      emoji_pequeno: 'Emoji piccolo'
    },
    text: {
      recomendacoes_pre_sessao: 'Raccomandazioni Pre-Sessione',
      recomendacoes_pos_sessao: 'Raccomandazioni Post-Sessione',
      profissionais: 'Professionisti',
      sem_detalhes: 'Nessun dettaglio',
      tema_claro: 'Tema chiaro',
      tema_escuro: 'Tema scuro',
      resultado: 'Risultato',
      resultado_1: 'Risultato 1',
      resultado_2: 'Risultato 2',
      plano_ativo: 'Piano Attivo:'
    },
    heading: {
      resultado_final: 'Risultato Finale'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Risultati della ricerca'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Nessuna Raccomandazione Pre/Post Sessione',
              sem_recomendacoes_pre_sessao: 'Nessuna Raccomandazione Pre-Sessione',
              sem_recomendacoes_pos_sessao: 'Nessuna Raccomandazione Post-Sessione'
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
          periodo_de_teste: 'Periodo di Prova'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'Sfondo di Accesso'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: 'Sei sicuro di voler eliminare il periodo {start} - {end}?'
        }
      }
    }
  }
};

export default itIT;
