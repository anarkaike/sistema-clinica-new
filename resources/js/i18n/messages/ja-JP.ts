import { MessageSchema } from '../index';

const jaJP: MessageSchema = {
  entities: {
    business: {
      name: {
        label: '会社名',
        placeholder: 'Clinica Care 株式会社'
      }
    },
    marketVertical: {
      label: '市場',
      placeholder: '市場を選択'
    },
    user: {
      name: {
        label: '氏名',
        placeholder: '山田 太郎'
      },
      email: {
        label: 'メールアドレス',
        placeholder: 'メールアドレス',
      },
      password: {
        label: 'パスワード',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: 'パスワードの確認',
        placeholder: '••••••',
      },
      role: {
        label: '役割',
        placeholder: '役割を選択'
      }
    }
  },
  period: {
    today: '今日',
    yesterday: '昨日',
    beforeYesterday: '一昨日',
    dayBeforeYesterday: '一昨日',
    oneDay: '1日',
    last3Days: '過去3日間',
    threeDays: '3日間',
    last5Days: '過去5日間',
    fiveDays: '5日間',
    last7Days: '過去7日間',
    sevenDays: '7日間',
    thisWeek: '今週',
    lastWeek: '先週',
    twoWeeksAgo: '2週間前',
    monSun: '月〜日',
    last15Days: '過去15日間',
    fifteenDays: '15日間',
    last30Days: '過去30日間',
    thirtyDays: '30日間',
    last60Days: '過去60日間',
    sixtyDays: '60日間',
    last90Days: '過去90日間',
    ninetyDays: '90日間',
    thisMonth: '今月',
    lastMonth: '先月',
    twoMonthsAgo: '2ヶ月前',
    firstLast: '1日から末日まで',
    thisYear: '今年',
    janDec: '1月〜12月',
    select: '期間を選択',
    startDate: '開始日',
    endDate: '終了日'
  },
  app: {
    title: 'アプリケーション名',
    welcome: 'ようこそ',
  },
  filters: { title: 'フィルター', clearAll: 'すべてクリア', clear: 'クリア', searchPlaceholder: '検索...', noneActive: 'アクティブなフィルターなし', selectCategoryHint: 'カテゴリを選択して開始', summary: 'サマリー', period: '期間', dermatology: '皮膚科', aesthetic: '審美', select: '選択' },
  profile: {
    title: 'プロフィール',
    subtitle: '個人設定とセキュリティを管理',
    labels: { notAvailable: '未設定' },
    overview: {
      title: 'アカウント概要',
      lastAccess: '最終アクセス',
      memberSince: '利用開始',
      currentPlan: '現在のプラン',
      currentBusiness: 'クリニック',
      roleFallback: 'メンバー',
      trialPlan: 'トライアル期間'
    },
    session: {
      title: 'セッション情報',
      subtitleEmpty: 'テナント未選択',
      refresh: 'コンテキスト更新',
      forceRefresh: '強制同期',
      business: '事業',
      unit: 'ユニット',
      permissions: '権限',
      statusLabel: 'ステータス: {status}',
      lastSync: '最終同期: {date}',
      neverSynced: '同期履歴なし',
      unknownBusiness: '名称未設定の事業'
    },
    security: {
      title: 'セキュリティとアクセス',
      lastPasswordChange: '最後のパスワード変更',
      activeSessions: 'アクティブセッション',
      activeSessionsDescription: 'Web と連携のセッション',
      changePassword: 'パスワード変更',
      revokeSessions: 'セッション失効'
    },
    preferences: {
      title: '個人設定',
      subtitle: '言語・密度・テーマ',
      appearanceLabel: '表示モード',
      appearance: {
        options: {
          system: 'システムに合わせる',
          light: 'ライト',
          dark: 'ダーク'
        }
      },
      densityLabel: 'レイアウト密度',
      density: {
        compact: 'コンパクト（一覧を詰めて表示）',
        cozy: 'スタンダード（標準の余白）'
      },
      toggleDensity: '密度を切替',
      localeLabel: 'インターフェース言語',
      localeHint: 'プラットフォーム全体に適用'
    },
    notifications: {
      title: '通知',
      subtitle: 'メール / プッシュ通知を制御',
      items: {
        security: 'セキュリティ通知',
        securityDesc: 'ログイン・パスワード・MFA 変更の警告。',
        product: 'プロダクト情報',
        productDesc: 'ロードマップやリリースのお知らせ。',
        reminders: '業務リマインダー',
        remindersDesc: '予定・患者に関する日次通知。',
        marketing: 'マーケティング Tips',
        marketingDesc: '売上・成長のためのプレイブック。'
      }
    },
    integrations: {
      title: '連携とトークン',
      subtitle: '個人トークン・キーを管理',
      graphqlDesc: 'GraphQL Playground 用の個人トークン。',
      webhookDesc: '受信 Webhook を検証する署名。',
      copyToken: 'トークンをコピー',
      emptyState: '自動化や外部 BI 用にトークンを発行しましょう。'
    }
  },
  avatar: { profile: 'プロフィール', settings: '設定', logout: 'ログアウト' },
  menu: {
    dashboard: 'ダッシュボード',
    general: '一般',
    dashboardV2: 'ダッシュボード V2',
    metrics: '業務指標',
    finance: '財務',
    reports: 'レポート',
    patientExperience: '患者体験',
    agenda: 'アジェンダ',
    orders: '注文',
    patients: '患者',
    docs: 'ドキュメント',
    settings: '設定',
    settingsGeneral: '一般',
    settingsPackages: 'パッケージ',
    settingsProcedures: '手順',
    servicePackages: 'サービスパッケージ',
    settingsServices: 'サービス',
    settingsUsers: 'ユーザー',
    settingsApi: 'APIリファレンス',
    components: 'コンポーネント',
    apiDocs: 'APIドキュメント',
    themeBuilder: 'テーマビルダー',
    sales: '販売',
    transactions: '取引',
    roles: '役割'
  },
  appearance: { light: 'ライト', dark: 'ダーク' },
  auth: {
    login: 'ログイン',
    register: '登録',
    username: 'ユーザー名',
    password: 'パスワード',
    registerBusiness: '事業を登録',
    backToLogin: 'ログインに戻る',
    unitEmail: 'ユニットメール',
    yourName: 'お名前',
    seuEmail: 'メールアドレス',
    passwordConfirm: 'パスワード確認',
    sendResetLink: 'パスワードをリセットする',
    forgotPassword: 'パスワードを忘れた場合はこちら',
    creatingSession: 'セッションを作成しています...'
  },
  common: {
    lastSync: '最終同期',
    actions: 'アクション',
    name: '名前',
    image: '画像',
    color: '色',
    icon: 'アイコン',
    description: '説明',
    active: '有効',
    inactive: '無効',
    total_records: '合計: {count} 件',
    loading_data: 'データを読み込み中...',
    no_records: 'データがありません',
    click_create_to_start: '作成をクリックして開始',
    searchPlaceholder: '予定と時間を検索...',
    user: 'ユーザー',
    cancel: 'キャンセル',
    save: '保存',
    sync: '同期',
    update: '更新',
    generateReport: 'レポートを生成',
    lastSync: '最終同期',
    today: '今日',
    create: '作成',
    edit: '編集',
    delete: '削除',
    submit: '送信',
    all: 'すべて',
    confirmQuestion: 'この操作を実行してもよろしいですか？',
    confirmDelete: 'この項目を削除してもよろしいですか？',
    confirmDeletePermanent: '本当に削除しますか？この操作は元に戻せません。',
    show: '表示',
    clear: 'クリア',
    apply: '適用',
    add: '追加',
    close: '閉じる',
    view: '表示',
    analyze: '分析',
    remove: '削除',
    currency: '¥',
    loading: '読み込み中...',
    noResults: '結果が見つかりません',
    unavailable: '利用不可',
    alpha: 'アルファ',
    beta: 'ベータ',
    gamma: 'ガンマ',
    delta: 'デルタ',
    monthsShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    weekdaysShort: ['日', '月', '火', '水', '木', '金', '土'],
    statusLabels: {
      confirmed: '確定',
      noShow: '未来院',
      pending: '保留中',
      cancelled: 'キャンセル',
      rescheduled: '再予約'
    },
    finance: {
      income: '収入',
      expenses: '支出',
      balance: '残高'
    },
    procedures: {
      botox: 'ボトックス',
      preenchimento: 'フィラー',
      lipo: 'リポ',
      limpeza: 'クリーニング',
      drenagemLinfatica: 'リンパドレナージ',
      massagemRelaxante: 'リラクゼーションマッサージ',
      limpezaPele: 'スキンクリーニング',
      modeladora360: 'モデルドーラ 360',
      drenagemRedutoraTermoterapia: '温熱療法による減量ドレナージ',
      consultaPreventiva: '予防相談',
      consultaPreventivaPele: '皮膚の予防相談'
    },
    footerStats: {
      appointmentTotal: '{count} 件の予約',
      confirmedTotal: '{count} 件の確認済み',
      noShowTotal: '{count} 件のノーショー',
      canceledTotal: '{count} 件のキャンセル'
    },
    density: {
      title: 'レイアウト密度',
      compact: {
        title: 'コンパクト',
        description: 'より少ないスペースに多くの情報を表示'
      },
      normal: {
        title: '標準',
        description: 'コンテンツと余白のバランス'
      },
      spacious: {
        title: 'ゆったり',
        description: '要素間に十分なスペース'
      },
      auto: {
        title: '自動',
        description: 'プロフィール設定を使用'
      }
    }
  },
  report: { label: 'レポート' },
  navigation: {
    required: '必須項目です',
    required_fields: '必須項目を入力してください',
    invalid: '無効な値です',
    requiredField: '{field} は必須です',
    invalidType: '無効な型',
    invalidString: '無効な文字列',
    invalidNumber: '無効な数字',
    email: '無効なメールアドレス',
    url: '無効なURL',
    minChars: '最低{count}文字必要です',
    maxChars: '最大{count}文字まで',
    minItems: '少なくとも{count}項目を選択してください',
    maxItems: '最大{count}項目まで選択できます',
    tooSmall: '値が小さすぎます',
    tooBig: '値が大きすぎます'
  },
  components: {
    catalog: {
      title: 'コンポーネントカタログ',
      subtitle: 'UIコンポーネントの概要',
      tabs: {
        buttons: 'ボタン',
        modals: 'モーダル',
        form: 'フォーム',
        avatar: 'アバター',
        tabs: 'タブ',
        tagsBadges: 'タグ＆バッジ',
        notifications: '通知',
        collapse: '折りたたみ',
        stats: '統計',
        charts: 'チャート',
        icons: 'アイコン'
      }
    },
    buttons: {
      title: 'ボタン',
      subtitle: 'ボタンのバリエーションと状態'
    },
    notifications: {
      titleHeader: '通知',
      subtitleHeader: '例とプリセット',
      types: '種類',
      typesSubtitle: '成功・エラー・警告・情報',
      positions: '位置',
      positionsSubtitle: '画面の角',
      duration: '表示時間',
      durationSubtitle: '自動クローズ時間',
      auto4s: '自動 4秒',
      long10s: '長め 10秒',
      noAutoClose: '自動クローズなし',
      closableStyle: 'クローズ可とスタイル',
      closableStyleSubtitle: '×とカスタムスタイルのメッセージ',
      closable: 'クローズ可',
      styled: 'スタイル付き',
      updateByKey: 'キーで更新',
      updateContent: '開いた通知の内容を更新',
      open: '開く',
      update: '更新',
      multiple: '複数',
      batch: 'バッチ',
      open5: '5件開く',
      open5Long: '5件開く（長め）',
      messageOf: '{type}のメッセージ',
      positionOf: '位置: {pos}',
      content: 'サンプルコンテンツ',
      durationOf: '表示時間: {d}秒',
      closeableDesc: 'ユーザーが閉じられます',
      customStyle: 'カスタムスタイルあり',
      loading: '読み込み中...',
      wait: 'お待ちください...',
      done: '完了',
      updated: '更新しました',
      saved: '保存に成功',
      savedDesc: '変更を保存しました',
      serverError: 'サーバーエラー',
      tryLater: '後でもう一度お試しください',
      tip: 'ヒント',
      useFilters: 'フィルターで検索を絞り込む',
      warning: '注意',
      pendingConfig: '未設定の項目あり',
      deleted: '削除しました',
      deletedDesc: 'レコードを削除しました',
      confirmSave: '保存を確認しますか？'
    }
  },
  menu: {
    dashboard: 'ダッシュボード',
    general: '一般',
    dashboardV2: 'ダッシュボード V2',
    metrics: '運用メトリクス',
    finance: '財務',
    reports: 'レポート',
    patientExperience: '患者様の体験',
    agenda: 'スケジュール',
    orders: 'オーダー',
    patients: '患者様',
    settings: '設定',
    settingsGeneral: '一般設定',
    settingsPackages: 'パッケージ',
    settingsProcedures: '処置',
    servicePackages: 'サービスパッケージ',
    settingsServices: 'サービス',
    settingsUsers: 'ユーザー',
    settingsApi: 'APIリファレンス',
    components: 'コンポーネント',
    apiDocs: 'APIドキュメント',
    themeBuilder: 'テーマビルダー',
    sales: '販売',
    transactions: '取引',
    roles: '役割'
  },
  patients: {
    title: '患者',
    subtitle: '患者登録と履歴を管理',
    searchPlaceholder: '患者を検索...',
    newPatient: '新規患者',
    createTitle: '患者を作成',
    createSubtitle: '新しい患者を作成',
    editTitle: '患者を編集',
    editSubtitle: '患者データを更新',
    fields: { name: '名前', email: 'メール', phone: '電話', birthDate: '生年月日' },
    placeholders: { name: '山田太郎' },
    created: '患者が正常に作成されました',
    updated: '患者が正常に更新されました',
    saveFailed: '保存に失敗しました',
    filters: {
      status: 'ステータス',
      origin: '起源',
      createdAt: '作成日',
      createdPeriod: '作成期間'
    }
  },
  profile: {
    title: 'プロフィール',
    subtitle: 'アカウントの設定とセキュリティを調整',
    labels: { notAvailable: '利用不可' },
    overview: {
      title: 'アカウント概要',
      lastAccess: '最終アクセス',
      memberSince: 'メンバー登録日',
      currentPlan: '現在のプラン',
      currentBusiness: '所属組織',
      roleFallback: 'メンバー',
      trialPlan: 'トライアル期間'
    },
    session: {
      title: 'セッション情報',
      subtitleEmpty: 'テナントが選択されていません',
      refresh: 'コンテキストを更新',
      forceRefresh: '強制同期',
      business: '組織',
      unit: 'ユニット',
      permissions: '権限',
      statusLabel: 'ステータス: {status}',
      lastSync: '最終同期: {date}',
      unknownBusiness: '不明な事業',
      neverSynced: '未同期'
    },
    integrations: {
      title: '統合とトークン',
      subtitle: '個人用トークンとキーを管理',
      graphqlDesc: 'GraphQL Playground で使えるパーソナルトークン。',
      webhookDesc: 'Webhook を検証するための署名。',
      copyToken: 'トークンをコピー',
      emptyState: '自動化や外部 BI 連携用のトークンを生成してください。'
    },
    tooltips: {
      refreshButton: {
        title: 'コンテキストを更新',
        description: 'ページを確認する前に現在のテナント情報を同期します。'
      },
      overviewRole: {
        title: 'アクセスレベル',
        description: 'ユーザープロファイルと付与されている権限を表示します。'
      },
      overviewStatus: {
        title: '契約ステータス',
        description: 'このライセンスが有効・保留・停止のどれかを示します。'
      },
      overviewLastAccess: {
        title: '最終ログイン',
        description: 'ローカル時刻での直近アクセス日時です。'
      },
      overviewMemberSince: {
        title: '参加日',
        description: 'ユーザーがこのアカウントに追加された日時。'
      },
      overviewCurrentPlan: {
        title: '利用プラン',
        description: '組織に紐づく契約プランまたはトライアルを表示します。'
      },
      overviewBusiness: {
        title: '既定の組織',
        description: '現在のセッションに紐づいているテナント。'
      },
      sessionBusiness: {
        title: '組織コンテキスト',
        description: 'このセッションでロードされた組織データ。'
      },
      sessionUnit: {
        title: 'ユニット／拠点',
        description: '業務コンテキストを定義するロケーション。'
      },
      sessionPermissions: {
        title: '権限スコープ',
        description: 'セッションの操作に適用される役割とステータス。'
      },
      forceRefresh: {
        title: '即時同期',
        description: 'コンテキストと権限をすぐに更新します。'
      },
      changePassword: {
        title: 'パスワードを変更',
        description: 'セキュリティ設定を開いてパスワードを更新します。'
      },
      revokeSessions: {
        title: 'セッションを無効化',
        description: '他のアクティブセッションや連携認証を終了します。'
      },
      localeSelect: {
        title: 'インターフェース言語',
        description: 'メニューや通知が表示される言語を選択します。'
      },
      notifications: {
        security: {
          title: 'セキュリティ通知',
          description: 'ログイン、MFA、パスワード変更に関するアラート。'
        },
        product: {
          title: '製品アップデート',
          description: 'リリースやロードマップの情報を受け取ります。'
        },
        reminders: {
          title: '運用リマインダー',
          description: '予定や患者に関する日次リマインダーを有効化します。'
        },
        marketing: {
          title: 'マーケティングヒント',
          description: 'キャンペーンや収益成長のアイデアを提供します。'
        }
      }
    }
  },
  patients: {
    title: '患者',
    subtitle: '患者の登録と履歴を管理',
    createTitle: '+ 新規患者',
    tabs: { list: '患者一覧', recentProcedures: '最近の施術' },
    metrics: { totalPatients: '患者総数', activePatients: 'アクティブ患者', totalSpend: '合計支出', averageSpend: '平均支出' },
    searchPlaceholder: '氏名・メール・電話で患者を検索...',
    filters: { origin: '起源' }
  },
  users: {
    title: 'ユーザー',
    subtitle: 'アカウントと役割を管理',
    newUser: '+ 新規ユーザー',
    searchPlaceholder: '氏名・メール・電話でユーザーを検索...',
    filters: {
      status: 'ステータス',
      profile: 'プロフィール',
      searchProfiles: 'プロフィールを検索',
      admin: '管理者',
      operator: 'オペレーター',
      reception: '受付',
      createdAt: '作成日',
      createdPeriod: '作成期間',
      accessTime: 'アクセス時間',
      accessTimeRange: 'アクセス範囲'
    },
    createTitle: 'ユーザー作成',
    createSubtitle: '新規ユーザーを作成',
    editTitle: 'ユーザー編集',
    editSubtitle: 'ユーザーデータを更新',
    fields: { name: '氏名', email: 'メール', phone: '電話', role: '役割' },
    placeholders: { name: '山田 太郎', role: 'admin' },
    selectUser: 'ユーザーを選択',
    created: 'ユーザーを作成しました',
    updated: 'ユーザーを更新しました',
    saveFailed: '保存に失敗しました'
  },
  services: {
    title: 'サービス',
    subtitle: 'サービスと施術を管理',
    newService: '+ 新規サービス',
    searchPlaceholder: 'サービスを検索...',
    createTitle: 'サービス作成',
    createSubtitle: '新規サービスを作成',
    editTitle: 'サービス編集',
    editSubtitle: 'サービスを更新',
    status: 'ステータス',
    fields: { name: '名称', description: '説明', duration: '所要時間', price: '価格', pricePromotional: 'プロモーション価格', active: '有効', packageOnly: 'パッケージのみ', status: 'ステータス', category: 'カテゴリー', image: '画像', minSessions: '最小セッション数', maxSessions: '予想セッション数', preSessionRecommendations: 'セッション前の推奨事項', postSessionRecommendations: 'セッション後の推奨事項', professionals: 'このサービスを提供する専門家は？' },
    registeredNewProcedure: '新しい手順を登録 "<b>{name}</b>"',
    newProcedure: '新しい手順',
    tooltips: {
      procedureValue: '手順の価値',
      procedureDuration: '手順の所要時間',
      recommendedSessions: '治療の推奨/予想セッション数',
      additionalForPackages: '治療パッケージ用の追加手順'
    },
    sessions: {
      upTo: '約{count}セッションまで',
      atLeast: '少なくとも{count}セッション',
      range: '{min}から{max}セッション',
      multiple: '{count}セッション',
      single: '{count}セッション'
    },
    placeholders: { name: 'リンパドレナージ' },
    categoryPlaceholder: 'カテゴリー',
    selectService: 'サービスを選択',
    created: 'サービスを作成しました',
    updated: 'サービスを更新しました',
    saveFailed: '保存に失敗しました',
    filters: {
      status: 'ステータス',
      profile: 'プロフィール',
      searchProfiles: 'プロフィールを検索',
      admin: '管理者',
      operator: 'オペレーター',
      reception: '受付',
      createdAt: '作成日',
      createdPeriod: '作成期間',
      accessTime: 'アクセス時間',
      accessTimeRange: 'アクセス時間範囲'
    },
    emptyState: {
      title: '登録された手順がありません',
      description: '最初の手順を登録して、サービスの整理を始めましょう。価格、所要時間、セッションなどを一箇所で管理できます。',
      actionButton: '最初の手順を登録'
    }
  },
  servicePackages: {
    title: 'サービスパッケージ',
    subtitle: 'サービスパッケージと手順を管理',
    titlePage: 'サービスパッケージ管理',
    subtitlePage: 'サービスパッケージと手順を管理',
    stats: {
      totalPackages: '合計パッケージ',
      topPackages: 'トップパッケージ',
      topScheduled: '最も予定された',
      topForgotten: '最も忘れられた',
      deltaSuffix: '非アクティブユーザー'
    },
    newPackage: '新しいパッケージ',
    searchPlaceholder: '名前または説明でパッケージを検索...',
    createTitle: 'パッケージを作成',
    createSubtitle: '新しいサービスパッケージを作成',
    creatingNewPackage: '新しいサービスパッケージを作成中',
    creatingNewService: '新しい手順を作成中',
    editTitle: 'パッケージを編集',
    editSubtitle: 'サービスパッケージを更新',
    editPackage: 'パッケージを編集',
    editingPackage: 'サービスパッケージを編集中',
    status: 'ステータス',
    itemsLabel: 'アイテム',
    addService: '追加',
    addNewService: '新しい手順を登録',
    noDescription: '説明が提供されていません。',
    fields: {
      name: '名前',
      description: '説明',
      totalPrice: '合計価格',
      discount: '割引',
      status: 'ステータス',
      service: '手順'
    },
    items: {
      title: 'パッケージアイテム',
      empty: 'パッケージにアイテムが追加されていません',
      addPrompt: 'パッケージに手順を追加:',
      addButton: 'アイテムを追加',
      itemTotal: 'アイテム合計',
      item: 'アイテム',
      items: 'アイテム',
      unknownService: '不明な手順',
      fields: {
        service: '手順',
        price: '価格',
        sessions: '含まれるセッション',
        subtotal: '小計'
      }
    },
    registeredNewPackage: '新しいパッケージ「<b>{name}</b>」を登録',
    tooltips: {
      packageValue: 'パッケージ価値',
      discountAmount: '割引額',
      itemsCount: 'パッケージ内のアイテム数'
    },
    filters: {
      status: 'ステータス',
      createdAt: '作成日',
      createdPeriod: '作成期間'
    },
    emptyState: {
      title: '登録されたパッケージがありません',
      description: '最初のパッケージを登録して、サービスパッケージの整理を始めましょう。価値、割引、アイテムを一箇所で管理できます。',
      actionButton: '最初のパッケージを登録'
    },
    placeholders: { name: 'プロモーションパッケージ' },
    created: 'パッケージが正常に作成されました',
    updated: 'パッケージが正常に更新されました',
    saveFailed: '保存に失敗しました'
  },
  agenda: {
    title: 'スケジュール', subtitle: '予約と空き状況を管理', newAppointment: '+ 新規予約',
    calendar: 'カレンダー', dayOccupancy: '当日の稼働', status: 'ステータス', viewDay: '日表示', viewWeek: '週表示', viewList: '予約一覧',
    summary: '概要', professional: '担当者', searchProfessionals: '担当者を検索...', category: 'カテゴリ', procedure: '施術',
    searchProcedures: '施術を検索...', period: '期間', thisWeek: '今週', thisMonth: '今月', todayPill: '今日'
  },
  experience: {
    title: '患者体験',
    subtitle: '満足度と患者関係の指標',
    actions: { feedback: 'フィードバック', npsSurvey: 'NPS調査' },
    cards: {
      npsScore: 'NPSスコア',
      returnRate: '再来率',
      averageRating: '平均評価',
      recommendations: '推薦',
      newPatients: '新規患者',
      responseTime: '応答時間',
      complaints: '苦情',
      loyalty: 'ロイヤリティ'
    },
    deltaSuffix: 'ポイント',
    metricsUnavailable: 'メトリクス利用不可',
    lineTitle: 'NPSの推移',
    lineSubtitle: '満足度の月次NPSスコア',
    donutTitle: '患者の来院経路',
    donutSubtitle: '患者が当院を見つける方法',
    categorySatisfaction: {
      title: 'カテゴリ別満足度',
      subtitle: 'カテゴリ別満足度の分布',
      emptyText: 'フィードバックの分類待ちのため構造のみ利用可能',
      linkNote: '満足度カテゴリにはまだ構造化データがありません。参照: {path}。'
    },
    recentFeedbacks: { title: '最近のフィードバック', subtitle: '満足度フィードバックの最新一覧' },
    seeAll: 'すべて表示',
    item: { patient: '患者' },
    badge: { procedure: '施術' },
    feedback: {
      sampleExcellentResults: '素晴らしい体験、目に見える結果。'
    }
  },
  lookups: {
    patient_origin: {
      indication: '紹介',
      google_ads: 'Google広告',
      google_search: 'Google/検索',
      social_media: 'ソーシャルメディア',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: 'イベント',
      partnerships: '提携',
      website: 'ウェブサイト',
      others: 'その他'
    }
  },
  dashboard: {
    title: 'ダッシュボード',
    subtitle: '美容クリニックの全体指標',
    cards: {
      monthlyRevenue: '月次売上',
      appointments: '予約',
      averageTicket: '平均単価',
      nps: 'NPS スコア',
      confirmed: '確定',
      noShow: '未来院',
      conversionRate: '転換率',
      newPatients: '新規患者',
      pending: '保留中',
      cancelled: 'キャンセル',
      rescheduled: '再予約'
    },
    tabs: {
      title: 'タブ・プレイグラウンド',
      subtitle: 'タブのバリエーションを設定',
      centered: '中央揃え',
      animated: 'アニメーション',
      count: 'タブ数',
      disableTab2: 'タブ2を無効化',
      tab: 'タブ',
      content: 'コンテンツ',
      presetDashboard: 'ダッシュボード',
      presetCardVertical: '縦型カード',
      presetMany: '多数のタブ',
      presetCentered: '中央ライン'
    },
    tags: {
      title: 'タグ & バッジ・プレイグラウンド',
      subtitle: '視覚サンプルをカスタマイズ',
      tagText: 'タグテキスト',
      closable: '閉じるボタン',
      dot: 'ドット',
      count: 'カウント',
      overflowCount: '上限値',
      previewTag: 'タグ例',
      previewBadge: 'バッジ例',
      badgeTarget: 'バッジ対象',
      status: 'ステータス',
      presetSuccess: '成功',
      presetWarningDot: '警告ドット',
      presetCounter: 'カウンター 120/99'
    },
    lineTitle: '売上 vs 予約',
    lineSubtitle: '売上と施術数の月次推移',
    donutTitle: '最多実施の施術（件数）',
    donutSubtitle: '施術タイプ別の内訳',
    barTitle: '今週の予約',
    barSubtitle: '日別の確定 vs 未来院',
    points: 'pt',
    upTo: '最大',
    forecast: '予測',
    mobile: { normal: '標準', compact: 'コンパクト' }
  },
  dashboardV2: {
    viewType: '表示タイプ',
    perPatient: '患者あたり',
    lineTitle: '売上と予約の推移',
    lineSubtitle: '直近6ヶ月の詳細分析',
    nextBirthdays: '近日の誕生日',
    nextBirthdaysSubtitle: '近い誕生日の一覧',
    emptyTitle: '何もありません！',
    emptyDesc: 'この期間に誕生日はありません',
    financeBalance: '財務収支',
    financeBalanceSubtitle: '月次の財務概要',
    currentBalance: '現在残高',
    income: '収入',
    expenses: '支出',
    balance: '残高',
    cashflowTitle: 'キャッシュフロー',
    cashflowSubtitle: '月次の入出金',
    donutTitle: 'カテゴリー別内訳',
    donutSubtitle: '実施件数の多い手技',
    lastAppointments: '最近の予約',
    lastAppointmentsSubtitle: '直近の予約を確認',
    viewFull: 'フルビュー',
    viewCompact: 'コンパクトビュー',
    unknown: '不明'
  },
  settings: {
    title: '設定',
    subtitle: 'クリニックのアイデンティティと設定をカスタマイズ',
    saveChanges: '変更を保存',
    domain: '企業ドメイン',
    tabs: {
      general: '一般',
      company: '事業情報',
      notifications: '通知',
      proceduresCategory: '施術カテゴリ',
      apiKeys: 'APIキー',
      anamnesis: '問診'
    },
    proceduresCategory: {
      create_button: '+ 新規作成',
      create_title: '新しいカテゴリー',
      create_subtitle: '施術カテゴリを新規作成します',
      edit_title: 'カテゴリーを編集',
      edit_subtitle: 'カテゴリー情報を更新します'
    },
    loginScreenPreview: 'ログイン画面のプレビュー',
    brandIdentity: 'ブランドアイデンティティ',
    corporateName: '法人名',
    brandColors: 'ブランドカラー',
    color: {
      brand: 'ブランドカラー',
      primary: 'プライマリ',
      secondary: 'セカンダリ',
      highlight: 'ハイライト',
      textGeneral: 'テキスト（一般）',
      textSoft: 'テキスト（ソフト）',
      brandGradient: 'ブランドグラデーション',
      bgLogin: 'ログイン背景（グラデーション）'
    },
    brandImages: 'ブランド画像',
    image: {
      logo: 'ロゴ',
      loginBackground: 'ログイン画面の背景'
    },
    clinicInfo: 'クリニック情報',
    unitName: '拠点名',
    contactEmail: '連絡用メール',
    phone: '電話番号',
    timezone: 'タイムゾーン',
    time: {
      selectTime: '時間を選択',
      rangeLabel: '時間範囲'
    },
    date: {
      selectLabel: '日付を選択'
    },
    timezones: { sao_paulo_utc3: 'サンパウロ (UTC-3)' },
    address: '住所',
    openingHours: '営業時間',
    repeatHours: '営業時間の繰り返し',
    replicateSchedule: 'すべての日に複製',
    scheduleReplicated: 'スケジュールをすべての日に複製しました',
    days: {
      segunda: '月曜日',
      terça: '火曜日',
      quarta: '水曜日',
      quinta: '木曜日',
      sexta: '金曜日',
      sabado: '土曜日',
      domingo: '日曜日'
    },
    open: '開店',
    close: '閉店',
    closed: '休業',
    notificationPrefs: '通知設定',
    alertEmail: 'メール通知',
    alertEmailDesc: '重要なイベントのメール通知を受け取る。',
    alertMessage: 'メッセージ通知',
    alertMessageDesc: 'WhatsApp/SMSで通知を受け取る。',
    alertReminders: '予約リマインダー',
    alertRemindersDesc: '予約の自動リマインダーを送信。',
    alertMarketing: 'マーケティング通知',
    alertMarketingDesc: '患者向けのキャンペーンやプロモーションを受け取る。',
    anamnesis: {
      title: '問診',
      subtitle: '患者の問診質問を管理',
      tabs: {
        active: 'アクティブ',
        global: 'グローバル',
        business: '事業',
        unit: 'ユニット'
      },
      active: {
        title: 'アクティブな質問',
        subtitle: '現在使用中の質問',
        empty: 'アクティブな質問が見つかりません'
      },
      global: {
        title: 'グローバル質問',
        subtitle: 'システム全体で利用可能な質問',
        empty: 'グローバル質問が見つかりません'
      },
      business: {
        title: '事業質問',
        subtitle: 'この事業に固有の質問',
        comingSoon: '近日公開'
      },
      unit: {
        title: 'ユニット質問',
        subtitle: 'このユニットに固有の質問',
        comingSoon: '近日公開'
      },
      required: '必須',
      optional: '任意',
      options: 'オプション',
      types: {
        text: 'テキスト',
        longText: '長文テキスト',
        yesNo: 'はい/いいえ',
        singleSelect: '単一選択',
        multipleSelect: '複数選択'
      },
      activateForBusiness: '事業で有効化',
      activateForUnit: 'ユニットで有効化'
    }
  },
  stat: {
    vsPrevMonth: '前月比',
    noChange: '変化なし',
    improved: '前期間より改善',
    worsened: '前期間より悪化'
  },
  themeBuilder: {
    tabs: {
      full: '完全なテーマ',
      filtered: 'パレットと外観でフィルタリング',
    },
    title: 'テーマビルダー',
    themeLabel: 'テーマ',
    paletteLabel: 'カラーパレット:',
    appearanceLabel: '外観',
    bg1: '背景1',
    bg2: '背景2',
    bg3: '背景3',
    copyJson: 'JSONをコピー',
    copied: 'コピーしました！',
    globalAppearance: 'グローバル外観',
    allPalettes: 'すべて',
    applyAdjustments: '調整を適用',
    appearances: {
      solid: 'ソリッド',
      outline: 'アウトライン',
      soft: 'ソフト',
      ghost: 'ゴースト',
      light: 'ライト',
      dark: 'ダーク',
      highContrast: 'ハイコントラスト',
      christmas: 'クリスマス',
      newYear: '新年',
    },
    componentExamples: {
      subtitle: 'テーマコンポーネントのプレビューテスト',
      cardTitle: 'カードタイトル',
      cardSubtitle: 'カードサブタイトル',
      cardContent: 'カードコンテンツ',
      cardOtherContent: 'その他のカードコンテンツ',
    },
    main: {
      name: 'テーマ名:',
      description: 'テーマの説明',
      status: 'テーマのステータス:',
      active: '有効',
      inactive: '無効',
      primary: 'プライマリカラー:',
      secondary: 'セカンダリカラー:',
      bright: '明るい色:',
      background: '背景色:',
      reset: 'リセット',
    },
    colorFields: {
      background: '背景:',
      text: 'テキスト:',
      border: 'ボーダー:',
      shadow: 'シャドウ:',
      title: 'タイトル:',
      subtitle: 'サブタイトル:',
      icon: 'メインアイコン:',
      emphasis: '強調:',
    },
  },
  finance: {
    title: '財務メトリクス',
    subtitle: 'クリニックの財務パフォーマンスを追跡',
    cards: {
      totalRevenue: '総売上',
      recurringRevenue: '継続収益',
      averageTicket: '平均単価',
      growth: '成長率',
      newRevenue: '新規収益',
      conversion: 'コンバージョン',
      pendingValue: '未決金額',
      profitMargin: '利益率'
    },
    areaTitle: '継続収益 vs 新規収益',
    areaSubtitle: 'タイプ別の推移',
    donutTitle: '支払い方法',
    donutSubtitle: '支払い方法の内訳',
    barTitle: '施術別売上',
    barSubtitle: 'タイプ別の売上とセッション',
    recentTransactions: '最近の取引',
    recentSubtitle: '最新の動き',
    seeAll: 'すべて表示',
    patient: '患者',
    series: { recurring: '継続', new: '新規', revenue: '売上', sessions: 'セッション' },
    paymentMethods: { credit_card: 'クレジットカード', pix: 'Pix' }
  },
  reports: {
    title: 'レポート',
    subtitle: '分析とエクスポート',
    exportPdf: 'PDFをエクスポート',
    cards: {
      totalRevenue: '総売上',
      appointments: '予約',
      newPatients: '新規患者',
      averageTicket: '平均単価'
    },
    areaTitle: '月次売上',
    areaSubtitle: '月別推移',
    donutTitle: '手技',
    donutSubtitle: '手技の内訳',
    topProcedures: 'トップ手技',
    topProceduresSubtitle: '実施件数が多い',
    barTitle: '月別件数',
    barSubtitle: '月合計',
    procedures: {
      modeladora360: 'ボディモデリング360',
      limpezaPele: 'フェイシャルクレンジング',
      massagemRelaxante: 'リラクゼーションマッサージ',
      drenagemLinfatica: 'リンパドレナージュ',
      consultaPreventiva: '予防相談'
    },
    series: { revenue: '売上', sessions: 'セッション', recurring: '継続', new: '新規' },
    paymentMethods: { credit_card: 'クレジットカード', pix: 'Pix' },
    topBadge: 'トップ',
    performedCount: '{count} 件実施'
  },
  metrics: {
    title: '運用メトリクス',
    subtitle: 'クリニックの運用パフォーマンスを追跡',
    cards: {
      totalAppointments: '総予約数',
      confirmationRate: '確認率',
      noShowRate: '未来院率',
      reschedules: '再予約件数',
      cancellations: 'キャンセル件数',
      newPatients: '新規患者数',
      occupancyRate: '稼働率',
      avgTimePerConsult: '平均時間/診察'
    },
    deltaSuffix: 'p.p. 前週比',
    areaTitle: '週間推移',
    areaSubtitle: '週次の予約推移',
    barTitle: '時間帯別分布',
    barSubtitle: '時間帯別の予約',
    recentAppointments: '最近の予約',
    series: {
      appointments: '予約',
      confirmed: '確認済み',
      noShow: '未来院',
      cancelled: 'キャンセル',
      rescheduled: '再予約'
    }
  },
  roles: {
    title: '役割',
    subtitle: 'アクセス役割を管理',
    searchPlaceholder: '役割を検索...',
    newRole: '新しい役割',
    createTitle: '役割を作成',
    createSubtitle: '新しいアクセス役割を作成',
    editTitle: '役割を編集',
    editSubtitle: 'アクセス役割を更新',
    roleName: '役割名',
    slug: 'スラッグ',
    description: '説明',
    placeholders: { roleName: '管理者', slug: 'admin', description: '管理権限' },
    created: '役割が正常に作成されました',
    updated: '役割が正常に更新されました',
    saveFailed: '保存に失敗しました',
    invalidData: '無効なデータ'
  },
  pagination: { page: 'ページ', of: 'の', itemsPerPage: '1ページあたりの件数:', prev: '前へ', next: '次へ' },
  Commons: {
    button: {
      aplicar: '適用',
      editar: '編集',
      ver: '表示',
      salvar: '保存',
      restaurar_padroes: 'デフォルトに戻す',
      gradiente: 'グラデーション',
      cor_solida: '単色',
      copiar_json: 'JSONをコピー',
      exportar_css: 'CSSをエクスポート',
      fechar: '閉じる',
      horizontal: '水平',
      vertical: '垂直',
      enviar: '送信',
      enviar_multiplos: '複数送信',
      inbox: '受信トレイ',
      zero: 'ゼロ',
      overflow_10: 'オーバーフロー 10',
      overflow_99: 'オーバーフロー 99',
      notificacoes: '通知',
      offset: 'オフセット',
      custom_color: 'カスタムカラー',
      adicionar_item: '項目を追加',
      perfil_square: '正方形プロフィール',
      inicial_circular: '円形イニシャル',
      imagem_grande: '大きな画像',
      emoji_pequeno: '小さな絵文字'
    },
    text: {
      recomendacoes_pre_sessao: 'セッション前の推奨事項',
      recomendacoes_pos_sessao: 'セッション後の推奨事項',
      profissionais: '専門家',
      sem_detalhes: '詳細なし',
      tema_claro: 'ライトテーマ',
      tema_escuro: 'ダークテーマ',
      resultado: '結果',
      resultado_1: '結果 1',
      resultado_2: '結果 2',
      plano_ativo: 'アクティブプラン:'
    },
    heading: {
      resultado_final: '最終結果'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: '検索結果'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: 'セッション前後の推奨事項なし',
              sem_recomendacoes_pre_sessao: 'セッション前の推奨事項なし',
              sem_recomendacoes_pos_sessao: 'セッション後の推奨事項なし'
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
          periodo_de_teste: '試用期間'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: 'ログイン背景'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: '期間 {start} - {end} を削除してもよろしいですか？'
        }
      }
    }
  }
};

export default jaJP;
