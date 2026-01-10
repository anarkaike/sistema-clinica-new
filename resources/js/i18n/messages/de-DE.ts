import { MessageSchema } from '../index';
const deDE: MessageSchema = {
  entities: {
    business: {
      name: {
        label: 'Firmenname',
        placeholder: 'Clinica Care GmbH'
      }
    },
    marketVertical: {
      label: 'Markt',
      placeholder: 'Markt auswählen'
    },
    user: {
      name: {
        label: 'Vollständiger Name',
        placeholder: 'Max Mustermann'
      },
      email: {
        label: 'E‑Mail',
        placeholder: 'E‑Mail',
      },
      password: {
        label: 'Passwort',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: 'Passwort wiederholen',
        placeholder: '••••••',
      },
      role: {
        label: 'Rolle',
        placeholder: 'Rolle auswählen'
      }
    }
  },
  period: {
    today: 'Heute',
    yesterday: 'Gestern',
    beforeYesterday: 'Vorgestern',
    dayBeforeYesterday: 'Vorgestern',
    oneDay: '1 Tag',
    last3Days: 'Letzten 3 Tage',
    threeDays: '3 Tage',
    last5Days: 'Letzten 5 Tage',
    fiveDays: '5 Tage',
    last7Days: 'Letzten 7 Tage',
    sevenDays: '7 Tage',
    thisWeek: 'Diese Woche',
    lastWeek: 'Letzte Woche',
    twoWeeksAgo: 'Vorletzte Woche',
    monSun: 'Mo bis So',
    last15Days: 'Letzten 15 Tage',
    fifteenDays: '15 Tage',
    last30Days: 'Letzten 30 Tage',
    thirtyDays: '30 Tage',
    last60Days: 'Letzten 60 Tage',
    sixtyDays: '60 Tage',
    last90Days: 'Letzten 90 Tage',
    ninetyDays: '90 Tage',
    thisMonth: 'Diesen Monat',
    lastMonth: 'Letzten Monat',
    twoMonthsAgo: 'Vorletzten Monat',
    firstLast: '1. bis letzter Tag',
    thisYear: 'Dieses Jahr',
    janDec: 'Jan bis Dez',
    select: 'Zeitraum auswählen',
    startDate: 'Startdatum',
    endDate: 'Enddatum'
  },
  app: {
    title: 'Anwendungsname',
    welcome: 'Willkommen',
  },
  time: {
    selectTime: 'Uhrzeit auswählen',
    rangeLabel: 'Zeitintervall'
  },
  date: {
    selectLabel: 'Datum auswählen'
  },
  common: {
    lastSync: 'Letzte Synchronisierung',
    density: {
      title: 'Layoutdichte',
      compact: {
        title: 'Kompakt',
        description: 'Mehr Informationen auf weniger Raum anzeigen'
      },
      normal: {
        title: 'Normal',
        description: 'Ausgewogenheit zwischen Inhalt und Abstand'
      },
      spacious: {
        title: 'Weit',
        description: 'Mehr Luft zwischen den Elementen'
      },
      auto: {
        title: 'Automatisch',
        description: 'Verwendet deine Profileinstellung'
      }
    }
  },
  filters: {
    title: 'Filter',
    clearAll: 'Filter löschen',
    clear: 'Löschen',
    searchPlaceholder: 'Suchen...',
    noneActive: 'Keine aktiven Filter',
    selectCategoryHint: 'Wähle eine Kategorie aus, um zu beginnen',
    summary: 'Zusammenfassung',
    period: 'Zeitraum',
    dermatology: 'Dermatologie',
    aesthetic: 'Ästhetik',
    select: 'Auswählen'
  },
  profile: {
    title: 'Profil',
    subtitle: 'Passe persönliche Einstellungen und Sicherheit an',
    labels: { notAvailable: 'Nicht verfügbar' },
    overview: {
      title: 'Kontoübersicht',
      lastAccess: 'Letzter Zugriff',
      memberSince: 'Mitglied seit',
      currentPlan: 'Aktueller Plan',
      currentBusiness: 'Unternehmen',
      roleFallback: 'Mitglied',
      trialPlan: 'Testphase'
    },
    session: {
      title: 'Sitzungsdaten',
      subtitleEmpty: 'Kein Mandant ausgewählt',
      refresh: 'Kontext aktualisieren',
      forceRefresh: 'Synchronisierung erzwingen',
      business: 'Unternehmen',
      unit: 'Geschäftseinheit',
      permissions: 'Berechtigungen',
      statusLabel: 'Status: {status}',
      lastSync: 'Letzte Synchronisierung: {date}',
      neverSynced: 'Noch nie synchronisiert',
      unknownBusiness: 'Unbenanntes Unternehmen'
    },
    security: {
      title: 'Sicherheit & Zugriff',
      lastPasswordChange: 'Letzter Passwortwechsel',
      activeSessions: 'Aktive Sitzungen',
      activeSessionsDescription: 'Sitzungen im Web und in Integrationen',
      changePassword: 'Passwort ändern',
      revokeSessions: 'Sitzungen widerrufen'
    },
    preferences: {
      title: 'Persönliche Präferenzen',
      subtitle: 'Sprache, Dichte und Theme',
      appearanceLabel: 'Darstellungsmodus',
      appearance: {
        options: {
          system: 'System folgen',
          light: 'Hell',
          dark: 'Dunkel'
        }
      },
      densityLabel: 'Layoutdichte',
      density: {
        compact: 'Kompakt (engere Listen und Tabellen)',
        cozy: 'Komfortabel (Standardabstand)'
      },
      toggleDensity: 'Dichte wechseln',
      localeLabel: 'Oberflächensprache',
      localeHint: 'Gilt für die gesamte Plattform'
    },
    notifications: {
      title: 'Benachrichtigungen',
      subtitle: 'E-Mail- und Push-Hinweise steuern',
      items: {
        security: 'Sicherheitswarnungen',
        securityDesc: 'Loginversuche, Passwort- und MFA-Änderungen.',
        product: 'Produktnews',
        productDesc: 'Roadmap-Updates, Release Notes und Beta-Funktionen.',
        reminders: 'Operative Erinnerungen',
        remindersDesc: 'Tägliche Hinweise zu Terminen und Patienten.',
        marketing: 'Marketing-Tipps',
        marketingDesc: 'Wachstums- und Umsatz-Playbooks.'
      }
    },
    integrations: {
      title: 'Integrationen & Tokens',
      subtitle: 'Persönliche Tokens und Schlüssel verwalten',
      graphqlDesc: 'Zugriffstoken für die Nutzung im GraphQL Playground.',
      webhookDesc: 'Signatur zur Validierung eingehender Webhooks.',
      copyToken: 'Token kopieren',
      emptyState: 'Erstelle ein Token für Automatisierungen oder externe BI.'
    }
  },
  avatar: { profile: 'Profil', settings: 'Einstellungen', logout: 'Abmelden' },
  menu: {
    dashboard: 'Dashboard',
    general: 'Allgemein',
    dashboardV2: 'Dashboard V2',
    metrics: 'Betriebskennzahlen',
    finance: 'Finanzen',
    reports: 'Berichte',
    patientExperience: 'Patientenerfahrung',
    agenda: 'Agenda',
    orders: 'Bestellungen',
    patients: 'Patienten',
    docs: 'Dokumente',
    settings: 'Einstellungen',
    settingsGeneral: 'Allgemein',
    settingsPackages: 'Pakete',
    settingsProcedures: 'Verfahren',
    servicePackages: 'Servicepakete',
    settingsServices: 'Dienste',
    settingsUsers: 'Benutzer',
    settingsApi: 'API-Referenz',
    components: 'Komponenten',
    apiDocs: 'API-Dokumentation',
    themeBuilder: 'Theme-Builder',
    sales: 'Verkäufe',
    transactions: 'Transaktionen',
    roles: 'Rollen'
  },
  appearance: { light: 'Hell', dark: 'Dunkel' },
  auth: {
    login: 'Anmelden',
    register: 'Registrieren',
    username: 'Benutzername',
    password: 'Passwort',
    registerBusiness: 'Registrieren',
    backToLogin: 'Zurück zur Anmeldung',
    unitEmail: 'Einheit E-Mail',
    yourName: 'Ihr Name',
    seuEmail: 'Ihre E-Mail',
    passwordConfirm: 'Passwort bestätigen',
    sendResetLink: 'Passwort zurücksetzen',
    forgotPassword: 'Passwort vergessen',
    creatingSession: 'Sitzung wird erstellt...'
  },
  components: {
    catalog: {
      title: 'Komponentenkatalog',
      subtitle: 'UI-Komponenten Übersicht',
      tabs: {
        buttons: 'Buttons',
        modals: 'Modale',
        form: 'Formulare',
        avatar: 'Avatar',
        tabs: 'Tabs',
        tagsBadges: 'Tags & Badges',
        notifications: 'Benachrichtigungen',
        collapse: 'Einklappen',
        stats: 'Statistiken',
        charts: 'Diagramme',
        icons: 'Icons'
      }
    },
    buttons: {
      title: 'Buttons',
      subtitle: 'Button-Variationen und Zustände'
    },
    notifications: {
      titleHeader: 'Benachrichtigungen',
      subtitleHeader: 'Beispiele und Presets',
      types: 'Typen',
      typesSubtitle: 'Erfolg, Fehler, Warnung, Info',
      positions: 'Positionen',
      positionsSubtitle: 'Bildschirmecken',
      duration: 'Dauer',
      durationSubtitle: 'Automatische Schließzeit',
      auto4s: 'Auto 4s',
      long10s: 'Lang 10s',
      noAutoClose: 'Kein Auto‑Close',
      closableStyle: 'Schließbar & Stil',
      closableStyleSubtitle: 'Nachrichten mit X und benutzerdefiniertem Stil',
      closable: 'Schließbar',
      styled: 'Stilisiert',
      updateByKey: 'Nach Schlüssel aktualisieren',
      updateContent: 'Inhalt einer offenen Benachrichtigung aktualisieren',
      open: 'Öffnen',
      update: 'Aktualisieren',
      multiple: 'Mehrere',
      batch: 'Batch',
      open5: '5 öffnen',
      open5Long: '5 öffnen (lang)',
      messageOf: 'Nachricht: {type}',
      positionOf: 'Position: {pos}',
      content: 'Beispielinhalt',
      durationOf: 'Dauer: {d}s',
      closeableDesc: 'Vom Benutzer schließbar',
      customStyle: 'Mit benutzerdefiniertem Stil',
      loading: 'Wird geladen...',
      wait: 'Bitte warten...',
      done: 'Fertig',
      updated: 'Aktualisiert',
      saved: 'Erfolgreich gespeichert',
      savedDesc: 'Änderungen gespeichert',
      serverError: 'Serverfehler',
      tryLater: 'Später erneut versuchen',
      tip: 'Tipp',
      useFilters: 'Filter verwenden, um die Suche zu verfeinern',
      warning: 'Achtung',
      pendingConfig: 'Ausstehende Konfigurationen',
      deleted: 'Gelöscht',
      deletedDesc: 'Eintrag erfolgreich gelöscht',
      confirmSave: 'Speichern bestätigen?'
    },
    form: {
      selectFile: 'Auswählen',
      draggerClickOrDrag: 'Klicken oder ziehen Sie die Datei in diesen Bereich',
      draggerHint: 'Unterstützung für Einzel- oder Massenupload',
      preview: 'Vorschau',
      confirmDeleteTitle: 'Sind Sie sicher?',
      confirmDeleteMessage: 'Möchten Sie dieses Bild dauerhaft entfernen?'
    }
  },
  common: {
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
    lastSync: 'Letzte Synchronisation',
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
    monthsShort: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
    weekdaysShort: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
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
      consultaPreventivaPele: 'Präventive Hautberatung'
    },
    footerStats: {
      appointmentTotal: '{count} Termine',
      confirmedTotal: '{count} bestätigt',
      noShowTotal: '{count} nicht erschienen',
      canceledTotal: '{count} storniert'
    },
    density: {
      title: 'Layoutdichte',
      compact: {
        title: 'Kompakt',
        description: 'Mehr Informationen auf weniger Platz'
      },
      normal: {
        title: 'Normal',
        description: 'Balance zwischen Inhalt und Freiraum'
      },
      spacious: {
        title: 'Weit',
        description: 'Mehr Luft zwischen den Elementen'
      },
      auto: {
        title: 'Automatisch',
        description: 'Verwendet deine Profileinstellung'
      }
    }
  },
  report: { label: 'Bericht' },
  validation: {
    required: 'Pflichtfeld',
    required_fields: 'Bitte füllen Sie die Pflichtfelder aus',
    invalid: 'Ungültiger Wert',
    requiredField: '{field} ist erforderlich',
    invalidType: 'Ungültiger Typ',
    invalidString: 'Ungültige Zeichenkette',
    invalidNumber: 'Ungültige Nummer',
    email: 'Ungültige E-Mail-Adresse',
    url: 'Ungültige URL',
    minChars: 'Mindestens {count} Zeichen erforderlich',
    maxChars: 'Höchstens {count} Zeichen erlaubt',
    minItems: 'Mindestens {count} Elemente auswählen',
    maxItems: 'Höchstens {count} Elemente auswählen',
    tooSmall: 'Wert zu klein',
    tooBig: 'Wert zu groß',
  },
  navigation: {
    required: 'Pflichtfeld',
    required_fields: 'Bitte fülle die Pflichtfelder aus',
    invalid: 'Ungültiger Wert',
    requiredField: '{field} ist erforderlich',
    invalidType: 'Ungültiger Typ',
    invalidString: 'Ungültige Zeichenkette',
    invalidNumber: 'Ungültige Nummer',
    email: 'Ungültige E-Mail-Adresse',
    url: 'Ungültige URL',
    minChars: 'Mindestens {count} Zeichen erforderlich',
    maxChars: 'Höchstens {count} Zeichen erlaubt',
    minItems: 'Mindestens {count} Elemente auswählen',
    maxItems: 'Höchstens {count} Elemente auswählen',
    tooSmall: 'Wert zu klein',
    tooBig: 'Wert zu groß'
  },
  patients: {
    title: 'Patienten',
    subtitle: 'Patientenregistrierung und -historie verwalten',
    searchPlaceholder: 'Patienten suchen...',
    newPatient: 'Neuer Patient',
    createTitle: 'Patient erstellen',
    createSubtitle: 'Neuen Patienten erstellen',
    editTitle: 'Patient bearbeiten',
    editSubtitle: 'Patientendaten aktualisieren',
    fields: { name: 'Name', email: 'E‑Mail', phone: 'Telefon', birthDate: 'Geburtsdatum' },
    placeholders: { name: 'Max Mustermann' },
    created: 'Patient erfolgreich erstellt',
    updated: 'Patient erfolgreich aktualisiert',
    saveFailed: 'Speichern fehlgeschlagen',
    filters: {
      status: 'Status',
      origin: 'Herkunft',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum'
    },
    tooltips: {
      refreshButton: {
        title: 'Kontext aktualisieren',
        description: 'Synchronisieren Sie die aktuellen Mandantendaten, bevor Sie die Seite prüfen.'
      },
      overviewRole: {
        title: 'Zugriffsebene',
        description: 'Zeigt das Benutzerprofil und die zugewiesenen Berechtigungen.'
      },
      overviewStatus: {
        title: 'Abo-Status',
        description: 'Gibt an, ob dieser Sitzplatz aktiv, ausstehend oder gesperrt ist.'
      },
      overviewLastAccess: {
        title: 'Letzte Anmeldung',
        description: 'Lokales Datum und Uhrzeit des letzten Zugriffs.'
      },
      overviewMemberSince: {
        title: 'Mitglied seit',
        description: 'Zeitpunkt, an dem der Benutzer dem Konto beigetreten ist.'
      },
      overviewCurrentPlan: {
        title: 'Aktueller Plan',
        description: 'Zeigt das Abonnement oder die Testphase des Unternehmens.'
      },
      overviewBusiness: {
        title: 'Standardunternehmen',
        description: 'Mandant, der mit Ihrer aktuellen Sitzung verknüpft ist.'
      },
      sessionBusiness: {
        title: 'Unternehmenskontext',
        description: 'Geladene Daten des Unternehmens für diese Sitzung.'
      },
      sessionUnit: {
        title: 'Standort/Einheit',
        description: 'Standort, der den operativen Kontext definiert.'
      },
      sessionPermissions: {
        title: 'Berechtigungsbereich',
        description: 'Profil und Status, die auf Aktionen dieser Sitzung angewendet werden.'
      },
      forceRefresh: {
        title: 'Synchronisierung erzwingen',
        description: 'Aktualisiert Kontext und Berechtigungen sofort.'
      },
      changePassword: {
        title: 'Passwort ändern',
        description: 'Öffnet die Sicherheitseinstellungen zur Aktualisierung des Passworts.'
      },
      revokeSessions: {
        title: 'Sitzungen widerrufen',
        description: 'Beendet andere aktive Sitzungen und authentifizierte Integrationen.'
      },
      localeSelect: {
        title: 'Sprache der Oberfläche',
        description: 'Wählen Sie, in welcher Sprache Menüs und Meldungen erscheinen.'
      },
      notifications: {
        security: {
          title: 'Sicherheitswarnungen',
          description: 'Erhalten Sie Hinweise zu Logins, MFA und Passwortänderungen.'
        },
        product: {
          title: 'Produktneuigkeiten',
          description: 'Bleiben Sie über Releases und Roadmap-Updates informiert.'
        },
        reminders: {
          title: 'Operative Erinnerungen',
          description: 'Aktivieren Sie Hinweise für Termine, Patienten und tägliche Aufgaben.'
        },
        marketing: {
          title: 'Marketing-Tipps',
          description: 'Ideen für Kampagnen, Neukunden und Umsatzwachstum.'
        }
      }
    }
  },
  patients: {
    title: 'Patienten',
    subtitle: 'Patientenregister und ‑historie verwalten',
    createTitle: '+ Neuer Patient',
    tabs: { list: 'Patientenliste', recentProcedures: 'Aktuelle Verfahren' },
    metrics: { totalPatients: 'Gesamtzahl der Patienten', activePatients: 'Aktive Patienten', totalSpend: 'Gesamtausgaben', averageSpend: 'Durchschnittliche Ausgaben' },
    searchPlaceholder: 'Patienten nach Name, E‑Mail, Telefon suchen...',
    filters: { origin: 'Herkunft' }
  },
  users: {
    title: 'Benutzer',
    subtitle: 'Konten und Rollen verwalten',
    newUser: '+ Neuer Benutzer',
    searchPlaceholder: 'Benutzer nach Name, E‑Mail, Telefon suchen...',
    filters: {
      status: 'Status',
      profile: 'Profil',
      searchProfiles: 'Profile suchen',
      admin: 'Admin',
      operator: 'Operator',
      reception: 'Rezeption',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum',
      accessTime: 'Zugriffszeit',
      accessTimeRange: 'Zugriffszeitraum'
    },
    createTitle: 'Benutzer erstellen',
    createSubtitle: 'Neuen Benutzer anlegen',
    editTitle: 'Benutzer bearbeiten',
    editSubtitle: 'Benutzerdaten aktualisieren',
    fields: { name: 'Name', email: 'E‑Mail', phone: 'Telefon', role: 'Rolle' },
    placeholders: { name: 'Max Mustermann', role: 'admin' },
    selectUser: 'Benutzer auswählen',
    created: 'Benutzer erfolgreich erstellt',
    updated: 'Benutzer erfolgreich aktualisiert',
    saveFailed: 'Speichern fehlgeschlagen'
  },
  services: {
    title: 'Dienstleistungen',
    subtitle: 'Dienste und Verfahren verwalten',
    newService: '+ Neuer Dienst',
    searchPlaceholder: 'Dienste suchen...',
    createTitle: 'Dienst erstellen',
    createSubtitle: 'Neuen Dienst erstellen',
    editTitle: 'Dienst bearbeiten',
    editSubtitle: 'Dienst aktualisieren',
    status: 'Status',
    fields: { name: 'Name', description: 'Beschreibung', duration: 'Dauer', price: 'Preis', pricePromotional: 'Aktionspreis', active: 'Aktiv', packageOnly: 'Nur im Paket', status: 'Status', category: 'Kategorie', image: 'Bild', minSessions: 'Mindestsitzungen', maxSessions: 'Erwartete Sitzungen', preSessionRecommendations: 'Empfehlungen vor der Sitzung', postSessionRecommendations: 'Empfehlungen nach der Sitzung', professionals: 'Welche Fachkräfte bieten diesen Service an?' },
    registeredNewProcedure: 'Neues Verfahren registriert "<b>{name}</b>"',
    newProcedure: 'Neues Verfahren',
    tooltips: {
      procedureValue: 'Verfahrenswert',
      procedureDuration: 'Verfahrensdauer',
      recommendedSessions: 'Empfohlene/erwartete Sitzungsmengen für die Behandlung',
      additionalForPackages: 'Zusätzliches Verfahren für Behandlungspakete'
    },
    sessions: {
      upTo: 'Bis zu etwa {count} Sitzungen',
      atLeast: 'Mindestens {count} Sitzungen',
      range: '{min} bis {max} Sitzungen',
      multiple: '{count} Sitzungen',
      single: '{count} Sitzung'
    },
    placeholders: { name: 'Lymphdrainage' },
    categoryPlaceholder: 'Kategorie',
    selectService: 'Dienst auswählen',
    created: 'Dienst erfolgreich erstellt',
    updated: 'Dienst erfolgreich aktualisiert',
    saveFailed: 'Speichern fehlgeschlagen',
    filters: {
      status: 'Status',
      profile: 'Profil',
      searchProfiles: 'Profile suchen',
      admin: 'Admin',
      operator: 'Betreiber',
      reception: 'Empfang',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum',
      accessTime: 'Zugriffszeit',
      accessTimeRange: 'Zugriffszeitbereich'
    },
    emptyState: {
      title: 'Keine Verfahren registriert',
      description: 'Beginnen Sie mit der Organisation Ihrer Dienste, indem Sie das erste Verfahren registrieren. Verwalten Sie Preise, Dauer, Sitzungen und vieles mehr an einem Ort.',
      actionButton: 'Erstes Verfahren registrieren'
    }
  },
  servicePackages: {
    title: 'Dienstleistungspakete',
    subtitle: 'Dienstleistungspakete und Verfahren verwalten',
    titlePage: 'Dienstleistungspaket-Verwaltung',
    subtitlePage: 'Dienstleistungspakete und Verfahren verwalten',
    stats: {
      totalPackages: 'Gesamtpakete',
      topPackages: 'Top-Pakete',
      topScheduled: 'Am meisten geplant',
      topForgotten: 'Am meisten vergessen',
      deltaSuffix: 'inaktive Nutzer'
    },
    newPackage: 'Neues Paket',
    searchPlaceholder: 'Pakete nach Name oder Beschreibung suchen...',
    createTitle: 'Paket erstellen',
    createSubtitle: 'Neues Dienstleistungspaket erstellen',
    creatingNewPackage: 'Neues Dienstleistungspaket wird erstellt',
    creatingNewService: 'Neues Verfahren wird erstellt',
    editTitle: 'Paket bearbeiten',
    editSubtitle: 'Dienstleistungspaket aktualisieren',
    editPackage: 'Paket bearbeiten',
    editingPackage: 'Dienstleistungspaket wird bearbeitet',
    status: 'Status',
    itemsLabel: 'Artikel',
    addService: 'Hinzufügen',
    addNewService: 'Neues Verfahren registrieren',
    noDescription: 'Keine Beschreibung angegeben.',
    fields: {
      name: 'Name',
      description: 'Beschreibung',
      totalPrice: 'Gesamtpreis',
      discount: 'Rabatt',
      status: 'Status',
      service: 'Verfahren'
    },
    items: {
      title: 'Paketartikel',
      empty: 'Keine Artikel zum Paket hinzugefügt',
      addPrompt: 'Verfahren zum Paket hinzufügen:',
      addButton: 'Artikel hinzufügen',
      itemTotal: 'Artikelgesamt',
      item: 'Artikel',
      items: 'Artikel',
      unknownService: 'Unbekanntes Verfahren',
      fields: {
        service: 'Verfahren',
        price: 'Preis',
        sessions: 'Enthaltene Sitzungen',
        subtotal: 'Zwischensumme'
      }
    },
    registeredNewPackage: 'Neues Paket «<b>{name}</b>» registriert',
    tooltips: {
      packageValue: 'Paketwert',
      discountAmount: 'Rabattbetrag',
      itemsCount: 'Anzahl der Artikel im Paket'
    },
    filters: {
      status: 'Status',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum'
    },
    emptyState: {
      title: 'Keine Pakete registriert',
      description: 'Beginnen Sie mit der Organisation Ihrer Dienstleistungspakete, indem Sie das erste Paket registrieren. Verwalten Sie Werte, Rabatte und Artikel an einem Ort.',
      actionButton: 'Erstes Paket registrieren'
    },
    placeholders: { name: 'Werbeaktion-Paket' },
    created: 'Paket erfolgreich erstellt',
    updated: 'Paket erfolgreich aktualisiert',
    saveFailed: 'Speichern fehlgeschlagen'
  },
  agenda: {
    title: 'Terminkalender',
    subtitle: 'Termine und Verfügbarkeiten verwalten',
    viewDay: 'Tag',
    viewWeek: 'Woche',
    viewList: 'Liste',
    summary: 'Zusammenfassung',
    status: 'Status',
    professional: 'Fachkraft',
    searchProfessionals: 'Fachkräfte suchen',
    category: 'Kategorie',
    procedure: 'Prozedur',
    searchProcedures: 'Prozeduren suchen',
    period: 'Zeitraum',
    thisWeek: 'Diese Woche',
    thisMonth: 'Diesen Monat'
  },
  sales: {
    title: 'Verkäufe',
    subtitle: 'Verkäufe verwalten',
    searchPlaceholder: 'Verkäufe suchen...',
    fields: {
      total: 'Gesamtbetrag',
      discount: 'Rabatt',
      final: 'Endbetrag',
      status: 'Status',
      notes: 'Notizen',
      date: 'Datum',
      amount: 'Betrag',
      paymentMethod: 'Zahlungsmethode',
      quantity: 'Menge'
    },
    registerPayment: 'Zahlung registrieren'
  },
  roles: {
    title: 'Rollen',
    subtitle: 'Zugriffsrollen verwalten',
    searchPlaceholder: 'Rollen suchen...',
    newRole: 'Neue Rolle',
    createTitle: 'Rolle erstellen',
    createSubtitle: 'Eine neue Zugriffsrolle erstellen',
    editTitle: 'Rolle bearbeiten',
    editSubtitle: 'Zugriffsrolle aktualisieren',
    roleName: 'Rollenname',
    slug: 'Slug',
    description: 'Beschreibung',
    placeholders: { roleName: 'Admin', slug: 'admin', description: 'Vollständige administrative Berechtigungen' },
    created: 'Rolle erfolgreich erstellt',
    updated: 'Rolle erfolgreich aktualisiert',
    saveFailed: 'Speichern fehlgeschlagen',
    invalidData: 'Ungültige Daten'
  },
  transactions: { title: 'Transaktionen', subtitle: 'Transaktionen verwalten', searchPlaceholder: 'Transaktionen suchen...' },
  experience: {
    title: 'Patientenerlebnis',
    subtitle: 'Kennzahlen zur Zufriedenheit und Patientenbeziehung',
    actions: { feedback: 'Feedback', npsSurvey: 'NPS‑Umfrage' },
    cards: {
      npsScore: 'NPS‑Score',
      returnRate: 'Wiederkehrquote',
      averageRating: 'Durchschnittsbewertung',
      recommendations: 'Empfehlungen',
      newPatients: 'Neue Patienten',
      responseTime: 'Antwortzeit',
      complaints: 'Beschwerden',
      loyalty: 'Loyalität'
    },
    deltaSuffix: 'Punkte',
    metricsUnavailable: 'Metrik nicht verfügbar',
    lineTitle: 'NPS‑Entwicklung',
    lineSubtitle: 'Monatlicher Zufriedenheits‑NPS‑Score',
    donutTitle: 'Herkunft der Patienten',
    donutSubtitle: 'Wie Patienten uns finden',
    categorySatisfaction: {
      title: 'Zufriedenheit nach Kategorie',
      subtitle: 'Verteilung der Zufriedenheit nach Kategorie',
      emptyText: 'Struktur vorhanden, wartet auf Kategorisierung der Feedbacks',
      linkNote: 'Zufriedenheitskategorien haben noch keine strukturierten Daten. Siehe Studien: {path}.'
    },
    recentFeedbacks: { title: 'Aktuelle Feedbacks', subtitle: 'Neueste Zufriedenheits‑Feedbacks' },
    seeAll: 'Alle anzeigen',
    item: { patient: 'Patient' },
    badge: { procedure: 'Prozedur' },
    feedback: {
      sampleExcellentResults: 'Ausgezeichnete Erfahrung, wahrnehmbare Ergebnisse.'
    }
  },
  lookups: {
    patient_origin: {
      indication: 'Empfehlung',
      google_ads: 'Google Ads',
      google_search: 'Google/Suche',
      social_media: 'Soziale Medien',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Veranstaltungen',
      partnerships: 'Partnerschaften',
      website: 'Website',
      others: 'Andere'
    }
  },
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Übersicht über Kennzahlen und Leistung',
    cards: {
      monthlyRevenue: 'Monatlicher Umsatz',
      appointments: 'Termine',
      averageTicket: 'Durchschnittlicher Ticketwert',
      nps: 'NPS‑Score',
      confirmed: 'Bestätigt',
      noShow: 'Nicht erschienen',
      conversionRate: 'Konversionsrate',
      newPatients: 'Neue Patienten',
      pending: 'Ausstehend',
      cancelled: 'Abgesagt',
      rescheduled: 'Verschoben'
    },
    tabs: {
      title: 'Tabs-Playground',
      subtitle: 'Varianten der Navigation konfigurieren',
      centered: 'zentriert',
      animated: 'animiert',
      count: 'Anzahl',
      disableTab2: 'Tab 2 deaktivieren',
      tab: 'Tab',
      content: 'Inhalt',
      presetDashboard: 'Dashboard',
      presetCardVertical: 'Vertikale Karte',
      presetMany: 'Viele Tabs',
      presetCentered: 'Zentrierte Linie'
    },
    tags: {
      title: 'Tag- & Badge-Playground',
      subtitle: 'Visuelle Beispiele anpassen',
      tagText: 'Tag-Text',
      closable: 'schließbar',
      dot: 'Punkt',
      count: 'Zähler',
      overflowCount: 'Überlauf',
      previewTag: 'Tag-Vorschau',
      previewBadge: 'Badge-Vorschau',
      badgeTarget: 'Badge-Ziel',
      status: 'Status',
      presetSuccess: 'Erfolg',
      presetWarningDot: 'Warnung mit Punkt',
      presetCounter: 'Zähler 120/99'
    },
    lineTitle: 'Umsatz vs. Termine',
    lineSubtitle: 'Monatliche Entwicklung von Umsatz und Verfahren',
    donutTitle: 'Meist durchgeführte Verfahren (Anzahl)',
    donutSubtitle: 'Verteilung nach Verfahrenstyp',
    barTitle: 'Termine der Woche',
    barSubtitle: 'Bestätigt vs. Nicht erschienen pro Tag',
    points: 'Pkt',
    upTo: 'bis',
    forecast: 'Prognose',
    mobile: { normal: 'Normal', compact: 'Kompakt' }
  },
  dashboardV2: {
    viewType: 'Ansichtstyp',
    perPatient: 'pro Patient',
    lineTitle: 'Entwicklung von Umsatz und Terminen',
    lineSubtitle: 'Detaillierte Analyse der letzten 6 Monate',
    nextBirthdays: 'Bevorstehende Geburtstage',
    nextBirthdaysSubtitle: 'Liste der nächsten Geburtstage',
    emptyTitle: 'Hier gibt es nichts!',
    emptyDesc: 'Keine Geburtstage in diesem Zeitraum',
    financeBalance: 'Finanzieller Saldo',
    financeBalanceSubtitle: 'Jährliche Übersicht über Ein- und Ausgänge',
    currentBalance: 'Aktueller Saldo',
    income: 'Einnahmen',
    expenses: 'Ausgaben',
    balance: 'Saldo',
    cashflowTitle: 'Cashflow',
    cashflowSubtitle: 'Jährliche Cashflow-Zusammenfassung',
    donutTitle: 'Meist durchgeführte Verfahren',
    donutSubtitle: 'Detaillierte Analyse nach Typ',
    lastAppointments: 'Letzte Termine',
    lastAppointmentsSubtitle: 'Status und Werte der Termine',
    unknown: 'Unbekannt',
    viewFull: 'Volle Ansicht',
    viewCompact: 'Kompakte Ansicht'
  },
  settings: {
    title: 'Einstellungen',
    subtitle: 'Identität und Präferenzen der Klinik anpassen',
    saveChanges: 'Änderungen speichern',
    domain: 'Unternehmensdomäne',
    tabs: {
      general: 'Allgemein',
      company: 'Unternehmen',
      notifications: 'Benachrichtigungen',
      proceduresCategory: 'Verfahrenskategorien',
      apiKeys: 'API‑Schlüssel',
      anamnesis: 'Anamnese'
    },
    proceduresCategory: {
      create_button: '+ Neu erstellen',
      create_title: 'Neue Kategorie',
      create_subtitle: 'Erstellen Sie eine neue Verfahrenskategorie',
      edit_title: 'Kategorie bearbeiten',
      edit_subtitle: 'Aktualisieren Sie die Kategorieinformationen'
    },
    loginScreenPreview: 'Vorschau des Anmeldebildschirms',
    brandIdentity: 'Markenidentität',
    corporateName: 'Firmenname',
    brandColors: 'Markenfarben',
    color: {
      brand: 'Markenfarbe',
      primary: 'Primär',
      secondary: 'Sekundär',
      highlight: 'Hervorhebung',
      textGeneral: 'Text (Allgemein)',
      textSoft: 'Text (Sanft)',
      brandGradient: 'Markenverlauf',
      bgLogin: 'Login‑Hintergrund (Verlauf)'
    },
    brandImages: 'Markenbilder',
    image: {
      logo: 'Logo',
      loginBackground: 'Login‑Hintergrund'
    },
    clinicInfo: 'Unternehmensinformationen',
    unitName: 'Einheitsname',
    contactEmail: 'Kontakt‑E‑Mail',
    phone: 'Telefon',
    timezone: 'Zeitzone',
    timezones: { sao_paulo_utc3: 'São Paulo (UTC-3)' },
    address: 'Adresse',
    openingHours: 'Öffnungszeiten',
    repeatHours: 'Zeiten wiederholen',
    replicateSchedule: 'Auf alle Tage replizieren',
    scheduleReplicated: 'Zeitplan auf alle Tage repliziert',
    days: {
      segunda: 'Montag',
      terça: 'Dienstag',
      quarta: 'Mittwoch',
      quinta: 'Donnerstag',
      sexta: 'Freitag',
      sabado: 'Samstag',
      domingo: 'Sonntag'
    },
    open: 'Öffnen',
    close: 'Schließen',
    closed: 'Geschlossen',
    notificationPrefs: 'Benachrichtigungseinstellungen',
    alertEmail: 'E‑Mail‑Warnungen',
    alertEmailDesc: 'E‑Mail‑Benachrichtigungen zu wichtigen Ereignissen erhalten.',
    alertMessage: 'Nachrichten‑Warnungen',
    alertMessageDesc: 'Benachrichtigungen über WhatsApp/SMS erhalten.',
    alertReminders: 'Terminerinnerungen',
    alertRemindersDesc: 'Automatische Erinnerungen für Termine senden.',
    alertMarketing: 'Marketing‑Kommunikation',
    alertMarketingDesc: 'Kampagnen und Aktionen für Patienten erhalten.',
    anamnesis: {
      title: 'Anamnese',
      subtitle: 'Anamnese-Fragen für Ihre Patienten verwalten',
      tabs: {
        active: 'Aktiv',
        global: 'Global',
        business: 'Unternehmen',
        unit: 'Einheit'
      },
      active: {
        title: 'Aktive Fragen',
        subtitle: 'Derzeit verwendete Fragen',
        empty: 'Keine aktiven Fragen gefunden'
      },
      global: {
        title: 'Globale Fragen',
        subtitle: 'Global im System verfügbare Fragen',
        empty: 'Keine globalen Fragen gefunden'
      },
      business: {
        title: 'Unternehmensfragen',
        subtitle: 'Spezifische Fragen für dieses Unternehmen',
        comingSoon: 'Demnächst verfügbar'
      },
      unit: {
        title: 'Einheitsfragen',
        subtitle: 'Spezifische Fragen für diese Einheit',
        comingSoon: 'Demnächst verfügbar'
      },
      required: 'Erforderlich',
      optional: 'Optional',
      options: 'Optionen',
      types: {
        text: 'Text',
        longText: 'Langer Text',
        yesNo: 'Ja/Nein',
        singleSelect: 'Einzelauswahl',
        multipleSelect: 'Mehrfachauswahl'
      },
      activateForBusiness: 'Für Unternehmen aktivieren',
      activateForUnit: 'Für Einheit aktivieren'
    }
  },
  stat: {
    vsPrevMonth: 'im Vergleich zum Vormonat',
    noChange: 'Keine Veränderung',
    improved: 'Verbessert zum vorherigen Zeitraum',
    worsened: 'Verschlechtert zum vorherigen Zeitraum'
  },
  themeBuilder: {
    tabs: {
      full: 'Vollständiges Design',
      filtered: 'Nach Farbschema und Aussehen gefiltert',
    },
    title: 'Design-Generator',
    themeLabel: 'Design',
    paletteLabel: 'Farbschema:',
    appearanceLabel: 'Aussehen',
    bg1: 'Hintergrund 1',
    bg2: 'Hintergrund 2',
    bg3: 'Hintergrund 3',
    copyJson: 'JSON kopieren',
    copied: 'Kopiert!',
    globalAppearance: 'Globales Aussehen',
    allPalettes: 'Alle',
    applyAdjustments: 'Anpassungen anwenden',
    appearances: {
      solid: 'Einfarbig',
      outline: 'Umriss',
      soft: 'Weich',
      ghost: 'Geisterhaft',
      light: 'Hell',
      dark: 'Dunkel',
      highContrast: 'Hoher Kontrast',
      christmas: 'Weihnachten',
      newYear: 'Neujahr',
    },
    componentExamples: {
      subtitle: 'Komponentenvorschau-Design-Tests',
      cardTitle: 'Kartentitel',
      cardSubtitle: 'Kartenuntertitel',
      cardContent: 'Karteninhalt',
      cardOtherContent: 'Weiterer Karteninhalt',
    },
    main: {
      name: 'Designname:',
      description: 'Designbeschreibung',
      status: 'Designstatus:',
      active: 'Aktiv',
      inactive: 'Inaktiv',
      primary: 'Primärfarbe:',
      secondary: 'Sekundärfarbe:',
      bright: 'Helle Farbe:',
      background: 'Hintergrundfarbe:',
      reset: 'Zurücksetzen',
    },
    colorFields: {
      background: 'Hintergrund:',
      text: 'Text:',
      border: 'Rahmen:',
      shadow: 'Schatten:',
      title: 'Titel:',
      subtitle: 'Untertitel:',
      icon: 'Hauptsymbol:',
      emphasis: 'Hervorhebung:',
    },
  },
  finance: {
    title: 'Finanzmetriken',
    subtitle: 'Verfolgen Sie die finanzielle Leistung des Unternehmens',
    cards: {
      totalRevenue: 'Gesamtumsatz',
      recurringRevenue: 'Wiederkehrender Umsatz',
      averageTicket: 'Durchschnittlicher Ticketwert',
      growth: 'Wachstum',
      newRevenue: 'Neuer Umsatz',
      conversion: 'Konversion',
      pendingValue: 'Ausstehender Betrag',
      profitMargin: 'Gewinnmarge'
    },
    areaTitle: 'Wiederkehrend vs Neuer Umsatz',
    areaSubtitle: 'Entwicklung nach Typ',
    donutTitle: 'Zahlungsmethoden',
    donutSubtitle: 'Verteilung nach Zahlungsmethode',
    barTitle: 'Umsatz nach Verfahren',
    barSubtitle: 'Umsatz und Sitzungen nach Typ',
    recentTransactions: 'Letzte Transaktionen',
    recentSubtitle: 'Neueste Bewegungen',
    seeAll: 'Alle ansehen',
    patient: 'Patient',
    series: { recurring: 'Wiederkehrend', new: 'Neu', revenue: 'Umsatz', sessions: 'Sitzungen' },
    paymentMethods: { credit_card: 'Kreditkarte', pix: 'Pix' }
  },
  reports: {
    title: 'Berichte',
    subtitle: 'Analysen und Exporte',
    exportPdf: 'PDF exportieren',
    cards: {
      totalRevenue: 'Gesamtumsatz',
      appointments: 'Termine',
      newPatients: 'Neue Patienten',
      averageTicket: 'Durchschnittlicher Ticketwert'
    },
    areaTitle: 'Monatlicher Umsatz',
    areaSubtitle: 'Entwicklung pro Monat',
    donutTitle: 'Verfahren',
    donutSubtitle: 'Verteilung der Verfahren',
    topProcedures: 'Top-Verfahren',
    topProceduresSubtitle: 'Am häufigsten durchgeführt',
    barTitle: 'Menge pro Monat',
    barSubtitle: 'Monatssumme',
    procedures: {
      modeladora360: 'Modeladora 360',
      limpezaPele: 'Hautreinigung',
      massagemRelaxante: 'Entspannungsmassage',
      drenagemLinfatica: 'Lymphdrainage',
      consultaPreventiva: 'Präventive Beratung'
    },
    series: { revenue: 'Umsatz', sessions: 'Sitzungen', recurring: 'Wiederkehrend', new: 'Neu' },
    paymentMethods: { credit_card: 'Kreditkarte', pix: 'Pix' },
    topBadge: 'Top',
    performedCount: '{count} durchgeführte Verfahren'
  },
  metrics: {
    title: 'Betriebsmetriken',
    subtitle: 'Verfolgen Sie die betriebliche Leistung Ihrer Klinik',
    cards: {
      totalAppointments: 'Gesamttermine',
      confirmationRate: 'Bestätigungsrate',
      noShowRate: 'No-Show-Rate',
      reschedules: 'Umbuchungen',
      cancellations: 'Stornierungen',
      newPatients: 'Neue Patienten',
      occupancyRate: 'Auslastungsrate',
      avgTimePerConsult: 'Durchschnittszeit/Termin'
    },
    deltaSuffix: 'p.p. ggü. Vorwoche',
    areaTitle: 'Wöchentliche Entwicklung',
    areaSubtitle: 'Wöchentliche Terminverfolgung',
    barTitle: 'Verteilung nach Uhrzeit',
    barSubtitle: 'Termine nach Tageszeit',
    recentAppointments: 'Letzte Termine',
    series: {
      appointments: 'Termine',
      confirmed: 'Bestätigt',
      noShow: 'Nicht erschienen',
      cancelled: 'Storniert',
      rescheduled: 'Umbuchungen'
    }
  },
  pagination: { page: 'Seite', of: 'von', itemsPerPage: 'Elemente pro Seite:', prev: 'Zurück', next: 'Weiter' },
  Commons: {
    button: {
      aplicar: 'Anwenden',
      editar: 'Bearbeiten',
      ver: 'Ansehen',
      salvar: 'Speichern',
      restaurar_padroes: 'Standardeinstellungen wiederherstellen',
      gradiente: 'Verlauf',
      cor_solida: 'Einheitliche Farbe',
      copiar_json: 'JSON kopieren',
      exportar_css: 'CSS exportieren',
      fechar: 'Schließen',
      horizontal: 'Horizontal',
      vertical: 'Vertikal',
      enviar: 'Senden',
      enviar_multiplos: 'Mehrere senden',
      inbox: 'Posteingang',
      zero: 'Null',
      overflow_10: 'Überlauf 10',
      overflow_99: 'Überlauf 99',
      notificacoes: 'Benachrichtigungen',
      offset: 'Versatz',
      custom_color: 'Benutzerdefinierte Farbe',
      adicionar_item: 'Element hinzufügen',
      perfil_square: 'Quadratisches Profil',
      inicial_circular: 'Kreisförmiger Initial',
      imagem_grande: 'Großes Bild',
      emoji_pequeno: 'Kleines Emoji'
    },
    text: {
      recomendacoes_pre_sessao: 'Empfehlungen Vor der Sitzung',
      recomendacoes_pos_sessao: 'Empfehlungen Nach der Sitzung',
      profissionais: 'Fachkräfte',
      sem_detalhes: 'Keine Details',
      tema_claro: 'Helles Thema',
      tema_escuro: 'Dunkles Thema',
      resultado: 'Ergebnis',
      resultado_1: 'Ergebnis 1',
      resultado_2: 'Ergebnis 2',
      plano_ativo: 'Aktiver Plan:'
    },
    heading: {
      resultado_final: 'Endergebnis'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Suchergebnisse'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Keine Empfehlungen Vor/Nach Sitzung',
              sem_recomendacoes_pre_sessao: 'Keine Empfehlungen Vor Sitzung',
              sem_recomendacoes_pos_sessao: 'Keine Empfehlungen Nach Sitzung'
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
          periodo_de_teste: 'Testzeitraum'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'Anmeldehintergrund'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: 'Sind Sie sicher, dass Sie den Zeitraum {start} - {end} löschen möchten?'
        }
      }
    }
  }
};

export default deDE;
