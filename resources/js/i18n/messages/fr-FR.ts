import { MessageSchema } from '../index';
const frFR: MessageSchema = {
  entities: {
    business: {
      name: {
        label: "Nom de l'entreprise",
        placeholder: 'Clinica Care SARL'
      }
    },
    marketVertical: {
      label: 'Marché',
      placeholder: 'Sélectionnez le marché'
    },
    user: {
      name: {
        label: 'Nom complet',
        placeholder: 'Jean Dupont'
      },
      email: {
        label: 'E‑mail',
        placeholder: 'E‑mail',
      },
      password: {
        label: 'Mot de passe',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: 'Confirmer le mot de passe',
        placeholder: '••••••',
      },
      role: {
        label: 'Rôle',
        placeholder: 'Sélectionner le rôle'
      }
    }
  },
  period: {
    today: 'Aujourd\'hui',
    yesterday: 'Hier',
    beforeYesterday: 'Avant-hier',
    dayBeforeYesterday: 'Avant-hier',
    oneDay: '1 jour',
    last3Days: '3 derniers jours',
    threeDays: '3 jours',
    last5Days: '5 derniers jours',
    fiveDays: '5 jours',
    last7Days: '7 derniers jours',
    sevenDays: '7 jours',
    thisWeek: 'Cette Semaine',
    lastWeek: 'Semaine Dernière',
    twoWeeksAgo: 'Il y a Deux Semaines',
    monSun: 'Lun à Dim',
    last15Days: '15 derniers jours',
    fifteenDays: '15 jours',
    last30Days: '30 derniers jours',
    thirtyDays: '30 jours',
    last60Days: '60 derniers jours',
    sixtyDays: '60 jours',
    last90Days: '90 derniers jours',
    ninetyDays: '90 jours',
    thisMonth: 'Ce Mois-ci',
    lastMonth: 'Mois Dernier',
    twoMonthsAgo: 'Il y a Deux Mois',
    firstLast: '1er au dernier jour',
    thisYear: 'Cette Année',
    janDec: 'Jan à Déc',
    select: 'Sélectionner la période',
    startDate: 'Date de début',
    endDate: 'Date de fin'
  },
  app: {
    title: "Nom de l'application",
    welcome: 'Bienvenue',
  },
  filters: { title: 'Filtres', clearAll: 'Effacer les filtres', clear: 'Effacer', searchPlaceholder: 'Rechercher...', noneActive: 'Aucun filtre actif', selectCategoryHint: 'Choisissez une catégorie pour commencer', summary: 'Résumé', period: 'Période', dermatology: 'Dermatologie', aesthetic: 'Esthétique', select: 'Sélectionner' },
  profile: {
    title: 'Profil',
    subtitle: 'Personnalisez vos préférences et votre sécurité',
    labels: { notAvailable: 'Indisponible' },
    overview: {
      title: 'Vue d’ensemble du compte',
      lastAccess: 'Dernier accès',
      memberSince: 'Membre depuis',
      currentPlan: 'Offre actuelle',
      currentBusiness: 'Clinique',
      roleFallback: 'Membre',
      trialPlan: 'Période d’essai'
    },
    session: {
      title: 'Données de session',
      subtitleEmpty: 'Aucun tenant sélectionné',
      refresh: 'Actualiser le contexte',
      forceRefresh: 'Forcer la synchronisation',
      business: 'Entreprise',
      unit: 'Unité',
      permissions: 'Permissions',
      statusLabel: 'Statut : {status}',
      lastSync: 'Dernière synchro : {date}',
      neverSynced: 'Jamais synchronisé',
      unknownBusiness: 'Entreprise sans nom'
    },
    security: {
      title: 'Sécurité & accès',
      lastPasswordChange: 'Dernier changement de mot de passe',
      activeSessions: 'Sessions actives',
      activeSessionsDescription: 'Sessions web et intégrations',
      changePassword: 'Modifier le mot de passe',
      revokeSessions: 'Révoquer les sessions'
    },
    preferences: {
      title: 'Préférences personnelles',
      subtitle: 'Langue, densité et thème',
      appearanceLabel: 'Mode d’apparence',
      appearance: {
        options: {
          system: 'Suivre le système',
          light: 'Clair',
          dark: 'Sombre'
        }
      },
      densityLabel: 'Densité de mise en page',
      density: {
        compact: 'Compact (listes et tableaux resserrés)',
        cozy: 'Confortable (espacement standard)'
      },
      toggleDensity: 'Changer la densité',
      localeLabel: 'Langue de l’interface',
      localeHint: 'S’applique à toute la plateforme'
    },
    notifications: {
      title: 'Notifications',
      subtitle: 'Contrôlez les alertes e-mail/push',
      items: {
        security: 'Alertes de sécurité',
        securityDesc: 'Connexions, mots de passe et changements MFA.',
        product: 'Nouveautés produit',
        productDesc: 'Roadmap, notes de version et accès anticipés.',
        reminders: 'Rappels opérationnels',
        remindersDesc: 'Alertes quotidiennes sur agendas et patients.',
        marketing: 'Conseils marketing',
        marketingDesc: 'Playbooks de croissance et de revenus.'
      }
    },
    integrations: {
      title: 'Intégrations & tokens',
      subtitle: 'Gérez vos tokens personnels et clés',
      graphqlDesc: 'Token personnel pour GraphQL Playground.',
      webhookDesc: 'Signature utilisée pour valider les webhooks.',
      copyToken: 'Copier le token',
      emptyState: 'Générez un token pour vos automatisations ou BI externe.'
    }
  },
  avatar: { profile: 'Profil', settings: 'Paramètres', logout: 'Déconnexion' },
  appearance: { light: 'Clair', dark: 'Sombre' },
  auth: {
    login: 'Connexion',
    register: 'S\'inscrire',
    username: 'Nom d\'utilisateur',
    password: 'Mot de passe',
    registerBusiness: 'Enregistrer mon entreprise',
    backToLogin: 'Retour',
    unitEmail: 'Email de l\'unité',
    yourName: 'Votre nom',
    seuEmail: 'Votre email',
    passwordConfirm: 'Confirmer le mot de passe',
    sendResetLink: 'Réinitialiser le mot de passe',
    forgotPassword: 'Mot de passe oublié',
    creatingSession: 'Création de session...'
  },
  common: {
    name: 'Nom',
    image: 'Image',
    color: 'Couleur',
    icon: 'Icône',
    description: 'Description',
    active: 'Actif',
    inactive: 'Inactif',
    total_records: 'Total : {count} enregistrements',
    loading_data: 'Chargement des données...',
    no_records: 'Aucun enregistrement trouvé',
    click_create_to_start: 'Cliquez sur créer pour commencer',
    searchPlaceholder: 'Rechercher des rendez-vous et des horaires...',
    user: 'Utilisateur',
    cancel: 'Annuler',
    confirm: 'Confirmer',
    save: 'Enregistrer',
    sync: 'Synchroniser',
    update: 'Mettre à jour',
    generateReport: 'Générer un rapport',
    lastSync: 'Dernière synchronisation',
    today: 'Aujourd\'hui',
    create: 'Créer',
    edit: 'Modifier',
    delete: 'Supprimer',
    submit: 'Soumettre',
    all: 'Tous',
    confirmQuestion: 'Êtes-vous sûr de vouloir efetuar esta ação ?',
    confirmDelete: 'Êtes-vous sûr de vouloir supprimer cet elemento ?',
    confirmDeletePermanent: 'Voulez-vous vraiment supprimer ? Cette ação ne peut pas être annulée.',
    show: 'Afficher',
    clear: 'Effacer',
    apply: 'Appliquer',
    add: 'Ajouter',
    close: 'Fermer',
    view: 'Voir',
    analyze: 'Analyser',
    remove: 'Retirer',
    currency: '€',
    loading: 'Chargement...',
    noResults: 'Aucun résultat trouvé',
    unavailable: 'Indisponible',
    alpha: 'Alpha',
    beta: 'Bêta',
    gamma: 'Gamma',
    delta: 'Delta',
    monthsShort: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    weekdaysShort: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
    statusLabels: {
      confirmed: 'Confirmés',
      noShow: 'Absences',
      pending: 'En attente',
      cancelled: 'Annulés',
      rescheduled: 'Replanifiés'
    },
    finance: {
      income: 'Recettes',
      expenses: 'Dépenses',
      balance: 'Solde'
    },
    procedures: {
      botox: 'Botox',
      preenchimento: 'Injections',
      lipo: 'Lipo',
      limpeza: 'Nettoyage',
      drenagemLinfatica: 'Drainage lymphatique',
      massagemRelaxante: 'Massage relaxant',
      limpezaPele: 'Nettoyage de peau',
      modeladora360: 'Modeladora 360',
      drenagemRedutoraTermoterapia: 'Drainage réducteur avec thermothérapie',
      consultaPreventiva: 'Consultation Préventive',
      consultaPreventivaPele: 'Consultation Préventive de Peau'
    },
    footerStats: {
      appointmentTotal: '{count} rendez-vous',
      confirmedTotal: '{count} confirmés',
      noShowTotal: '{count} absences',
      canceledTotal: '{count} annulés'
    }
  },
  report: { label: 'Rapport' },
  navigation: {
    required: 'Champ obligatoire',
    required_fields: 'Veuillez remplir les champs obligatoires',
    invalid: 'Valeur invalide',
    requiredField: '{field} est obligatoire',
    invalidType: 'Type invalide',
    invalidString: 'Chaîne invalide',
    invalidNumber: 'Nombre invalide',
    email: 'Adresse email invalide',
    url: 'URL invalide',
    minChars: 'Minimum {count} caractères requis',
    maxChars: 'Maximum {count} caractères autorisés',
    minItems: 'Sélectionnez au moins {count} éléments',
    maxItems: 'Sélectionnez au maximum {count} éléments',
    tooSmall: 'Valeur trop petite',
    tooBig: 'Valeur trop grande'
  },
  common: {
    density: {
      title: 'Densité de mise en page',
      compact: {
        title: 'Compact',
        description: 'Plus d’informations dans moins d’espace'
      },
      normal: {
        title: 'Normal',
        description: 'Équilibre entre contenu et espacement'
      },
      spacious: {
        title: 'Spacieux',
        description: 'Plus d’air entre les éléments'
      },
      auto: {
        title: 'Automatique',
        description: 'Utilise la préférence de votre profil'
      }
    }
  },
  menu: {
    dashboard: 'Tableau de bord',
    general: 'Général',
    dashboardV2: 'Tableau de bord V2',
    metrics: 'Métriques opérationnelles',
    finance: 'Finances',
    reports: 'Rapports',
    patientExperience: 'Expérience patient',
    agenda: 'Agenda',
    orders: 'Commandes',
    patients: 'Patients',
    settings: 'Paramètres',
    settingsGeneral: 'Paramètres généraux',
    settingsPackages: 'Forfaits',
    settingsProcedures: 'Procédures',
    servicePackages: 'Forfaits de services',
    settingsServices: 'Services',
    settingsUsers: 'Utilisateurs',
    settingsApi: 'Référence API',
    components: 'Composants',
    apiDocs: 'Documentation API',
    themeBuilder: 'Générateur de thème',
    sales: 'Ventes',
    transactions: 'Transactions',
    roles: 'Rôles'
  },
  profile: {
    title: 'Profil',
    subtitle: 'Personnalisez les préférences et la sécurité de votre compte',
    labels: { notAvailable: 'Non disponible' },
    overview: {
      title: 'Vue d’ensemble du compte',
      lastAccess: 'Dernier accès',
      memberSince: 'Membre depuis',
      currentPlan: 'Forfait actuel',
      currentBusiness: 'Organisation',
      roleFallback: 'Membre',
      trialPlan: 'Période d’essai'
    },
    session: {
      title: 'Données de session',
      subtitleEmpty: 'Aucun tenant sélectionné',
      refresh: 'Actualiser le contexte',
      forceRefresh: 'Forcer la synchronisation',
      business: 'Organisation',
      unit: 'Unité',
      permissions: 'Permissions',
      statusLabel: 'Statut : {status}',
      lastSync: 'Dernière synchronisation : {date}',
      neverSynced: 'Jamais synchronisé',
      unknownBusiness: 'Organisation sans nom'
    },
    security: {
      title: 'Sécurité & accès',
      lastPasswordChange: 'Dernier changement de mot de passe',
      activeSessions: 'Sessions actives',
      activeSessionsDescription: 'Sessions web et intégrations',
      changePassword: 'Modifier le mot de passe',
      revokeSessions: 'Révoquer les sessions'
    },
    preferences: {
      title: 'Préférences personnelles',
      subtitle: 'Langue, densité et thème',
      appearanceLabel: 'Mode d’apparence',
      appearance: {
        options: {
          system: 'Suivre le système',
          light: 'Clair',
          dark: 'Sombre'
        }
      },
      densityLabel: 'Densité de mise en page',
      density: {
        compact: 'Compact (listes et tableaux serrés)',
        cozy: 'Confortable (espacement standard)'
      },
      toggleDensity: 'Changer la densité',
      localeLabel: 'Langue de l’interface',
      localeHint: 'S’applique à tout le produit'
    },
    notifications: {
      title: 'Notifications',
      subtitle: 'Gérez les alertes e-mail et push',
      items: {
        security: 'Alertes de sécurité',
        securityDesc: 'Tentatives de connexion, mot de passe et changements MFA.',
        product: 'Actualités produit',
        productDesc: 'Roadmap et notes de version.',
        reminders: 'Rappels opérationnels',
        remindersDesc: 'Messages quotidiens sur agendas et patients.',
        marketing: 'Conseils marketing',
        marketingDesc: 'Playbooks de croissance et de chiffre d’affaires.'
      }
    },
    integrations: {
      title: 'Intégrations & tokens',
      subtitle: 'Gérez vos tokens personnels et clés',
      graphqlDesc: 'Token personnel pour GraphQL Playground.',
      webhookDesc: 'Signature utilisée pour valider les webhooks.',
      copyToken: 'Copier le token',
      emptyState: 'Générez un token pour vos automatisations ou votre BI externe.'
    },
    tooltips: {
      refreshButton: {
        title: 'Actualiser le contexte',
        description: 'Synchronisez les données du tenant avant d’inspecter la page.'
      },
      overviewRole: {
        title: 'Niveau d’accès',
        description: 'Affiche le profil utilisateur et les autorisations associées.'
      },
      overviewStatus: {
        title: 'Statut de l’abonnement',
        description: 'Indique si l’utilisateur est actif, en attente ou suspendu.'
      },
      overviewLastAccess: {
        title: 'Dernière connexion',
        description: 'Date et heure locales de la dernière authentification.'
      },
      overviewMemberSince: {
        title: 'Membre depuis',
        description: 'Moment où l’utilisateur a rejoint ce compte.'
      },
      overviewCurrentPlan: {
        title: 'Plan actuel',
        description: 'Plan ou période d’essai liée à l’entreprise.'
      },
      overviewBusiness: {
        title: 'Entreprise par défaut',
        description: 'Tenant actuellement lié à votre session.'
      },
      sessionBusiness: {
        title: 'Contexte entreprise',
        description: 'Données chargées pour cette entreprise durant la session.'
      },
      sessionUnit: {
        title: 'Unité / site',
        description: 'Lieu opérationnel qui définit le contexte de travail.'
      },
      sessionPermissions: {
        title: 'Périmètre des droits',
        description: 'Profil et statut appliqués aux actions de la session.'
      },
      forceRefresh: {
        title: 'Forcer la synchronisation',
        description: 'Met immédiatement à jour le contexte et les droits.'
      },
      changePassword: {
        title: 'Modifier le mot de passe',
        description: 'Ouvre la section sécurité pour mettre à jour la clé.'
      },
      revokeSessions: {
        title: 'Révoquer les sessions',
        description: 'Ferme les autres sessions actives et intégrations connectées.'
      },
      localeSelect: {
        title: 'Langue de l’interface',
        description: 'Définit la langue des menus, boutons et notifications.'
      },
      notifications: {
        security: {
          title: 'Alertes de sécurité',
          description: 'Recevez des avis sur les connexions, MFA et changements de mot de passe.'
        },
        product: {
          title: 'Actualités produit',
          description: 'Restez informé des lancements et mises à jour de roadmap.'
        },
        reminders: {
          title: 'Rappels opérationnels',
          description: 'Activez des rappels quotidiens pour agendas et patients.'
        },
        marketing: {
          title: 'Conseils marketing',
          description: 'Idées pour les campagnes, l’acquisition et la croissance.'
        }
      }
    }
  },
  patients: {
    title: 'Patients',
    subtitle: 'Gérer le registre et l’historique des patients',
    createTitle: '+ Nouveau Patient',
    tabs: { list: 'Liste des Patients', recentProcedures: 'Procédures Récentes' },
    metrics: { totalPatients: 'Total de Patients', activePatients: 'Patients Actifs', totalSpend: 'Dépense Totale', averageSpend: 'Dépense Moyenne' },
    searchPlaceholder: 'Rechercher des patients par nom, e‑mail, téléphone...',
    filters: { origin: 'Origine' }
  },
  components: {
    catalog: {
      title: 'Catalogue de composants',
      subtitle: 'Aperçu des composants UI',
      tabs: {
        buttons: 'Boutons',
        modals: 'Modales',
        form: 'Formulaires',
        avatar: 'Avatar',
        tabs: 'Onglets',
        tagsBadges: 'Tags & Badges',
        notifications: 'Notifications',
        collapse: 'Replier',
        stats: 'Statistiques',
        charts: 'Graphiques',
        icons: 'Icônes'
      }
    },
    buttons: {
      title: 'Boutons',
      subtitle: 'Variations de boutons et états'
    },
    notifications: {
      titleHeader: 'Notifications',
      subtitleHeader: 'Exemples et presets',
      types: 'Types',
      typesSubtitle: 'Succès, erreur, avertissement, info',
      positions: 'Positions',
      positionsSubtitle: 'Coins de l’écran',
      duration: 'Durée',
      durationSubtitle: 'Temps de fermeture automatique',
      auto4s: 'Auto 4s',
      long10s: 'Longue 10s',
      noAutoClose: 'Sans fermeture auto',
      closableStyle: 'Fermable & Style',
      closableStyleSubtitle: 'Messages avec X et style personnalisé',
      closable: 'Fermable',
      styled: 'Stylé',
      updateByKey: 'Mettre à jour par clé',
      updateContent: 'Met à jour le contenu d’une notification ouverte',
      open: 'Ouvrir',
      update: 'Mettre à jour',
      multiple: 'Multiples',
      batch: 'Lot',
      open5: 'Ouvrir 5',
      open5Long: 'Ouvrir 5 (longues)',
      messageOf: 'Message de {type}',
      positionOf: 'Position : {pos}',
      content: 'Contenu d’exemple',
      durationOf: 'Durée : {d}s',
      closeableDesc: 'Peut être fermée par l’utilisateur',
      customStyle: 'Avec style personnalisé',
      loading: 'Chargement...',
      wait: 'Veuillez patienter...',
      done: 'Terminé',
      updated: 'Mis à jour',
      saved: 'Enregistré avec succès',
      savedDesc: 'Modifications persistées',
      serverError: 'Erreur du serveur',
      tryLater: 'Réessayez plus tard',
      tip: 'Astuce',
      useFilters: 'Utilisez des filtres pour affiner la recherche',
      warning: 'Attention',
      pendingConfig: 'Configurations en attente',
      deleted: 'Supprimé',
      deletedDesc: 'Enregistrement supprimé avec succès',
      confirmSave: 'Confirmer l’enregistrement ?'
    },
    form: {
      selectFile: 'Sélectionner',
      draggerClickOrDrag: 'Cliquez ou faites glisser le fichier vers cette zone',
      draggerHint: 'Prise en charge du téléchargement unique ou multiple',
      preview: 'Aperçu',
      confirmDeleteTitle: 'Êtes-vous sûr ?',
      confirmDeleteMessage: 'Voulez-vous supprimer cette image définitivement ?'
    }
  },
  users: {
    title: 'Utilisateurs',
    subtitle: 'Gérer les comptes et les rôles',
    newUser: '+ Nouvel Utilisateur',
    searchPlaceholder: 'Rechercher des utilisateurs par nom, e‑mail, téléphone...',
    filters: {
      status: 'Statut',
      profile: 'Profil',
      searchProfiles: 'Rechercher des profils',
      admin: 'Admin',
      operator: 'Opérateur',
      reception: 'Réception',
      createdAt: 'Créé le',
      createdPeriod: 'Période de création',
      accessTime: 'Heure d’accès',
      accessTimeRange: 'Plage d’accès'
    },
    createTitle: 'Créer Utilisateur',
    createSubtitle: 'Créer un nouveau utilisateur',
    editTitle: 'Éditer Utilisateur',
    editSubtitle: 'Mettre à jour les données utilisateur',
    fields: { name: 'Nom', email: 'E‑mail', phone: 'Téléphone', role: 'Rôle' },
    placeholders: { name: 'Jean Dupont', role: 'admin' },
    selectUser: 'Sélectionner un utilisateur',
    created: 'Utilisateur créé avec succès',
    updated: 'Utilisateur mis à jour avec succès',
    saveFailed: 'Échec de l’enregistrement'
  },
  services: {
    title: 'Services',
    subtitle: 'Gérer les services et procédures',
    newService: '+ Nouveau Service',
    searchPlaceholder: 'Rechercher des services...',
    createTitle: 'Créer Service',
    createSubtitle: 'Créer un nouveau service',
    editTitle: 'Éditer Service',
    editSubtitle: 'Mettre à jour le service',
    status: 'Statut',
    fields: { name: 'Nom', description: 'Description', duration: 'Durée', price: 'Prix', pricePromotional: 'Prix promotionnel', active: 'Actif', packageOnly: 'Uniquement en pack', status: 'Statut', category: 'Catégorie', image: 'Image', minSessions: 'Sessions minimum', maxSessions: 'Sessions prévues', preSessionRecommendations: 'Recommandations pré-session', postSessionRecommendations: 'Recommandations post-session', professionals: 'Quels professionnels fournissent ce service ?' },
    registeredNewProcedure: 'Nouvelle procédure enregistrée "<b>{name}</b>"',
    newProcedure: 'Nouvelle procédure',
    tooltips: {
      procedureValue: 'Valeur de la procédure',
      procedureDuration: 'Durée de la procédure',
      recommendedSessions: 'Quantités de sessions recommandées/prévues pour le traitement',
      additionalForPackages: 'Procédure supplémentaire pour les forfaits de traitement'
    },
    sessions: {
      upTo: 'Jusqu\'à environ {count} sessions',
      atLeast: 'Au moins {count} sessions',
      range: '{min} à {max} sessions',
      multiple: '{count} sessions',
      single: '{count} session'
    },
    placeholders: { name: 'Drainage lymphatique' },
    categoryPlaceholder: 'Catégorie',
    selectService: 'Sélectionner un service',
    created: 'Service créé avec succès',
    updated: 'Service mis à jour avec succès',
    saveFailed: 'Échec de l\'enregistrement',
    filters: {
      status: 'Statut',
      profile: 'Profil',
      searchProfiles: 'Rechercher des profils',
      admin: 'Admin',
      operator: 'Opérateur',
      reception: 'Réception',
      createdAt: 'Créé le',
      createdPeriod: 'Période de création',
      accessTime: 'Heure d\'accès',
      accessTimeRange: 'Plage d\'accès'
    },
    emptyState: {
      title: 'Aucune procédure enregistrée',
      description: 'Commencez à organiser vos services en enregistrant la première procédure. Gérez les prix, durées, sessions et bien plus en un seul endroit.',
      actionButton: 'Enregistrer la première procédure'
    }
  },
  servicePackages: {
    title: 'Forfaits de Services',
    subtitle: 'Gérer les forfaits de services et procédures',
    titlePage: 'Gestion des Forfaits de Services',
    subtitlePage: 'Gérer les forfaits de services et procédures',
    stats: {
      totalPackages: 'Forfaits Totaux',
      topPackages: 'Forfaits Principaux',
      topScheduled: 'Plus Planifiés',
      topForgotten: 'Plus Oubliés',
      deltaSuffix: 'utilisateurs inactifs'
    },
    newPackage: 'Nouveau Forfait',
    searchPlaceholder: 'Rechercher des forfaits par nom ou description...',
    createTitle: 'Créer un Forfait',
    createSubtitle: 'Créer un nouveau forfait de services',
    creatingNewPackage: 'Création d\'un nouveau forfait de services',
    creatingNewService: 'Création d\'une nouvelle procédure',
    editTitle: 'Modifier le Forfait',
    editSubtitle: 'Mettre à jour le forfait de services',
    editPackage: 'Modifier le Forfait',
    editingPackage: 'Modification d\'un forfait de services',
    status: 'Statut',
    itemsLabel: 'Éléments',
    addService: 'Ajouter',
    addNewService: 'Enregistrer une nouvelle procédure',
    noDescription: 'Aucune description fournie.',
    fields: {
      name: 'Nom',
      description: 'Description',
      totalPrice: 'Prix Total',
      discount: 'Remise',
      status: 'Statut',
      service: 'Procédure'
    },
    items: {
      title: 'Éléments du Forfait',
      empty: 'Aucun élément ajouté au forfait',
      addPrompt: 'Ajouter une procédure au forfait:',
      addButton: 'Ajouter un Élément',
      itemTotal: 'Total de l\'élément',
      item: 'élément',
      items: 'éléments',
      unknownService: 'Procédure inconnue',
      fields: {
        service: 'Procédure',
        price: 'Prix',
        sessions: 'Sessions Incluses',
        subtotal: 'Sous-total'
      }
    },
    registeredNewPackage: 'Nouveau Forfait «<b>{name}</b>» enregistré',
    tooltips: {
      packageValue: 'Valeur du forfait',
      discountAmount: 'Montant de la remise',
      itemsCount: 'Nombre d\'éléments dans le forfait'
    },
    filters: {
      status: 'Statut',
      createdAt: 'Créé le',
      createdPeriod: 'Période de création'
    },
    emptyState: {
      title: 'Aucun forfait enregistré',
      description: 'Commencez à organiser vos forfaits de services en enregistrant le premier forfait. Gérez les valeurs, remises et éléments en un seul endroit.',
      actionButton: 'Enregistrer le premier forfait'
    },
    placeholders: { name: 'Forfait Promotionnel' },
    created: 'Forfait créé avec succès',
    updated: 'Forfait mis à jour avec succès',
    saveFailed: 'Échec de l\'enregistrement'
  },
  agenda: {
    title: 'Agenda',
    subtitle: 'Gérer vos rendez‑vous et disponibilités',
    viewDay: 'Jour',
    viewWeek: 'Semaine',
    viewList: 'Liste',
    summary: 'Résumé',
    status: 'Statut',
    professional: 'Professionnel',
    searchProfessionals: 'Rechercher des professionnels',
    category: 'Catégorie',
    procedure: 'Procédure',
    searchProcedures: 'Rechercher des procédures',
    period: 'Période',
    thisWeek: 'Cette semaine',
    thisMonth: 'Ce mois‑ci'
  },
  sales: {
    title: 'Ventes',
    subtitle: 'Gérer les ventes',
    searchPlaceholder: 'Rechercher des ventes...',
    fields: {
      total: 'Montant Total',
      discount: 'Remise',
      final: 'Montant Final',
      status: 'Statut',
      notes: 'Notes',
      date: 'Date',
      amount: 'Montant',
      paymentMethod: 'Méthode de Paiement',
      quantity: 'Quantité'
    },
    registerPayment: 'Enregistrer le paiement'
  },
  roles: {
    title: 'Rôles',
    subtitle: 'Gérer les rôles d\'accès',
    searchPlaceholder: 'Rechercher des rôles...',
    newRole: 'Nouveau Rôle',
    createTitle: 'Créer un Rôle',
    createSubtitle: 'Créer un nouveau rôle d\'accès',
    editTitle: 'Modifier le Rôle',
    editSubtitle: 'Mettre à jour le rôle d\'accès',
    roleName: 'Nom du Rôle',
    slug: 'Slug',
    description: 'Description',
    placeholders: { roleName: 'Admin', slug: 'admin', description: 'Autorisations administratives complètes' },
    created: 'Rôle créé avec succès',
    updated: 'Rôle mis à jour avec succès',
    saveFailed: 'Échec de l\'enregistrement',
    invalidData: 'Données invalides'
  },
  transactions: { title: 'Transactions', subtitle: 'Gérer les transactions', searchPlaceholder: 'Rechercher des transactions...' },
  experience: {
    title: 'Expérience du patient',
    subtitle: 'Mesures de satisfaction et relation avec les patients',
    actions: { feedback: 'Retour', npsSurvey: 'Enquête NPS' },
    cards: {
      npsScore: 'Score NPS',
      returnRate: 'Taux de Retour',
      averageRating: 'Note Moyenne',
      recommendations: 'Recommandations',
      newPatients: 'Nouveaux Patients',
      responseTime: 'Temps de Réponse',
      complaints: 'Réclamations',
      loyalty: 'Fidélisation'
    },
    deltaSuffix: 'points',
    metricsUnavailable: 'métrique indisponible',
    lineTitle: 'Évolution du NPS',
    lineSubtitle: 'Score NPS mensuel de satisfaction',
    donutTitle: 'Origine des Patients',
    donutSubtitle: 'Comment les patients nous trouvent',
    categorySatisfaction: {
      title: 'Satisfaction par catégorie',
      subtitle: 'Répartition de la satisfaction par catégorie',
      emptyText: 'Structure disponible en attente de catégorisation des retours',
      linkNote: 'Les catégories de satisfaction n’ont pas encore de données structurées. Voir études : {path}.'
    },
    recentFeedbacks: { title: 'Retours Récents', subtitle: 'Derniers retours de satisfaction' },
    seeAll: 'Voir tous',
    item: { patient: 'Patient' },
    badge: { procedure: 'Procédure' },
    feedback: {
      sampleExcellentResults: 'Expérience excellente, résultats perceptibles.'
    }
  },
  lookups: {
    patient_origin: {
      indication: 'Indication',
      google_ads: 'Google Ads',
      google_search: 'Google/Recherche',
      social_media: 'Réseaux sociaux',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'Événements',
      partnerships: 'Partenariats',
      website: 'Site Web',
      others: 'Autres'
    }
  },
  dashboard: {
    title: 'Tableau de bord',
    subtitle: 'Vue d’ensemble des métriques et performances',
    cards: {
      monthlyRevenue: 'Revenu Mensuel',
      appointments: 'Rendez-vous',
      averageTicket: 'Ticket Moyen',
      nps: 'Score NPS',
      confirmed: 'Confirmés',
      noShow: 'Absences',
      conversionRate: 'Taux de Conversion',
      newPatients: 'Nouveaux Patients',
      pending: 'En attente',
      cancelled: 'Annulés',
      rescheduled: 'Replanifiés'
    },
    tabs: {
      title: 'Playground des onglets',
      subtitle: 'Configurer les variations de navigation',
      centered: 'centré',
      animated: 'animé',
      count: 'Quantité',
      disableTab2: 'Désactiver l’onglet 2',
      tab: 'Onglet',
      content: 'Contenu',
      presetDashboard: 'Tableau de bord',
      presetCardVertical: 'Carte verticale',
      presetMany: 'Plusieurs onglets',
      presetCentered: 'Ligne centrée'
    },
    tags: {
      title: 'Playground des Tags & Badges',
      subtitle: 'Personnaliser les exemples visuels',
      tagText: 'Texte du tag',
      closable: 'fermeture',
      dot: 'point',
      count: 'compteur',
      overflowCount: 'limite supplémentaire',
      previewTag: 'Tag de démonstration',
      previewBadge: 'Badge de démonstration',
      badgeTarget: 'Cible du badge',
      status: 'Statut',
      presetSuccess: 'Succès',
      presetWarningDot: 'Alerte avec point',
      presetCounter: 'Compteur 120/99'
    },
    lineTitle: 'Revenus vs Rendez-vous',
    lineSubtitle: 'Évolution mensuelle des revenus et procédures',
    donutTitle: 'Procédures les plus réalisées (quantité)',
    donutSubtitle: 'Répartition par type de procédure',
    barTitle: 'Rendez-vous de la semaine',
    barSubtitle: 'Confirmés vs Absences par jour',
    points: 'pts',
    upTo: 'jusqu’à',
    forecast: 'prévision',
    mobile: { normal: 'Normal', compact: 'Compact' }
  },
  dashboardV2: {
    viewType: 'Type de vue',
    perPatient: 'par patient',
    lineTitle: 'Évolution des Revenus et des Rendez-vous',
    lineSubtitle: 'Analyse détaillée des 6 derniers mois',
    nextBirthdays: 'Anniversaires à venir',
    nextBirthdaysSubtitle: 'Liste des anniversaires à venir',
    emptyTitle: 'Rien ici !',
    emptyDesc: 'Aucun anniversaire sur cette période',
    financeBalance: 'Bilan financier',
    financeBalanceSubtitle: 'Résumé annuel des entrées et sorties',
    currentBalance: 'Solde actuel',
    income: 'Recettes',
    expenses: 'Dépenses',
    balance: 'Solde',
    cashflowTitle: 'Flux de trésorerie',
    cashflowSubtitle: 'Synthèse annuelle du flux',
    donutTitle: 'Procédures les plus réalisées',
    donutSubtitle: 'Analyse détaillée par type',
    lastAppointments: 'Derniers rendez-vous',
    lastAppointmentsSubtitle: 'Suivez le statut et la valeur de chaque rendez-vous',
    unknown: 'Inconnu',
    viewFull: 'Vue complète',
    viewCompact: 'Vue compacte'
  },
  settings: {
    title: 'Paramètres',
    subtitle: 'Personnaliser l’identité et les préférences de l’entreprise',
    saveChanges: 'Enregistrer les modifications',
    domain: 'Domaine de l\'entreprise',
    tabs: {
      general: 'Général',
      company: 'Entreprise',
      notifications: 'Notifications',
      proceduresCategory: 'Catégories de procédures',
      apiKeys: 'Clés API',
      anamnesis: 'Anamnèse'
    },
    proceduresCategory: {
      create_button: '+ Créer nouveau',
      create_title: 'Nouvelle catégorie',
      create_subtitle: 'Créer une nouvelle catégorie de procédures',
      edit_title: 'Modifier la catégorie',
      edit_subtitle: 'Mettre à jour les informations de la catégorie'
    },
    loginScreenPreview: 'Aperçu de l\'écran de connexion',
    brandIdentity: 'Identité de marque',
    corporateName: 'Raison Sociale',
    brandColors: 'Couleurs de la Marque',
    color: {
      brand: 'Couleur de Marque',
      primary: 'Primaire',
      secondary: 'Secondaire',
      highlight: 'Accent',
      textGeneral: 'Texte (Général)',
      textSoft: 'Texte (Doux)',
      brandGradient: 'Dégradé de Marque',
      bgLogin: 'Arrière‑plan de Connexion (Dégradé)'
    },
    brandImages: 'Images de Marque',
    image: {
      logo: 'Logo',
      loginBackground: 'Fond de l’écran de Connexion'
    },
    clinicInfo: 'Informations de l’Entreprise',
    unitName: 'Nom de l’Unité',
    contactEmail: 'E‑mail de Contact',
    phone: 'Téléphone',
    timezone: 'Fuseau Horaire',
    timezones: { sao_paulo_utc3: 'São Paulo (UTC-3)' },
    address: 'Adresse',
    openingHours: 'Heures d\'Ouverture',
    repeatHours: 'Répéter les horaires',
    replicateSchedule: 'Répliquer à tous les jours',
    scheduleReplicated: 'Horaires répliqués à tous les jours',
    days: {
      segunda: 'Lundi',
      terça: 'Mardi',
      quarta: 'Mercredi',
      quinta: 'Jeudi',
      sexta: 'Vendredi',
      sabado: 'Samedi',
      domingo: 'Dimanche'
    },
    open: 'Ouvrir',
    close: 'Fermer',
    closed: 'Fermé',
    notificationPrefs: 'Préférences de Notification',
    alertEmail: 'Alertes par E‑mail',
    alertEmailDesc: 'Recevoir des notifications par e‑mail sur les événements importants.',
    alertMessage: 'Alertes par Messages',
    alertMessageDesc: 'Recevoir des notifications via WhatsApp/SMS.',
    alertReminders: 'Rappels de Rendez‑vous',
    alertRemindersDesc: 'Envoyer des rappels automatiques pour les rendez‑vous.',
    alertMarketing: 'Communications Marketing',
    alertMarketingDesc: 'Recevoir des campagnes et promotions pour les patients.',
    anamnesis: {
      title: 'Anamnèse',
      subtitle: 'Gérer les questions d\'anamnèse pour vos patients',
      tabs: {
        active: 'Actives',
        global: 'Globales',
        business: 'Entreprise',
        unit: 'Unité'
      },
      active: {
        title: 'Questions Actives',
        subtitle: 'Questions actuellement utilisées',
        empty: 'Aucune question active trouvée'
      },
      global: {
        title: 'Questions Globales',
        subtitle: 'Questions disponibles globalement dans le système',
        empty: 'Aucune question globale trouvée'
      },
      business: {
        title: 'Questions de l\'Entreprise',
        subtitle: 'Questions spécifiques à cette entreprise',
        comingSoon: 'Bientôt disponible'
      },
      unit: {
        title: 'Questions de l\'Unité',
        subtitle: 'Questions spécifiques à cette unité',
        comingSoon: 'Bientôt disponible'
      },
      required: 'Obligatoire',
      optional: 'Optionnel',
      options: 'options',
      types: {
        text: 'Texte',
        longText: 'Texte Long',
        yesNo: 'Oui/Non',
        singleSelect: 'Sélection Unique',
        multipleSelect: 'Sélection Multiple'
      },
      activateForBusiness: 'Activer pour l\'Entreprise',
      activateForUnit: 'Activer pour l\'Unité'
    }
  },
  stat: {
    vsPrevMonth: 'par rapport au mois précédent',
    noChange: 'Sans changement',
    improved: 'Amélioration par rapport à la période précédente',
    worsened: 'Détérioration par rapport à la période précédente'
  },
  time: {
    selectTime: 'Sélectionner l’heure',
    rangeLabel: 'Intervalle horaire'
  },
  date: { selectLabel: 'Sélectionner une date' },
  common: {
    lastSync: 'Dernière synchronisation',
    density: {
      title: 'Densité de mise en page',
      compact: {
        title: 'Compact',
        description: 'Plus d’informations dans moins d’espace'
      },
      normal: {
        title: 'Normal',
        description: 'Équilibre entre contenu et espacement'
      },
      spacious: {
        title: 'Spacieux',
        description: 'Plus d’air entre les éléments'
      },
      auto: {
        title: 'Automatique',
        description: 'Utilise la préférence de votre profil'
      }
    }
  },
  themeBuilder: {
    tabs: {
      full: 'Thème complet',
      filtered: 'Filtré par palette et apparence',
    },
    title: 'Générateur de thème',
    themeLabel: 'Thème',
    paletteLabel: 'Palette de couleurs :',
    appearanceLabel: 'Apparence',
    bg1: 'Arrière-plan 1',
    bg2: 'Arrière-plan 2',
    bg3: 'Arrière-plan 3',
    copyJson: 'Copier le JSON',
    copied: 'Copié !',
    globalAppearance: 'Apparence globale',
    allPalettes: 'Toutes',
    applyAdjustments: 'Appliquer les ajustements',
    appearances: {
      solid: 'Plein',
      outline: 'Contour',
      soft: 'Doux',
      ghost: 'Fantôme',
      light: 'Clair',
      dark: 'Sombre',
      highContrast: 'Contraste élevé',
      christmas: 'Noël',
      newYear: 'Nouvel An',
    },
    componentExamples: {
      subtitle: 'Tests de prévisualisation des composants du thème',
      cardTitle: 'Titre de la carte',
      cardSubtitle: 'Sous-titre de la carte',
      cardContent: 'Contenu de la carte',
      cardOtherContent: 'Autre contenu de la carte',
    },
    main: {
      name: 'Nom du thème :',
      description: 'Description du thème',
      status: 'Statut du thème :',
      active: 'Actif',
      inactive: 'Inactif',
      primary: 'Couleur principale :',
      secondary: 'Couleur secondaire :',
      bright: 'Couleur claire :',
      background: 'Couleur de fond :',
      reset: 'Réinitialiser',
    },
    colorFields: {
      background: 'Arrière-plan :',
      text: 'Texte :',
      border: 'Bordure :',
      shadow: 'Ombre :',
      title: 'Titre :',
      subtitle: 'Sous-titre :',
      icon: 'Icône principale :',
      emphasis: 'Accentuation :',
    },
  },
  finance: {
    title: 'Métriques financières',
    subtitle: 'Suivez la performance financière de l’entreprise',
    cards: {
      totalRevenue: 'Revenu Total',
      recurringRevenue: 'Revenu Récurrent',
      averageTicket: 'Ticket Moyen',
      growth: 'Croissance',
      newRevenue: 'Nouveau Revenu',
      conversion: 'Conversion',
      pendingValue: 'Valeur en attente',
      profitMargin: 'Marge bénéficiaire'
    },
    areaTitle: 'Récurrent vs Nouveau Revenu',
    areaSubtitle: 'Évolution par type',
    donutTitle: 'Moyens de Paiement',
    donutSubtitle: 'Répartition par moyen de paiement',
    barTitle: 'Revenu par Procédure',
    barSubtitle: 'Revenu et sessions par type',
    recentTransactions: 'Transactions récentes',
    recentSubtitle: 'Derniers mouvements',
    seeAll: 'Voir tout',
    patient: 'Patient',
    series: { recurring: 'Récurrent', new: 'Nouveau', revenue: 'Chiffre d’affaires', sessions: 'Séances' },
    paymentMethods: { credit_card: 'Carte de crédit', pix: 'Pix' }
  },
  reports: {
    title: 'Rapports',
    subtitle: 'Analyses et exportations',
    exportPdf: 'Exporter en PDF',
    cards: {
      totalRevenue: 'Revenu Total',
      appointments: 'Rendez-vous',
      newPatients: 'Nouveaux Patients',
      averageTicket: 'Ticket Moyen'
    },
    areaTitle: 'Revenu Mensuel',
    areaSubtitle: 'Évolution par mois',
    donutTitle: 'Procédures',
    donutSubtitle: 'Répartition des procédures',
    topProcedures: 'Top Procédures',
    topProceduresSubtitle: 'Les plus réalisées',
    barTitle: 'Quantité par Mois',
    barSubtitle: 'Total mensuel',
    procedures: {
      modeladora360: 'Modeladora 360',
      limpezaPele: 'Nettoyage de Peau',
      massagemRelaxante: 'Massage Relaxant',
      drenagemLinfatica: 'Drainage Lymphatique',
      consultaPreventiva: 'Consultation Préventive'
    },
    series: { revenue: 'Chiffre d’affaires', sessions: 'Séances', recurring: 'Récurrent', new: 'Nouveau' },
    paymentMethods: { credit_card: 'Carte de crédit', pix: 'Pix' },
    topBadge: 'Top',
    performedCount: '{count} procédures réalisées'
  },
  metrics: {
    title: 'Métriques opérationnelles',
    subtitle: 'Suivez la performance opérationnelle de votre entreprise',
    cards: {
      totalAppointments: 'Total des rendez-vous',
      confirmationRate: 'Taux de confirmation',
      noShowRate: 'Taux d\'absence',
      reschedules: 'Replanifications',
      cancellations: 'Annulations',
      newPatients: 'Nouveaux patients',
      occupancyRate: 'Taux d\'occupation',
      avgTimePerConsult: 'Temps moyen/consultation'
    },
    deltaSuffix: 'p.p. vs semaine précédente',
    areaTitle: 'Évolution hebdomadaire',
    areaSubtitle: 'Suivi hebdomadaire des rendez-vous',
    barTitle: 'Répartition par horaire',
    barSubtitle: 'Rendez-vous par moment de la journée',
    recentAppointments: 'Rendez-vous récents',
    series: {
      appointments: 'Rendez-vous',
      confirmed: 'Confirmés',
      noShow: 'Absences',
      cancelled: 'Annulés',
      rescheduled: 'Replanifiés'
    }
  },
  pagination: { page: 'Page', of: 'de', itemsPerPage: 'Éléments par page:', prev: 'Précédent', next: 'Suivant' },
  Commons: {
    button: {
      aplicar: 'Appliquer',
      editar: 'Modifier',
      ver: 'Voir',
      salvar: 'Enregistrer',
      restaurar_padroes: 'Restaurer les valeurs par défaut',
      gradiente: 'Dégradé',
      cor_solida: 'Couleur unie',
      copiar_json: 'Copier JSON',
      exportar_css: 'Exporter CSS',
      fechar: 'Fermer',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      enviar: 'Envoyer',
      enviar_multiplos: 'Envoyer plusieurs',
      inbox: 'Boîte de réception',
      zero: 'Zéro',
      overflow_10: 'Dépassement 10',
      overflow_99: 'Dépassement 99',
      notificacoes: 'Notifications',
      offset: 'Décalage',
      custom_color: 'Couleur personnalisée',
      adicionar_item: 'Ajouter un élément',
      perfil_square: 'Profil carré',
      inicial_circular: 'Initiale circulaire',
      imagem_grande: 'Grande image',
      emoji_pequeno: 'Petit emoji'
    },
    text: {
      recomendacoes_pre_sessao: 'Recommandations Pré-Session',
      recomendacoes_pos_sessao: 'Recommandations Post-Session',
      profissionais: 'Professionnels',
      sem_detalhes: 'Aucun détail',
      tema_claro: 'Thème clair',
      tema_escuro: 'Thème sombre',
      resultado: 'Résultat',
      resultado_1: 'Résultat 1',
      resultado_2: 'Résultat 2',
      plano_ativo: 'Plan Actif:'
    },
    heading: {
      resultado_final: 'Résultat Final'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: 'Résultats de recherche'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'Aucune Recommandation Pré/Post Session',
              sem_recomendacoes_pre_sessao: 'Aucune Recommandation Pré-Session',
              sem_recomendacoes_pos_sessao: 'Aucune Recommandation Post-Session'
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
          periodo_de_teste: 'Période d\'Essai'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'Arrière-plan de Connexion'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: 'Êtes-vous sûr de vouloir supprimer la période {start} - {end} ?'
        }
      }
    }
  }
};

export default frFR;
