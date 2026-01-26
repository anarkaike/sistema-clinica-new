import { MessageSchema } from '../index';

const deDE: MessageSchema = {
  validation: {
    required: 'Pflichtfeld',
    required_fields: 'Bitte füllen Sie die Pflichtfelder aus',
    invalid: 'Ungültiger Wert',
    requiredField: '{field} ist erforderlich',
    invalidType: 'Ungültiger Typ',
    invalidString: 'Ungültiger Text',
    invalidNumber: 'Ungültige Nummer',
    email: 'Ungültige E-Mail',
    url: 'Ungültige URL',
    minChars: 'Mindestens {count} Zeichen',
    maxChars: 'Maximal {count} Zeichen',
    minItems: 'Wählen Sie mindestens {count} Elemente',
    maxItems: 'Wählen Sie maximal {count} Elemente',
    tooSmall: 'Wert zu klein',
    tooBig: 'Wert zu groß',
    passwordsMismatch: 'Passwörter stimmen nicht überein'
  },
  Components: {
    CardAppearanceMatrix: {
      text: {
        conteudo_de_exemplo: 'Beispielinhalt'
      }
    },
    CardsTab: {
      CardColor: {
        text: {
          conteudo_do_card: 'Karteninhalt'
        }
      }
    },
    CollapseTab: {
      CollapseTab: {
        text: {
          background_f7f7f7_border_radius: 'Hintergrund f7f7f7 Rahmenradius'
        }
      }
    },
    FormTab: {
      UploadProgressExamples: {
        text: {
          simulacao_de_progresso: 'Fortschrittssimulation',
          progresso_com_multiple: 'Fortschritt mit mehreren'
        }
      }
    }
  },
  roles: {
    slug: 'Slug',
    placeholders: {
      roleName: 'Admin',
      slug: 'admin',
      description: 'Profilbeschreibung'
    },
    searchPlaceholder: 'Rollen suchen...',
    newRole: 'Neue Rolle',
    created: 'Rolle erfolgreich erstellt',
    updated: 'Rolle erfolgreich aktualisiert',
    saveFailed: 'Fehler beim Speichern',
    invalidData: 'Ungültige Daten',
    title: 'Profil',
    subtitle: 'Profile und Berechtigungen verwalten',
    createTitle: 'Profil erstellen',
    createSubtitle: 'Ein neues Profil registrieren',
    editTitle: 'Profil bearbeiten',
    editSubtitle: 'Profil aktualisieren',
    roleName: 'Profilname',
    description: 'Beschreibung'
  },
  sales: {
    fields: {
      status: 'Status',
      date: 'Datum',
      amount: 'Betrag',
      paymentMethod: 'Zahlungsmethode',
      quantity: 'Menge',
      final: 'Endbetrag',
      total: 'Gesamt',
      discount: 'Rabatt',
      notes: 'Notizen',
      price: 'Preis',
      professionals: 'Fachkräfte',
      preSaleRecommendations: 'Empfehlungen vor dem Verkauf',
      postSaleRecommendations: 'Empfehlungen nach dem Verkauf'
    },
    created: 'Verkauf erfolgreich erstellt',
    updated: 'Verkauf erfolgreich aktualisiert',
    saveFailed: 'Fehler beim Speichern',
    summaryTitle: 'Zusammenfassung',
    itemsTotal: 'Gesamtsumme der Artikel',
    discount: 'Rabatt',
    finalTotal: 'Endbetrag',
    paymentsTotal: 'Gesamtsumme der Zahlungen',
    balance: 'Saldo',
    searchPlaceholder: 'Verkäufe nach Status oder Notizen suchen...',
    registerPayment: 'Zahlung registrieren',
    title: 'Verkäufe',
    subtitle: 'Verkäufe und Belege verwalten',
    createTitle: 'Verkauf registrieren',
    createSubtitle: 'Einen neuen Verkauf registrieren',
    editTitle: 'Verkauf bearbeiten',
    editSubtitle: 'Verkaufsdaten aktualisieren',
    titlePage: 'Verkäufe',
    subtitlePage: 'Verkäufe und Belege verwalten',
    newSale: 'Neuer Verkauf',
    creatingNewSale: 'Neuer Verkauf wird erstellt',
    editSale: 'Verkauf bearbeiten',
    editingSale: 'Verkauf wird bearbeitet',
    filters: {
      status: 'Status',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum'
    },
    tooltips: {
      saleValue: 'Verkaufswert'
    }
  },
  entities: {
    service: {
      name: 'Verfahren',
      title: 'Verfahren',
      subtitle: 'Verfahren',
      titlePage: 'Verfahren',
      subtitlePage: 'Verfahren'
    },
    user: {
      password: {
        placeholder: '••••••',
        label: 'Passwort'
      },
      passwordChange: {
        placeholder: 'Leer lassen, um nicht zu ändern'
      },
      passwordConfirmation: {
        placeholder: '••••••',
        label: 'Passwort wiederholen'
      },
      phone: {
        label: 'Telefon',
        placeholder: '+00 (00) 00000-0000'
      },
      fullName: {
        label: 'Vollständiger Name',
        placeholder: 'Vollständiger Name des Benutzers'
      },
      cpf: {
        label: 'CPF',
        placeholder: '000.000.000-00'
      },
      birthDate: {
        label: 'Geburtsdatum'
      },
      avatar: {
        label: 'Profilbild'
      },
      status: {
        label: 'Status'
      },
      roles: {
        title: 'Benutzerrollen',
        createTitle: 'Profil Erstellen',
        createSubtitle: 'Ein neues Profil registrieren',
        editTitle: 'Profil Bearbeiten',
        editSubtitle: 'Profil aktualisieren',
        roleName: 'Profilname',
        slug: 'Slug',
        description: 'Beschreibung',
        placeholders: {
          roleName: 'Admin',
          slug: 'admin',
          description: 'Profilbeschreibung'
        }
      },
      role: {
        label: 'Profil',
        placeholder: 'Profil auswählen'
      },
      name: {
        label: 'Name',
        placeholder: 'Max Mustermann'
      },
      email: {
        label: 'E-Mail',
        placeholder: 'Geschäftliche E-Mail'
      }
    },
    marketVertical: {
      label: 'Markt',
      placeholder: 'Wählen Sie einen Markt'
    },
    business: {
      name: {
        label: 'Unternehmen',
        placeholder: 'Klinik Care GmbH'
      }
    }
  },
  auth: {
    resetPassword: 'Passwort zurücksetzen',
    registerSuccess: 'Erfolgreich registriert!',
    loginFailed: 'Login fehlgeschlagen. Überprüfen Sie Ihre Zugangsdaten.',
    seuEmail: 'Ihre E-Mail',
    yourEmail: 'Ihre E-Mail',
    username: 'Benutzername',
    password: 'Passwort',
    unitEmail: 'Einheit E-Mail',
    yourName: 'Ihr Name',
    passwordConfirm: 'Passwort bestätigen',
    login: 'Anmelden',
    registerBusiness: 'Registrieren',
    backToLogin: 'Zurück zum Login',
    register: 'Registrieren',
    forgotPassword: 'Passwort vergessen?',
    sendResetLink: 'Link zum Zurücksetzen des Passworts senden',
    creatingSession: 'Sitzung wird erstellt...',
    resetLinkSent: 'Link zum Zurücksetzen gesendet',
    resetLinkError: 'Fehler beim Senden des Links'
  },
  app: {
    footer: 'ClinicaCare 2023',
    title: 'ClinicaCare',
    welcome: 'Willkommen!'
  },
  menu: {
    dashboard: 'Dashboard',
    dashboardV2: 'Dashboard V2',
    agenda: 'Termine',
    patients: 'Patienten',
    components: 'Komponenten',
    general: 'Allgemein',
    metrics: 'Betriebliche Kennzahlen',
    finance: 'Finanzen',
    reports: 'Berichte',
    patientExperience: 'Patientenerfahrung',
    orders: 'Bestellungen',
    docs: 'Dokumente',
    settings: 'Einstellungen',
    settingsGeneral: 'Allgemein',
    settingsPackages: 'Pakete',
    settingsProcedures: 'Verfahren',
    servicePackages: 'Dienstleistungspakete',
    settingsServices: 'Dienstleistungen',
    settingsUsers: 'Benutzer',
    settingsApi: 'API-Referenz',
    apiDocs: 'API-Dokumentation',
    themeBuilder: 'Theme-Builder',
    sales: 'Verkäufe',
    transactions: 'Transaktionen',
    roles: 'Rollen'
  },
  profile: {
    session: {
      statusLabel: 'Status: {status}',
      business: 'Unternehmen',
      neverSynced: 'Nie synchronisiert',
      title: 'Sitzungsdaten',
      subtitleEmpty: 'Kein Mandant ausgewählt',
      refresh: 'Kontext aktualisieren',
      forceRefresh: 'Synchronisation erzwingen',
      unit: 'Einheit',
      permissions: 'Berechtigungen',
      lastSync: 'Letzte Synchronisation: {date}',
      unknownBusiness: 'Unbenanntes Unternehmen'
    },
    tooltips: {
      refreshButton: {
        title: 'Kontext aktualisieren',
        description: 'Synchronisieren Sie die Daten des aktuellen Mandanten, bevor Sie die Seite überprüfen.'
      },
      overviewRole: {
        title: 'Zugriffsebene',
        description: 'Zeigt das Profil und die mit dem Benutzer verknüpften Berechtigungen an.'
      },
      overviewStatus: {
        title: 'Abonnementstatus',
        description: 'Gibt an, ob der Sitzplatz aktiv, ausstehend oder suspendiert ist.'
      },
      overviewLastAccess: {
        title: 'Letzter Login',
        description: 'Lokales Datum und Uhrzeit des jüngsten Zugriffs.'
      },
      overviewMemberSince: {
        title: 'Mitglied seit',
        description: 'Zeitpunkt, zu dem der Benutzer dem Konto beigetreten ist.'
      },
      overviewCurrentPlan: {
        title: 'Aktueller Plan',
        description: 'Zeigt den mit dem Unternehmen verknüpften Plan oder Testzeitraum an.'
      },
      overviewBusiness: {
        title: 'Standardunternehmen',
        description: 'Mandant, der mit Ihrer aktuellen Sitzung verknüpft ist.'
      },
      sessionBusiness: {
        title: 'Unternehmenskontext',
        description: 'Daten, die für diese Sitzung aus dem Unternehmen geladen wurden.'
      },
      sessionUnit: {
        title: 'Einheit/Zweigstelle',
        description: 'Ort oder Einheit, die den betrieblichen Kontext definiert.'
      },
      sessionPermissions: {
        title: 'Berechtigungsumfang',
        description: 'Profil und Status, die auf die Aktionen dieser Sitzung angewendet werden.'
      },
      forceRefresh: {
        title: 'Synchronisation erzwingen',
        description: 'Aktualisiert sofort den Kontext und die Berechtigungen.'
      },
      changePassword: {
        title: 'Passwort ändern',
        description: 'Führt zu den Sicherheitseinstellungen, um das Passwort zu aktualisieren.'
      },
      revokeSessions: {
        title: 'Sitzungen beenden',
        description: 'Widerruft andere aktive Sitzungen und authentifizierte Integrationen.'
      },
      localeSelect: {
        title: 'Sprache der Benutzeroberfläche',
        description: 'Wählen Sie aus, wie Menüs, Schaltflächen und Benachrichtigungen angezeigt werden.'
      },
      notifications: {
        security: {
          title: 'Sicherheitswarnungen',
          description: 'Erhalten Sie Warnungen zu Logins, MFA und Passwort-Zurücksetzungen.'
        },
        product: {
          title: 'Produktneuheiten',
          description: 'Bleiben Sie auf dem Laufenden über wichtige Veröffentlichungen und Updates.'
        },
        reminders: {
          title: 'Betriebliche Erinnerungen',
          description: 'Aktivieren Sie Erinnerungen an Termine, Patienten und tägliche Aufgaben.'
        },
        marketing: {
          title: 'Marketing-Tipps',
          description: 'Vorschläge für Kampagnen, Akquise und Umsatzsteigerung.'
        }
      }
    },
    title: 'Profil',
    overview: {
      currentBusiness: 'Unternehmen',
      roleFallback: 'Mitarbeiter',
      title: 'Kontoübersicht',
      lastAccess: 'Letzter Zugriff',
      memberSince: 'Mitglied seit',
      currentPlan: 'Aktueller Plan',
      trialPlan: 'Testzeitraum'
    },
    preferences: {
      appearance: {
        options: {
          light: 'Hell',
          system: 'System folgen',
          dark: 'Dunkel'
        }
      },
      title: 'Persönliche Einstellungen',
      subtitle: 'Sprache, Dichte und Theme',
      appearanceLabel: 'Erscheinungsmodus',
      densityLabel: 'Layout-Dichte',
      density: {
        compact: 'Kompakt (schlanke Listen und Tabellen)',
        cozy: 'Gemütlich (Standardabstand)'
      },
      toggleDensity: 'Dichte umschalten',
      localeLabel: 'Sprache der Benutzeroberfläche',
      localeHint: 'Gilt für das gesamte Produkt'
    },
    integrations: {
      copyToken: 'Token kopieren',
      title: 'Integrationen und Tokens',
      subtitle: 'Sitzungstoken und Schlüssel verwalten',
      graphqlDesc: 'Token für den persönlichen Gebrauch im GraphQL Playground.',
      webhookDesc: 'Signatur zur Validierung von Webhooks.',
      emptyState: 'Generieren Sie einen Token, um Automatisierungen oder externes BI zu integrieren.'
    },
    subtitle: 'Passen Sie Ihre Einstellungen und Sicherheit Ihres Kontos an',
    labels: {
      notAvailable: 'Nicht verfügbar'
    },
    security: {
      title: 'Sicherheit und Zugriff',
      lastPasswordChange: 'Letzte Passwortänderung',
      activeSessions: 'Aktive Sitzungen',
      activeSessionsDescription: 'Web-Sitzungen und Integrationen',
      changePassword: 'Passwort ändern',
      revokeSessions: 'Sitzungen widerrufen'
    },
    notifications: {
      title: 'Benachrichtigungen',
      subtitle: 'Alarme per E-Mail und Push steuern',
      items: {
        security: 'Sicherheitswarnungen',
        securityDesc: 'Loginversuche, Passwort- und MFA-Änderungen.',
        product: 'Produktneuheiten',
        productDesc: 'Updates der Roadmap und Versionen.',
        reminders: 'Betriebliche Erinnerungen',
        remindersDesc: 'Tägliche Warnungen zu Terminen und Patienten.',
        marketing: 'Marketing-Tipps',
        marketingDesc: 'Wachstums- und Umsatz-Playbooks.'
      }
    }
  },
  appearance: {
    colors: {
      red: 'Rot',
      orange: 'Orange',
      amber: 'Bernstein',
      yellow: 'Gelb',
      lime: 'Hellgrün',
      green: 'Grün',
      emerald: 'Smaragd',
      teal: 'Blaugrün',
      cyan: 'Cyan',
      sky: 'Himmelblau',
      blue: 'Blau',
      indigo: 'Indigo',
      violet: 'Violett',
      purple: 'Lila',
      fuchsia: 'Fuchsie',
      pink: 'Rosa',
      rose: 'Rosé',
      slate: 'Schiefer',
      gray: 'Grau',
      zinc: 'Zink',
      neutral: 'Neutral',
      stone: 'Stein'
    },
    light: 'Hell',
    dark: 'Dunkel'
  },
  settings: {
    color: {
      gradientOpacity: 'Verlaufstransparenz',
      blendMode: 'Mischmodus',
      blendModes: {
        normal: 'Normal',
        overlay: 'Überlagern',
        multiply: 'Multiplizieren',
        screen: 'Negativ multiplizieren',
        'soft-light': 'Weiches Licht',
        'hard-light': 'Hartes Licht',
        darken: 'Abdunkeln',
        lighten: 'Aufhellen',
        'color-dodge': 'Abwedeln',
        'color-burn': 'Nachbelichten'
      },
      brand: 'Markenfarbe',
      primary: 'Primärfarbe',
      secondary: 'Sekundärfarbe',
      highlight: 'Hervorhebungsfarbe',
      textGeneral: 'Allgemeine Textfarbe',
      textSoft: 'Weiche Textfarbe',
      brandGradient: 'Markenverlauf',
      bgLogin: 'Hintergrundverlauf der Anmeldung'
    },
    image: {
      logo: 'Logo',
      loginBackground: 'Hintergrund der Anmeldeseite'
    },
    timezones: {
      sao_paulo_utc3: 'Sao Paulo (UTC-3)'
    },
    anamnesis: {
      tabs: {
        global: 'Global',
        active: 'Aktiv',
        business: 'Unternehmen',
        unit: 'Einheit'
      },
      optional: 'Optional',
      types: {
        text: 'Text',
        longText: 'Langer Text',
        yesNo: 'Ja/Nein',
        singleSelect: 'Einzelauswahl',
        multipleSelect: 'Mehrfachauswahl'
      },
      title: 'Anamnese',
      subtitle: 'Verwalten Sie Anamnesefragen für Ihre Patienten',
      active: {
        title: 'Aktive Fragen',
        subtitle: 'Fragen, die derzeit verwendet werden',
        empty: 'Keine aktiven Fragen gefunden'
      },
      global: {
        title: 'Globale Fragen',
        subtitle: 'Weltweit im System verfügbare Fragen',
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
      options: 'optionen',
      activateForBusiness: 'Für Unternehmen aktivieren',
      activateForUnit: 'Für Einheit aktivieren'
    },
    time: {
      selectTime: 'Zeit auswählen',
      rangeLabel: 'Zeitraum'
    },
    date: {
      selectLabel: 'Datum auswählen'
    },
    tabs: {
      general: 'Allgemein',
      company: 'Unternehmen',
      notifications: 'Benachrichtigungen',
      apiKeys: 'API-Schlüssel',
      anamnesis: 'Anamnese',
      proceduresCategory: 'Verfahrenskategorien'
    },
    title: 'Einstellungen',
    subtitle: 'Verwalten Sie Ihre Unternehmenseinstellungen',
    saveChanges: 'Änderungen speichern',
    domain: 'Unternehmensdomäne',
    loginScreenPreview: 'Vorschau der Anmeldeseite',
    brandIdentity: 'Unternehmensidentität',
    corporateName: 'Firmenname',
    brandColors: 'Markenfarben',
    brandImages: 'Markenbilder',
    clinicInfo: 'Unternehmensinformationen',
    unitName: 'Einheitsname',
    contactEmail: 'Kontakt-E-Mail',
    phone: 'Telefon',
    timezone: 'Zeitzone',
    address: 'Vollständige Adresse',
    openingHours: 'Öffnungszeiten',
    repeatHours: 'Stunden wiederholen',
    replicateSchedule: 'Auf alle Tage übertragen',
    scheduleReplicated: 'Zeitplan auf alle Tage übertragen',
    days: {
      segunda: 'Montag',
      'terça': 'Dienstag',
      quarta: 'Mittwoch',
      quinta: 'Donnerstag',
      sexta: 'Freitag',
      sabado: 'Samstag',
      domingo: 'Sonntag'
    },
    open: 'Offen',
    close: 'Geschlossen',
    closed: 'Geschlossen',
    notificationPrefs: 'Benachrichtigungseinstellungen',
    alertEmail: 'E-Mail-Benachrichtigungen',
    alertEmailDesc: 'Erhalten Sie wichtige Benachrichtigungen per E-Mail',
    alertMessage: 'Nachrichten-Warnungen',
    alertMessageDesc: 'Erhalten Sie dringende Benachrichtigungen per WhatsApp',
    alertReminders: 'Terminerinnerungen',
    alertRemindersDesc: 'Senden Sie automatische Erinnerungen an Patienten',
    alertMarketing: 'Marketing-E-Mails',
    alertMarketingDesc: 'Erhalten Sie Tipps und Neuigkeiten über Ästhetik',
    proceduresCategory: {
      create_button: 'Neu registrieren',
      create_title: 'Neue Verfahrenskategorie',
      create_subtitle: 'Organisieren Sie Ihre Verfahren nach Kategorie',
      edit_title: 'Verfahrenskategorie bearbeiten',
      edit_subtitle: 'Kategorieinformationen aktualisieren'
    },
    procedures: {
      title: 'Titel',
      subtitle: 'Untertitel',
      newCategory: 'Neue Kategorie',
      category: 'Kategorie',
      count: 'Anzahl',
      active: 'Aktiv',
      actions: 'Aktionen',
      badgeActive: 'Aktiv Badge',
      badgeInactive: 'Inaktiv Badge',
      procedures: 'Verfahren'
    },
    notificationMatrix: 'Benachrichtigungsmatrix',
    notificationEvent: 'Benachrichtigungsereignis',
    channelEmail: 'Kanal E-Mail',
    channelWhatsapp: 'Kanal WhatsApp',
    channelPush: 'Kanal Push'
  },
  period: {
    today: 'Heute',
    yesterday: 'Gestern',
    beforeYesterday: 'Vorgestern',
    dayBeforeYesterday: 'Vorgestern',
    oneDay: '1 Tag',
    last3Days: 'Letzte 3 Tage',
    threeDays: '3 Tage',
    last5Days: 'Letzte 5 Tage',
    fiveDays: '5 Tage',
    last7Days: 'Letzte 7 Tage',
    sevenDays: '7 Tage',
    thisWeek: 'Diese Woche',
    lastWeek: 'Letzte Woche',
    twoWeeksAgo: 'Vor zwei Wochen',
    monSun: 'Mo bis So',
    last15Days: 'Letzte 15 Tage',
    fifteenDays: '15 Tage',
    last30Days: 'Letzte 30 Tage',
    thirtyDays: '30 Tage',
    last60Days: 'Letzte 60 Tage',
    sixtyDays: '60 Tage',
    last90Days: 'Letzte 90 Tage',
    ninetyDays: '90 Tage',
    thisMonth: 'Dieser Monat',
    lastMonth: 'Letzter Monat',
    twoMonthsAgo: 'Vor zwei Monaten',
    firstLast: '1. bis letzter Tag',
    thisYear: 'Dieses Jahr',
    janDec: 'Jan bis Dez',
    select: 'Zeitraum auswählen',
    startDate: 'Startdatum',
    endDate: 'Enddatum',
    periodPicker: {
      today: 'Heute',
      yesterday: 'Gestern',
      last7Days: 'Letzte 7 Tage',
      last30Days: 'Letzte 30 Tage',
      thisWeek: 'Diese Woche',
      lastWeek: 'Letzte Woche',
      thisMonth: 'Dieser Monat',
      lastMonth: 'Letzter Monat',
      thisYear: 'Dieses Jahr',
      lastYear: 'Letztes Jahr',
      customRange: 'Benutzerdefinierter Zeitraum',
      days: 'Tage',
      day: 'Tag',
      week: 'Woche',
      month: 'Monat',
      year: 'Jahr',
      selectDate: 'Datum auswählen',
      startDate: 'Startdatum',
      endDate: 'Enddatum',
      apply: 'Anwenden',
      cancel: 'Abbrechen',
      from: 'Von',
      to: 'Bis',
      range: 'Zeitraum',
      custom: 'Benutzerdefiniert',
      now: 'Jetzt',
      selectTime: 'Zeit auswählen',
      timeSelect: 'Zeit auswählen',
      dateSelect: 'Datum auswählen',
      weekNumber: 'Woche {0}',
      clear: 'Löschen',
      ok: 'OK',
      monthSelect: 'Wählen Sie einen Monat',
      yearSelect: 'Wählen Sie ein Jahr',
      decadeSelect: 'Wählen Sie ein Jahrzehnt',
      yearFormat: 'YYYY',
      monthFormat: 'MMMM',
      dateFormat: 'D.M.YYYY',
      dayFormat: 'D',
      dateTimeFormat: 'D.M.YYYY HH:mm:ss',
      monthBeforeYear: true,
      previousMonth: 'Vorheriger Monat (PageUp)',
      nextMonth: 'Nächster Monat (PageDown)',
      previousYear: 'Vorheriges Jahr (Control + links)',
      nextYear: 'Nächstes Jahr (Control + rechts)',
      previousDecade: 'Vorheriges Jahrzehnt',
      nextDecade: 'Nächstes Jahrzehnt',
      previousCentury: 'Vorheriges Jahrhundert',
      nextCentury: 'Nächstes Jahrhundert',
      shortWeekDays: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
      shortMonths: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      placeholder: 'Datum auswählen',
      rangePlaceholder: ["Startdatum", "Enddatum"],
      todayButton: 'Heute',
      nowButton: 'Jetzt',
      okButton: 'OK',
      timePicker: {
        placeholder: 'Zeit auswählen',
        rangePlaceholder: ["Startzeit", "Endzeit"],
        now: 'Jetzt',
        ok: 'OK',
        timeSelect: 'Zeit auswählen',
        timeFormat: 'HH:mm',
        hour: 'Stunde',
        minute: 'Minute',
        second: 'Sekunde',
        am: 'AM',
        pm: 'PM'
      }
    }
  },
  common: {
    density: {
      normal: {
        title: 'Normal',
        description: 'Gleichgewicht zwischen Inhalt und Abstand'
      },
      title: 'Layout-Dichte',
      compact: {
        title: 'Kompakt',
        description: 'Mehr Informationen auf weniger Raum'
      },
      spacious: {
        title: 'Geräumig',
        description: 'Mehr Platz zwischen den Elementen'
      },
      auto: {
        title: 'Automatisch',
        description: 'Verwendet Ihre Profileinstellungen'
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
      laser: 'Laser',
      microagulhamento: 'Microneedling',
      peeling: 'Peeling',
      fiosPDO: 'PDO-Fäden',
      bioestimulador: 'Biostimulator',
      criolipolise: 'Kryolipolyse',
      harmonizacao: 'Harmonisierung',
      depilacaoLaser: 'Laser-Haarentfernung',
      mesoterapia: 'Mesotherapie'
    },
    footerStats: {
      appointmentTotal: '{count} Termine',
      confirmedTotal: '{count} bestätigt',
      noShowTotal: '{count} nicht erschienen',
      canceledTotal: '{count} storniert'
    },
    created_successfully: 'Erfolgreich erstellt',
    updated_successfully: 'Erfolgreich aktualisiert',
    deleted_successfully: 'Erfolgreich gelöscht',
    error_occurred: 'Ein Fehler ist aufgetreten',
    select: 'Auswählen',
    weekdaysFull: {
      monday: 'Montag',
      tuesday: 'Dienstag',
      wednesday: 'Mittwoch',
      thursday: 'Donnerstag',
      friday: 'Freitag',
      saturday: 'Samstag',
      sunday: 'Sonntag'
    },
    monthsShort: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
    weekdaysShort: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
    error: 'Fehler',
    yes: 'Ja',
    no: 'Nein',
    copy: 'Kopieren',
    prev: 'Zurück',
    page: 'Seite',
    of: 'von',
    next: 'Weiter',
    filter: 'Filter',
    collapse: 'Einklappen',
    expand: 'Ausklappen',
    upload: 'Hochladen',
    none: 'Keine',
    by: 'von',
    saveChanges: 'Änderungen speichern'
  },
  dashboard: {
    mobile: {
      normal: 'Normal',
      compact: 'Kompakt'
    },
    title: 'Dashboard',
    tabs: {
      tab: 'Tab',
      presetDashboard: 'Dashboard',
      title: 'Tabs-Spielplatz',
      subtitle: 'Tabs konfigurieren',
      centered: 'zentriert',
      animated: 'animiert',
      count: 'Anzahl',
      disableTab2: 'Tab 2 deaktivieren',
      content: 'Inhalt',
      presetCardVertical: 'Karte Vertikal',
      presetMany: 'Viele Tabs',
      presetCentered: 'Zentrierte Linie'
    },
    tags: {
      status: 'Status',
      title: 'Tags & Badges Spielplatz',
      subtitle: 'Anpassen',
      tagText: 'Tag-Text',
      closable: 'schließbar',
      dot: 'Punkt',
      count: 'Anzahl',
      overflowCount: 'Überfluss-Zahl',
      previewTag: 'Vorschau Tag',
      previewBadge: 'Vorschau Badge',
      badgeTarget: 'Badge-Ziel',
      presetSuccess: 'Erfolg',
      presetWarningDot: 'Warnpunkt',
      presetCounter: 'Zähler 120/99'
    },
    cards: {
      averageTicket: 'Durchschnittsticket',
      confirmed: 'Bestätigt',
      pending: 'Ausstehend',
      cancelled: 'Abgesagt',
      rescheduled: 'Verschoben',
      monthlyRevenue: 'Monatlicher Umsatz',
      appointments: 'Behandlungen',
      nps: 'NPS',
      noShow: 'No-show',
      conversionRate: 'Konversionsrate',
      newPatients: 'Neue Patienten'
    },
    subtitle: 'Übersicht Ihrer ästhetischen Klinik',
    lineTitle: 'Umsatz vs. Behandlungen',
    lineSubtitle: 'Monatliche Entwicklung von Umsatz und Anzahl der Verfahren',
    donutTitle: 'Am häufigsten durchgeführte Verfahren (Anzahl)',
    donutSubtitle: 'Verteilung nach Verfahrenstyp',
    upTo: 'Bis zu',
    forecast: 'Prognose',
    points: 'Punkte',
    barTitle: 'Monatliche Zusammenfassung',
    barSubtitle: 'Indikatoren pro Monat'
  },
  dashboardV2: {
    balance: 'Saldo',
    perPatient: 'pro Patient',
    viewType: 'Ansichtstyp',
    lineTitle: 'Umsatz- und Terminentwicklung',
    lineSubtitle: 'Details der letzten 6 Monate',
    nextBirthdays: 'Anstehende Geburtstage',
    nextBirthdaysSubtitle: 'Liste der anstehenden Geburtstage',
    emptyTitle: 'Hier ist nichts!',
    emptyDesc: 'Keine Geburtstage in diesem Zeitraum',
    financeBalance: 'Finanzbilanz',
    financeBalanceSubtitle: 'Jährliche Zusammenfassung von Einnahmen und Ausgaben',
    currentBalance: 'Aktueller Kontostand',
    income: 'Einnahmen',
    expenses: 'Ausgaben',
    cashflowTitle: 'Cashflow',
    cashflowSubtitle: 'Jährliche Flow-Zusammenfassung',
    donutTitle: 'Am häufigsten durchgeführte Behandlungen',
    donutSubtitle: 'Detaillierte Analyse nach Typ',
    lastAppointments: 'Letzte Behandlungen',
    lastAppointmentsSubtitle: 'Status und Werte der Behandlungen',
    unknown: 'Unbekannt',
    viewFull: 'Vollständig anzeigen',
    viewCompact: 'Kompakt anzeigen'
  },
  patients: {
    fields: {
      cpf: 'Steuernummer (CPF)',
      addressNumber: 'Hausnummer',
      addressComplement: 'Zusatz',
      addressState: 'Bundesland',
      userId: 'Benutzer',
      email: 'E-Mail',
      phone: 'Telefon',
      emergencyContactName: 'Notfallkontakt Name',
      emergencyContactPhone: 'Notfallkontakt Telefon',
      origin: 'Herkunft',
      originLookup: 'Herkunft (Lookup)',
      addressStreet: 'Straße',
      addressNeighborhood: 'Stadtviertel',
      addressCity: 'Stadt',
      addressZipCode: 'PLZ',
      notesPublic: 'Öffentliche Notizen',
      notesPrivate: 'Private Notizen'
    },
    placeholders: {
      emergencyContactPhone: '+00 (00) 00000-0000',
      addressNumber: '123',
      addressZipCode: '00000-000',
      selectUser: 'Benutzer auswählen',
      origin: 'z.B.: Empfehlung, Website, etc.',
      selectOrigin: 'Herkunft auswählen',
      emergencyContactName: 'Name des Kontakts',
      addressStreet: 'Straße, Allee, etc.',
      addressComplement: 'Apt, Block, etc.',
      addressNeighborhood: 'Name des Stadtviertels',
      addressCity: 'Name der Stadt',
      addressState: 'Bundesland-Kürzel',
      notesPublic: 'Für den Patienten sichtbare Notizen',
      notesPrivate: 'Notizen nur für das Team'
    },
    title: 'Patienten',
    editTitle: 'Patient bearbeiten',
    tabs: {
      list: 'Patientenliste',
      recentProcedures: 'Letzte Behandlungen'
    },
    metrics: {
      totalPatients: 'Gesamt Patienten',
      totalSpend: 'Gesamtausgaben',
      activePatients: 'Aktive Patienten',
      averageSpend: 'Durchschnittliche Ausgaben'
    },
    subtitle: 'Verwalten Sie die Registrierung und den Verlauf Ihrer Patienten',
    createTitle: 'Neuer Patient',
    createSubtitle: 'Einen neuen Patienten registrieren',
    editSubtitle: 'Patientendaten aktualisieren',
    searchPlaceholder: 'Patienten suchen nach Name, E-Mail, Telefon...',
    filters: {
      origin: 'Herkunft',
      status: 'Status'
    },
    status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    sections: {
      userData: 'Benutzerdaten',
      emergencyContact: 'Notfallkontakt',
      origin: 'Herkunft',
      address: 'Adresse',
      notes: 'Notizen'
    },
    messages: {
      userCannotBeChanged: 'Der Benutzer kann nach der Erstellung nicht mehr geändert werden'
    },
    created: 'Patient erfolgreich erstellt',
    updated: 'Patient erfolgreich aktualisiert',
    saveFailed: 'Fehler beim Speichern des Patienten',
    loadFailed: 'Fehler beim Laden des Patienten',
    deleteConfirmTitle: 'Löschen bestätigen',
    deleteConfirmMessage: 'Sind Sie sicher, dass Sie den Patienten "{name}" löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.',
    deleteFailed: 'Fehler beim Löschen des Patienten'
  },
  users: {
    filters: {
      status: 'Status',
      admin: 'Admin',
      profile: 'Profil',
      searchProfiles: 'Profile suchen',
      operator: 'Bediener',
      reception: 'Rezeption',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum',
      accessTime: 'Zugriffszeit',
      accessTimeRange: 'Zugriffsbereich'
    },
    placeholders: {
      role: 'admin',
      name: 'Max Mustermann'
    },
    registeredNewUser: 'Neuer Benutzer registriert "<b>{name}</b>"',
    tooltips: {
      email: 'E-Mail des Benutzers',
      phone: 'Kontakttelefon',
      refreshButton: {
        title: 'Kontext aktualisieren',
        description: 'Synchronisieren Sie die Daten des aktuellen Mandanten.'
      },
      overviewRole: {
        title: 'Zugriffsebene',
        description: 'Zeigt die Benutzerrolle und die damit verbundenen Berechtigungen.'
      },
      overviewStatus: {
        title: 'Abonnementstatus',
        description: 'Gibt an, ob der Platz aktiv, ausstehend oder gesperrt ist.'
      },
      overviewLastAccess: {
        title: 'Letzter Zugriff',
        description: 'Lokales Datum und Uhrzeit des jüngsten Zugriffs.'
      },
      overviewMemberSince: {
        title: 'Mitglied seit',
        description: 'Zeitpunkt, zu dem der Benutzer dem Konto beigetreten ist.'
      },
      overviewCurrentPlan: {
        title: 'Aktueller Plan',
        description: 'Zeigt den mit dem Unternehmen verknüpften Plan an.'
      },
      overviewBusiness: {
        title: 'Standardunternehmen',
        description: 'Mandant, der mit Ihrer aktuellen Sitzung verknüpft ist.'
      },
      sessionBusiness: {
        title: 'Unternehmenskontext',
        description: 'Daten, die für diese Sitzung des Unternehmens geladen wurden.'
      },
      sessionUnit: {
        title: 'Einheit/Zweigstelle',
        description: 'Ort der den betrieblichen Kontext definiert.'
      },
      sessionPermissions: {
        title: 'Berechtigungsumfang',
        description: 'Profil und Status, die auf diese Sitzung angewendet werden.'
      },
      forceRefresh: {
        title: 'Synchronisation erzwingen',
        description: 'Aktualisiert sofort den Kontext und die Berechtigungen.'
      },
      changePassword: {
        title: 'Passwort ändern',
        description: 'Führt zu den Sicherheitseinstellungen.'
      },
      revokeSessions: {
        title: 'Sitzungen beenden',
        description: 'Widerruft andere aktive Sitzungen.'
      },
      localeSelect: {
        title: 'Sprache der Benutzeroberfläche',
        description: 'Wählen Sie aus, wie Menüs angezeigt werden.'
      },
      notifications: {
        security: {
          title: 'Sicherheitswarnungen',
          description: 'Warnungen zu Logins und MFA.'
        },
        product: {
          title: 'Produktneuheiten',
          description: 'Bleiben Sie über Releases informiert.'
        },
        reminders: {
          title: 'Betriebliche Erinnerungen',
          description: 'Erinnerungen an Termine und Aufgaben.'
        },
        marketing: {
          title: 'Marketing-Tipps',
          description: 'Vorschläge für Kampagnen und Akquise.'
        }
      }
    },
    name: 'Name',
    email: 'E-Mail',
    phone: 'Telefon',
    role: 'Rolle',
    labels: {
      notAvailable: 'Nicht verfügbar'
    },
    overview: {
      title: 'Kontoübersicht',
      lastAccess: 'Letzter Zugriff',
      memberSince: 'Mitglied seit',
      currentPlan: 'Aktueller Plan',
      currentBusiness: 'Unternehmen',
      roleFallback: 'Mitarbeiter',
      trialPlan: 'Testzeitraum'
    },
    session: {
      title: 'Sitzungsdaten',
      subtitleEmpty: 'Kein Mandant ausgewählt',
      refresh: 'Kontext aktualisieren',
      forceRefresh: 'Synchronisation erzwingen',
      business: 'Unternehmen',
      unit: 'Einheit',
      permissions: 'Berechtigungen',
      statusLabel: 'Status: {status}',
      lastSync: 'Letzte Synchronisation: {date}',
      neverSynced: 'Nie synchronisiert',
      unknownBusiness: 'Unbenanntes Unternehmen'
    },
    security: {
      title: 'Sicherheit und Zugriff',
      lastPasswordChange: 'Letzte Passwortänderung',
      activeSessions: 'Aktive Sitzungen',
      activeSessionsDescription: 'Web-Sitzungen und Integrationen',
      changePassword: 'Passwort ändern',
      revokeSessions: 'Sitzungen widerrufen'
    },
    preferences: {
      title: 'Persönliche Einstellungen',
      subtitle: 'Sprache, Dichte und Theme',
      appearanceLabel: 'Erscheinungsmodus',
      appearance: {
        options: {
          system: 'System folgen',
          light: 'Hell',
          dark: 'Dunkel'
        }
      },
      densityLabel: 'Layout-Dichte',
      density: {
        compact: 'Kompakt',
        cozy: 'Gemütlich'
      },
      toggleDensity: 'Dichte umschalten',
      localeLabel: 'Sprache der Benutzeroberfläche',
      localeHint: 'Gilt für das gesamte Produkt'
    },
    notifications: {
      title: 'Benachrichtigungen',
      subtitle: 'Alarme per E-Mail und Push steuern',
      items: {
        security: 'Sicherheitswarnungen',
        securityDesc: 'Loginversuche und MFA-Änderungen.',
        product: 'Produktneuheiten',
        productDesc: 'Updates der Roadmap und Versionen.',
        reminders: 'Betriebliche Erinnerungen',
        remindersDesc: 'Tägliche Warnungen zu Terminen.',
        marketing: 'Marketing-Tipps',
        marketingDesc: 'Wachstums- und Umsatz-Playbooks.'
      }
    },
    integrations: {
      title: 'Integrationen und Tokens',
      subtitle: 'Sitzungstoken und Schlüssel verwalten',
      graphqlDesc: 'Token für den persönlichen Gebrauch.',
      webhookDesc: 'Signatur zur Validierung von Webhooks.',
      copyToken: 'Token kopieren',
      emptyState: 'Generieren Sie einen Token für Integrationen.'
    },
    titlePage: 'Mitarbeiterverwaltung',
    subtitlePage: 'Benutzerkonten und Rollen verwalten',
    newUser: 'Neuer Benutzer',
    searchPlaceholder: 'Benutzer suchen nach Name, E‑Mail, Telefon...',
    empty: {
      title: 'Kein Benutzer registriert',
      description: 'Laden Sie Ihr Team ein, indem Sie den ersten Benutzer erstellen.'
    },
    createTitle: 'Benutzer erstellen',
    createSubtitle: 'Einen neuen Benutzer erstellen',
    editTitle: 'Benutzer bearbeiten',
    editSubtitle: 'Benutzerdaten aktualisieren',
    editUser: 'Benutzer bearbeiten',
    editingUser: 'Einen Benutzer bearbeiten',
    fields: {
      name: 'Name',
      email: 'E‑Mail',
      phone: 'Telefon',
      role: 'Rolle'
    },
    selectUser: 'Benutzer auswählen',
    created: 'Benutzer erfolgreich erstellt',
    updated: 'Benutzer erfolgreich aktualisiert',
    saveFailed: 'Fehler beim Speichern',
    title: 'Benutzer',
    subtitle: 'Konten und Rollen verwalten'
  },
  docs: {
    title: 'Dokumente',
    subtitle: 'Dokumente und Taxonomien verwalten',
    newDoc: 'Neues Dokument',
    searchPlaceholder: 'Dokumente suchen...',
    createTitle: 'Dokument erstellen',
    editTitle: 'Dokument bearbeiten',
    fields: {
      title: 'Titel',
      titlePlaceholder: 'Dokumenttitel eingeben',
      content: 'Inhalt',
      contentPlaceholder: 'Dokumentinhalt eingeben',
      excerpt: 'Zusammenfassung',
      excerptPlaceholder: 'Zusammenfassung eingeben (max. 500 Zeichen)'
    },
    emptyState: {
      title: 'Keine Dokumente gefunden',
      description: 'Beginnen Sie mit der Organisation Ihrer Dokumente, indem Sie das erste Dokument erstellen. Verwalten Sie Sichtbarkeit, Zugriff und Taxonomien an einem Ort.',
      actionButton: 'Erstes Dokument erstellen'
    },
    access: {
      title: 'Zugriffskontrolle',
      visibilityLevel: 'Sichtbarkeitsstufe',
      publicToken: 'Öffentlicher Token',
      publicTokenDescription: 'Verwenden Sie diesen Token, um das Dokument über einen öffentlichen Link zu teilen',
      noTokenGenerated: 'Noch kein Token generiert',
      linkedUsers: 'Verknüpfte Benutzer',
      unknownRole: 'Unbekannte Rolle',
      levels: {
        private: 'Privat',
        unit: 'Einheit',
        business: 'Unternehmen',
        publicLink: 'Öffentlicher Link'
      }
    },
    participants: {
      title: 'Teilnehmer',
      selectUser: 'Benutzer auswählen',
      selectRole: 'Rolle auswählen',
      add: 'Teilnehmer hinzufügen',
      currentParticipants: 'Aktuelle Teilnehmer',
      noParticipants: 'Keine Teilnehmer verknüpft',
      unknownRole: 'Unbekannte Rolle'
    },
    settings: {
      title: 'Einstellungen'
    },
    tooltips: {
      participants: 'Anzahl der mit dem Dokument verknüpften Teilnehmer',
      accessControl: 'Zugriffskontrollstufe des Dokuments'
    }
  },
  services: {
    creatingNewService: 'Ein neues Verfahren erstellen',
    editService: 'Verfahren bearbeiten',
    editingService: 'Verfahren wird bearbeitet',
    status: 'Status',
    fields: {
      status: 'Status',
      name: 'Name',
      category: 'Kategorie',
      description: 'Beschreibung',
      duration: 'Dauer (in Minuten)',
      price: 'Preis',
      pricePromotional: 'Aktionspreis',
      active: 'Aktiv',
      packageOnly: 'Nur im Paket',
      image: 'Bild',
      minSessions: 'Mindestsitzungen',
      maxSessions: 'Sitzungsprognose',
      preSessionRecommendations: 'Empfehlungen vor der Sitzung',
      postSessionRecommendations: 'Empfehlungen nach der Sitzung',
      professionals: 'Welche Fachkräfte bieten diesen Service an?'
    },
    filters: {
      status: 'Status',
      admin: 'Admin',
      profile: 'Profil',
      operator: 'Bediener',
      searchProfiles: 'Profile suchen',
      reception: 'Rezeption',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum',
      accessTime: 'Zugegriffszeit',
      accessTimeRange: 'Zugegriffsbereich'
    },
    empty: {
      title: 'Keine Benutzer gefunden',
      description: 'Laden Sie Ihr Team ein, indem Sie den ersten Benutzer erstellen.'
    },
    categoryPlaceholder: 'Kategorie',
    title: 'Dienstleistungen',
    subtitle: 'Dienstleistungen und Verfahren verwalten',
    newService: 'Neu',
    searchPlaceholder: 'Dienstleistungen suchen...',
    createTitle: 'Dienstleistung erstellen',
    createSubtitle: 'Eine neue Dienstleistung erstellen',
    editTitle: 'Dienstleistung bearbeiten',
    editSubtitle: 'Dienstleistung aktualisieren',
    registeredNewProcedure: 'Neues Verfahren registriert "<b>{name}</b>"',
    newProcedure: 'Neues Verfahren',
    tooltips: {
      procedureValue: 'Verfahrenswert',
      procedureDuration: 'Verfahrensdauer',
      recommendedSessions: 'Empfohlene/vorgesehene Anzahl an Sitzungen für die Behandlung',
      additionalForPackages: 'Zusätzliches Verfahren für Behandlungspakete'
    },
    sessions: {
      upTo: 'Bis zu {count} Sitzungen',
      atLeast: 'Mindestens {count} Sitzungen',
      range: '{min} bis {max} Sitzungen',
      multiple: '{count} Sitzungen',
      single: '{count} Sitzung'
    },
    placeholders: {
      name: 'Lymphdrainage'
    },
    selectService: 'Dienstleistung auswählen',
    created: 'Dienstleistung erfolgreich erstellt',
    updated: 'Dienstleistung erfolgreich aktualisiert',
    saveFailed: 'Fehler beim Speichern',
    emptyState: {
      title: 'Kein Verfahren registriert',
      description: 'Beginnen Sie mit der Organisation Ihrer Dienstleistungen, indem Sie das erste Verfahren registrieren. Verwalten Sie Werte, Dauer, Sitzungen und mehr an einem Ort.',
      actionButton: 'Erstes Verfahren registrieren'
    },
    categories: 'Kategorien',
    description: 'Beschreibung',
    duration: 'Dauer',
    price: 'Preis',
    pricePromotional: 'Aktionspreis',
    active: 'Aktiv',
    packageOnly: 'Nur Paket'
  },
  Charts: {
    Tests: {
      ChartCardMixed: {
        spec: {
          heading: {
            fluxo_de_caixa: 'Cashflow'
          }
        }
      }
    }
  },
  servicePackages: {
    status: 'Status',
    fields: {
      status: 'Status',
      active: 'Aktiv',
      name: 'Name',
      description: 'Beschreibung',
      totalPrice: 'Gesamtpreis',
      discount: 'Rabatt',
      service: 'Verfahren',
      items: 'Elemente'
    },
    filters: {
      status: 'Status',
      createdAt: 'Erstellt am',
      createdPeriod: 'Erstellungszeitraum'
    },
    items: {
      item: 'Element',
      fields: {
        subtotal: 'Zwischensumme',
        service: 'Verfahren',
        price: 'Preis',
        sessions: 'Inbegriffene Sitzungen'
      },
      title: 'Paketelemente',
      empty: 'Kein Element zum Paket hinzugefügt',
      addPrompt: 'Einen Verfahren zum Paket hinzufügen:',
      addButton: 'Element hinzufügen',
      itemTotal: 'Element-Gesamtsumme',
      items: 'Elemente',
      unknownService: 'Unbekanntes Verfahren'
    },
    newPackage: 'Neues Paket',
    title: 'Dienstleistungspakete',
    subtitle: 'Verwalten Sie Pakete von Dienstleistungen und Verfahren',
    titlePage: 'Verwaltung von Dienstleistungspaketen',
    subtitlePage: 'Verwalten Sie Pakete von Dienstleistungen und Verfahren',
    stats: {
      totalPackages: 'Gesamtpakete',
      topPackages: 'Top Pakete',
      topScheduled: 'Am häufigsten geplant',
      topForgotten: 'Am häufigsten vergessen',
      deltaSuffix: 'inaktive Benutzer'
    },
    searchPlaceholder: 'Pakete nach Name oder Beschreibung suchen...',
    createTitle: 'Paket erstellen',
    createSubtitle: 'Ein neues Dienstleistungspaket erstellen',
    creatingNewPackage: 'Ein neues Dienstleistungspaket wird erstellt',
    creatingNewService: 'Ein neues Verfahren wird erstellt',
    editTitle: 'Paket bearbeiten',
    editSubtitle: 'Dienstleistungspaket aktualisieren',
    editPackage: 'Paket bearbeiten',
    editingPackage: 'Ein Dienstleistungspaket wird bearbeitet',
    itemsLabel: 'Elemente',
    addService: 'Hinzufügen',
    addNewService: 'Neues Verfahren registrieren',
    noDescription: 'Keine Beschreibung angegeben.',
    registeredNewPackage: 'Neues Paket registriert "<b>{name}</b>"',
    tooltips: {
      packageValue: 'Paketwert',
      discountAmount: 'Rabattbetrag',
      itemsCount: 'Anzahl der Elemente im Paket'
    },
    placeholders: {
      name: 'Aktionspaket'
    },
    created: 'Paket erfolgreich erstellt',
    updated: 'Paket erfolgreich aktualisiert',
    saveFailed: 'Fehler beim Speichern',
    emptyState: {
      title: 'Kein Paket registriert',
      description: 'Beginnen Sie mit der Organisation Ihrer Dienstleistungspakete, indem Sie das erste Paket registrieren. Verwalten Sie Werte, Rabatte und Elemente an einem Ort.',
      actionButton: 'Erstes Paket registrieren'
    }
  },
  agenda: {
    status: 'Status',
    statusNoShow: 'No-Show',
    recentAppointmentsCount: '{count} letzte Termine',
    title: 'Termine',
    period: 'Zeitraum',
    category: 'Kategorie',
    subtitle: 'Verwalten Sie Ihre Termine und Verfügbarkeiten',
    newAppointment: '+ Neuer Termin',
    calendar: 'Kalender',
    dayOccupancy: 'Tagesbelegung',
    viewDay: 'Tagesansicht',
    viewWeek: 'Wochenansicht',
    viewList: 'Terminliste',
    summary: 'Zusammenfassung',
    professional: 'Fachkraft',
    searchProfessionals: 'Fachkräfte suchen...',
    procedure: 'Verfahren',
    searchProcedures: 'Verfahren suchen...',
    thisWeek: 'Diese Woche',
    thisMonth: 'Dieser Monat',
    todayPill: 'Heute',
    statusPending: 'Ausstehend',
    statusConfirmed: 'Bestätigt',
    statusRescheduled: 'Verschoben',
    statusDone: 'Abgeschlossen',
    statusCanceled: 'Abgesagt'
  },
  theme: {
    buttons: {
      info: 'Info',
      standardAppearance: 'Standarderscheinungsbild nach Rolle',
      standardSubtitle: 'Standardstile für Schaltflächen mit spezifischen Rollen',
      primary: 'Primär',
      secondary: 'Sekundär',
      confirm: 'Bestätigen',
      warning: 'Warnung',
      specialTitle: 'Schaltflächen mit Sonderfunktionen',
      specialSubtitle: 'Schaltflächen, die Auswahlen und mehrere Optionen ermöglichen',
      singleSelect: 'Einzelauswahl',
      multiSelect: 'Mehrfachauswahl'
    },
    gradient: {
      result: 'Ergebnis:',
      brightness: 'Helligkeit:',
      saturation: 'Sättigung:',
      background: 'Verlaufshintergrund:',
      addPointTitle: 'Neuen Punkt hinzufügen?',
      addPointContent: 'Möchten Sie einen Punkt bei {percent}% hinzufügen?',
      add: 'Hinzufügen',
      deletePointTitle: 'Punkt entfernen?',
      deletePointContent: 'Möchten Sie den Punkt bei {percent}% entfernen?',
      customizeFromBase: 'Anpassen basierend auf Basisfarbe',
      baseColor: 'Basisfarbe:',
      darken: 'Abdunkeln:',
      lighten: 'Aufhellen:',
      saturate: 'Sättigen:',
      desaturate: 'Entsättigen:'
    },
    types: {
      consultation: 'Termin',
      procedure: 'Verfahren'
    },
    categories: {
      promotions: 'Aktionen',
      news: 'Neuigkeiten',
      aesthetic: 'Ästhetik',
      surgery: 'Chirurgie',
      derm: 'Dermatologie'
    },
    appearance: {
      light: 'Hell',
      dark: 'Dunkel',
      highContrast: 'Hoher Kontrast',
      christmas: 'Weihnachten',
      newYear: 'Neujahr'
    }
  },
  metrics: {
    cards: {
      totalRevenue: 'Gesamtumsatz',
      recurringRevenue: 'Wiederkehrender Umsatz',
      averageTicket: 'Durchschnittsticket',
      growth: 'Wachstum',
      newRevenue: 'Neuer Umsatz',
      conversion: 'Konvertierung',
      pendingValue: 'Ausstehender Wert',
      profitMargin: 'Gewinnspanne',
      totalAppointments: 'Gesamt Termine',
      confirmationRate: 'Bestätigungsrate',
      noShowRate: 'No-Show-Rate',
      reschedules: 'Verschiebungen',
      cancellations: 'Absagen',
      newPatients: 'Neue Patienten',
      occupancyRate: 'Auslastungsrate',
      avgTimePerConsult: 'Durchschn. Zeit pro Termin'
    },
    donutTitle: 'Zahlungsmethoden',
    donutSubtitle: 'Verteilung nach Methode',
    recentTransactions: 'Jüngste Transaktionen',
    recentSubtitle: 'Letzte Bewegungen',
    seeAll: 'Alle ansehen',
    patient: 'Patient',
    series: {
      recurring: 'Wiederkehrend',
      new: 'Neu',
      revenue: 'Umsatz',
      sessions: 'Sitzungen',
      appointments: 'Termine',
      confirmed: 'Bestätigt',
      noShow: 'No-Show',
      cancelled: 'Absagen',
      rescheduled: 'Verschiebungen'
    },
    paymentMethods: {
      credit_card: 'Kreditkarte',
      pix: 'Pix'
    },
    deltaSuffix: 'p.p. vs Vorwoche',
    recentAppointments: 'Jüngste Termine',
    title: 'Betriebliche Kennzahlen',
    subtitle: 'Überwachen Sie die betriebliche Leistung der Klinik',
    areaTitle: 'Wiederkehrender vs. neuer Umsatz',
    areaSubtitle: 'Entwicklung nach Typ',
    barTitle: 'Umsatz pro Verfahren',
    barSubtitle: 'Umsatz und Sitzungen nach Typ'
  },
  experience: {
    actions: {
      feedback: 'Feedback',
      npsSurvey: 'NPS-Umfrage'
    },
    item: {
      patient: 'Patient'
    },
    title: 'Patientenerfahrung',
    subtitle: 'Zufriedenheits- und Beziehungsmetriken mit Patienten',
    cards: {
      npsScore: 'NPS-Punktzahl',
      returnRate: 'Rücksendequote',
      averageRating: 'Durchschnittliche Bewertung',
      recommendations: 'Empfehlungen',
      newPatients: 'Neue Patienten',
      responseTime: 'Antwortzeit',
      complaints: 'Beschwerden',
      loyalty: 'Kundenbindung'
    },
    deltaSuffix: 'Punkte',
    metricsUnavailable: 'Metrik nicht verfügbar',
    lineTitle: 'NPS-Entwicklung',
    lineSubtitle: 'Monatlicher NPS-Zufriedenheits-Score',
    donutTitle: 'Herkunft der Patienten',
    donutSubtitle: 'Wie die Patienten uns finden',
    categorySatisfaction: {
      title: 'Zufriedenheit nach Kategorie',
      subtitle: 'Verteilung der Zufriedenheit nach Kategorie',
      emptyText: 'Struktur verfügbar, wartet auf Kategorisierung von Feedbacks',
      linkNote: 'Die Zufriedenheitskategorien verfügen noch über keine strukturierten Daten. Siehe Studien unter: {path}.'
    },
    recentFeedbacks: {
      title: 'Jüngste Feedbacks',
      subtitle: 'Letzte Zufriedenheits-Feedbacks'
    },
    seeAll: 'Alle ansehen',
    badge: {
      procedure: 'Verfahren'
    },
    feedback: {
      sampleExcellentResults: 'Hervorragende Erfahrung, spürbare Ergebnisse.'
    }
  },
  lookups: {
    appointment_status: {
      rescheduled: 'Verschoben',
      completed: 'Abgeschlossen',
      canceled: 'Abgebrochen',
      no_show: 'No-Show',
      confirmed: 'Bestätigt',
      pending: 'Ausstehend'
    },
    patient_origin: {
      google_ads: 'Google Ads',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Events',
      indication: 'Empfehlungen',
      google_search: 'Google/Suche',
      social_media: 'Social Media',
      partnerships: 'Partnerschaften',
      website: 'Website',
      others: 'Andere'
    },
    status: {
      active: 'Aktiv',
      inactive: 'Inaktiv',
      draft: 'Entwurf'
    },
    role_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    service_status: {
      active: 'Aktiv',
      inactive: 'Inactive'
    },
    service_category_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    transaction_status: {
      pending: 'Ausstehend',
      paid: 'Bezahlt',
      failed: 'Fehlgeschlagen',
      refunded: 'Rückerstattet'
    },
    plan_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    module_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    notification_status: {
      unread: 'Ungelesen',
      read: 'Gelesen'
    },
    notification_category: {
      appointments: 'Termine',
      financial: 'Finanzen',
      system: 'System',
      compliance: 'Compliance'
    },
    notification_subcategory: {
      generic: 'Allgemein',
      'booking-created': 'Termin erstellt',
      'booking-updated': 'Termin aktualisiert',
      'booking-cancelled': 'Termin abgesagt',
      'payment-received': 'Zahlung erhalten',
      'invoice-overdue': 'Rechnung überfällig',
      'system-alert': 'Systemalarm',
      'security-warning': 'Sicherheitswarnung'
    },
    schedule_status: {
      available: 'Verfügbar',
      unavailable: 'Nicht verfügbar'
    },
    package_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    item_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    },
    user_status: {
      active: 'Aktiv',
      inactive: 'Inaktiv'
    }
  },
  reports: {
    procedures: {
      botox: 'Botox',
      modeladora360: 'Modeladora 360',
      consultaPreventiva: 'Präventive Beratung',
      limpezaPele: 'Hautreinigung',
      drenagemLinfatica: 'Lymphdrainage',
      massagemRelaxante: 'Entspannungsmassage'
    },
    paymentMethods: {
      pix: 'Pix',
      credit_card: 'Kreditkarte'
    },
    topBadge: 'Top',
    exportPdf: 'PDF exportieren',
    title: 'Berichte',
    subtitle: 'Analysen und Exporte',
    cards: {
      totalRevenue: 'Gesamtumsatz',
      appointments: 'Termine',
      newPatients: 'Neue Patienten',
      averageTicket: 'Durchschnittsticket'
    },
    areaTitle: 'Monatlicher Umsatz',
    areaSubtitle: 'Entwicklung pro Monat',
    donutTitle: 'Verfahren',
    donutSubtitle: 'Verteilung der Verfahren',
    topProcedures: 'Top Verfahren',
    topProceduresSubtitle: 'Am häufigsten durchgeführt',
    barTitle: 'Menge pro Monat',
    barSubtitle: 'Monatliche Gesamtsumme',
    series: {
      revenue: 'Umsatz',
      sessions: 'Sitzungen',
      recurring: 'Wiederkehrend',
      new: 'Neu'
    },
    performedCount: '{count} durchgeführte Verfahren'
  },
  Commons: {
    button: {
      horizontal: 'Horizontal',
      gradiente: 'Verlauf',
      cor_solida: 'Volltonfarbe',
      copiar_json: 'JSON kopieren',
      exportar_css: 'CSS exportieren',
      fechar: 'Schließen',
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
      inicial_circular: 'Kreisförmige Initiale',
      imagem_grande: 'Großes Bild',
      emoji_pequeno: 'Kleiner Emoji',
      aplicar: 'Anwenden',
      editar: 'Bearbeiten',
      ver: 'Ansehen',
      salvar: 'Speichern',
      restaurar_padroes: 'Standardeinstellungen wiederherstellen'
    },
    nextBirthdays: 'Anstehende Geburtstage',
    nextBirthdaysSubtitle: 'Patienten, die bald Geburtstag haben',
    financeBalance: 'Finanzbilanz',
    financeBalanceSubtitle: 'Konsolidierte Einnahmen und Ausgaben',
    cashflowTitle: 'Cashflow',
    cashflowSubtitle: 'Einnahmen und Ausgaben',
    emptyTitle: 'Noch keine Daten',
    emptyDesc: 'Verbinden Sie Ihre Datenquellen, um Dashboard-Indikatoren zu sehen.',
    currentBalance: 'Aktueller Kontostand',
    income: 'Einnahmen',
    expenses: 'Ausgaben',
    perPatient: 'Pro Patient',
    lastAppointments: 'Letzte Behandlungen',
    lastAppointmentsSubtitle: 'Schnelle Übersicht der jüngsten Behandlungen',
    lineTitle: 'Tägliche Entwicklung',
    lineSubtitle: 'Tägliche Indikatoren',
    donutTitle: 'Verteilung',
    donutSubtitle: 'Zusammensetzung nach Kategorie',
    text: {
      recomendacoes_pre_sessao: 'Empfehlungen vor der Sitzung',
      recomendacoes_pos_sessao: 'Empfehlungen nach der Sitzung',
      profissionais: 'Fachkräfte',
      sem_detalhes: 'Keine Details',
      tema_claro: 'Helles Design',
      tema_escuro: 'Dunkles Design',
      resultado: 'Ergebnis',
      resultado_1: 'Ergebnis 1',
      resultado_2: 'Ergebnis 2',
      plano_ativo: 'Aktiver Plan:',
      carregando: 'Laden',
      preview: 'Vorschau',
      erro_simples: 'Einfacher Fehler',
      erro_multiplo: 'Mehrfacher Fehler',
      upload: 'Hochladen',
      tag: 'Tag',
      sucesso: 'Erfolg',
      processando: 'Verarbeiten',
      erro: 'Fehler',
      aviso: 'Warnung',
      nenhuma_camada: 'Keine Ebene',
      duplicar_camada: 'Ebene duplizieren',
      copiar_estilo: 'Stil kopieren',
      colar_estilo: 'Stil einfügen',
      visibilidade: 'Sichtbarkeit',
      excluir_camada: 'Ebene löschen',
      escuro: 'Dunkel',
      claro: 'Hell',
      nome_completo: 'Vollständiger Name',
      telefone: 'Telefon',
      profissionais_associados: 'Verknüpfte Fachkräfte',
      nenhum_profissional_associado: 'Keine verknüpften Fachkräfte',
      recomendacoes_pre_venda: 'Empfehlungen vor dem Verkauf',
      recomendacoes_pos_venda: 'Empfehlungen nach dem Verkauf',
      no_professionals: 'Keine Fachkräfte'
    },
    heading: {
      resultado_final: 'Endergebnis',
      modal_xs: 'Modal XS',
      modal_sm: 'Modal SM',
      md_completo: 'MD vollständig',
      tela_cheia: 'Vollbild',
      rodape_custom: 'Benutzerdefinierte Fußzeile',
      sem_rodape: 'Keine Fußzeile',
      drawer_direita: 'Drawer rechts',
      drawer_esquerda: 'Drawer links',
      drawer_topo: 'Drawer oben',
      drawer_fundo: 'Drawer unten',
      drawer_acoes: 'Drawer Aktionen',
      md_sub: 'MD Untermenü',
      modal_api: 'Modal API',
      drawer_api: 'Drawer API',
      layout: 'Layout',
      efeitos: 'Effekte'
    },
    label: {
      quantidade: 'Menge',
      preco_unitario: 'Einzelpreis',
      valor: 'Wert',
      status: 'Status',
      mesclagem: 'Zusammenführung',
      hex_code: 'Hex-Code'
    },
    placeholder: {
      repetir: 'Wiederholen'
    }
  },
  finance: {
    income: 'Einnahmen',
    expenses: 'Ausgaben',
    balance: 'Saldo',
    patient: 'Patient',
    paymentMethods: {
      pix: 'Pix',
      credit_card: 'Kreditkarte'
    },
    title: 'Finanzkennzahlen',
    subtitle: 'Verfolgen Sie die finanzielle Leistung Ihrer Klinik',
    cards: {
      totalRevenue: 'Gesamtumsatz',
      recurringRevenue: 'Wiederkehrender Umsatz',
      averageTicket: 'Durchschnittsticket',
      growth: 'Wachstum',
      newRevenue: 'Neuer Umsatz',
      conversion: 'Konvertierung',
      pendingValue: 'Ausstehender Wert',
      profitMargin: 'Gewinnspanne'
    },
    areaTitle: 'Wiederkehrender vs. neuer Umsatz',
    areaSubtitle: 'Monatliche Entwicklung nach Typ',
    donutTitle: 'Zahlungsmethoden',
    donutSubtitle: 'Verteilung nach Zahlungsmethode',
    barTitle: 'Umsatz pro Verfahren',
    barSubtitle: 'Umsatz und Sitzungen nach Typ',
    recentTransactions: 'Jüngste Transaktionen',
    recentSubtitle: 'Letzte Bewegungen',
    seeAll: 'Alle ansehen',
    series: {
      recurring: 'Wiederkehrend',
      new: 'Neu',
      revenue: 'Umsatz',
      sessions: 'Sitzungen'
    }
  },
  weekdaysFull: {
    monday: 'Montag',
    tuesday: 'Dienstag',
    wednesday: 'Mittwoch',
    thursday: 'Donnerstag',
    friday: 'Freitag',
    saturday: 'Samstag',
    sunday: 'Sonntag'
  },
  statusLabels: {
    confirmed: 'Bestätigt',
    noShow: 'No-Show',
    pending: 'Ausstehend',
    cancelled: 'Abgesagt',
    rescheduled: 'Verschoben'
  },
  procedures: {
    botox: 'Botox',
    preenchimento: 'Filler',
    lipo: 'Lipo',
    limpeza: 'Reinigung',
    modeladora360: 'Modeladora 360',
    drenagemRedutoraTermoterapia: 'Reduzierende Drainage mit Thermotherapie',
    laser: 'Laser',
    microagulhamento: 'Microneedling',
    peeling: 'Peeling',
    fiosPDO: 'PDO-Fäden',
    bioestimulador: 'Biostimulator',
    criolipolise: 'Kryolipolyse',
    harmonizacao: 'Harmonisierung',
    depilacaoLaser: 'Laser-Haarentfernung',
    mesoterapia: 'Mesotherapie',
    drenagemLinfatica: 'Lymphdrainage',
    massagemRelaxante: 'Entspannungsmassage',
    limpezaPele: 'Hautreinigung',
    consultaPreventiva: 'Präventive Beratung',
    consultaPreventivaPele: 'Präventive Hautberatung'
  },
  footerStats: {
    appointmentTotal: '{count} Termine',
    confirmedTotal: '{count} bestätigt',
    noShowTotal: '{count} No-Show',
    canceledTotal: '{count} abgesagt'
  },
  components: {
    catalog: {
      tabs: {
        buttons: 'Schaltflächen',
        modals: 'Modale',
        form: 'Formulare',
        avatar: 'Avatar',
        tabs: 'Tabs',
        tagsBadges: 'Tags & Badges',
        notifications: 'Benachrichtigungen',
        collapse: 'Einklappen',
        stats: 'Statistiken',
        charts: 'Grafiken',
        icons: 'Icons',
        tags: 'Tags',
        cards: 'Cards'
      },
      title: 'Komponentenkatalog',
      subtitle: 'Übersicht der UI-Komponenten'
    },
    buttons: {
      title: 'Schaltflächen',
      paletteTitle: 'Farbpalette ({appearance})',
      paletteSubtitle: 'Farbvariationen für den {appearance} Stil',
      specialized: {
        title: 'Schaltflächen mit Sonderfunktionen',
        subtitle: 'Schaltflächen, die die Auswahl von Datum, Datumsbereich, Zeit, Zeitbereich, Einzel- und Mehrfachoptionen ermöglichen',
        singleSelection: 'Einzelauswahl',
        multipleSelection: 'Mehrfachauswahl',
        types: {
          consultation: 'Beratung',
          procedure: 'Verfahren'
        },
        categories: {
          promotions: 'Aktionen',
          news: 'Neuigkeiten',
          aesthetic: 'Ästhetik',
          surgical: 'Chirurgisch',
          dermatological: 'Dermatologisch'
        }
      },
      default: {
        title: 'Standard-Schaltflächen-Erscheinungsbild nach Funktion',
        subtitle: 'Standardstile für Schaltflächen mit spezifischen Funktionalitäten',
        register: 'Registrieren',
        update: 'Aktualisieren',
        primary: 'Primär',
        secondary: 'Sekundär',
        confirm: 'Bestätigen',
        info: 'Info',
        warning: 'Warnung'
      },
      subtitle: 'Schaltflächenvariationen und Zustände'
    },
    notifications: {
      auto4s: 'Auto 4s',
      batch: 'Stapel',
      positionOf: 'Position: {pos}',
      playgroundTitle: 'Benachrichtigungs-Spielplatz',
      playgroundSubtitle: 'Konfigurieren und öffnen',
      long: 'Lang',
      category: 'Kategorie',
      subcategory: 'Unterkategorie',
      actions: 'Aktionen',
      open3: '3 öffnen',
      title: 'Titel',
      description: 'Beschreibung',
      presetSuccess: 'Speichern erfolgreich',
      presetError: 'Serverfehler',
      presetInfo: 'Informativer Tipp',
      presetWarning: 'Permanente Warnung',
      titleHeader: 'Benachrichtigungen',
      subtitleHeader: 'Beispiele und Voreinstellungen',
      types: 'Typen',
      typesSubtitle: 'Erfolg, Fehler, Warnung, Info',
      positions: 'Positionen',
      positionsSubtitle: 'Bildschirmecken',
      duration: 'Dauer',
      durationSubtitle: 'Zeit bis zum automatischen Schließen',
      long10s: 'Lang 10s',
      noAutoClose: 'Kein automatisches Schließen',
      closableStyle: 'Schließbar & Stil',
      closableStyleSubtitle: 'Meldungen mit X und benutzerdefiniertem Stil',
      closable: 'Schließbar',
      styled: 'Gestylt',
      updateByKey: 'Nach Schlüssel aktualisieren',
      updateContent: 'Inhalt der offenen Benachrichtigung aktualisieren',
      open: 'Öffnen',
      update: 'Aktualisieren',
      multiple: 'Mehrere',
      open5: '5 öffnen',
      open5Long: '5 öffnen (lang)',
      messageOf: 'Nachricht vom Typ {type}',
      content: 'Beispielinhalt',
      durationOf: 'Dauer: {d}s',
      closeableDesc: 'Benutzer kann schließen',
      customStyle: 'Mit benutzerdefiniertem Stil',
      loading: 'Wird geladen...',
      wait: 'Bitte warten...',
      done: 'Fertig',
      updated: 'Aktualisiert',
      saved: 'Erfolgreich gespeichert',
      savedDesc: 'Änderungen übernommen',
      serverError: 'Serverfehler',
      tryLater: 'Versuchen Sie es später erneut',
      tip: 'Tipp',
      useFilters: 'Nutzen Sie Filter, um die Suche zu verfeinern',
      warning: 'Achtung',
      pendingConfig: 'Ausstehende Konfigurationen',
      deleted: 'Gelöscht',
      deletedDesc: 'Eintrag erfolgreich gelöscht',
      confirmSave: 'Speichern bestätigen?'
    },
    form: {
      validation: 'Validierung',
      validationSubtitle: 'Formular, Regeln und Zustände',
      name: 'Name',
      yourName: 'Ihr Name',
      email: 'E-Mail',
      emailPlaceholder: 'email@beispiel.de',
      age: 'Alter',
      errorName: 'Geben Sie den Namen ein',
      errorEmail: 'Ungültige E-Mail',
      errorAge: 'Ungültiges Alter',
      feedbackTitle: 'Formular-Feedback',
      feedbackSubtitle: 'Hilfe und Validierungsstatus',
      user: 'Benutzer',
      ok: 'Okay',
      min3: 'Mindestens 3 Zeichen',
      emailSuggested: 'Vorgeschlagenes E-Mail-Format: name@domain',
      dependenciesTitle: 'Formular-Abhängigkeiten',
      dependenciesSubtitle: 'Bedingte Felder und dynamische Regeln',
      hasPet: 'Haben Sie ein Haustier?',
      yes: 'Ja',
      no: 'Nein',
      petName: 'Name des Haustiers',
      errorPetName: 'Geben Sie den Namen des Haustiers ein',
      petNamePlaceholder: 'z.B.: Rex',
      petAge: 'Alter des Haustiers',
      errorPetAge: 'Geben Sie das Alter ein',
      advancedTitle: 'Erweiterte Validierung',
      advancedSubtitle: 'Validieren und Feedback',
      password: 'Passwort',
      validate: 'Validieren',
      errorUser: 'Benutzer eingeben',
      errorPassMin6: 'Mindestens 6 Zeichen',
      formValid: 'Formular gültig',
      fixErrors: 'Fehler beheben',
      uploadBeforeTitle: 'Upload-Prüfung',
      uploadBeforeSubtitle: 'Validierungen vor dem Hochladen',
      onlyImagesUnder2mb: 'Nur Bilder unter 2 MB',
      onlyPdf: 'Nur PDF',
      errorNotImage: 'Datei ist kein Bild',
      errorImageTooBig: 'Bild größer als 2 MB',
      errorOnlyPdf: 'Nur PDF erlaubt',
      rateAdvancedTitle: 'Erweiterte Bewertung',
      rateAdvancedSubtitle: 'Tooltips und Zähler',
      tooltipsCustom: 'Benutzerdefinierte Tooltips',
      rateWorst: 'sehr schlecht',
      rateBad: 'schlecht',
      rateOk: 'okay',
      rateGood: 'gut',
      rateExcellent: 'ausgezeichnet',
      count10: 'Zähler=10',
      switchAdvancedTitle: 'Erweiterter Schalter',
      switchAdvancedSubtitle: 'Zustände und Laden',
      loading: 'Wird geladen',
      disabled: 'Deaktiviert',
      sizeSmall: 'Größe klein',
      withLabels: 'Mit Beschriftungen',
      inputTitle: 'Eingabe',
      inputSubtitle: 'Text, Zahl, Datum/Zeit und AutoComplete',
      text: 'Text',
      textPlaceholder: 'Eingeben',
      textarea: 'Textbereich',
      describePlaceholder: 'Beschreiben',
      number: 'Zahl',
      date: 'Datum',
      datetime: 'Datum/Zeit',
      time: 'Zeit',
      autocomplete: 'AutoComplete',
      autocompleteSubtitle: 'Unterstützte Suche',
      basic: 'Basis',
      manyOptions: 'Mit vielen Optionen',
      noOptionsFree: 'Keine Optionen (frei)',
      typeFreely: 'Frei tippen',
      placeholderCustom: 'Benutzerdefinierter Platzhalter',
      searchTechnologies: 'Technologien suchen',
      toggleTitle: 'Umschalten',
      toggleSubtitle: 'Kontrollkästchen und Schalter',
      checkboxBasic: 'Basis Kontrollkästchen',
      acceptTerms: 'AGB akzeptieren',
      checkboxDisabled: 'Deaktiviertes Kontrollkästchen',
      option: 'Option',
      switchBasic: 'Basis Schalter',
      switchWithLabels: 'Schalter mit Beschriftungen',
      on: 'An',
      off: 'Aus',
      switchSmall: 'Kleiner Schalter',
      choiceTitle: 'Auswahl',
      choiceSubtitle: 'Radio- und Kontrollkästchen-Gruppe',
      radioHorizontal: 'Radio horizontal',
      radioVertical: 'Radio vertikal',
      radioButtons: 'Radio mit Schaltflächen',
      checkboxGroup: 'Kontrollkästchen-Gruppe',
      checkboxGroupVertical: 'Kontrollkästchen-Gruppe (vertikal)',
      optionA: 'Option A',
      optionB: 'Option B',
      optionC: 'Option C',
      scaleTitle: 'Skala',
      scaleSubtitle: 'Bewertung und Schieberegler',
      rateBasic: 'Basis Bewertung',
      rateAllowHalf: 'Halbe Sterne zulassen',
      sliderBasic: 'Basis Schieberegler',
      sliderRange: 'Bereichsschieberegler',
      sliderWithMarks: 'Schieberegler mit Markierungen',
      uploadTitle: 'Hochladen',
      uploadSubtitle: 'Upload-Variationen',
      uploadSimple: 'Einfacher Upload (Schaltfläche)',
      uploadMultiple: 'Mehrfach-Upload',
      uploadPictureCard: 'Bildkarten-Upload',
      uploadWithAccept: 'Upload mit Dateityp-Beschränkung',
      uploadWithMaxCount: 'Upload mit maximaler Anzahl',
      selectMaxTag: {
        title: 'MaxTag auswählen',
        subtitle: 'Tag-Limits',
        count2: 'maxTagCount=2',
        textLength4: 'maxTagTextLength=4',
        placeholder: 'maxTagPlaceholder',
        more: '+ mehr'
      },
      selectResponsive: {
        title: 'Responsives Select',
        subtitle: 'Breite durch Container gesteuert',
        container: 'Responsiver Container',
        fullWidth: 'Volle Breite'
      },
      selectVirtual: {
        title: 'Zustand & Virtualisierung',
        subtitle: 'dropdownMatchSelectWidth und virtuell',
        noMatchWidth: 'dropdownMatchSelectWidth=false',
        noVirtual: 'virtual=false',
        item: 'Element'
      },
      selectTag: {
        title: 'Tag-Rendering',
        subtitle: 'Tag-Anpassung',
        multipleRender: 'Mehrfach-Rendering',
        removable: 'Entfernbare Tags'
      },
      selectLabelInValue: {
        title: 'labelInValue Auswahl',
        subtitle: 'Werte mit gekoppeltem Label',
        single: 'Einfach mit labelInValue',
        multiple: 'Mehrfach mit labelInValue',
        searchLabel: 'Nach Label suchen',
        searchValue: 'Nach Wert suchen',
        allowClear: 'Mit Lösch-Option'
      },
      select: {
        title: 'Auswahl (Select)',
        subtitle: 'Auswahl, Baumauswahl und Cascader',
        simple: 'Einfaches Select',
        multiple: 'Mehrfachauswahl',
        tags: 'Tags Select',
        tree: 'TreeSelect',
        cascader: 'Cascader',
        placeholder: 'Wählen Sie',
        multiPlaceholder: 'Mehrfach',
        tagsPlaceholder: 'Tags',
        treePlaceholder: 'Baumstruktur',
        cascaderPlaceholder: 'Kaskade'
      },
      selectDropdown: {
        title: 'dropdownRender Auswahl',
        subtitle: 'Benutzerdefiniertes Dropdown',
        extraAction: 'Dropdown mit Zusatzaktion',
        newItemPlaceholder: 'Neues Element',
        add: 'Hinzufügen',
        infoContent: 'Dropdown mit Info-Inhalt',
        selectItem: 'Ein Element auswählen',
        endMenu: 'Ende des Menüs'
      },
      selectAdvanced: {
        title: 'Erweitertes Select',
        subtitle: 'Remote-Filter und Zustände',
        remoteFilter: 'Remote-Filter',
        loading: 'Wird geladen',
        none: 'Kein Ergebnis',
        errorState: 'Fehlerzustand',
        fieldWithError: 'Feld mit Fehler',
        warningState: 'Warnzustand',
        fieldWithWarning: 'Feld mit Warnung',
        inputWithAddons: 'Eingabe mit Add-ons',
        site: 'Seite',
        inputWithPrefixSuffix: 'Eingabe mit Präfix/Suffix',
        value: 'Wert'
      },
      datesTitle: 'Daten',
      datesSubtitle: 'Datum, Zeit und Bereichseingabe',
      dateDay: 'Datum (Tag)',
      range: 'Bereich',
      week: 'Woche',
      month: 'Monat',
      quarter: 'Quartal',
      year: 'Jahr',
      dateAdvancedTitle: 'Erweiterte Daten',
      dateAdvancedSubtitle: 'Daten mit Regeln und Voreinstellungen',
      dateDisabledWeekends: 'Datum (Wochenenden deaktiviert)',
      datetimeDisabledTime: 'Datum und Zeit (Deaktivierte Zeiten)',
      rangeQuickPresets: 'Bereich mit Voreinstellungen',
      yearDisabledPast: 'Jahr (Vergangenheit deaktiviert)',
      last30Days: 'Letzte 30 Tage',
      timeTitle: 'Zeit',
      timeSubtitle: 'Zeiteingabe',
      timeBasic: 'Basis Zeit',
      withSeconds: 'Mit Sekunden',
      twelveHours: '12 Stunden (AM/PM)',
      minuteStep: 'Minuten-Schrittweite',
      uploadDraggerTitle: 'Drag-and-Drop Upload',
      uploadDraggerSubtitle: 'Bereich zum Ziehen und Ablegen',
      draggerSimple: 'Einfacher Dragger',
      draggerMultiple: 'Mehrfach Dragger',
      draggerWithAccept: 'Dragger mit Dateityp-Beschränkung',
      draggerWithMaxCount: 'Dragger mit maximaler Anzahl',
      draggerWithPictureList: 'Dragger mit Bilderliste',
      uploadPreviewTitle: 'Upload-Vorschau',
      uploadPreviewSubtitle: 'Bildvorschau',
      pictureListWithPreview: 'Bilderliste mit Vorschau',
      pictureCardWithPreview: 'Bildkarte mit Vorschau',
      uploadPreview: 'Vorschau',
      formLayout: {
        title: 'Formular-Layouts',
        subtitle: 'Horizontal und Inline',
        horizontal: 'Horizontal',
        inline: 'Inline',
        search: 'Suchen',
        filter: 'Filtern',
        active: 'Aktiv',
        inactive: 'Inaktiv'
      },
      transfer: {
        title: 'Transfer',
        subtitle: 'Elemente zwischen Listen verschieben',
        disabledItems: 'Transfer mit deaktivierten Elementen',
        noSearch: 'Transfer ohne Suche',
        manyItems: 'Transfer mit vielen Elementen',
        customTitles: 'Benutzerdefinierte Transfer-Titel',
        source: 'Quelle',
        target: 'Ziel',
        available: 'Verfügbar',
        selected: 'Ausgewählt'
      },
      cascader: {
        title: 'Cascader',
        subtitle: 'Kaskadierende Auswahl',
        basic: 'Basis',
        withSearch: 'Mit Suche',
        disabled: 'Deaktiviert',
        clear: 'Löschen',
        expandOnHover: 'Beim Drüberfahren erweitern',
        advancedTitle: 'Erweiterter Cascader',
        advancedSubtitle: 'Erweiterte Auswahl',
        changeOnSelect: 'Bei Auswahl ändern',
        showSearchFilter: 'Suchfilter anzeigen',
        displayRenderCustom: 'Benutzerdefinierte Anzeige'
      },
      treeSelect: {
        title: 'TreeSelect',
        subtitle: 'Baumstruktur-Auswahl',
        basic: 'Basis',
        multiple: 'Mehrfach',
        checkable: 'Auswählbar',
        search: 'Suchen',
        labelInValue: 'Label In Value',
        advancedTitle: 'Erweitertes TreeSelect',
        advancedSubtitle: 'Erweiterter Baum',
        showLine: 'Linie anzeigen',
        treeDefaultExpandAll: 'Standardmäßig alles erweitern',
        treeNodeFilterTitle: 'Nach Titel filtern',
        dropdownStyleCustom: 'Benutzerdefinierter Dropdown-Stil'
      },
      sliderAdvanced: {
        title: 'Erweiterter Schieberegler',
        subtitle: 'Schiebereglervariationen',
        vertical: 'Vertikal',
        reverse: 'Umgekehrt'
      },
      formPlayground: {
        title: 'Felder-Spielplatz',
        subtitle: 'Eigenschaften anpassen und visualisieren',
        input: 'Eingabe',
        select: 'Auswahl',
        toggle: 'Umschalten',
        upload: 'Hochladen',
        placeholder: 'Platzhalter',
        min: 'Min',
        max: 'Max',
        step: 'Schritt',
        preview: 'Vorschau',
        choose: 'Wählen',
        accept: 'Akzeptieren',
        adjustProps: 'Eigenschaften anpassen'
      },
      formTab: {
        title: 'Formular',
        subtitle: 'Globale Feldsammlung'
      },
      selectFile: 'Wählen',
      draggerClickOrDrag: 'Klicken oder ziehen Sie die Datei in diesen Bereich',
      draggerHint: 'Unterstützung für Einzel- oder Massen-Upload',
      preview: 'Vorschau',
      confirmDeleteTitle: 'Sind Sie sicher?',
      confirmDeleteMessage: 'Möchten Sie dieses Bild dauerhaft entfernen?',
      status: 'Status'
    },
    modals: {
      title: 'Modale',
      subtitle: 'Kapselungen und Modal/Drawer-Variationen',
      quickRegister: 'Schnellregistrierung',
      variants: {
        card: {
          title: 'Modal/Drawer-Variationen',
          subtitle: 'Demonstration von Größen, Kopfzeilen, Fußzeilen und Platzierungen'
        },
        buttons: {
          modalApi: 'Modal API',
          drawerApi: 'Drawer API'
        },
        items: {
          xsIcon: {
            label: 'Modal XS (Symbol)',
            title: 'Modal XS',
            subtitle: 'Mit Symbol'
          },
          sm: {
            label: 'Modal SM',
            title: 'Modal SM'
          },
          mdSubActions: {
            label: 'Modal MD (Sub+Aktionen)',
            title: 'MD vollständig',
            subtitle: 'Mit Untertitel'
          },
          lgMaskOff: {
            label: 'Modal LG Maske aus',
            title: 'LG'
          },
          xlClosableOff: {
            label: 'Modal XL nicht schließbar',
            title: 'XL'
          },
          fullLong: {
            label: 'Modal VOLLBILD',
            title: 'Vollbild'
          },
          mdFooterCustom: {
            label: 'Modal MD benutzerdefinierte Fußzeile',
            title: 'Benutzerdefinierte Fußzeile'
          },
          mdNoFooter: {
            label: 'Modal MD keine Fußzeile',
            title: 'Keine Fußzeile'
          },
          drawerRightSm: {
            label: 'Drawer rechts SM',
            title: 'Drawer rechts'
          },
          drawerLeftSm: {
            label: 'Drawer links SM',
            title: 'Drawer links'
          },
          drawerTopMd: {
            label: 'Drawer oben MD',
            title: 'Drawer oben'
          },
          drawerBottomMd: {
            label: 'Drawer unten MD Maske aus',
            title: 'Drawer unten'
          },
          drawerRightLg: {
            label: 'Drawer rechts LG (Aktionen)',
            title: 'Drawer Aktionen'
          },
          mdSubtitleOnly: {
            label: 'Modal MD (Sub)',
            title: 'MD Sub',
            subtitle: 'Nur Untertitel'
          },
          smNoIcon: {
            label: 'Modal SM (kein Symbol)',
            title: 'SM kein Symbol'
          }
        },
        table: {
          title: 'Zusammenfassung der Variationen',
          subtitle: 'Tabelle der in jedem Beispiel verwendeten Props',
          columns: {
            key: 'Schlüssel',
            type: 'Typ',
            size: 'Größe',
            placement: 'Platzierung',
            title: 'Titel',
            subtitle: 'Untertitel',
            icon: 'Symbol',
            actions: 'Aktionen',
            footer: 'Fußzeile',
            closable: 'Schließbar',
            maskClosable: 'Maske schließbar'
          },
          values: {
            yes: 'Ja',
            no: 'Nein',
            default: 'Standard'
          }
        },
        customFooter: {
          text: 'Benutzerdefinierte Fußzeile',
          cancel: 'Abbrechen',
          save: 'Speichern',
          actions: 'Aktionen'
        },
        api: {
          modal: {
            label: 'Etwas eingeben',
            placeholder: 'Text',
            title: 'Modal API',
            subtitle: 'Über Composable geöffnet',
            close: 'Schließen'
          },
          drawer: {
            label: 'Inhalt',
            placeholder: 'Text',
            title: 'Drawer API',
            subtitle: 'Rechts',
            close: 'Schließen'
          }
        }
      },
      newUserModal: 'Neues Benutzer-Modal',
      newUserDrawer: 'Neuer Benutzer-Drawer',
      openViaApi: 'Über API öffnen',
      newUser: 'Neuer Benutzer',
      formDemo: 'Formular-Demo',
      drawerDemo: 'Drawer-Demo',
      programmaticApi: 'Programmatische API',
      api: 'API'
    },
    collapse: {
      title: 'Zusammenklappen-Spielplatz',
      subtitle: 'Konfigurieren und Vorschau',
      accordion: 'Akkordeon',
      bordered: 'Umrandet',
      panelsPlaceholder: 'Panels',
      expandIcon: 'Benutzerdefiniertes Symbol',
      active: 'Aktiv',
      openAll: 'Alle öffnen',
      closeAll: 'Alle schließen',
      open23: '2 und 3 öffnen',
      panel: 'Panel',
      content: 'Inhalt',
      titleHeader: 'Titel-Header',
      subtitleHeader: 'Untertitel-Header',
      standard: 'Standard',
      multipleOpen: 'Mehrere geöffnet',
      accordionHeader: 'Akkordeon-Header',
      onlyOneOpen: 'Nur eines geöffnet',
      nested: 'Verschachtelt',
      nestedInside: 'Innen verschachtelt',
      noBorder: 'Kein Rand',
      customIcon: 'Benutzerdefiniertes Symbol',
      dynamic: 'Dynamisch',
      tenPanels: 'Zehn Panels',
      actives: 'Aktive',
      customStyle: 'Benutzerdefinierter Stil',
      twoLayers: 'Zwei Ebenen',
      doubleNested: 'Doppelt verschachtelt'
    },
    cardsTab: {
      title: 'Karten & Statistiken',
      subtitle: 'Variationen und Typen wiederverwendbarer Statistikkarten'
    },
    cards: {
      headerGridSubtitle: 'Alle Erscheinungsmittel-Kombinationen zwischen Body und Header',
      example: 'Beispiel',
      content: 'Inhalt',
      paletteCombos: 'Kombinationen über die Farbpalette',
      paletteTitle: 'Erscheinungsbild {appearance}',
      paletteSubtitle: 'Intensiveres Erscheinungsbild mit visuellem Highlight',
      monthSales: 'Monatliche Verkäufe',
      examples: 'Beispiele',
      softSubtitle: 'Weicher Untertitel',
      headerVsBody: 'Header vs. Body',
      headerVsBodySubtitle: 'Header vs. Body Untertitel'
    },
    charts: {
      headerTitle: 'Diagramme',
      headerSubtitle: 'Wiederverwendbare Diagrammtypen und Variationen',
      lineTitle: 'Liniendiagramm',
      donutRightTitle: 'Donut-Diagramm (rechts)',
      barTitle: 'Balkendiagramm',
      mixedTitle: 'Gemischtes Diagramm (Linie + Balken)',
      areaTitle: 'Flächendiagramm',
      radialTitle: 'Radialdiagramm',
      heatmapTitle: 'Verkehrs-Heatmap (Woche × Stunden)',
      radarTitle: 'Netzdiagramm (Radar)',
      histogramTitle: 'Altersverteilung',
      scatterTitle: 'Streudiagramm',
      bubbleTitle: 'Blasendiagramm',
      treemapTitle: 'Umsatz-Treemap',
      boxplotTitle: 'Verfahren-BoxPlot',
      timelineTitle: 'Belegungszeitplan',
      gaugeTitle: 'Umsatzziel (Monat)',
      waterfallTitle: 'Umsatz – Beiträge',
      candleTitle: 'Durchschnittspreis pro Tag',
      annotations: {
        revenueGoal4000: 'Umsatzziel 4000',
        octoberCampaign: 'Oktober-Kampagne',
        peakIncomeAlert: 'Einnahmenspitzen-Alarm',
        novemberCampaign: 'November-Kampagne',
        appointmentsGoal100: 'Terminziel 100',
        blackFriday: 'Black Friday',
        maintenanceWindow: 'Wartungsfenster'
      },
      series: {
        consultations: 'Beratungen',
        procedures: 'Verfahren',
        revenue: 'Umsatz',
        appointments: 'Termine',
        completed: 'Abgeschlossen',
        planned: 'Geplant',
        actual: 'Ist-Zustand',
        deltaRevenue: 'Δ Umsatz',
        patients: 'Patienten'
      },
      labels: {
        aesthetics: 'Ästhetik',
        health: 'Gesundheit',
        marketing: 'Marketing',
        finance: 'Finanzen',
        operations: 'Betrieb',
        consulta: 'Beratung',
        procedimento: 'Verfahren',
        retorno: 'Rückkehr',
        appointment: 'Termin',
        room1: 'Raum 1',
        room2: 'Raum 2',
        room3: 'Raum 3'
      },
      waterfallCategories: {
        base: 'Basis',
        promotions: 'Aktionen',
        noShow: 'No-Show',
        upSell: 'Up-sell',
        cancellations: 'Absagen',
        campaigns: 'Kampagnen',
        adjustments: 'Anpassungen'
      }
    },
    icons: {
      title: 'Symbole',
      subtitle: 'Variationen und Typen wiederverwendbarer Systemsymbole',
      search: 'Symbol suchen...',
      copied: 'Kopiert: {name}'
    },
    dashboard: {
      appearanceSoft: 'Erscheinungsbild weich',
      appearanceSolid: 'Erscheinungsbild solide',
      appearanceOutline: 'Erscheinungsbild Umriss',
      appearanceGhost: 'Erscheinungsbild Ghost'
    },
    tabs: {
      title: 'Titel',
      subtitle: 'Untertitel',
      centered: 'Zentriert',
      animated: 'Animiert',
      count: 'Zähler',
      disableTab2: 'Tab 2 deaktivieren',
      tab: 'Tab',
      content: 'Inhalt',
      presetDashboard: 'Voreinstellung Dashboard',
      presetCardVertical: 'Voreinstellung Karte vertikal',
      presetMany: 'Voreinstellung Viele',
      presetCentered: 'Voreinstellung Zentriert'
    },
    tags: {
      title: 'Titel',
      subtitle: 'Untertitel',
      tagText: 'Tag-Text',
      closable: 'Schließbar',
      dot: 'Punkt',
      count: 'Zähler',
      overflowCount: 'Überlauf-Zähler',
      previewTag: 'Tag-Vorschau',
      previewBadge: 'Badge-Vorschau',
      badgeTarget: 'Badge-Ziel',
      status: 'Status',
      presetSuccess: 'Voreinstellung Erfolg',
      presetWarningDot: 'Voreinstellung Warnpunkt',
      presetCounter: 'Voreinstellung Zähler'
    }
  },
  recentAppointmentsCount: '{count} Termine',
  charts: {
    waterfall: {
      contributions: 'Beiträge'
    },
    histogram: {
      distribution: 'Verteilung'
    },
    candlestick: {
      price: 'Preis'
    },
    timeline: {
      events: 'Ereignisse'
    },
    common: {
      series: 'Serie {idx}'
    }
  },
  orders: {
    title: 'Aufträge',
    listTitle: 'Auftragsliste',
    listSubtitle: 'Struktur für Filter und Tabellen.'
  },
  navigation: {
    required: 'Pflichtfeld',
    required_fields: 'Bitte füllen Sie die Pflichtfelder aus',
    invalid: 'Ungültiger Wert',
    requiredField: '{field} ist erforderlich',
    invalidType: 'Ungültiger Typ',
    invalidString: 'Ungültiger Text',
    invalidNumber: 'Ungültige Nummer',
    email: 'Ungültige E-Mail',
    url: 'Ungültige URL',
    minChars: 'Mindestens {count} Zeichen',
    maxChars: 'Höchstens {count} Zeichen',
    minItems: 'Wählen Sie mindestens {count} Elemente aus',
    maxItems: 'Wählen Sie höchstens {count} Elemente aus',
    tooSmall: 'Wert zu klein',
    tooBig: 'Wert zu groß'
  },
  weekdaysShort: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
  transactions: {
    title: 'Transaktionen',
    subtitle: 'Verwalten Sie Verkaufzahlungen und Belege',
    searchPlaceholder: 'Transaktionen nach Methode oder Status suchen...'
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Suchergebnisse'
      }
    }
  },
  validation: {
    minChars: 'Mindestens {count} Zeichen',
    maxChars: 'Höchstens {count} Zeichen',
    required: 'Pflichtfeld',
    required_fields: 'Bitte füllen Sie die Pflichtfelder aus',
    invalid: 'Ungültiger Wert',
    requiredField: '{field} ist erforderlich',
    invalidType: 'Ungültiger Typ',
    invalidString: 'Ungültiger Text',
    invalidNumber: 'Ungültige Nummer',
    email: 'Ungültige E-Mail',
    url: 'Ungültige URL',
    minItems: 'Wählen Sie mindestens {count} Elemente aus',
    maxItems: 'Wählen Sie höchstens {count} Elemente aus',
    tooSmall: 'Wert zu klein',
    tooBig: 'Wert zu groß'
  },
  pagination: {
    page: 'Seite',
    of: 'von',
    prev: 'Vorherige',
    itemsPerPage: 'Einträge pro Seite',
    next: 'Nächste'
  },
  filters: {
    title: 'Filter',
    searchPlaceholder: 'Suchen...',
    period: 'Zeitraum',
    aesthetic: 'Ästhetik',
    dermatology: 'Dermatologie',
    clearAll: 'Filter löschen',
    clear: 'Löschen',
    noneActive: 'Kein Filter aktiv',
    selectCategoryHint: 'Wählen Sie eine Kategorie aus, um zu beginnen',
    summary: 'Zusammenfassung',
    select: 'Wählen'
  },
  avatar: {
    profile: 'Profil',
    settings: 'Einstellungen',
    logout: 'Abmelden'
  },
  themeBuilder: {
    tabs: {
      full: 'Vollständiges Design',
      filtered: 'Nach Palette und Erscheinungsbild'
    },
    themeLabel: 'Design',
    copyJson: 'JSON kopieren',
    allPalettes: 'Alle',
    applyAdjustments: 'Anpassungen anwenden',
    appearances: {
      light: 'Hell',
      highContrast: 'Hoher Kontrast',
      solid: 'Solide',
      outline: 'Umriss',
      soft: 'Weich',
      ghost: 'Ghost',
      dark: 'Dunkel',
      christmas: 'Weihnachten',
      newYear: 'Neujahr'
    },
    colorFields: {
      text: 'Text:',
      shadow: 'Schatten:',
      title: 'Titel:',
      subtitle: 'Untertitel:',
      background: 'Hintergrund:',
      border: 'Rand:',
      icon: 'Hauptsymbol:',
      emphasis: 'Hervorhebung:'
    },
    title: 'Design-Konfigurator',
    paletteLabel: 'Farbpalette:',
    appearanceLabel: 'Erscheinungsbild',
    bg1: 'Hintergrund 1',
    bg2: 'Hintergrund 2',
    bg3: 'Hintergrund 3',
    copied: 'Kopiert!',
    globalAppearance: 'Globales Erscheinungsbild',
    componentExamples: {
      subtitle: 'Vorschau der Design-Komponenten',
      cardTitle: 'Kartentitel',
      cardSubtitle: 'Kartenuntertitel',
      cardContent: 'Karteninhalt',
      cardOtherContent: 'Weiterer Karteninhalt'
    },
    main: {
      name: 'Design-Name:',
      description: 'Design-Beschreibung',
      status: 'Design-Status:',
      active: 'Aktiv',
      inactive: 'Inaktiv',
      primary: 'Primärfarbe:',
      secondary: 'Sekundärfarbe:',
      bright: 'Akzentfarbe:',
      background: 'Hintergrundfarbe:',
      reset: 'Zurücksetzen'
    }
  },
  stat: {
    vsPrevMonth: 'vs. Vormonat',
    noChange: 'Keine Änderung',
    improved: 'Verbessert im Vergleich zum Vorzeitraum',
    worsened: 'Verschlechtert im Vergleich zum Vorzeitraum'
  },
  time: {
    selectTime: 'Uhrzeit wählen',
    rangeLabel: 'Zeitspanne'
  },
  date: {
    selectLabel: 'Datum wählen'
  },
  report: {
    label: 'Bericht'
  },
  business_units: {
    title: 'Einheit'
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Keine Empfehlungen vor/nach der Sitzung',
              sem_recomendacoes_pre_sessao: 'Keine Empfehlungen vor der Sitzung',
              sem_recomendacoes_pos_sessao: 'Keine Empfehlungen nach der Sitzung'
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
              sem_recomendacoes_pre_pos: 'Keine Empfehlungen vor/nach dem Verkauf',
              sem_recomendacoes_pre_venda: 'Keine Empfehlungen vor dem Verkauf',
              sem_recomendacoes_pos_venda: 'Keine Empfehlungen nach dem Verkauf'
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
            fundo_do_login: 'Login-Hintergrund'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: 'Sind Sie sicher, dass Sie den Zeitraum {start} - {end} löschen möchten?'
        }
      }
    }
  },
  appointments: {
    createTitle: 'Termin erstellen',
    createSubtitle: 'Einen neuen Termin vereinbaren',
    fields: {
      startTime: 'Startzeit',
      endTime: 'Endzeit',
      userPatientId: 'Patienten-ID',
      userId: 'Benutzer-ID',
      serviceId: 'Dienstleistungs-ID',
      notesPublic: 'Öffentliche Notizen',
      notesPrivate: 'Private Notizen'
    },
    created: 'Termin erstellt',
    saveFailed: 'Fehler beim Speichern',
    editTitle: 'Termin bearbeiten',
    editSubtitle: 'Termindaten aktualisieren',
    updated: 'Aktualisiert',
    title: 'Titel',
    subtitle: 'Untertitel',
    searchPlaceholder: 'Termine suchen...'
  },
  api_keys: {
    newApiKey: 'Neuer API-Schlüssel',
    editApiKey: 'API-Schlüssel bearbeiten',
    editingApiKey: 'API-Schlüssel wird bearbeitet',
    creatingNewApiKey: 'Neuer API-Schlüssel wird erstellt',
    secretCreated: 'Geheimnis erstellt',
    secretCreatedDescription: 'Der API-Schlüssel wurde erfolgreich erstellt.',
    copySecret: 'Geheimnis kopieren',
    secretWarning: 'Warnung: Speichern Sie dieses Geheimnis gut auf!',
    form: {
      name: 'Name',
      namePlaceholder: 'Schlüsselname',
      expiresAt: 'Läuft ab am',
      expiresAtHelp: 'Gültigkeitsdauer des Schlüssels'
    },
    fullApiKey: 'Vollständiger API-Schlüssel',
    scopes: 'Berechtigungen (Scopes)',
    emptyState: {
      actionButton: 'Schlüssel erstellen',
      title: 'Keine API-Schlüssel',
      description: 'Erstellen Sie Ihren ersten API-Schlüssel, um auf die API zuzugreifen.'
    },
    revoked: 'Widerrufen'
  },
  Sales: {
    Edit: {
      text: {
        itens_da_venda: 'Verkaufspositionen'
      }
    }
  },
  ThemeBuilder: {
    Components: {
      BackgroundPicker: {
        text: {
          cria_uma_copia_exata: 'Erstellt eine exakte Kopie',
          camada_e_a_insere: 'Der Ebene und fügt sie ein',
          copia_as_configuracoes_desta: 'Kopiert die Einstellungen dieser',
          para_a_area_de: 'In die Zwischenablage',
          aplica_o_estilo_copiado: 'Wendet den kopierten Stil an',
          camada_substituindo_configuracoes: 'Ebene ersetzt Einstellungen',
          mover_para_cima: 'Nach oben verschieben',
          move_esta_camada_para: 'Verschiebt diese Ebene nach',
          superior_alterando_a_renderizacao: 'Oben, um das Rendering zu ändern',
          mover_para_baixo: 'Nach unten verschieben',
          inferior_alterando_a_renderizacao: 'Unten, um das Rendering zu ändern',
          alterna_a_exibicao_desta: 'Schaltet die Anzeige dieser',
          no_resultado_final: 'Im Endergebnis um',
          remove_permanentemente_esta: 'Entfernt diese Ebene dauerhaft',
          camada_da_composicao: 'Aus der Komposition',
          nenhuma_camada_adicionada: 'Keine Ebene hinzugefügt',
          clique_para_enviar: 'Klicken zum Senden',
          selecione_uma_camada_para: 'Wählen Sie eine Ebene aus',
          use_o_menu_lateral: 'Nutzen Sie das Seitenmenü',
          voce_tem_certeza_que: 'Sind Sie sicher?',
          esta_acao_nao_pode: 'Diese Aktion kann nicht rückgängig gemacht werden',
          voce_esta_prestes_a: 'Sie sind dabei,'
        },
        heading: {
          resumo_das_camadas: 'Ebenenübersicht'
        },
        label: {
          arquivo_de_imagem: 'Bilddatei',
          seletor_de_cor: 'Farbauswahl',
          editor_de_gradiente: 'Verlauf-Editor'
        }
      },
      CardsTab: {
        CardColor: {
          text: {
            conteudo_do_card: 'Karteninhalt'
          }
        }
      },
      Components2: {
        ComponentExamples: {
          text: {
            configuracao_padrao_do_componente: 'Standard-Komponentenkonfiguration'
          }
        }
      },
      GradientPicker: {
        text: {
          transparencia_do_ponto: 'Punkttransparenz',
          preview_do_gradiente: 'Verlauf-Vorschau'
        }
      }
    }
  },
  passwords: {
    token: 'Token'
  },
  userProfessionals: {
    specialization: 'Spezialisierung',
    licenseNumber: 'Lizenznummer',
    bio: 'Biografie'
  }
};

export default deDE;
