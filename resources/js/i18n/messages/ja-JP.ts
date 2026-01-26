import { MessageSchema } from '../index';

const jaJP: MessageSchema = {
  validation: {
    required: '必須項目です',
    required_fields: '必須項目を入力してください',
    invalid: '無効な値',
    requiredField: '{field}は必須です',
    invalidType: '無効なタイプ',
    invalidString: '無効なテキスト',
    invalidNumber: '無効な数値',
    email: '無効なメールアドレス',
    url: '無効なURL',
    minChars: '{count}文字以上で入力してください',
    maxChars: '{count}文字以下で入力してください',
    minItems: '少なくとも{count}個選択してください',
    maxItems: '最大{count}個選択してください',
    tooSmall: '値が小さすぎます',
    tooBig: '値が大きすぎます',
    passwordsMismatch: 'パスワードが一致しません'
  },
  Components: {
    CardAppearanceMatrix: {
      text: {
        conteudo_de_exemplo: 'サンプルコンテンツ'
      }
    },
    CardsTab: {
      CardColor: {
        text: {
          conteudo_do_card: 'カード件名'
        }
      }
    },
    CollapseTab: {
      CollapseTab: {
        text: {
          background_f7f7f7_border_radius: '背景 f7f7f7 角丸'
        }
      }
    },
    FormTab: {
      UploadProgressExamples: {
        text: {
          simulacao_de_progresso: 'プログレスのシミュレーション',
          progresso_com_multiple: '複数アップロードのプログレス'
        }
      }
    }
  },
  roles: {
    placeholders: {
      slug: 'admin',
      roleName: '管理者',
      description: 'プロフィールの説明'
    },
    slug: 'スラッグ',
    searchPlaceholder: 'プロフィールを検索...',
    newRole: '新規プロフィール',
    created: 'プロフィールが正常に作成されました',
    updated: 'プロフィールが正常に更新されました',
    saveFailed: '保存に失敗しました',
    invalidData: '無効なデータ',
    title: 'プロフィール',
    subtitle: 'プロフィールと権限を管理する',
    createTitle: 'プロフィール作成',
    createSubtitle: '新しいプロフィールを登録',
    editTitle: 'プロフィール編集',
    editSubtitle: 'プロフィールを更新',
    roleName: 'プロフィール名',
    description: '説明'
  },
  sales: {
    fields: {
      status: 'ステータス',
      date: '日付',
      amount: '金額',
      paymentMethod: '支払い方法',
      quantity: '数量',
      final: '最終金額',
      total: '合計',
      discount: '割引',
      notes: '備考',
      price: '単価',
      professionals: '担当者',
      preSaleRecommendations: '販売前推奨事項',
      postSaleRecommendations: '販売後推奨事項'
    },
    searchPlaceholder: 'ステータスや備考で販売を検索...',
    registerPayment: '支払いを登録',
    created: '販売が正常に作成されました',
    updated: '販売が正常に更新されました',
    saveFailed: '保存に失敗しました',
    summaryTitle: '概要',
    itemsTotal: '小計',
    discount: '割引',
    finalTotal: '最終合計',
    paymentsTotal: '支払い合計',
    balance: '残高',
    title: '販売',
    subtitle: '販売と領収書を管理する',
    createTitle: '販売を登録',
    createSubtitle: '新しい販売を登録',
    editTitle: '販売を編集',
    editSubtitle: '販売データを更新',
    titlePage: '販売一覧',
    subtitlePage: '販売と領収書の管理',
    newSale: '新規販売',
    creatingNewSale: '新規販売を作成中',
    editSale: '販売を編集',
    editingSale: '販売を編集中',
    filters: {
      status: 'ステータス',
      createdAt: '作成日',
      createdPeriod: '作成期間'
    },
    tooltips: {
      saleValue: '売上高'
    }
  },
  entities: {
    service: {
      name: '手順',
      title: '手順',
      subtitle: '手順',
      titlePage: '手順',
      subtitlePage: '手順'
    },
    user: {
      password: {
        placeholder: '••••••',
        label: 'パスワード'
      },
      passwordChange: {
        placeholder: '変更しない場合は空白のままにしてください'
      },
      passwordConfirmation: {
        placeholder: '••••••',
        label: 'パスワード（確認用）'
      },
      phone: {
        label: '電話',
        placeholder: '+00 (00) 00000-0000'
      },
      fullName: {
        label: 'フルネーム',
        placeholder: 'ユーザーのフルネーム'
      },
      cpf: {
        label: 'CPF',
        placeholder: '000.000.000-00'
      },
      birthDate: {
        label: '生年月日'
      },
      avatar: {
        label: 'プロフィール写真'
      },
      status: {
        label: 'ステータス'
      },
      roles: {
        title: 'ユーザーロール',
        createTitle: 'ロール作成',
        createSubtitle: '新しいプロフィールを登録',
        editTitle: 'プロフィールを編集',
        editSubtitle: 'プロフィールを更新',
        roleName: 'プロフィール名',
        slug: 'スラッグ',
        description: '説明',
        placeholders: {
          roleName: '管理者',
          slug: 'admin',
          description: 'プロフィールの説明'
        }
      },
      role: {
        label: '役割',
        placeholder: '役割を選択'
      },
      name: {
        label: '名前',
        placeholder: '山田 太郎'
      },
      email: {
        label: 'メールアドレス',
        placeholder: 'professional@example.com'
      }
    },
    marketVertical: {
      label: '市場',
      placeholder: '市場を選択'
    },
    business: {
      name: {
        label: '会社',
        placeholder: '株式会社クリニックケア'
      }
    }
  },
  auth: {
    resetPassword: 'パスワードをリセット',
    registerSuccess: '登録が完了しました！',
    loginFailed: 'ログインに失敗しました。認証情報を確認してください。',
    yourEmail: 'メールアドレス',
    seuEmail: 'メールアドレス',
    username: 'ユーザー名',
    password: 'パスワード',
    unitEmail: 'ユニットのメール',
    yourName: 'フルネーム',
    passwordConfirm: 'パスワード再確認',
    login: 'ログイン',
    registerBusiness: '登録',
    backToLogin: 'ログインに戻る',
    register: '新規登録',
    forgotPassword: 'パスワードをお忘れですか？',
    sendResetLink: 'パスワードリセットリンクを送信',
    creatingSession: 'セッションを作成中...',
    resetLinkSent: 'リセットリンクを送信しました',
    resetLinkError: 'リセットリンクの送信エラー'
  },
  app: {
    footer: 'ClinicaCare 2023',
    title: 'ClinicaCare',
    welcome: 'ようこそ！'
  },
  appearance: {
    colors: {
      red: 'レッド',
      orange: 'オレンジ',
      amber: 'アンバー',
      yellow: 'イエロー',
      lime: 'ライム',
      green: 'グリーン',
      emerald: 'エメラルド',
      teal: 'ティール',
      cyan: 'シアン',
      sky: 'スカイ',
      blue: 'ブルー',
      indigo: 'インディゴ',
      violet: 'バイオレット',
      purple: 'パープル',
      fuchsia: 'フューシャ',
      pink: 'ピンク',
      rose: 'ローズ',
      slate: 'スレート',
      gray: 'グレー',
      zinc: '亜鉛',
      neutral: 'ニュートラル',
      stone: 'ストーン'
    },
    light: 'ライト',
    dark: 'ダーク'
  },
  settings: {
    color: {
      gradientOpacity: 'グラデーションの不透明度',
      blendMode: 'ブレンドモード',
      blendModes: {
        normal: '通常',
        overlay: 'オーバーレイ',
        multiply: '乗算',
        screen: 'スクリーン',
        'soft-light': 'ソフトライト',
        'hard-light': 'ハードライト',
        darken: '比較（暗）',
        lighten: '比較（明）',
        'color-dodge': '覆い焼き（カラー）',
        'color-burn': '焼き込み（カラー）'
      },
      brand: 'ブランドカラー',
      primary: 'プライマリカラー',
      secondary: 'セカンダリカラー',
      highlight: 'ハイライトカラー',
      textGeneral: '一般テキストカラー',
      textSoft: 'ソフトテキストカラー',
      brandGradient: 'ブランドグラデーション',
      bgLogin: 'ログイン背景グラデーション'
    },
    time: {
      selectTime: '時間を選択',
      rangeLabel: '時間範囲'
    },
    date: {
      selectLabel: '日付を選択'
    },
    image: {
      logo: 'Logo',
      loginBackground: 'Login Screen Background'
    },
    timezones: {
      sao_paulo_utc3: 'São Paulo (UTC-3)'
    },
    anamnesis: {
      tabs: {
        global: 'グローバル',
        active: '有効',
        business: 'ビジネス',
        unit: 'ユニット'
      },
      optional: '任意',
      types: {
        text: 'テキスト',
        longText: '長いテキスト',
        yesNo: 'はい/いいえ',
        singleSelect: '単一選択',
        multipleSelect: '複数選択'
      },
      title: '既往歴',
      subtitle: '患者の既往歴の質問を管理する',
      active: {
        title: '有効な質問',
        subtitle: '現在使用されている質問',
        empty: '有効な質問が見つかりませんでした'
      },
      global: {
        title: 'グローバルな質問',
        subtitle: 'システム全体で利用可能な質問',
        empty: 'グローバルな質問が見つかりませんでした'
      },
      business: {
        title: 'ビジネス固有の質問',
        subtitle: 'このビジネスに固有の質問',
        comingSoon: '近日公開'
      },
      unit: {
        title: 'ユニット固有の質問',
        subtitle: 'このユニットに固有の質問',
        comingSoon: '近日公開'
      },
      required: '必須',
      options: 'オプション',
      activateForBusiness: 'ビジネス向けに有効化',
      activateForUnit: 'ユニット向けに有効化'
    },
    tabs: {
      general: '全般',
      company: '会社',
      notifications: '通知',
      apiKeys: 'APIキー',
      anamnesis: '既往歴',
      proceduresCategory: '手順カテゴリ'
    },
    title: '設定',
    subtitle: 'ビジネス設定を管理する',
    saveChanges: '変更を保存',
    domain: '会社のドメイン',
    loginScreenPreview: 'ログイン画面プレビュー',
    brandIdentity: 'ビジネスアイデンティティ',
    corporateName: '法人名',
    brandColors: 'ブランドカラー',
    brandImages: 'ブランドイメージ',
    clinicInfo: 'ビジネス情報',
    unitName: 'ユニット名',
    contactEmail: '連絡先メールアドレス',
    phone: '電話番号',
    timezone: 'タイムゾーン',
    address: '住所',
    openingHours: '営業時間',
    repeatHours: '時間を繰り返す',
    replicateSchedule: 'すべての日を複製',
    scheduleReplicated: 'スケジュールがすべての日を複製されました',
    days: {
      segunda: '月曜日',
      'terça': '火曜日',
      quarta: '水曜日',
      quinta: '木曜日',
      sexta: '金曜日',
      sabado: '土曜日',
      domingo: '日曜日'
    },
    open: '開始',
    close: '終了',
    closed: '休業',
    notificationPrefs: '通知設定',
    alertEmail: 'メールアラート',
    alertEmailDesc: '重要な通知をメールで受け取る',
    alertMessage: 'メッセージアラート',
    alertMessageDesc: 'WhatsAppで緊急通知を受け取る',
    alertReminders: '予約リマインダー',
    alertRemindersDesc: '患者に自動リマインダーを送信する',
    alertMarketing: 'マーケティングメール',
    alertMarketingDesc: '美容に関するヒントやニュースを受け取る',
    proceduresCategory: {
      create_button: '新規登録',
      create_title: '新規手順カテゴリ',
      create_subtitle: '手順をカテゴリ別に整理する',
      edit_title: '手順カテゴリを編集',
      edit_subtitle: 'カテゴリ情報を更新する'
    },
    procedures: {
      title: 'タイトル',
      subtitle: 'サブタイトル',
      newCategory: '新規カテゴリ',
      category: 'カテゴリ',
      count: '数',
      active: '有効',
      actions: 'アクション',
      badgeActive: '有効なバッジ',
      badgeInactive: '無効なバッジ',
      procedures: '手順'
    },
    notificationMatrix: '通知マトリックス',
    notificationEvent: '通知イベント',
    channelEmail: 'メールチャネル',
    channelWhatsapp: 'WhatsAppチャネル',
    channelPush: 'プッシュ通知チャネル'
  },
  period: {
    periodPicker: {
      today: '今日',
      yesterday: '昨日',
      last7Days: '過去7日間',
      last30Days: '過去30日間',
      thisWeek: '今週',
      lastWeek: '先週',
      thisMonth: '今月',
      lastMonth: '先月',
      thisYear: '今年',
      lastYear: '昨年',
      customRange: 'カスタム範囲',
      days: '日',
      day: '日',
      week: '週',
      month: '月',
      year: '年',
      selectDate: '日付を選択',
      startDate: '開始日',
      endDate: '終了日',
      apply: '適用',
      cancel: 'キャンセル',
      from: '開始',
      to: '終了',
      range: '範囲',
      custom: 'カスタム',
      now: '現在',
      selectTime: '時間を選択',
      timeSelect: '時間を選択',
      dateSelect: '日付を選択',
      weekNumber: '第 {0} 週',
      clear: 'クリア',
      ok: 'OK',
      monthSelect: '月を選択',
      yearSelect: '年を選択',
      decadeSelect: '年代を選択',
      yearFormat: 'YYYY年',
      monthFormat: 'MMMM',
      dateFormat: 'YYYY/M/D',
      dayFormat: 'D',
      dateTimeFormat: 'YYYY/M/D HH:mm:ss',
      monthBeforeYear: false,
      previousMonth: '前月 (PageUp)',
      nextMonth: '翌月 (PageDown)',
      previousYear: '前年 (Control + ←)',
      nextYear: '翌年 (Control + →)',
      previousDecade: '前の10年',
      nextDecade: '次の10年',
      previousCentury: '前世紀',
      nextCentury: '次世紀',
      placeholder: '日付を選択',
      todayButton: '今日',
      nowButton: '現在',
      okButton: '確定',
      timePicker: {
        placeholder: '時間を選択',
        now: '現在',
        ok: '確定',
        timeSelect: '時間を選択',
        timeFormat: 'HH:mm',
        hour: '時',
        minute: '分',
        second: '秒',
        am: '午前',
        pm: '午後',
        rangePlaceholder: ["開始時間", "終了時間"]
      },
      shortWeekDays: ["日", "月", "火", "水", "木", "金", "土"],
      shortMonths: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      rangePlaceholder: ["開始日", "終了日"]
    },
    thisWeek: '今週',
    today: '今日',
    yesterday: '昨日',
    beforeYesterday: '一昨日',
    dayBeforeYesterday: '一昨日',
    oneDay: '1日',
    last3Days: '過去3日間',
    threeDays: '3日',
    last5Days: '過去5日間',
    fiveDays: '5日',
    last7Days: '過去7日間',
    sevenDays: '7日',
    lastWeek: '先週',
    twoWeeksAgo: '再先週',
    monSun: '月〜日',
    last15Days: '過去15日間',
    fifteenDays: '15日',
    last30Days: '過去30日間',
    thirtyDays: '30日',
    last60Days: '過去60日間',
    sixtyDays: '60日',
    last90Days: '過去90日間',
    ninetyDays: '90日',
    thisMonth: '今月',
    lastMonth: '先月',
    twoMonthsAgo: '前々月',
    firstLast: '初日から最終日まで',
    thisYear: '今年',
    janDec: '1月〜12月',
    select: '期間を選択',
    startDate: '開始日',
    endDate: '終了日'
  },
  common: {
    confirm: '確認',
    created_successfully: '作成に成功しました',
    updated_successfully: '更新に成功しました',
    deleted_successfully: '削除に成功しました',
    error_occurred: 'エラーが発生しました',
    select: '選択',
    weekdaysFull: {
      monday: '月曜日',
      tuesday: '火曜日',
      wednesday: '水曜日',
      thursday: '木曜日',
      friday: '金曜日',
      saturday: '土曜日',
      sunday: '日曜日'
    },
    procedures: {
      laser: 'レーザー',
      microagulhamento: 'マイクロニードル',
      peeling: 'ピーリング',
      fiosPDO: 'PDOスレッド',
      bioestimulador: 'バイオスティミュレーター',
      criolipolise: '脂肪冷却',
      harmonizacao: 'ハーモナイジング',
      depilacaoLaser: 'レーザー脱毛',
      mesoterapia: 'メソセラピー',
      botox: 'ボトックス',
      preenchimento: 'フィラー',
      lipo: '脂肪吸引',
      limpeza: 'クリーニング',
      drenagemLinfatica: 'リンパドレナージュ',
      massagemRelaxante: 'リラクゼーションマッサージ',
      limpezaPele: 'スキンクリーニング',
      modeladora360: '360°モデリング',
      drenagemRedutoraTermoterapia: '排熱ドレナージュ',
      consultaPreventiva: '予防相談',
      consultaPreventivaPele: '肌の予防相談'
    },
    density: {
      normal: {
        title: '標準',
        description: 'コンテンツとのバランスが取れた間隔'
      },
      title: '表示モード',
      compact: {
        title: 'コンパクト',
        description: 'より狭いスペースにより多くの情報'
      },
      spacious: {
        title: 'ゆったり',
        description: '要素間のより広いスペース'
      },
      auto: {
        title: '自動',
        description: 'プロフィールの設定を使用'
      }
    },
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
    no_records: 'データが見つかりませんでした',
    click_create_to_start: '作成をクリックして開始してください',
    searchPlaceholder: 'スケジュールと予定を検索...',
    user: 'ユーザー',
    cancel: 'キャンセル',
    save: '保存',
    sync: '同期',
    update: '更新',
    generateReport: 'レポート生成',
    lastSync: '最終同期',
    today: '今日',
    create: '作成',
    edit: '編集',
    delete: '削除',
    submit: '送信',
    all: 'すべて',
    confirmQuestion: 'この操作を実行してもよろしいですか？',
    confirmDelete: 'このアイテムを削除してもよろしいですか？',
    confirmDeletePermanent: '本当に削除しますか？この操作は取り消せません。',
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
    noResults: '結果が見つかりませんでした',
    unavailable: '利用不可',
    alpha: 'Alpha',
    beta: 'Beta',
    gamma: 'Gamma',
    delta: 'Delta',
    statusLabels: {
      confirmed: '確定',
      noShow: '無断キャンセル',
      pending: '保留中',
      cancelled: 'キャンセル済み',
      rescheduled: '再スケジュール'
    },
    finance: {
      income: '収入',
      expenses: '支出',
      balance: '残高'
    },
    footerStats: {
      appointmentTotal: '{count} 件の予約',
      confirmedTotal: '{count} 件確定',
      noShowTotal: '{count} 件無断キャンセル',
      canceledTotal: '{count} 件キャンセル'
    },
    monthsShort: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    weekdaysShort: ["日", "月", "火", "水", "木", "金", "土"],
    error: 'エラー',
    yes: 'はい',
    no: 'いいえ',
    copy: 'コピー',
    prev: '前へ',
    page: 'ページ',
    of: '/',
    next: '次へ',
    filter: 'フィルター',
    collapse: '閉じる',
    expand: '展開',
    upload: 'アップロード',
    none: 'なし',
    by: '作成者',
    saveChanges: '変更を保存'
  },
  patients: {
    fields: {
      cpf: 'CPF',
      addressNumber: '号/番',
      addressComplement: '建物名・部屋番号',
      addressState: '都道府県',
      userId: 'ユーザー',
      email: 'メールアドレス',
      phone: '電話番号',
      emergencyContactName: '緊急連絡先氏名',
      emergencyContactPhone: '緊急連絡先電話番号',
      origin: '流入元',
      originLookup: '流入元 (参照)',
      addressStreet: '字・番地',
      addressNeighborhood: '市区町村',
      addressCity: '市区町村',
      addressZipCode: '郵便番号',
      notesPublic: '患者向け備考',
      notesPrivate: 'スタッフ向け備考'
    },
    placeholders: {
      emergencyContactPhone: '+00 (00) 00000-0000',
      addressNumber: '123',
      addressZipCode: '000-0000',
      selectUser: 'ユーザーを選択',
      origin: '例: 紹介、ウェブサイトなど',
      selectOrigin: '流入元を選択',
      emergencyContactName: '連絡先名',
      addressStreet: '番地など',
      addressComplement: 'マンション名・号室など',
      addressNeighborhood: '町名',
      addressCity: '市区町村名',
      addressState: '都道府県',
      notesPublic: '患者が閲覧可能な備考',
      notesPrivate: 'スタッフのみ閲覧可能な備考'
    },
    title: '患者',
    editTitle: '患者を編集',
    tabs: {
      list: '患者一覧',
      recentProcedures: '最近の施術'
    },
    metrics: {
      totalPatients: '総患者数',
      totalSpend: '総支出',
      activePatients: '有効な患者',
      averageSpend: '平均単価'
    },
    subtitle: '患者の登録と履歴を管理する',
    createTitle: '新規患者',
    createSubtitle: '新しい患者を登録する',
    editSubtitle: '患者情報を更新する',
    searchPlaceholder: '名前、メール、電話で患者を検索...',
    filters: {
      origin: '流入元',
      status: 'ステータス'
    },
    status: {
      active: '有効',
      inactive: '無効'
    },
    sections: {
      userData: 'ユーザーデータ',
      emergencyContact: '緊急連絡先',
      origin: '流入元',
      address: '住所',
      notes: '備考'
    },
    messages: {
      userCannotBeChanged: '作成後はユーザーを変更できません'
    },
    created: '患者が正常に作成されました',
    updated: '患者が正常に更新されました',
    saveFailed: '患者の保存に失敗しました',
    loadFailed: '患者の読み込みに失敗しました',
    deleteConfirmTitle: '削除の確認',
    deleteConfirmMessage: '患者「{name}」を削除してもよろしいですか？この操作は取り消せません。',
    deleteFailed: '患者の削除に失敗しました'
  },
  users: {
    placeholders: {
      role: 'admin',
      name: '山田太郎'
    },
    registeredNewUser: '新規ユーザー「<b>{name}</b>」が登録されました',
    tooltips: {
      email: 'ユーザーのメールアドレス',
      phone: '連絡先電話番号',
      refreshButton: {
        title: 'リフレッシュ',
        description: 'データを強制的に再読み込みします'
      },
      overviewRole: {
        title: '役割',
        description: 'システム内でのユーザーの権限レベル'
      },
      overviewStatus: {
        title: 'ステータス',
        description: '現在のアカウント状態（有効/無効）'
      },
      overviewLastAccess: {
        title: '最終アクセス',
        description: 'ユーザーが最後にログインした日時'
      },
      overviewMemberSince: {
        title: '入会日',
        description: 'ユーザーが作成された日付'
      },
      overviewCurrentPlan: {
        title: '現在のプラン',
        description: '現在アクティブなサブスクリプションプラン'
      },
      overviewBusiness: {
        title: 'ビジネス',
        description: '現在のユーザーに関連付けられたビジネス'
      },
      sessionBusiness: {
        title: 'セッションビジネス',
        description: '現在のセッションのコンテキスト'
      },
      sessionUnit: {
        title: 'セッションユニット',
        description: '現在選択されているユニット'
      },
      sessionPermissions: {
        title: 'セッション権限',
        description: '現在のセッションで付与されている権限'
      },
      forceRefresh: {
        title: '強制更新',
        description: 'キャッシュを無視してデータを再取得します'
      },
      changePassword: {
        title: 'パスワード変更',
        description: 'ユーザーのアクセスパスワードを更新します'
      },
      revokeSessions: {
        title: 'セッションの取り消し',
        description: '他のすべてのデバイスからログアウトさせます'
      },
      localeSelect: {
        title: '言語選択',
        description: 'インターフェースの表示言語を変更します'
      },
      notifications: {
        security: {
          title: 'セキュリティ通知',
          description: 'ログインやパスワード変更に関するアラート'
        },
        product: {
          title: '製品アップデート',
          description: '新機能や改善に関するニュース'
        },
        reminders: {
          title: '予約リマインダー',
          description: '今後の予定に関する通知'
        },
        marketing: {
          title: 'マーケティング',
          description: 'キャンペーンやニュースレター'
        }
      }
    },
    name: '名前',
    email: 'メールアドレス',
    phone: '電話番号',
    role: '役割',
    labels: {
      notAvailable: '利用不可'
    },
    overview: {
      title: 'アカウント概要',
      lastAccess: '最終アクセス',
      memberSince: '入会日',
      currentPlan: '現在のプラン',
      currentBusiness: '現在のビジネス',
      roleFallback: 'ロール（フォールバック）',
      trialPlan: 'トライアルプラン'
    },
    session: {
      title: 'セッション',
      subtitleEmpty: 'アクティブなセッションはありません',
      refresh: '更新',
      forceRefresh: '強制更新',
      business: 'ビジネス',
      unit: 'ユニット',
      permissions: '権限',
      statusLabel: 'ステータス',
      lastSync: '最終同期',
      neverSynced: '同期されたことがありません',
      unknownBusiness: '不明なビジネス'
    },
    security: {
      title: 'セキュリティ',
      lastPasswordChange: '最終パスワード変更',
      activeSessions: 'アクティブなセッション',
      activeSessionsDescription: '現在ログインしているデバイスのリスト',
      changePassword: 'パスワードを変更',
      revokeSessions: 'セッションを取り消す'
    },
    preferences: {
      title: '基本設定',
      subtitle: 'アプリの表示設定を管理',
      appearanceLabel: '外観',
      appearance: {
        options: {
          system: 'システム設定',
          light: 'ライト',
          dark: 'ダーク'
        }
      },
      densityLabel: '表示密度',
      density: {
        compact: 'コンパクト',
        cozy: '標準'
      },
      toggleDensity: '表示密度を切り替える',
      localeLabel: '言語',
      localeHint: '表示する言語を選択してください'
    },
    notifications: {
      title: '通知',
      subtitle: '通知の受け取り方を設定',
      items: {
        security: 'セキュリティ通知',
        securityDesc: 'ログインやパスワード変更のアラート',
        product: '製品アップデート',
        productDesc: '新機能や改善に関する更新',
        reminders: '予約リマインダー',
        remindersDesc: '今後の予約に関する確認通知',
        marketing: 'マーケティング',
        marketingDesc: 'キャンペーンやニュースレター'
      }
    },
    integrations: {
      title: '連携',
      subtitle: '外部サービスとの接続を管理',
      graphqlDesc: 'GraphQL APIの詳細',
      webhookDesc: 'Webhookの設定',
      copyToken: 'トークンをコピー',
      emptyState: '連携設定がありません'
    },
    filters: {
      status: 'ステータス',
      admin: '管理者',
      profile: 'プロフィール',
      searchProfiles: 'プロフィールを検索',
      operator: 'オペレーター',
      reception: '受付',
      createdAt: '作成日',
      createdPeriod: '作成期間',
      accessTime: 'アクセス時間',
      accessTimeRange: 'アクセステリトリ'
    },
    titlePage: 'ユーザー管理',
    subtitlePage: 'ユーザーアカウントと役割を管理',
    newUser: '新規ユーザー',
    searchPlaceholder: '名前、メール、電話番号でユーザーを検索...',
    empty: {
      title: '登録ユーザーがいません',
      description: '最初のユーザーを作成して、チームを招待しましょう。'
    },
    createTitle: 'ユーザー作成',
    createSubtitle: '新しいユーザーを作成',
    editTitle: 'ユーザーを編集',
    editSubtitle: 'ユーザーデータを更新',
    editUser: 'ユーザーを編集',
    editingUser: 'ユーザーを編集中',
    fields: {
      name: '名前',
      email: 'メールアドレス',
      phone: '電話番号',
      role: '役割'
    },
    selectUser: 'ユーザーを選択',
    created: 'ユーザーが正常に作成されました',
    updated: 'ユーザーが正常に更新されました',
    saveFailed: '保存に失敗しました',
    title: 'ユーザー',
    subtitle: 'アカウントと役割を管理'
  },
  docs: {
    title: 'ドキュメント',
    subtitle: 'ドキュメントとタクソノミーを管理',
    newDoc: '新規ドキュメント',
    searchPlaceholder: 'ドキュメントを検索...',
    createTitle: 'ドキュメント作成',
    editTitle: 'ドキュメントを編集',
    fields: {
      title: 'タイトル',
      titlePlaceholder: 'ドキュメントのタイトルを入力',
      content: '内容',
      contentPlaceholder: 'ドキュメントの内容を入力',
      excerpt: '概要',
      excerptPlaceholder: 'ドキュメントの要約を入力（最大500文字）'
    },
    emptyState: {
      title: 'ドキュメントが見つかりませんでした',
      description: '最初のドキュメントを作成して、ドキュメントの整理を始めましょう。公開設定やアクセス管理、タクソノミーを一箇所で管理できます。',
      actionButton: '最初のドキュメントを作成'
    },
    access: {
      title: 'アクセス制御',
      visibilityLevel: '公開レベル',
      publicToken: 'パブリックトークン',
      publicTokenDescription: '公開リンク経由でドキュメントを共有するには、このトークンを使用します',
      noTokenGenerated: 'トークンはまだ生成されていません',
      linkedUsers: 'リンクされたユーザー',
      unknownRole: '不明な役割',
      levels: {
        private: 'プライベート',
        unit: 'ユニット',
        business: 'ビジネス',
        publicLink: '公開リンク'
      }
    },
    participants: {
      title: '参加者',
      selectUser: 'ユーザーを選択',
      selectRole: '役割を選択',
      add: '参加者を追加',
      currentParticipants: '現在の参加者',
      noParticipants: 'リンクされた参加者はいません',
      unknownRole: '不明な役割'
    },
    settings: {
      title: '設定'
    },
    tooltips: {
      participants: 'ドキュメントにリンクされた参加者数',
      accessControl: 'ドキュメントのアクセス制御レベル'
    }
  },
  services: {
    creatingNewService: '新しい手順を作成中',
    editService: '手順を編集',
    editingService: '手順を編集中',
    empty: {
      title: 'ユーザーが見つかりません',
      description: '最初のユーザーを作成してチームを招待しましょう。'
    },
    status: 'ステータス',
    fields: {
      status: 'ステータス',
      name: '名前',
      category: 'カテゴリ',
      description: '説明',
      duration: '所要時間（分）',
      price: '価格',
      pricePromotional: 'キャンペーン価格',
      active: '有効',
      packageOnly: 'パッケージ専用',
      image: '画像',
      minSessions: '最低セッション数',
      maxSessions: '予想セッション数',
      preSessionRecommendations: '施術前推奨事項',
      postSessionRecommendations: '施術後推奨事項',
      professionals: 'このサービスを担当する専門家'
    },
    filters: {
      status: 'ステータス',
      admin: '管理者',
      profile: 'プロフィール',
      operator: 'オペレーター',
      searchProfiles: 'プロフィールを検索',
      reception: '受付',
      createdAt: '作成日',
      createdPeriod: '作成期間',
      accessTime: 'アクセス時間',
      accessTimeRange: 'アクセス範囲'
    },
    categoryPlaceholder: 'カテゴリ',
    title: 'サービス',
    subtitle: 'サービスと手順を管理',
    newService: '新規',
    searchPlaceholder: 'サービスを検索...',
    createTitle: 'サービス作成',
    createSubtitle: '新しいサービスを作成',
    editTitle: 'サービスを編集',
    editSubtitle: 'サービスを更新',
    registeredNewProcedure: '新規手順「<b>{name}</b>」が登録されました',
    newProcedure: '新規手順',
    tooltips: {
      procedureValue: '手順の価値',
      procedureDuration: '手順の所要時間',
      recommendedSessions: '治療に推奨/予想されるセッション数',
      additionalForPackages: 'パッケージ用の追加手順'
    },
    sessions: {
      upTo: '最大 {count} セッション',
      atLeast: '最低 {count} セッション',
      range: '{min} 〜 {max} セッション',
      multiple: '{count} セッション',
      single: '{count} セッション'
    },
    placeholders: {
      name: 'リンパドレナージュ'
    },
    selectService: 'サービスを選択',
    created: 'サービスが正常に作成されました',
    updated: 'サービスが正常に更新されました',
    saveFailed: '保存に失敗しました',
    emptyState: {
      title: '登録された手順がありません',
      description: '最初の手順を登録して、サービスの整理を始めましょう。価格、所要時間、セッション数などを一箇所で管理できます。',
      actionButton: '最初の手順を登録'
    },
    categories: 'カテゴリ',
    description: '説明',
    duration: '所要時間',
    price: '価格',
    pricePromotional: 'キャンペーン価格',
    active: '有効',
    packageOnly: 'パッケージ専用'
  },
  Charts: {
    Tests: {
      ChartCardMixed: {
        spec: {
          heading: {
            fluxo_de_caixa: 'キャッシュフロー'
          }
        }
      }
    }
  },
  servicePackages: {
    fields: {
      active: '有効',
      status: 'ステータス',
      name: '名前',
      description: '説明',
      totalPrice: '合計価格',
      discount: '割引',
      service: '手順',
      items: 'アイテム'
    },
    status: 'ステータス',
    filters: {
      status: 'ステータス',
      createdAt: '作成日',
      createdPeriod: '作成期間'
    },
    items: {
      item: 'アイテム',
      fields: {
        subtotal: '小計',
        service: '手順',
        price: '価格',
        sessions: '含まれるセッション数'
      },
      title: 'パッケージ内容',
      empty: 'パッケージにアイテムが追加されていません',
      addPrompt: 'パッケージに手順を追加:',
      addButton: 'アイテムを追加',
      itemTotal: 'アイテム合計',
      items: 'アイテム',
      unknownService: '不明な手順'
    },
    newPackage: '新規パッケージ',
    title: 'サービスパッケージ',
    subtitle: 'サービスパッケージと手順の管理',
    titlePage: 'サービスパッケージ管理',
    subtitlePage: 'サービスパッケージと手順の管理',
    stats: {
      totalPackages: 'パッケージ合計',
      topPackages: 'トップパッケージ',
      topScheduled: '最多予約',
      topForgotten: '忘れられがち',
      deltaSuffix: '非アクティブユーザー'
    },
    searchPlaceholder: '名前や説明でパッケージを検索...',
    createTitle: 'パッケージ作成',
    createSubtitle: '新しいサービスパッケージを作成',
    creatingNewPackage: '新しいサービスパッケージを作成中',
    creatingNewService: '新しい手順を作成中',
    editTitle: 'パッケージを編集',
    editSubtitle: 'パッケージ情報を更新',
    editPackage: 'パッケージを編集',
    editingPackage: 'パッケージを編集中',
    itemsLabel: 'アイテム',
    addService: '追加',
    addNewService: '新しい手順を登録',
    noDescription: '説明はありません。',
    registeredNewPackage: '新規パッケージ「<b>{name}</b>」が登録されました',
    tooltips: {
      packageValue: 'パッケージの価格',
      discountAmount: '割引額',
      itemsCount: 'パッケージ内のアイテム数'
    },
    placeholders: {
      name: 'プロモーションパッケージ'
    },
    created: 'パッケージが正常に作成されました',
    updated: 'パッケージが正常に更新されました',
    saveFailed: '保存に失敗しました',
    emptyState: {
      title: '登録されたパッケージがありません',
      description: '最初のサービスパッケージを登録して、整理を始めましょう。価格、割引、アイテムを一箇所で管理できます。',
      actionButton: '最初のパッケージを登録'
    }
  },
  agenda: {
    statusNoShow: '無断キャンセル',
    recentAppointmentsCount: '最近 {count} 件の予約',
    status: 'ステータス',
    title: 'カレンダー',
    period: '期間',
    category: 'カテゴリ',
    subtitle: '予定と空き状況を管理',
    newAppointment: '+ 新規予約',
    calendar: 'カレンダー',
    dayOccupancy: '一日の空き状況',
    viewDay: '日別表示',
    viewWeek: '週別表示',
    viewList: '予約リスト',
    summary: '概要',
    professional: '専門家',
    searchProfessionals: '専門家を検索...',
    procedure: '手順',
    searchProcedures: '手順を検索...',
    thisWeek: '今週',
    thisMonth: '今月',
    todayPill: '今日',
    statusPending: '保留中',
    statusConfirmed: '確定',
    statusRescheduled: '再スケジュール',
    statusDone: '完了',
    statusCanceled: 'キャンセル'
  },
  theme: {
    buttons: {
      info: '情報',
      standardAppearance: '基本の外観',
      standardSubtitle: '特定機能向けボタンの標準スタイル',
      primary: 'プライマリ',
      secondary: 'セカンダリ',
      confirm: '確認',
      warning: '警告',
      specialTitle: '特殊機能ボタン',
      specialSubtitle: '選択や複数のオプションを可能にするボタン',
      singleSelect: '単一選択',
      multiSelect: '複数選択'
    },
    gradient: {
      result: '結果:',
      brightness: '輝度:',
      saturation: '彩度:',
      background: 'グラデーション背景:',
      addPointTitle: '新しいポイントを追加しますか？',
      addPointContent: '{percent}% にポイントを追加しますか？',
      add: '追加',
      deletePointTitle: 'ポイントを削除しますか？',
      deletePointContent: '{percent}% のポイントを削除しますか？',
      customizeFromBase: 'ベースカラーからカスタマイズ',
      baseColor: 'ベースカラー:',
      darken: '暗くする:',
      lighten: '明るくする:',
      saturate: '彩度を上げる:',
      desaturate: '彩度を下げる:'
    },
    types: {
      consultation: 'カウンセリング',
      procedure: '施術'
    },
    categories: {
      promotions: 'キャンペーン',
      news: 'ニュース',
      aesthetic: '美容',
      surgery: '手術',
      derm: '皮膚科'
    },
    appearance: {
      light: 'ライト',
      dark: 'ダーク',
      highContrast: '高コントラスト',
      christmas: 'クリスマス',
      newYear: '正月'
    }
  },
  metrics: {
    cards: {
      totalRevenue: '総売上',
      recurringRevenue: '継続収益',
      averageTicket: '平均単価',
      growth: '成長率',
      newRevenue: '新規収益',
      conversion: '成約率',
      pendingValue: '売掛金',
      profitMargin: '利益率',
      totalAppointments: '予約総数',
      confirmationRate: '確定率',
      noShowRate: '無断キャンセル率',
      reschedules: '再スケジュール数',
      cancellations: 'キャンセル数',
      newPatients: '新規患者数',
      occupancyRate: '稼働率',
      avgTimePerConsult: '平均診察時間'
    },
    donutTitle: '支払い方法',
    donutSubtitle: '方法別の割合',
    recentTransactions: '最近の取引',
    recentSubtitle: '最新の動き',
    seeAll: 'すべて見る',
    patient: '患者',
    series: {
      recurring: '継続',
      new: '新規',
      revenue: '売上',
      sessions: 'セッション',
      appointments: '予約',
      confirmed: '確定',
      noShow: '無断キャンセル',
      cancelled: 'キャンセル',
      rescheduled: '再スケジュール'
    },
    paymentMethods: {
      credit_card: 'クレジットカード',
      pix: 'Pix'
    },
    deltaSuffix: 'p.p.（前週比）',
    recentAppointments: '最近の予約',
    title: '運用メトリクス',
    subtitle: 'クリニックの運用パフォーマンスを監視',
    areaTitle: '継続収益 vs 新規収益',
    areaSubtitle: 'タイプ別の推移',
    barTitle: '手順別売上',
    barSubtitle: 'タイプ別の売上とセッション数'
  },
  lookups: {
    appointment_status: {
      rescheduled: '再スケジュール',
      completed: '完了',
      canceled: 'キャンセル',
      no_show: '無断キャンセル',
      confirmed: '確定',
      pending: '保留中'
    },
    patient_origin: {
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      google_ads: 'Google Ads',
      events: 'イベント',
      indication: '紹介',
      google_search: 'Google 検索',
      social_media: 'ソーシャルメディア',
      partnerships: 'パートナーシップ',
      website: 'Webサイト',
      others: 'その他'
    },
    status: {
      active: '有効',
      inactive: '無効',
      draft: '下書き'
    },
    role_status: {
      active: '有効',
      inactive: '無効'
    },
    service_status: {
      active: '有効',
      inactive: '無効'
    },
    service_category_status: {
      active: '有効',
      inactive: '無効'
    },
    transaction_status: {
      pending: '保留中',
      paid: '支払い済み',
      failed: '失敗',
      refunded: '返金済み'
    },
    plan_status: {
      active: '有効',
      inactive: '無効'
    },
    module_status: {
      active: '有効',
      inactive: '無効'
    },
    notification_status: {
      unread: '未読',
      read: '既読'
    },
    notification_category: {
      appointments: 'スケジュール',
      financial: '財務',
      system: 'システム',
      compliance: 'コンプライアンス'
    },
    notification_subcategory: {
      generic: '一般',
      'booking-created': '予約作成',
      'booking-updated': '予約更新',
      'booking-cancelled': '予約キャンセル',
      'payment-received': '支払い受領',
      'invoice-overdue': '請求延滞',
      'system-alert': 'システム警告',
      'security-warning': 'セキュリティ警告'
    },
    schedule_status: {
      available: '利用可能',
      unavailable: '利用不可'
    },
    package_status: {
      active: '有効',
      inactive: '無効'
    },
    item_status: {
      active: '有効',
      inactive: '無効'
    },
    user_status: {
      active: '有効',
      inactive: '無効'
    }
  },
  reports: {
    procedures: {
      botox: 'ボトックス',
      modeladora360: '美体 360',
      consultaPreventiva: '予防カウンセリング',
      limpezaPele: 'スキンクリーニング',
      drenagemLinfatica: 'リンパドレナージュ',
      massagemRelaxante: 'リラクゼーションマッサージ'
    },
    paymentMethods: {
      pix: 'Pix',
      credit_card: 'クレジットカード'
    },
    topBadge: 'トップ',
    exportPdf: 'PDFをエクスポート',
    title: 'レポート',
    subtitle: '分析とエクスポート',
    cards: {
      totalRevenue: '総収益',
      appointments: '予約数',
      newPatients: '新規患者数',
      averageTicket: '平均単価'
    },
    areaTitle: '月次収益',
    areaSubtitle: '月別の推移',
    donutTitle: '手順',
    donutSubtitle: '手順別の割合',
    topProcedures: 'トップ手順',
    topProceduresSubtitle: '実施数最多',
    barTitle: '月間数量',
    barSubtitle: '月間合計',
    series: {
      revenue: '売上',
      sessions: 'セッション',
      recurring: '継続',
      new: '新規'
    },
    performedCount: '{count} 件の手順を実施'
  },
  Commons: {
    nextBirthdays: '今後の誕生日',
    nextBirthdaysSubtitle: '間もなく誕生日を迎える患者',
    financeBalance: '財務バランス',
    financeBalanceSubtitle: '統合された入出金',
    cashflowTitle: 'キャッシュフロー',
    cashflowSubtitle: '収益と支出',
    emptyTitle: 'データがまだありません',
    emptyDesc: 'データソースを接続して、ダッシュボードのインジケーターを表示します。',
    currentBalance: '現在の残高',
    income: '収益',
    expenses: '支出',
    perPatient: '患者別',
    lastAppointments: '最近の施術',
    lastAppointmentsSubtitle: '最新の施術を素早く確認',
    lineTitle: '日次推移',
    lineSubtitle: '日次インジケーター',
    donutTitle: '分布',
    donutSubtitle: 'カテゴリ別の構成',
    button: {
      horizontal: '水平',
      gradiente: 'グラデーション',
      cor_solida: '単色',
      copiar_json: 'JSONをコピー',
      exportar_css: 'CSSをエクスポート',
      fechar: '閉じる',
      vertical: '垂直',
      enviar: '送信',
      enviar_multiplos: '一括送信',
      inbox: '受信トレイ',
      zero: 'ゼロ',
      overflow_10: 'オーバーフロー 10',
      overflow_99: 'オーバーフロー 99',
      notificacoes: '通知',
      offset: 'オフセット',
      custom_color: 'カスタムカラー',
      adicionar_item: 'アイテムを追加',
      perfil_square: 'スクエアプロフィール',
      inicial_circular: '円形イニシャル',
      imagem_grande: '大画像',
      emoji_pequeno: '小絵文字',
      aplicar: '適用',
      editar: '編集',
      ver: '表示',
      salvar: '保存',
      restaurar_padroes: 'デフォルトに戻す'
    },
    text: {
      recomendacoes_pre_sessao: '施術前推奨事項',
      recomendacoes_pos_sessao: '施術後推奨事項',
      profissionais: '専門家',
      sem_detalhes: '詳細なし',
      tema_claro: 'ライトテーマ',
      tema_escuro: 'ダークテーマ',
      resultado: '結果',
      resultado_1: '結果 1',
      resultado_2: '結果 2',
      plano_ativo: '有効なプラン:',
      carregando: '読み込み中',
      preview: 'プレビュー',
      erro_simples: '単純なエラー',
      erro_multiplo: '複数のエラー',
      upload: 'アップロード',
      tag: 'タグ',
      sucesso: '成功',
      processando: '処理中',
      erro: 'エラー',
      aviso: '警告',
      nenhuma_camada: 'レイヤーなし',
      duplicar_camada: 'レイヤーを複製',
      copiar_estilo: 'スタイルをコピー',
      colar_estilo: 'スタイルを貼り付け',
      visibilidade: '表示状態',
      excluir_camada: 'レイヤーを削除',
      escuro: 'ダーク',
      claro: 'ライト',
      nome_completo: 'フルネーム',
      telefone: '電話番号',
      profissionais_associados: '関連する専門家',
      nenhum_profissional_associado: '関連する専門家はいません',
      recomendacoes_pre_venda: '販売前推奨事項',
      recomendacoes_pos_venda: '販売後推奨事項',
      no_professionals: '専門家なし'
    },
    heading: {
      resultado_final: '最終結果',
      modal_xs: 'モーダル (XS)',
      modal_sm: 'モーダル (SM)',
      md_completo: '完全版 (MD)',
      tela_cheia: 'フルスクリーン',
      rodape_custom: 'カスタムフッター',
      sem_rodape: 'フッターなし',
      drawer_direita: '右ドロワー',
      drawer_esquerda: '左ドロワー',
      drawer_topo: '上ドロワー',
      drawer_fundo: '下ドロワー',
      drawer_acoes: 'アクションドロワー',
      md_sub: 'サブ (MD)',
      modal_api: 'API モーダル',
      drawer_api: 'API ドロワー',
      layout: 'レイアウト',
      efeitos: '効果'
    },
    label: {
      quantidade: '数量',
      preco_unitario: '単価',
      valor: '価格',
      status: 'ステータス',
      mesclagem: 'ブレンド',
      hex_code: 'HEXコード'
    },
    placeholder: {
      repetir: '繰り返す'
    }
  },
  finance: {
    income: '入金',
    expenses: '出金',
    balance: '残高',
    paymentMethods: {
      pix: 'Pix',
      credit_card: 'クレジットカード'
    },
    patient: '患者',
    title: '財務メトリクス',
    subtitle: 'クリニックの財務パフォーマンスを追跡',
    cards: {
      totalRevenue: '総収益',
      recurringRevenue: '継続収益',
      averageTicket: '平均単価',
      growth: '成長率',
      newRevenue: '新規収益',
      conversion: '成約率',
      pendingValue: '売掛金',
      profitMargin: '利益率'
    },
    areaTitle: '継続収益 vs 新規収益',
    areaSubtitle: 'タイプ別の月次推移',
    donutTitle: '支払い方法',
    donutSubtitle: '支払い方法別の割合',
    barTitle: '手順別売上',
    barSubtitle: 'タイプ別の売上とセッション数',
    recentTransactions: '最近の取引',
    recentSubtitle: '最新の動き',
    seeAll: 'すべて見る',
    series: {
      recurring: '継続',
      new: '新規',
      revenue: '売上',
      sessions: 'セッション'
    }
  },
  weekdaysFull: {
    monday: '月曜日',
    tuesday: '火曜日',
    wednesday: '水曜日',
    thursday: '木曜日',
    friday: '金曜日',
    saturday: '土曜日',
    sunday: '日曜日'
  },
  statusLabels: {
    confirmed: '確定済み',
    noShow: '無断キャンセル',
    pending: '保留中',
    cancelled: 'キャンセル済み',
    rescheduled: '再スケジュール済み'
  },
  procedures: {
    botox: 'ボトックス',
    preenchimento: 'ヒアルロン酸注入',
    lipo: '脂肪吸引',
    limpeza: 'クリーニング',
    modeladora360: '美体 360',
    drenagemRedutoraTermoterapia: '温熱瘦身ドレナージュ',
    laser: 'レーザー',
    microagulhamento: 'マイクロニードル',
    peeling: 'ピーリング',
    fiosPDO: 'PDOスレッド',
    bioestimulador: 'バイオスティミュレーター',
    criolipolise: 'クールスカルプティング',
    harmonizacao: 'フェイシャルハーモナイゼーション',
    depilacaoLaser: 'レーザー脱毛',
    mesoterapia: 'メソセラピー',
    drenagemLinfatica: 'リンパドレナージュ',
    massagemRelaxante: 'リラクゼーションマッサージ',
    limpezaPele: 'スキンクリーニング',
    consultaPreventiva: '予防カウンセリング',
    consultaPreventivaPele: 'スキン予防カウンセリング'
  },
  footerStats: {
    appointmentTotal: '{count} 件の予約',
    confirmedTotal: '{count} 件確定',
    noShowTotal: '{count} 件無断キャンセル',
    canceledTotal: '{count} 件キャンセル'
  },
  components: {
    buttons: {
      paletteTitle: 'カラーパレット ({appearance})',
      paletteSubtitle: '{appearance} スタイルのカラーバリエーション',
      specialized: {
        title: '特殊機能付きボタン',
        subtitle: '日付、日付範囲、時間、時間範囲、単一/複数オプションセレクターを備えたボタン',
        singleSelection: '単一選択',
        multipleSelection: '複数選択',
        types: {
          consultation: 'カウンセリング',
          procedure: '施術'
        },
        categories: {
          promotions: 'キャンペーン',
          news: 'ニュース',
          aesthetic: '美容',
          surgical: '手術',
          dermatological: '皮膚科'
        }
      },
      default: {
        title: '機能別の標準ボタン外観',
        subtitle: '特定機能向けボタンの標準スタイル',
        register: '登録',
        update: '更新',
        primary: 'プライマリ',
        secondary: 'セカンダリ',
        confirm: '確定',
        info: '情報',
        warning: '警告'
      },
      title: 'ボタン',
      subtitle: 'ボタンのバリエーションと状態'
    },
    notifications: {
      playgroundTitle: '通知プレイグラウンド',
      playgroundSubtitle: '設定と表示',
      long: '長い',
      category: 'カテゴリ',
      subcategory: 'サブカテゴリ',
      actions: 'アクション',
      open3: '3つ開く',
      title: 'タイトル',
      description: '説明',
      presetSuccess: '保存成功',
      presetError: 'サーバーエラー',
      presetInfo: '情報ティップス',
      presetWarning: '持続的な警告',
      auto4s: '4秒後自動終了',
      batch: 'バッチ',
      positionOf: '位置: {pos}',
      titleHeader: '通知',
      subtitleHeader: '例とプリセット',
      types: 'タイプ',
      typesSubtitle: '成功、エラー、警告、情報',
      positions: '位置',
      positionsSubtitle: '画面の四隅',
      duration: '期間',
      durationSubtitle: '自動終了時間',
      long10s: '10秒（長い）',
      noAutoClose: '自動終了なし',
      closableStyle: '閉じるボタンとスタイル',
      closableStyleSubtitle: '閉じるボタンとカスタムスタイル付きメッセージ',
      closable: '閉じることができる',
      styled: 'スタイル付き',
      updateByKey: 'キーで更新',
      updateContent: '開いている通知の内容を更新',
      open: '開く',
      update: '更新',
      multiple: '複数',
      open5: '5つ開く',
      open5Long: '5つ開く（長い）',
      messageOf: '{type} のメッセージ',
      content: 'サンプルコンテンツ',
      durationOf: '期間: {d}秒',
      closeableDesc: 'ユーザーが閉じることができる',
      customStyle: 'カスタムスタイル付き',
      loading: '読み込み中...',
      wait: 'お待ちください...',
      done: '完了',
      updated: '更新されました',
      saved: '正常に保存されました',
      savedDesc: '変更が保存されました',
      serverError: 'サーバーエラー',
      tryLater: '後でもう一度お試しください',
      tip: 'ヒント',
      useFilters: 'フィルターを使って検索を絞り込む',
      warning: '注意',
      pendingConfig: '保留中の設定',
      deleted: '削除済み',
      deletedDesc: 'レコードが正常に削除されました',
      confirmSave: '保存を確定しますか？'
    },
    form: {
      selectFile: '選択',
      draggerClickOrDrag: 'このエリアをクリックまたはファイルをドラッグしてください',
      draggerHint: '単一または一括アップロードに対応しています',
      preview: 'プレビュー',
      confirmDeleteTitle: 'よろしいですか？',
      confirmDeleteMessage: 'この画像を永久に削除しますか？',
      validation: 'バリデーション',
      validationSubtitle: 'フォーム、ルール、状態',
      name: '名前',
      yourName: 'あなたの名前',
      email: 'メールアドレス',
      emailPlaceholder: 'email@example.com',
      age: '年齢',
      errorName: '名前を入力してください',
      errorEmail: '無効なメールアドレスです',
      errorAge: '無効な年齢です',
      feedbackTitle: 'フォームフィードバック',
      feedbackSubtitle: 'ヘルプとバリデーションステータス',
      user: 'ユーザー',
      ok: '確定',
      min3: '最低3文字以上',
      emailSuggested: '推奨メール形式: name@domain',
      dependenciesTitle: 'フォーム依存関係',
      dependenciesSubtitle: '条件付きフィールドと動的ルール',
      hasPet: 'ペットを飼っていますか？',
      yes: 'はい',
      no: 'いいえ',
      petName: 'ペットの名前',
      errorPetName: 'ペットの名前を入力してください',
      petNamePlaceholder: '例: レックス',
      petAge: 'ペットの年齢',
      errorPetAge: '年齢を入力してください',
      advancedTitle: '高度なバリデーション',
      advancedSubtitle: 'バリデーションとフィードバック',
      password: 'パスワード',
      validate: '検証',
      errorUser: 'ユーザーを入力してください',
      errorPassMin6: '最低6文字以上',
      formValid: 'フォームは有効です',
      fixErrors: 'エラーを修正してください',
      uploadBeforeTitle: 'アップロード前処理',
      uploadBeforeSubtitle: 'アップロード前の検証',
      onlyImagesUnder2mb: '2MB以下の画像のみ',
      onlyPdf: 'PDFのみ',
      errorNotImage: 'ファイルが画像ではありません',
      errorImageTooBig: '画像が2MBを超えています',
      errorOnlyPdf: 'PDFのみ選択可能です',
      rateAdvancedTitle: '高度な評価',
      rateAdvancedSubtitle: 'ティップスとカウント',
      tooltipsCustom: 'カスタムティップス',
      rateWorst: '最悪',
      rateBad: '悪い',
      rateOk: '普通',
      rateGood: '良い',
      rateExcellent: '最高',
      count10: 'カウント=10',
      switchAdvancedTitle: '高度なスイッチ',
      switchAdvancedSubtitle: '状態と読み込み',
      loading: '読み込み中',
      disabled: '無効',
      sizeSmall: '小サイズ',
      withLabels: 'ラベル付き',
      inputTitle: '数値入力',
      inputSubtitle: 'テキスト、数値、日付/時間、オートコンプリート',
      text: 'テキスト',
      textPlaceholder: '入力してください',
      textarea: 'テキストエリア',
      describePlaceholder: '詳細を入力',
      number: '数値',
      date: '日付',
      datetime: '日付/時間',
      time: '時間',
      autocomplete: 'オートコンプリート',
      autocompleteSubtitle: 'アシスト検索',
      basic: '基本',
      manyOptions: '多数のオプション',
      noOptionsFree: 'オプションなし（自由入力）',
      typeFreely: '自由に入力してください',
      placeholderCustom: 'カスタムプレースホルダー',
      searchTechnologies: '技術を検索',
      toggleTitle: 'トグル',
      toggleSubtitle: 'チェックボックスとスイッチ',
      checkboxBasic: '基本チェックボックス',
      acceptTerms: '規約に同意する',
      checkboxDisabled: '無効なチェックボックス',
      option: 'オプション',
      switchBasic: '基本スイッチ',
      switchWithLabels: 'ラベル付きスイッチ',
      on: 'オン',
      off: 'オフ',
      switchSmall: '小スイッチ',
      choiceTitle: '選択肢',
      choiceSubtitle: 'ラジオボタンとチェックボックスグループ',
      radioHorizontal: '水平ラジオ',
      radioVertical: '垂直ラジオ',
      radioButtons: 'ボタン型ラジオ',
      checkboxGroup: 'チェックボックスグループ',
      checkboxGroupVertical: 'チェックボックスグループ（垂直）',
      optionA: 'オプション A',
      optionB: 'オプション B',
      optionC: 'オプション C',
      scaleTitle: 'スケール',
      scaleSubtitle: '評価とスライダー',
      rateBasic: '基本評価',
      rateAllowHalf: 'ハーフ評価',
      sliderBasic: '基本スライダー',
      sliderRange: 'スライダー範囲',
      sliderWithMarks: 'メモリ付きスライダー',
      uploadTitle: 'アップロード',
      uploadSubtitle: 'アップロードのバリエーション',
      uploadSimple: '簡易アップロード（ボタン）',
      uploadMultiple: '複数ファイルアップロード',
      uploadPictureCard: '画像カード型アップロード',
      uploadWithAccept: '拡張子指定アップロード',
      uploadWithMaxCount: '最大数制限アップロード',
      selectMaxTag: {
        title: 'タグ最大数制限',
        subtitle: 'タグ表示の制限設定',
        count2: '最大表示数=2',
        textLength4: '最大文字長=4',
        placeholder: '最大数超過時のプレースホルダー',
        more: '+ その他'
      },
      selectResponsive: {
        title: 'レスポンシブセレクト',
        subtitle: '横幅をコンテナに合わせる',
        container: 'レスポンシブコンテナ',
        fullWidth: '全幅表示'
      },
      selectVirtual: {
        title: '幅と仮想スクロール',
        subtitle: 'ドロップダウンの幅合わせと仮想化設定',
        noMatchWidth: '幅を合わせない (false)',
        noVirtual: '仮想スクロール無効 (false)',
        item: 'アイテム'
      },
      selectTag: {
        title: 'タグレンダリング',
        subtitle: 'タグのカスタマイズ',
        multipleRender: '複数選択レンダリング',
        removable: '削除可能なタグ'
      },
      selectLabelInValue: {
        title: 'ラベル同梱値 (labelInValue)',
        subtitle: 'ラベルと値をセットで扱う設定',
        single: '単一選択 (labelInValue)',
        multiple: '複数選択 (labelInValue)',
        searchLabel: 'ラベルで検索',
        searchValue: '値で検索',
        allowClear: 'クリア許可設定'
      },
      select: {
        title: 'セレクトボックス',
        subtitle: 'セレクト、ツリーセレクト、カスケード選択',
        simple: '通常セレクト',
        multiple: '複数選択セレクト',
        tags: 'タグセレクト',
        tree: 'ツリーセレクト',
        cascader: 'カスケード選択',
        placeholder: '選択してください',
        multiPlaceholder: '複数選択',
        tagsPlaceholder: 'タグ入力',
        treePlaceholder: 'ツリーから選択',
        cascaderPlaceholder: '階層から選択'
      },
      selectDropdown: {
        title: 'カスタムドロップダウン',
        subtitle: 'ドロップダウンの内容をカスタマイズ',
        extraAction: '追加アクション付きドロップダウン',
        newItemPlaceholder: '新規アイテム追加',
        add: '追加',
        infoContent: '情報表示付きドロップダウン',
        selectItem: 'アイテムを選択してください',
        endMenu: 'メニューの末尾です'
      },
      selectAdvanced: {
        title: '高度なセレクト',
        subtitle: 'リモートフィルターと状態管理',
        remoteFilter: 'リモートフィルター',
        loading: '読み込み中',
        none: '結果なし',
        errorState: 'エラー状態',
        fieldWithError: 'エラーが発生したフィールド',
        warningState: '警告状態',
        fieldWithWarning: '警告があるフィールド',
        inputWithAddons: 'アドオン付き入力',
        site: 'サイト',
        inputWithPrefixSuffix: '接頭辞/接尾辞付き入力',
        value: '値'
      },
      datesTitle: '日付設定',
      datesSubtitle: '日付、時間、範囲入力',
      dateDay: '日付 (日単位)',
      range: '範囲選択',
      week: '週単位',
      month: '月単位',
      quarter: '四半期単位',
      year: '年単位',
      dateAdvancedTitle: '高度な日付設定',
      dateAdvancedSubtitle: 'ルールとプリセット付き日付',
      dateDisabledWeekends: '日付 (週末を無効化)',
      datetimeDisabledTime: '日付と時間 (特定の時間を無効化)',
      rangeQuickPresets: 'プリセット付き範囲選択',
      yearDisabledPast: '年選択 (過去を無効化)',
      last30Days: '過去30日間',
      timeTitle: '時間設定',
      timeSubtitle: '時間入力',
      timeBasic: '基本時間',
      withSeconds: '秒単位含む',
      twelveHours: '12時間制',
      minuteStep: '分単位刻み',
      uploadDraggerTitle: 'ドラッグ＆ドロップ',
      uploadDraggerSubtitle: 'ファイルのドロップ領域',
      draggerSimple: '簡易ドラッガー',
      draggerMultiple: '複数ファイルドラッガー',
      draggerWithAccept: '拡張子指定ドラッガー',
      draggerWithMaxCount: '最大数制限ドラッガー',
      draggerWithPictureList: '画像リスト表示付きドラッガー',
      uploadPreviewTitle: 'アップロードプレビュー',
      uploadPreviewSubtitle: '画像のプレビュー表示',
      pictureListWithPreview: '画像リスト（プレビュー付き）',
      pictureCardWithPreview: '画像カード型（プレビュー付き）',
      uploadPreview: 'プレビュー',
      formLayout: {
        title: 'フォームレイアウト',
        subtitle: '水平およびインライン表示',
        horizontal: '水平レイアウト',
        inline: 'インライン',
        search: '検索',
        filter: 'フィルター',
        active: '有効',
        inactive: '無効'
      },
      transfer: {
        title: 'トランスファー',
        subtitle: 'アイテムをリスト間で移動',
        disabledItems: '無効アイテムを含むトランスファー',
        noSearch: '検索機能なしトランスファー',
        manyItems: '多数のアイテムを含むトランスファー',
        customTitles: 'カスタムタイトル付きトランスファー',
        source: '移動元',
        target: '移動先',
        available: '利用可能',
        selected: '選択済み'
      },
      cascader: {
        title: 'カスケード',
        subtitle: '階層選択',
        basic: '基本設定',
        withSearch: '検索付き',
        disabled: '無効状態',
        clear: 'クリアボタン',
        expandOnHover: 'ホバーで展開',
        advancedTitle: '高度なカスケード',
        advancedSubtitle: '高度な選択設定',
        changeOnSelect: '選択時に即反映',
        showSearchFilter: '検索フィルターを表示',
        displayRenderCustom: 'カスタム表示レンダリング'
      },
      treeSelect: {
        title: 'ツリーセレクト',
        subtitle: '階層ツリー選択',
        basic: '基本設定',
        multiple: '複数選択',
        checkable: 'チェック可能',
        search: '検索機能',
        labelInValue: 'ラベル同梱値',
        advancedTitle: '高度なツリーセレクト',
        advancedSubtitle: '高度なツリー設定',
        showLine: 'ガイドラインを表示',
        treeDefaultExpandAll: '初期状態ですべて展開',
        treeNodeFilterTitle: 'タイトルでフィルタリング',
        dropdownStyleCustom: 'カスタムドロップダウンスタイル'
      },
      sliderAdvanced: {
        title: '高度なスライダー',
        subtitle: 'スライダーのバリエーション',
        vertical: '垂直方向',
        reverse: '逆方向'
      },
      formPlayground: {
        title: 'フィールドプレイグラウンド',
        subtitle: 'プロパティを調整して視覚化',
        input: '入力',
        select: 'セレクト',
        toggle: 'トグル',
        upload: 'アップロード',
        placeholder: 'プレースホルダー',
        min: '最小値',
        max: '最大値',
        step: 'ステップ刻み',
        preview: 'プレビュー表示',
        choose: '選択',
        accept: '許可、同意',
        adjustProps: 'プロパティの調整'
      },
      formTab: {
        title: 'フォーム',
        subtitle: 'グローバルフィールドコレクション'
      },
      status: 'ステータス'
    },
    modals: {
      title: 'モーダル',
      subtitle: 'モーダルおよびドロワーのカプセル化とバリエーション',
      quickRegister: 'クイック登録',
      variants: {
        card: {
          title: 'モーダル/ドロワーのバリエーション',
          subtitle: 'サイズ、ヘッダー、フッター、配置位置のデモンストレーション'
        },
        buttons: {
          modalApi: 'モーダル API',
          drawerApi: 'ドロワー API'
        },
        items: {
          xsIcon: {
            label: 'モーダル XS (アイコン付き)',
            title: 'モーダル XS',
            subtitle: 'アイコンあり'
          },
          sm: {
            label: 'モーダル SM',
            title: 'モーダル SM'
          },
          mdSubActions: {
            label: 'モーダル MD (サブ+アクション)',
            title: 'MD 完全版',
            subtitle: 'サブタイトルあり'
          },
          lgMaskOff: {
            label: 'モーダル LG (マスク無効)',
            title: 'LG'
          },
          xlClosableOff: {
            label: 'モーダル XL (閉じボタンなし)',
            title: 'XL'
          },
          fullLong: {
            label: 'モーダル FULL',
            title: 'フルスクリーン'
          },
          mdFooterCustom: {
            label: 'モーダル MD (カスタムフッター)',
            title: 'カスタムフッター'
          },
          mdNoFooter: {
            label: 'モーダル MD (フッターなし)',
            title: 'フッターなし'
          },
          drawerRightSm: {
            label: 'ドロワー 右 SM',
            title: '右側ドロワー'
          },
          drawerLeftSm: {
            label: 'ドロワー 左 SM',
            title: '左側ドロワー'
          },
          drawerTopMd: {
            label: 'ドロワー 上 MD',
            title: '上側ドロワー'
          },
          drawerBottomMd: {
            label: 'ドロワー 下 MD (マスク無効)',
            title: '下側ドロワー'
          },
          drawerRightLg: {
            label: 'ドロワー 右 LG (アクション)',
            title: 'アクションドロワー'
          },
          mdSubtitleOnly: {
            label: 'モーダル MD (サブのみ)',
            title: 'MD サブ',
            subtitle: 'サブタイトルのみ'
          },
          smNoIcon: {
            label: 'モーダル SM (アイコンなし)',
            title: 'SM アイコンなし'
          }
        },
        table: {
          title: 'バリエーション一覧',
          subtitle: '各例で使用されているプロパティの一覧表',
          columns: {
            key: 'キー',
            type: 'タイプ',
            size: 'サイズ',
            placement: '配置位置',
            title: 'タイトル',
            subtitle: 'サブタイトル',
            icon: 'アイコン',
            actions: 'アクション',
            footer: 'フッター',
            closable: '閉じることができる',
            maskClosable: 'マスククリックで閉じる'
          },
          values: {
            yes: 'はい',
            no: 'いいえ',
            default: 'デフォルト'
          }
        },
        customFooter: {
          text: 'カスタムフッター',
          cancel: 'キャンセル',
          save: '保存',
          actions: 'アクション'
        },
        api: {
          modal: {
            label: '入力してください',
            placeholder: 'テキスト',
            title: 'モーダル API',
            subtitle: 'コンポーザブル経由で起動',
            close: '閉じる'
          },
          drawer: {
            label: '内容',
            placeholder: 'テキスト',
            title: 'ドロワー API',
            subtitle: '右側配置',
            close: '閉じる'
          }
        }
      },
      newUserModal: '新規ユーザーモーダル',
      newUserDrawer: '新規ユーザードロワー',
      openViaApi: 'API経由で開く',
      newUser: '新規ユーザー',
      formDemo: 'フォームデモ',
      drawerDemo: 'ドロワーデモ',
      programmaticApi: 'プログラム制御 API',
      api: 'API'
    },
    collapse: {
      title: 'アコーディオン プレイグラウンド',
      subtitle: '設定とプレビュー',
      accordion: 'アコーディオン形式',
      bordered: '枠線あり',
      panelsPlaceholder: 'パネル',
      expandIcon: 'カスタム展開アイコン',
      active: '有効',
      openAll: 'すべて開く',
      closeAll: 'すべて閉じる',
      open23: 'パネル2と3を開く',
      panel: 'パネル',
      content: 'コンテンツ',
      titleHeader: 'タイトルヘッダー',
      subtitleHeader: 'サブタイトルヘッダー',
      standard: '標準',
      multipleOpen: '複数展開可能',
      accordionHeader: 'アコーディオンヘッダー',
      onlyOneOpen: '一つのみ展開',
      nested: '入れ子構造',
      nestedInside: '内部に入れ子',
      noBorder: '枠線なし',
      customIcon: 'カスタムアイコン',
      dynamic: '動的',
      tenPanels: '10個のパネル',
      actives: '有効なパネル',
      customStyle: 'カスタムスタイル',
      twoLayers: '2層構造',
      doubleNested: '2重入れ子'
    },
    cardsTab: {
      title: 'カードと統計',
      subtitle: '再利用可能な統計カードのバリエーションとタイプ'
    },
    cards: {
      headerGridSubtitle: 'ボディとヘッダーのすべての外観の組み合わせ',
      example: '例',
      content: 'コンテンツ',
      paletteCombos: 'カラーパレットの組み合わせ',
      paletteTitle: '外観 {appearance}',
      paletteSubtitle: '視覚的に強調されたより強力な外観',
      monthSales: '月間売上',
      examples: '例',
      softSubtitle: 'ソフトサブタイトル',
      headerVsBody: 'ヘッダー vs ボディ',
      headerVsBodySubtitle: 'ヘッダーとボディの比較'
    },
    charts: {
      headerTitle: 'チャート',
      headerSubtitle: '再利用可能なチャートのタイプとバリエーション',
      lineTitle: '折れ線グラフ',
      donutRightTitle: 'ドーナツグラフ（右側）',
      barTitle: '棒グラフ',
      mixedTitle: '混合グラフ（折れ線 + 棒）',
      areaTitle: '面グラフ',
      radialTitle: 'ラジアルチャート',
      heatmapTitle: 'トラフィックヒートマップ（曜日 × 時間）',
      radarTitle: 'レーダーチャート',
      histogramTitle: '年齢分布',
      scatterTitle: '散布図',
      bubbleTitle: 'バブルチャート',
      treemapTitle: '収益ツリーマップ',
      boxplotTitle: '手順別ボックスプロット',
      timelineTitle: '稼働状況タイムライン',
      gaugeTitle: '収益目標（月間）',
      waterfallTitle: '収益の貢献度 (ウォーターフォール)',
      candleTitle: '日次平均価格 (ローソク足)',
      annotations: {
        revenueGoal4000: '収益目標 4000',
        octoberCampaign: '10月キャンペーン',
        peakIncomeAlert: 'ピーク収益アラート',
        novemberCampaign: '11月キャンペーン',
        appointmentsGoal100: '予約目標 100',
        blackFriday: 'ブラックフライデー',
        maintenanceWindow: 'メンテナンス時間'
      },
      series: {
        consultations: 'カウンセリング',
        procedures: '施術',
        revenue: '収益',
        appointments: '予約',
        completed: '完了',
        planned: '計画',
        actual: '実績',
        deltaRevenue: 'Δ 収益',
        patients: '患者'
      },
      labels: {
        aesthetics: '美容',
        health: '健康',
        marketing: 'マーケティング',
        finance: '財務',
        operations: '運用',
        consulta: 'カウンセリング',
        procedimento: '施術',
        retorno: '再診',
        appointment: '予約',
        room1: '診察室 1',
        room2: '診察室 2',
        room3: '診察室 3'
      },
      waterfallCategories: {
        base: 'ベース',
        promotions: 'プロモーション',
        noShow: '無断キャンセル',
        upSell: 'アップセル',
        cancellations: 'キャンセル',
        campaigns: 'キャンペーン',
        adjustments: '調整'
      }
    },
    icons: {
      title: 'アイコン',
      subtitle: '再利用可能なシステムアイコンのバリエーション',
      search: 'アイコンを検索...',
      copied: 'コピーしました: {name}'
    },
    catalog: {
      tabs: {
        buttons: 'ボタン',
        modals: 'モーダル',
        form: 'フォーム',
        avatar: 'アバター',
        tabs: 'タブ',
        tagsBadges: 'タグとバッジ',
        notifications: '通知',
        collapse: 'アコーディオン',
        stats: '統計',
        charts: 'チャート',
        icons: 'アイコン',
        tags: 'タグ',
        cards: 'カード'
      },
      title: 'コンポーネントカタログ',
      subtitle: 'UIコンポーネントの概要'
    },
    dashboard: {
      appearanceSoft: '外観 ソフト',
      appearanceSolid: '外観 ソリッド',
      appearanceOutline: '外観 アウトライン',
      appearanceGhost: '外観 ゴースト'
    },
    tabs: {
      title: 'タイトル',
      subtitle: 'サブタイトル',
      centered: '中央揃え',
      animated: 'アニメーションあり',
      count: 'カウント',
      disableTab2: 'タブ2を無効化',
      tab: 'タブ',
      content: 'コンテンツ',
      presetDashboard: 'ダッシュボード プリセット',
      presetCardVertical: '垂直カード プリセット',
      presetMany: '多数タブ プリセット',
      presetCentered: '中央揃え プリセット'
    },
    tags: {
      title: 'タイトル',
      subtitle: 'サブタイトル',
      tagText: 'タグテキスト',
      closable: '閉じることができる',
      dot: 'ドット表示',
      count: 'カウント',
      overflowCount: 'オーバーフローカウント',
      previewTag: 'タグプレビュー',
      previewBadge: 'バッジプレビュー',
      badgeTarget: 'バッジ対象',
      status: 'ステータス',
      presetSuccess: '成功プリセット',
      presetWarningDot: '警告ドットプリセット',
      presetCounter: 'カウンタープリセット'
    }
  },
  transactions: {
    title: '取引',
    subtitle: '売上の支払方法と領収書の管理',
    searchPlaceholder: '支払方法やステータスで取引を検索...'
  },
  recentAppointmentsCount: '{count} 件の予約',
  charts: {
    waterfall: {
      contributions: '貢献度'
    },
    histogram: {
      distribution: '分布'
    },
    candlestick: {
      price: '価格'
    },
    timeline: {
      events: 'イベント'
    },
    common: {
      series: 'シリーズ {idx}'
    }
  },
  orders: {
    title: '注文/伝票',
    listTitle: '注文一覧',
    listSubtitle: 'フィルターとテーブルの基本構造。'
  },
  menu: {
    dashboard: 'ダッシュボード',
    dashboardV2: 'ダッシュボード V2',
    agenda: 'アジェンダ/予定',
    patients: '患者管理',
    components: 'コンポーネント',
    general: '一般',
    metrics: '運用メトリクス',
    finance: '財務',
    reports: 'レポート',
    patientExperience: '患者エクスペリエンス',
    orders: '注文/伝票',
    docs: 'ドキュメント',
    settings: '設定',
    settingsGeneral: '一般',
    settingsPackages: 'パッケージ',
    settingsProcedures: '手順/施術',
    servicePackages: 'サービスパッケージ',
    settingsServices: 'サービス',
    settingsUsers: 'ユーザー',
    settingsApi: 'APIリファレンス',
    apiDocs: 'APIドキュメント',
    themeBuilder: 'テーマコンストラクター',
    sales: '販売',
    transactions: '取引',
    roles: '権限/ロール'
  },
  profile: {
    session: {
      statusLabel: 'ステータス: {status}',
      business: '企業/ビジネス',
      neverSynced: '同期されたことがありません',
      title: 'セッションデータ',
      subtitleEmpty: 'テナントが選択されていません',
      refresh: 'コンテキストの更新',
      forceRefresh: '強制同期',
      unit: 'ユニット/拠点',
      permissions: '権限',
      lastSync: '最終同期: {date}',
      unknownBusiness: '名称未設定の企業'
    },
    tooltips: {
      refreshButton: {
        title: 'コンテキストの更新',
        description: 'ページを確認する前に現在のテナントデータを同期します。'
      },
      overviewRole: {
        title: 'アクセスレベル',
        description: 'ユーザーに関連付けられたプロファイルと権限を表示します。'
      },
      overviewStatus: {
        title: '購読ステータス',
        description: 'シートがアクティブ、保留中、または停止中かを示します。'
      },
      overviewLastAccess: {
        title: '最終アクセス',
        description: '最近のアクセス日時（現地時間）を表示します。'
      },
      overviewMemberSince: {
        title: 'メンバー登録日',
        description: 'ユーザーがアカウントに参加した日時。'
      },
      overviewCurrentPlan: {
        title: '現在のプラン',
        description: 'ビジネスに関連付けられたプランまたは試用期間を表示します。'
      },
      overviewBusiness: {
        title: 'デフォルト企業',
        description: '現在のセッションにリンクされているテナント。'
      },
      sessionBusiness: {
        title: '企業コンテキスト',
        description: 'このセッションのためにビジネスからロードされたデータ。'
      },
      sessionUnit: {
        title: 'ユニット/ブランチ',
        description: '運用コンテキストを定義する場所またはユニット。'
      },
      sessionPermissions: {
        title: '権限スコープ',
        description: 'このセッションのアクションに適用されるプロファイルとステータス。'
      },
      forceRefresh: {
        title: '強制同期',
        description: 'コンテキストと権限を即座に更新します。'
      },
      changePassword: {
        title: 'パスワード変更',
        description: 'セキュリティ設定に移動してパスワードを更新します。'
      },
      revokeSessions: {
        title: 'セッションを終了',
        description: '他のアクティブなセッションや認証された統合を解除します。'
      },
      localeSelect: {
        title: 'インターフェース言語',
        description: 'メニュー、ボタン、通知の表示言語を選択します。'
      },
      notifications: {
        security: {
          title: 'セキュリティアラート',
          description: 'ログイン、MFA、パスワードリセットに関する通知を受け取ります。'
        },
        product: {
          title: '製品ニュース',
          description: '新機能のリリースや重要なアップデートに関する情報を入手します。'
        },
        reminders: {
          title: '運用リマインダー',
          description: 'スケジュール、患者、日常業務に関するリマインダーを有効にします。'
        },
        marketing: {
          title: 'マーケティングのヒント',
          description: 'キャンペーン、集客、収益向上のための提案。'
        }
      }
    },
    title: 'プロフィール',
    overview: {
      currentBusiness: '企業',
      roleFallback: 'スタッフ',
      title: 'アカウント概要',
      lastAccess: '最終アクセス',
      memberSince: 'メンバー登録日',
      currentPlan: '現在のプラン',
      trialPlan: '試用期間'
    },
    preferences: {
      appearance: {
        options: {
          light: 'ライト',
          system: 'システム設定に従う',
          dark: 'ダーク'
        }
      },
      title: '個人設定',
      subtitle: '言語、密度、テーマ',
      appearanceLabel: '表示モード',
      densityLabel: 'レイアウト密度',
      density: {
        compact: 'コンパクト (リストやテーブルを詰めて表示)',
        cozy: '標準 (標準的な間隔)'
      },
      toggleDensity: '密度の切り替え',
      localeLabel: 'インターフェース言語',
      localeHint: '製品全体に適用されます'
    },
    integrations: {
      copyToken: 'トークンをコピー',
      title: '統合とトークン',
      subtitle: '個人用トークンとキーの管理',
      graphqlDesc: 'GraphQL Playgroundで使用する個人用トークン。',
      webhookDesc: 'Webhookの検証に使用される署名。',
      emptyState: '自動化や外部BIと統合するためのトークンを生成します。'
    },
    subtitle: 'アカウント設定とセキュリティの調整',
    labels: {
      notAvailable: '利用不可'
    },
    security: {
      title: 'セキュリティとアクセス',
      lastPasswordChange: '最終パスワード変更日',
      activeSessions: 'アクティブなセッション',
      activeSessionsDescription: 'ウェブセッションおよび統合機能',
      changePassword: 'パスワード変更',
      revokeSessions: 'セッション解除'
    },
    notifications: {
      title: '通知設定',
      subtitle: 'メールおよびプッシュ通知の管理',
      items: {
        security: 'セキュリティアラート',
        securityDesc: 'ログイン試行、パスワード変更、MFAの設定。',
        product: '製品ニュース',
        productDesc: 'ロードマップとバージョンの更新。',
        reminders: '運用リマインダー',
        remindersDesc: 'スケジュールや患者に関する日次のリマインダー。',
        marketing: 'マーケティングのヒント',
        marketingDesc: '成長と収益向上のためのプレイブック。'
      }
    }
  },
  dashboard: {
    mobile: {
      normal: '標準',
      compact: 'コンパクト'
    },
    title: 'ダッシュボード',
    tabs: {
      tab: 'タブ',
      presetDashboard: 'ダッシュボード',
      title: 'タブ プレイグラウンド',
      subtitle: 'タブの設定',
      centered: '中央揃え',
      animated: 'アニメーション',
      count: '数量',
      disableTab2: 'タブ2を無効化',
      content: 'コンテンツ',
      presetCardVertical: '垂直カード',
      presetMany: '多数タブ',
      presetCentered: '中央線配置'
    },
    tags: {
      status: 'ステータス',
      title: 'タグ＆バッジ プレイグラウンド',
      subtitle: 'カスタマイズ',
      tagText: 'タグテキスト',
      closable: '閉じることができる',
      dot: 'ドット',
      count: 'カウント',
      overflowCount: 'オーバーフロー',
      previewTag: 'タグプレビュー',
      previewBadge: 'バッジプレビュー',
      badgeTarget: 'バッジ対象',
      presetSuccess: '成功',
      presetWarningDot: '警告ドット',
      presetCounter: 'カウンター 120/99'
    },
    cards: {
      averageTicket: '平均単価',
      confirmed: '確定済み',
      pending: '保留中',
      cancelled: 'キャンセル済み',
      rescheduled: '再スケジュール',
      monthlyRevenue: '月間収益',
      appointments: '診察数',
      nps: 'NPS',
      noShow: '無断キャンセル',
      conversionRate: '成約率',
      newPatients: '新規患者数'
    },
    subtitle: '美容クリニックの概要',
    lineTitle: '収益 vs 予約数',
    lineSubtitle: '月次収益と手順実施数の推移',
    donutTitle: '最も実施された手順 (回数)',
    donutSubtitle: '手順タイプ別の分布',
    upTo: '最大',
    forecast: '予測',
    points: 'ポイント',
    barTitle: '月間要約',
    barSubtitle: '月別の指標'
  },
  dashboardV2: {
    balance: '残高',
    perPatient: '一人当たり',
    viewType: '表示形式',
    lineTitle: '収益と予約の推移',
    lineSubtitle: '過去6ヶ月の詳細',
    nextBirthdays: '近日の誕生日',
    nextBirthdaysSubtitle: '近日誕生日のリスト',
    emptyTitle: '何もありません！',
    emptyDesc: 'この期間の誕生日はありません',
    financeBalance: '財務バランス',
    financeBalanceSubtitle: '年間の収支概要',
    currentBalance: '現在の残高',
    income: '収入',
    expenses: '支出',
    cashflowTitle: 'キャッシュフロー',
    cashflowSubtitle: '年間のフロー概要',
    donutTitle: '最も行われた施術',
    donutSubtitle: '種類別の詳細分析',
    lastAppointments: '直近の予約',
    lastAppointmentsSubtitle: '予約の状況と金額',
    unknown: '不明',
    viewFull: '全体を表示',
    viewCompact: 'コンパクトに表示'
  },
  experience: {
    actions: {
      feedback: 'フィードバック',
      npsSurvey: 'NPS調査'
    },
    item: {
      patient: '患者'
    },
    title: '患者エクスペリエンス',
    subtitle: '満足度と患者関係の指標',
    cards: {
      npsScore: 'NPS スコア',
      returnRate: 'リピート率',
      averageRating: '平均評価',
      recommendations: '紹介数',
      newPatients: '新規患者',
      responseTime: '応答時間',
      complaints: '不満点',
      loyalty: 'ロイヤリティ'
    },
    deltaSuffix: 'ポイント',
    metricsUnavailable: '指標利用不可',
    lineTitle: 'NPSの推移',
    lineSubtitle: '月次NPS満足度スコア',
    donutTitle: '患者の来院経路',
    donutSubtitle: 'どのように当院を見つけたか',
    categorySatisfaction: {
      title: 'カテゴリ別満足度',
      subtitle: 'カテゴリ別の満足度分布',
      emptyText: 'データ待機中：フィードバックの分類が必要です',
      linkNote: 'カテゴリ別の満足度データはまだ構造化されていません。詳細は {path} を参照。'
    },
    recentFeedbacks: {
      title: '最近のフィードバック',
      subtitle: '最新の満足度調査'
    },
    seeAll: 'すべて見る',
    badge: {
      procedure: '手順'
    },
    feedback: {
      sampleExcellentResults: '素晴らしい体験でした。目に見える結果が出ました。'
    }
  },
  navigation: {
    required: '必須フィールド',
    required_fields: '必須フィールドを入力してください',
    invalid: '無効な値',
    requiredField: '{field} は必須です',
    invalidType: '無効なタイプ',
    invalidString: '無効な文字列',
    invalidNumber: '無効な数値',
    email: '無効なメール形式',
    url: '無効なURL形式',
    minChars: '最低 {count} 文字以上',
    maxChars: '最大 {count} 文字以下',
    minItems: '少なくとも {count} 個のアイテムを選択してください',
    maxItems: '最大 {count} 個までのアイテムを選択してください',
    tooSmall: '値が小さすぎます',
    tooBig: '値が大きすぎます'
  },
  weekdaysShort: ["日", "月", "火", "水", "木", "金", "土"],
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: '検索結果'
      }
    }
  },
  validation: {
    minChars: '最低 {count} 文字以上',
    maxChars: '最大 {count} 文字以下',
    required: '必須フィールド',
    required_fields: '必須フィールドを入力してください',
    invalid: '無効な値',
    requiredField: '{field} は必須です',
    invalidType: '無効なタイプ',
    invalidString: '無効な文字列',
    invalidNumber: '無効な数値',
    email: '無効なメール形式',
    url: '無効なURL形式',
    minItems: '少なくとも {count} 個のアイテムを選択してください',
    maxItems: '最大 {count} 個までのアイテムを選択してください',
    tooSmall: '値が小さすぎます',
    tooBig: '値が大きすぎます'
  },
  pagination: {
    page: 'ページ',
    of: '/',
    prev: '前へ',
    itemsPerPage: '1ページあたりの表示数',
    next: '次へ'
  },
  filters: {
    title: 'フィルター',
    searchPlaceholder: '検索...',
    period: '期間',
    aesthetic: '美容',
    dermatology: '皮膚科',
    clearAll: 'すべてのフィルターをクリア',
    clear: 'クリア',
    noneActive: 'アクティブなフィルターはありません',
    selectCategoryHint: 'カテゴリを選択して開始してください',
    summary: '概要',
    select: '選択'
  },
  avatar: {
    profile: 'プロフィール',
    settings: '設定',
    logout: 'ログアウト'
  },
  themeBuilder: {
    tabs: {
      full: 'すべてのテーマ',
      filtered: 'パレットと外観別'
    },
    themeLabel: 'テーマ',
    copyJson: 'JSONをコピー',
    allPalettes: 'すべて',
    applyAdjustments: '調整を適用',
    appearances: {
      light: 'ライト',
      highContrast: 'ハイコントラスト',
      solid: 'ソリッド',
      outline: 'アウトライン',
      soft: 'ソフト',
      ghost: 'ゴースト',
      dark: 'ダーク',
      christmas: 'クリスマス',
      newYear: '新年'
    },
    colorFields: {
      text: 'テキスト:',
      shadow: '影:',
      title: 'タイトル:',
      subtitle: 'サブタイトル:',
      background: '背景:',
      border: '枠線:',
      icon: 'メインアイコン:',
      emphasis: '強調色:'
    },
    title: 'テーマコンストラクター',
    paletteLabel: 'カラーパレット:',
    appearanceLabel: '外観',
    bg1: '背景 1',
    bg2: '背景 2',
    bg3: '背景 3',
    copied: 'コピーしました！',
    globalAppearance: '全体の表示',
    componentExamples: {
      subtitle: 'テーマコンポーネントの表示テスト',
      cardTitle: 'カードタイトル',
      cardSubtitle: 'カードサブタイトル',
      cardContent: 'カードコンテンツ',
      cardOtherContent: 'その他のカードコンテンツ'
    },
    main: {
      name: 'テーマ名:',
      description: 'テーマの説明',
      status: 'テーマステータス:',
      active: '有効',
      inactive: '無効',
      primary: 'メインカラー:',
      secondary: 'サブカラー:',
      bright: 'アクセントカラー:',
      background: '背景色:',
      reset: 'リセット'
    }
  },
  stat: {
    vsPrevMonth: '前月比',
    noChange: '変化なし',
    improved: '前期より改善',
    worsened: '前期より悪化'
  },
  time: {
    selectTime: '時間を選択',
    rangeLabel: '時間範囲'
  },
  date: {
    selectLabel: '日付を選択'
  },
  report: {
    label: 'レポート'
  },
  business_units: {
    title: 'ユニット'
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: '前後の推奨事項なし',
              sem_recomendacoes_pre_sessao: 'セッション前の推奨事項なし',
              sem_recomendacoes_pos_sessao: 'セッション後の推奨事項なし'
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
              sem_recomendacoes_pre_pos: '販売前後の推奨事項なし',
              sem_recomendacoes_pre_venda: '販売前の推奨事項なし',
              sem_recomendacoes_pos_venda: '販売後の推奨事項なし'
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
  },
  appointments: {
    createTitle: '予約作成',
    createSubtitle: '詳細を入力して予約を登録します。',
    fields: {
      startTime: '開始時間',
      endTime: '終了時間',
      userPatientId: '患者ID',
      userId: 'ユーザーID',
      serviceId: 'サービスID',
      notesPublic: '公開ノート',
      notesPrivate: '非公開ノート'
    },
    created: '作成されました',
    saveFailed: '保存に失敗しました',
    editTitle: '予約編集',
    editSubtitle: '予約の内容を更新します。',
    updated: '更新されました',
    title: 'タイトル',
    subtitle: 'サブタイトル',
    searchPlaceholder: '予約を検索...'
  },
  api_keys: {
    newApiKey: '新しいAPIキー',
    editApiKey: 'APIキーを編集',
    editingApiKey: 'APIキーを編集しています',
    creatingNewApiKey: 'APIキーを作成しています',
    secretCreated: 'シークレットが作成されました',
    secretCreatedDescription: 'このシークレットは一度しか表示されません。安全な場所にコピーしてください。',
    copySecret: 'シークレットをコピー',
    secretWarning: 'シークレットの警告',
    form: {
      name: '名称',
      namePlaceholder: 'キーの名称を入力...',
      expiresAt: '有効期限',
      expiresAtHelp: 'キーが失効する日時。'
    },
    fullApiKey: 'フルAPIキー',
    scopes: 'スコープ',
    emptyState: {
      actionButton: 'キーを生成',
      title: 'APIキーがありません',
      description: '外部統合のために最初のAPIキーを作成してください。'
    },
    revoked: '取り消されました'
  },
  Sales: {
    Edit: {
      text: {
        itens_da_venda: '販売アイテム'
      }
    }
  },
  ThemeBuilder: {
    Components: {
      BackgroundPicker: {
        text: {
          cria_uma_copia_exata: '正確なコピーを作成します',
          camada_e_a_insere: 'レイヤーを挿入します',
          copia_as_configuracoes_desta: 'この設定をコピーします',
          para_a_area_de: 'クリップボードへ',
          aplica_o_estilo_copiado: 'コピーしたスタイルを適用します',
          camada_substituindo_configuracoes: '設定を上書きして適用',
          mover_para_cima: '上へ移動',
          move_esta_camada_para: 'このレイヤーを上に移動します',
          superior_alterando_a_renderizacao: 'レンダリング順序を変更',
          mover_para_baixo: '下へ移動',
          inferior_alterando_a_renderizacao: 'レンダリング順序を変更',
          alterna_a_exibicao_desta: 'この表示を切り替えます',
          no_resultado_final: '最終結果に反映',
          remove_permanentemente_esta: 'このレイヤーを永久に削除します',
          camada_da_composicao: '構成からのレイヤー削除',
          nenhuma_camada_adicionada: 'レイヤーが追加されていません',
          clique_para_enviar: 'クリックしてアップロード',
          selecione_uma_camada_para: 'アクションを実行するレイヤーを選択',
          use_o_menu_lateral: 'サイドメニューを使用してください',
          voce_tem_certeza_que: '本当によろしいですか？',
          esta_acao_nao_pode: 'この操作は取り消せません',
          voce_esta_prestes_a: '実行しようとしています：'
        },
        heading: {
          resumo_das_camadas: 'レイヤーの概要'
        },
        label: {
          arquivo_de_imagem: '画像ファイル',
          seletor_de_cor: 'カラーセレクター',
          editor_de_gradiente: 'グラデーションエディタ'
        }
      },
      CardsTab: {
        CardColor: {
          text: {
            conteudo_do_card: 'カードコンテンツ'
          }
        }
      },
      Components2: {
        ComponentExamples: {
          text: {
            configuracao_padrao_do_componente: 'コンポーネントの標準設定'
          }
        }
      },
      GradientPicker: {
        text: {
          transparencia_do_ponto: 'ポイントの透明度',
          preview_do_gradiente: 'グラデーションプレビュー'
        }
      }
    }
  },
  passwords: {
    token: 'トークン'
  },
  userProfessionals: {
    specialization: '専門分野',
    licenseNumber: '登録番号',
    bio: 'プロフィール/略歴'
  }
};

export default jaJP;
