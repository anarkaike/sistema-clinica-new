import { MessageSchema } from '../index';

const zhCN: MessageSchema = {
  entities: {
    business: {
      name: {
        label: '公司名称',
        placeholder: 'Clinica Care 有限公司'
      }
    },
    marketVertical: {
      label: '市场',
      placeholder: '选择市场'
    },
    user: {
      name: {
        label: '姓名',
        placeholder: '张伟'
      },
      email: {
        label: '电子邮箱',
        placeholder: '电子邮箱',
      },
      password: {
        label: '密码',
        placeholder: '••••••',
      },
      passwordConfirmation: {
        label: '确认密码',
        placeholder: '••••••',
      },
      role: {
        label: '角色',
        placeholder: '选择角色'
      }
    }
  },
  period: {
    today: '今天',
    yesterday: '昨天',
    beforeYesterday: '前天',
    dayBeforeYesterday: '前天',
    oneDay: '1天',
    last3Days: '最近3天',
    threeDays: '3天',
    last5Days: '最近5天',
    fiveDays: '5天',
    last7Days: '最近7天',
    sevenDays: '7天',
    thisWeek: '本周',
    lastWeek: '上周',
    twoWeeksAgo: '两周前',
    monSun: '周一至周日',
    last15Days: '最近15天',
    fifteenDays: '15天',
    last30Days: '最近30天',
    thirtyDays: '30天',
    last60Days: '最近60天',
    sixtyDays: '60天',
    last90Days: '最近90天',
    ninetyDays: '90天',
    thisMonth: '本月',
    lastMonth: '上月',
    twoMonthsAgo: '两个月前',
    firstLast: '1日至月底',
    thisYear: '今年',
    janDec: '1月至12月',
    select: '选择期间',
    startDate: '开始日期',
    endDate: '结束日期'
  },
  app: {
    title: '应用程序名称',
    welcome: '欢迎',
  },
  time: {
    selectTime: '选择时间',
    rangeLabel: '时间范围'
  },
  date: {
    selectLabel: '选择日期'
  },
  common: {
    lastSync: '最后同步',
    density: {
      title: '布局密度',
      compact: {
        title: '紧凑',
        description: '在更小空间呈现更多信息'
      },
      normal: {
        title: '标准',
        description: '内容与留白保持平衡'
      },
      spacious: {
        title: '宽松',
        description: '元素之间留出更多空间'
      },
      auto: {
        title: '自动',
        description: '使用个人资料偏好'
      }
    }
  },
  filters: { title: '筛选器', clearAll: '清除所有', clear: '清除', searchPlaceholder: '搜索...', noneActive: '无活动筛选', selectCategoryHint: '选择一个分类开始', summary: '概览', period: '周期', dermatology: '皮肤科', aesthetic: '医美', select: '选择' },
  profile: {
    title: '个人资料',
    subtitle: '自定义偏好与安全设置',
    labels: { notAvailable: '暂无' },
    overview: {
      title: '账号总览',
      lastAccess: '最近访问',
      memberSince: '加入时间',
      currentPlan: '当前套餐',
      currentBusiness: '诊所',
      roleFallback: '成员',
      trialPlan: '试用期'
    },
    session: {
      title: '会话信息',
      subtitleEmpty: '尚未选择租户',
      refresh: '刷新上下文',
      forceRefresh: '强制同步',
      business: '机构',
      unit: '分部',
      permissions: '权限',
      statusLabel: '状态：{status}',
      lastSync: '上次同步：{date}',
      neverSynced: '尚未同步',
      unknownBusiness: '未命名机构'
    },
    security: {
      title: '安全与访问',
      lastPasswordChange: '最近一次修改密码',
      activeSessions: '活动会话',
      activeSessionsDescription: 'Web 与集成的登录会话',
      changePassword: '修改密码',
      revokeSessions: '注销其他会话'
    },
    preferences: {
      title: '个性化设置',
      subtitle: '语言、密度与主题',
      appearanceLabel: '外观模式',
      appearance: {
        options: {
          system: '跟随系统',
          light: '浅色',
          dark: '深色'
        }
      },
      densityLabel: '布局密度',
      density: {
        compact: '紧凑（表格更密集）',
        cozy: '舒适（标准间距）'
      },
      toggleDensity: '切换密度',
      localeLabel: '界面语言',
      localeHint: '应用于整个平台'
    },
    notifications: {
      title: '通知',
      subtitle: '控制邮件/推送提醒',
      items: {
        security: '安全提醒',
        securityDesc: '登录、密码与多因子验证的变更提醒。',
        product: '产品动态',
        productDesc: 'Roadmap 与版本更新、抢先体验等。',
        reminders: '运营提醒',
        remindersDesc: '每日行程与客户提醒。',
        marketing: '营销建议',
        marketingDesc: '增长与营收策略手册。'
      }
    },
    integrations: {
      title: '集成与 Token',
      subtitle: '管理个人 Token 与秘钥',
      graphqlDesc: '用于 GraphQL Playground 的个人 Token。',
      webhookDesc: '验证入站 Webhook 的签名。',
      copyToken: '复制 Token',
      emptyState: '可生成 Token 以接入自动化或外部 BI。'
    }
  },
  avatar: { profile: '个人资料', settings: '设置', logout: '退出登录' },
  menu: {
    dashboard: '仪表盘',
    general: '通用',
    dashboardV2: '仪表盘 V2',
    metrics: '运营指标',
    finance: '财务',
    reports: '报告',
    patientExperience: '患者体验',
    agenda: '日程',
    orders: '订单',
    patients: '患者',
    docs: '文档',
    settings: '设置',
    settingsGeneral: '通用',
    settingsPackages: '套餐',
    settingsProcedures: '程序',
    servicePackages: '服务套餐',
    settingsServices: '服务',
    settingsUsers: '用户',
    settingsApi: 'API参考',
    components: '组件',
    apiDocs: 'API文档',
    themeBuilder: '主题构建器',
    sales: '销售',
    transactions: '交易',
    roles: '角色'
  },
  appearance: { light: '浅色', dark: '深色' },
  auth: {
    login: '登录',
    register: '注册',
    username: '用户名',
    password: '密码',
    registerBusiness: '注册企业',
    backToLogin: '返回登录',
    unitEmail: '单位邮箱',
    yourName: '您的姓名',
    seuEmail: '您的邮箱',
    passwordConfirm: '确认密码',
    sendResetLink: '重設密碼',
    forgotPassword: '我忘了密碼。'
  },
  common: {
    actions: '操作',
    name: '名称',
    image: '图像',
    color: '颜色',
    icon: '图标',
    description: '描述',
    active: '启用',
    inactive: '停用',
    total_records: '总计：{count} 条',
    loading_data: '正在加载数据...',
    no_records: '暂无记录',
    click_create_to_start: '点击创建开始',
    searchPlaceholder: '搜索预约和时间...',
    user: '用户',
    cancel: '取消',
    save: '保存',
    sync: '同步',
    update: '更新',
    generateReport: '生成报告',
    lastSync: '最后同步',
    today: '今天',
    create: '创建',
    edit: '编辑',
    delete: '删除',
    submit: '提交',
    all: '全部',
    confirmQuestion: '确定要执行此操作吗？',
    confirmDelete: '确定要删除此项吗？',
    confirmDeletePermanent: '您确定要删除吗？此操作无法撤销。',
    show: '显示',
    clear: '清除',
    apply: '应用',
    add: '添加',
    close: '关闭',
    view: '查看',
    analyze: '分析',
    remove: '移除',
    currency: '¥',
    loading: '加载中...',
    unavailable: '不可用',
    alpha: '阿尔法',
    beta: '贝塔',
    gamma: '伽马',
    delta: '德尔塔',
    monthsShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    weekdaysShort: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
    statusLabels: {
      confirmed: '已确认',
      noShow: '未到诊',
      pending: '待处理',
      cancelled: '已取消',
      rescheduled: '改期'
    },
    finance: {
      income: '收入',
      expenses: '支出',
      balance: '余额'
    },
    procedures: {
      botox: '肉毒',
      preenchimento: '填充',
      lipo: '吸脂',
      limpeza: '清洁',
      drenagemLinfatica: '淋巴引流',
      massagemRelaxante: '放松按摩',
      limpezaPele: '皮肤清洁',
      modeladora360: '360塑形',
      drenagemRedutoraTermoterapia: '热疗减脂引流',
      consultaPreventiva: '预防咨询',
      consultaPreventivaPele: '皮肤预防咨询'
    },
    footerStats: {
      appointmentTotal: '{count} 次预约',
      confirmedTotal: '{count} 次已确认',
      noShowTotal: '{count} 次未到诊',
      canceledTotal: '{count} 次已取消'
    }
  },
  report: { label: '报告' },
  navigation: {
    required: '必填项',
    required_fields: '请填写必填字段',
    invalid: '无效的值',
    requiredField: '{field} 为必填项',
    invalidType: '无效的类型',
    invalidString: '无效的字符串',
    invalidNumber: '无效的数字',
    email: '无效的电子邮件地址',
    url: '无效的URL',
    minChars: '至少需要{count}个字符',
    maxChars: '最多{count}个字符',
    minItems: '至少选择{count}个项目',
    maxItems: '最多选择{count}个项目',
    tooSmall: '值太小',
    tooBig: '值过大'
  },
  menu: {
    dashboard: '仪表盘',
    general: '常规',
    dashboardV2: '仪表盘 V2',
    metrics: '运营指标',
    finance: '财务',
    reports: '报告',
    patientExperience: '患者体验',
    agenda: '日程',
    orders: '订单',
    patients: '患者',
    settings: '设置',
    settingsGeneral: '常规设置',
    settingsPackages: '套餐',
    settingsProcedures: '程序',
    servicePackages: '服务包',
    settingsServices: '服务',
    settingsUsers: '用户',
    settingsApi: 'API参考',
    components: '组件',
    apiDocs: 'API文档',
    themeBuilder: '主题构建器',
    sales: '销售',
    transactions: '交易',
    roles: '角色'
  },
  profile: {
    title: '档案',
    subtitle: '调整账号偏好与安全设置',
    labels: { notAvailable: '不可用' },
    overview: {
      title: '账号概览',
      lastAccess: '最近访问',
      memberSince: '加入日期',
      currentPlan: '当前方案',
      currentBusiness: '所属机构',
      roleFallback: '成员',
      trialPlan: '试用期'
    },
    session: {
      title: '会话信息',
      subtitleEmpty: '未关联任何机构',
      refresh: '刷新会话',
      forceRefresh: '立即同步',
      business: '机构',
      unit: '单位',
      permissions: '权限',
      statusLabel: '状态：{status}',
      lastSync: '上次同步：{date}',
      unknownBusiness: '未知机构',
      neverSynced: '从未同步'
    },
    security: {
      title: '安全与访问',
      lastPasswordChange: '最近修改密码',
      activeSessions: '活跃会话',
      activeSessionsDescription: '网页与集成中的活跃会话',
      changePassword: '修改密码',
      revokeSessions: '撤销会话'
    },
    preferences: {
      title: '个人偏好',
      subtitle: '语言、密度与主题',
      appearanceLabel: '外观模式',
      appearance: {
        options: {
          system: '跟随系统',
          light: '浅色',
          dark: '深色'
        }
      },
      densityLabel: '布局密度',
      density: {
        compact: '紧凑（列表与表格更紧凑）',
        cozy: '舒适（默认间距）'
      },
      toggleDensity: '切换密度',
      localeLabel: '界面语言',
      localeHint: '适用于整个产品'
    },
    notifications: {
      title: '通知',
      subtitle: '管理邮件与推送提醒',
      items: {
        security: '安全提醒',
        securityDesc: '登录尝试、密码与 MFA 变更。',
        product: '产品动态',
        productDesc: '版本发布与路线图更新。',
        reminders: '运营提醒',
        remindersDesc: '关于日程与患者的日常提醒。',
        marketing: '营销建议',
        marketingDesc: '增长与营收相关的操作手册。'
      }
    },
    integrations: {
      title: '集成与令牌',
      subtitle: '管理个人令牌与密钥',
      graphqlDesc: 'GraphQL Playground 的个人访问令牌。',
      webhookDesc: '用于验证 Webhook 的签名。',
      copyToken: '复制令牌',
      emptyState: '生成令牌以集成自动化或外部 BI。'
    },
    tooltips: {
      refreshButton: {
        title: '刷新上下文',
        description: '在检查页面前同步当前机构数据。'
      },
      overviewRole: {
        title: '访问级别',
        description: '显示用户角色与授予的权限。'
      },
      overviewStatus: {
        title: '订阅状态',
        description: '指示当前席位是启用、待定还是停用。'
      },
      overviewLastAccess: {
        title: '最近登录',
        description: '本地时间的最近访问记录。'
      },
      overviewMemberSince: {
        title: '加入时间',
        description: '用户加入此账户的日期。'
      },
      overviewCurrentPlan: {
        title: '当前方案',
        description: '展示机构所绑定的订阅或试用。'
      },
      overviewBusiness: {
        title: '默认机构',
        description: '当前会话关联的租户。'
      },
      sessionBusiness: {
        title: '机构上下文',
        description: '本次会话加载的机构数据。'
      },
      sessionUnit: {
        title: '单位/网点',
        description: '决定运营上下文的地理或组织位置。'
      },
      sessionPermissions: {
        title: '权限范围',
        description: '适用于本次会话操作的角色与状态。'
      },
      forceRefresh: {
        title: '立即同步',
        description: '立刻刷新上下文与权限。'
      },
      changePassword: {
        title: '修改密码',
        description: '打开安全设置更新登录密码。'
      },
      revokeSessions: {
        title: '撤销会话',
        description: '关闭其他活跃会话与已授权的集成。'
      },
      localeSelect: {
        title: '界面语言',
        description: '选择菜单、按钮与通知显示的语言。'
      },
      notifications: {
        security: {
          title: '安全提醒',
          description: '收到有关登录、MFA 和密码变更的通知。'
        },
        product: {
          title: '产品动态',
          description: '了解版本发布与路线图更新。'
        },
        reminders: {
          title: '运营提醒',
          description: '启用关于日程、患者和日常任务的提醒。'
        },
        marketing: {
          title: '营销建议',
          description: '获取活动、获客和营收增长的灵感。'
        }
      }
    }
  },
  patients: {
    title: '患者',
    subtitle: '管理患者登记与历史',
    createTitle: '+ 新患者',
    tabs: { list: '患者列表', recentProcedures: '近期项目' },
    metrics: { totalPatients: '患者总数', activePatients: '活跃患者', totalSpend: '总支出', averageSpend: '平均支出' },
    searchPlaceholder: '按姓名、邮箱、电话搜索患者...',
    filters: { origin: '来源' }
  },
  users: {
    title: '用户',
    subtitle: '管理账户与角色',
    titlePage: '用户管理',
    subtitlePage: '管理用户账户和角色',
    newUser: '新用户',
    searchPlaceholder: '按姓名、邮箱、电话搜索用户...',
    filters: {
      status: '状态',
      profile: '档案',
      searchProfiles: '搜索档案',
      admin: '管理员',
      operator: '操作员',
      reception: '前台',
      createdAt: '创建时间',
      createdPeriod: '创建区间',
      accessTime: '访问时间',
      accessTimeRange: '访问区间'
    },
    createTitle: '创建用户',
    createSubtitle: '创建新用户',
    editTitle: '编辑用户',
    editSubtitle: '更新用户数据',
    editUser: '编辑用户',
    editingUser: '正在编辑用户',
    fields: { name: '姓名', email: '邮箱', phone: '电话', role: '角色' },
    placeholders: { name: '张伟', role: 'admin' },
    selectUser: '选择用户',
    created: '用户创建成功',
    updated: '用户更新成功',
    saveFailed: '保存失败'
  },
  services: {
    title: '服务',
    subtitle: '管理服务与项目',
    newService: '+ 新服务',
    searchPlaceholder: '搜索服务...',
    createTitle: '创建服务',
    createSubtitle: '创建新服务',
    editTitle: '编辑服务',
    editSubtitle: '更新服务',
    status: '状态',
    fields: { name: '名称', description: '描述', duration: '时长', price: '价格', pricePromotional: '促销价', active: '启用', packageOnly: '仅套餐内', status: '状态', category: '类别', image: '图片', minSessions: '最少会话数', maxSessions: '预计会话数', preSessionRecommendations: '会话前建议', postSessionRecommendations: '会话后建议', professionals: '哪些专业人员提供此服务？' },
    registeredNewProcedure: '已注册新程序 "<b>{name}</b>"',
    newProcedure: '新程序',
    tooltips: {
      procedureValue: '程序价值',
      procedureDuration: '程序时长',
      recommendedSessions: '治疗推荐/预计会话数量',
      additionalForPackages: '治疗套餐的附加程序'
    },
    sessions: {
      upTo: '最多约{count}次会话',
      atLeast: '至少{count}次会话',
      range: '{min}到{max}次会话',
      multiple: '{count}次会话',
      single: '{count}次会话'
    },
    placeholders: { name: '淋巴引流' },
    categoryPlaceholder: '类别',
    selectService: '选择服务',
    created: '服务创建成功',
    updated: '服务更新成功',
    saveFailed: '保存失败',
    filters: {
      status: '状态',
      profile: '配置文件',
      searchProfiles: '搜索配置文件',
      admin: '管理员',
      operator: '操作员',
      reception: '接待',
      createdAt: '创建时间',
      createdPeriod: '创建期间',
      accessTime: '访问时间',
      accessTimeRange: '访问时间范围'
    },
    emptyState: {
      title: '未注册任何程序',
      description: '通过注册第一个程序开始组织您的服务。在一个地方管理价格、持续时间、会话等。',
      actionButton: '注册第一个程序'
    }
  },
  servicePackages: {
    title: '服务包',
    subtitle: '管理服务包和程序',
    titlePage: '服务包管理',
    subtitlePage: '管理服务包和程序',
    stats: {
      totalPackages: '总包数',
      topPackages: '热门包',
      topScheduled: '预约最多',
      topForgotten: '最少关注',
      deltaSuffix: '非活跃用户'
    },
    newPackage: '新包',
    searchPlaceholder: '按名称或描述搜索包...',
    createTitle: '创建包',
    createSubtitle: '创建新的服务包',
    creatingNewPackage: '正在创建新的服务包',
    creatingNewService: '正在创建新程序',
    editTitle: '编辑包',
    editSubtitle: '更新服务包',
    editPackage: '编辑包',
    editingPackage: '正在编辑服务包',
    status: '状态',
    itemsLabel: '项目',
    addService: '添加',
    addNewService: '注册新程序',
    noDescription: '未提供描述。',
    fields: {
      name: '名称',
      description: '描述',
      totalPrice: '总价',
      discount: '折扣',
      status: '状态',
      service: '程序'
    },
    items: {
      title: '包项目',
      empty: '未向包添加任何项目',
      addPrompt: '向包添加程序:',
      addButton: '添加项目',
      itemTotal: '项目总计',
      item: '项目',
      items: '项目',
      unknownService: '未知程序',
      fields: {
        service: '程序',
        price: '价格',
        sessions: '包含的会话',
        subtotal: '小计'
      }
    },
    registeredNewPackage: '已注册新包「<b>{name}</b>」',
    tooltips: {
      packageValue: '包价值',
      discountAmount: '折扣金额',
      itemsCount: '包中的项目数'
    },
    filters: {
      status: '状态',
      createdAt: '创建时间',
      createdPeriod: '创建期间'
    },
    emptyState: {
      title: '未注册任何包',
      description: '通过注册第一个包开始组织您的服务包。在一个地方管理价值、折扣和项目。',
      actionButton: '注册第一个包'
    },
    placeholders: { name: '促销包' },
    created: '包创建成功',
    updated: '包更新成功',
    saveFailed: '保存失败'
  },
  agenda: {
    title: '日程', subtitle: '管理预约与可用时段', newAppointment: '+ 新预约',
    calendar: '日历', dayOccupancy: '当日占用', status: '状态', viewDay: '日视图', viewWeek: '周视图', viewList: '预约列表',
    summary: '概要', professional: '专业人员', searchProfessionals: '搜索专业人员...', category: '类别', procedure: '项目',
    searchProcedures: '搜索项目...', period: '周期', thisWeek: '本周', thisMonth: '本月', todayPill: '今天'
  },
  experience: {
    title: '患者体验',
    subtitle: '患者满意度与关系指标',
    actions: { feedback: '反馈', npsSurvey: 'NPS 调查' },
    cards: {
      npsScore: 'NPS 评分',
      returnRate: '复诊率',
      averageRating: '平均评分',
      recommendations: '推荐',
      newPatients: '新患者',
      responseTime: '响应时间',
      complaints: '投诉',
      loyalty: '忠诚度'
    },
    deltaSuffix: '分',
    metricsUnavailable: '指标不可用',
    lineTitle: 'NPS 趋势',
    lineSubtitle: '每月满意度 NPS 分数',
    donutTitle: '患者来源',
    donutSubtitle: '患者如何找到我们',
    categorySatisfaction: {
      title: '按类别的满意度',
      subtitle: '按类别的满意度分布',
      emptyText: '结构已就绪，等待反馈分类',
      linkNote: '满意度类别尚无结构化数据。参考：{path}。'
    },
    recentFeedbacks: { title: '近期反馈', subtitle: '最新满意度反馈' },
    seeAll: '查看全部',
    item: { patient: '患者' },
    badge: { procedure: '项目' },
    feedback: {
      sampleExcellentResults: '体验极佳，效果明显。'
    }
  },
  lookups: {
    status: { active: '启用', inactive: '禁用', draft: '草稿' },
    user_status: { active: '启用', inactive: '禁用' },
    role_status: { active: '启用', inactive: '禁用' },
    service_status: { active: '启用', inactive: '禁用' },
    service_category_status: { active: '启用', inactive: '禁用' },
    appointment_status: { pending: '待处理', confirmed: '已确认', rescheduled: '已改期', completed: '已完成', canceled: '已取消', no_show: '未到诊' },
    patient_origin: {
      indication: '推荐',
      google_ads: 'Google 广告',
      google_search: 'Google/搜索',
      social_media: '社交媒体',
      instagram: 'Instagram',
      facebook: 'Facebook',
      whatsapp: 'WhatsApp',
      events: '活动',
      partnerships: '合作',
      website: '网站',
      others: '其他'
    }
  },
  components: {
    catalog: {
      title: '组件目录',
      subtitle: 'UI组件概览',
      tabs: {
        buttons: '按钮',
        modals: '模态框',
        form: '表单',
        avatar: '头像',
        tabs: '标签页',
        tagsBadges: '标签和徽章',
        notifications: '通知',
        collapse: '折叠面板',
        stats: '统计',
        charts: '图表',
        icons: '图标'
      }
    },
    buttons: {
      title: '按钮',
      subtitle: '按钮变体和状态'
    },
    modals: {
      quickRegister: '快速注册'
    }
  },
  dashboard: {
    title: '仪表盘',
    subtitle: '美容诊所整体概览',
    cards: {
      monthlyRevenue: '月度收入',
      appointments: '预约',
      averageTicket: '平均客单价',
      nps: '净推荐值',
      confirmed: '已确认',
      noShow: '未到诊',
      conversionRate: '转化率',
      newPatients: '新患者',
      pending: '待处理',
      cancelled: '已取消',
      rescheduled: '已改期'
    },
    tabs: {
      title: '标签页示例',
      subtitle: '配置不同的导航样式',
      centered: '居中',
      animated: '动画',
      count: '数量',
      disableTab2: '禁用第 2 个标签',
      tab: '标签',
      content: '内容',
      presetDashboard: '仪表盘',
      presetCardVertical: '纵向卡片',
      presetMany: '多标签',
      presetCentered: '居中线'
    },
    tags: {
      title: '标签与徽章示例',
      subtitle: '自定义视觉示例',
      tagText: '标签文本',
      closable: '可关闭',
      dot: '圆点',
      count: '计数',
      overflowCount: '上限',
      previewTag: '标签示例',
      previewBadge: '徽章示例',
      badgeTarget: '徽章目标',
      status: '状态',
      presetSuccess: '成功',
      presetWarningDot: '警告圆点',
      presetCounter: '计数 120/99'
    },
    lineTitle: '收入 vs 预约',
    lineSubtitle: '收入与项目数量的月度趋势',
    donutTitle: '最常执行的项目（次数）',
    donutSubtitle: '按项目类型分布',
    barTitle: '本周预约',
    barSubtitle: '每日已确认 vs 未到诊',
    points: '分',
    upTo: '最高',
    forecast: '预测',
    mobile: { normal: '普通', compact: '紧凑' }
  },
  dashboardV2: {
    viewType: '视图类型',
    perPatient: '每位患者',
    lineTitle: '收入与预约趋势',
    lineSubtitle: '最近6个月的详细分析',
    nextBirthdays: '即将到来的生日',
    nextBirthdaysSubtitle: '近期生日列表',
    emptyTitle: '这里空空如也！',
    emptyDesc: '本期没有生日',
    financeBalance: '财务结余',
    financeBalanceSubtitle: '月度财务摘要',
    currentBalance: '当前余额',
    income: '收入',
    expenses: '支出',
    balance: '余额',
    cashflowTitle: '现金流',
    cashflowSubtitle: '每月收入与支出',
    donutTitle: '按类别分布',
    donutSubtitle: '最常执行的项目',
    lastAppointments: '最近的预约',
    lastAppointmentsSubtitle: '跟踪最新预约',
    viewFull: '完整视图',
    viewCompact: '紧凑视图',
    unknown: '未知'
  },
  settings: {
    title: '设置',
    subtitle: '自定义诊所的品牌与偏好',
    saveChanges: '保存更改',
    domain: '企业域名',
    tabs: {
      general: '常规',
      company: '机构',
      notifications: '通知',
      proceduresCategory: '项目分类',
      apiKeys: 'API 密钥',
      anamnesis: '问诊'
    },
    proceduresCategory: {
      create_button: '+ 新建',
      create_title: '新建类别',
      create_subtitle: '创建新的项目分类',
      edit_title: '编辑类别',
      edit_subtitle: '更新类别信息'
    },
    loginScreenPreview: '登录屏幕预览',
    brandIdentity: '品牌标识',
    corporateName: '公司名称',
    brandColors: '品牌配色',
    color: {
      brand: '品牌色',
      primary: '主色',
      secondary: '辅色',
      highlight: '高亮',
      textGeneral: '文本（通用）',
      textSoft: '文本（柔和）',
      brandGradient: '品牌渐变',
      bgLogin: '登录背景（渐变）'
    },
    brandImages: '品牌图片',
    image: {
      logo: '标志',
      loginBackground: '登录页背景'
    },
    clinicInfo: '企业信息',
    unitName: '机构名称',
    contactEmail: '联系邮箱',
    phone: '电话',
    timezone: '时区',
    timezones: { sao_paulo_utc3: '圣保罗（UTC-3）' },
    address: '地址',
    openingHours: '营业时间',
    repeatHours: '重复时间',
    replicateSchedule: '复制到所有日期',
    scheduleReplicated: '时间表已复制到所有日期',
    days: {
      segunda: '星期一',
      terça: '星期二',
      quarta: '星期三',
      quinta: '星期四',
      sexta: '星期五',
      sabado: '星期六',
      domingo: '星期日'
    },
    open: '开门',
    close: '关门',
    closed: '休息',
    notificationPrefs: '通知偏好',
    alertEmail: '邮件提醒',
    alertEmailDesc: '接收重要事件的邮件通知。',
    alertMessage: '消息提醒',
    alertMessageDesc: '通过 WhatsApp/SMS 接收通知。',
    alertReminders: '预约提醒',
    alertRemindersDesc: '自动发送预约提醒。',
    alertMarketing: '营销沟通',
    alertMarketingDesc: '接收面向患者的活动与促销。',
    anamnesis: {
      title: '问诊',
      subtitle: '管理患者的问诊问题',
      tabs: {
        active: '活跃',
        global: '全局',
        business: '企业',
        unit: '单位'
      },
      active: {
        title: '活跃问题',
        subtitle: '当前正在使用的问题',
        empty: '未找到活跃问题'
      },
      global: {
        title: '全局问题',
        subtitle: '系统中全局可用的问题',
        empty: '未找到全局问题'
      },
      business: {
        title: '企业问题',
        subtitle: '此企业特定的问题',
        comingSoon: '即将推出'
      },
      unit: {
        title: '单位问题',
        subtitle: '此单位特定的问题',
        comingSoon: '即将推出'
      },
      required: '必填',
      optional: '可选',
      options: '选项',
      types: {
        text: '文本',
        longText: '长文本',
        yesNo: '是/否',
        singleSelect: '单选',
        multipleSelect: '多选'
      },
      activateForBusiness: '为企业激活',
      activateForUnit: '为单位激活'
    }
  },
  stat: {
    vsPrevMonth: '与上月相比',
    noChange: '无变化',
    improved: '较上期改善',
    worsened: '较上期恶化'
  },
  themeBuilder: {
    tabs: {
      full: '完整主题',
      filtered: '按调色板和外观筛选',
    },
    title: '主题构建器',
    themeLabel: '主题',
    paletteLabel: '调色板:',
    appearanceLabel: '外观',
    bg1: '背景1',
    bg2: '背景2',
    bg3: '背景3',
    copyJson: '复制JSON',
    copied: '已复制！',
    globalAppearance: '全局外观',
    allPalettes: '全部',
    applyAdjustments: '应用调整',
    appearances: {
      solid: '实心',
      outline: '轮廓',
      soft: '柔和',
      ghost: '幽灵',
      light: '浅色',
      dark: '深色',
      highContrast: '高对比度',
      christmas: '圣诞节',
      newYear: '新年',
    },
    componentExamples: {
      subtitle: '主题组件预览测试',
      cardTitle: '卡片标题',
      cardSubtitle: '卡片副标题',
      cardContent: '卡片内容',
      cardOtherContent: '其他卡片内容',
    },
    main: {
      name: '主题名称:',
      description: '主题描述',
      status: '主题状态:',
      active: '激活',
      inactive: '未激活',
      primary: '主色:',
      secondary: '次要色:',
      bright: '亮色:',
      background: '背景色:',
      reset: '重置',
    },
    colorFields: {
      background: '背景:',
      text: '文本:',
      border: '边框:',
      shadow: '阴影:',
      title: '标题:',
      subtitle: '副标题:',
      icon: '主图标:',
      emphasis: '强调:',
    },
  },
  finance: {
    title: '财务指标',
    subtitle: '跟踪诊所的财务表现',
    cards: {
      totalRevenue: '总收入',
      recurringRevenue: '经常性收入',
      averageTicket: '平均客单价',
      growth: '增长',
      newRevenue: '新增收入',
      conversion: '转化',
      pendingValue: '待收金额',
      profitMargin: '利润率'
    },
    areaTitle: '经常性 vs 新增收入',
    areaSubtitle: '按类型的趋势',
    donutTitle: '支付方式',
    donutSubtitle: '按支付方式分布',
    barTitle: '按项目收入',
    barSubtitle: '按类型的收入与次数',
    recentTransactions: '最近的交易',
    recentSubtitle: '最新变动',
    seeAll: '查看全部',
    patient: '患者',
    series: { recurring: '经常性', new: '新增', revenue: '收入', sessions: '次数' },
    paymentMethods: { credit_card: '信用卡', pix: 'Pix' }
  },
  reports: {
    title: '报告',
    subtitle: '分析与导出',
    exportPdf: '导出 PDF',
    cards: {
      totalRevenue: '总收入',
      appointments: '预约',
      newPatients: '新患者',
      averageTicket: '平均客单价'
    },
    areaTitle: '月度收入',
    areaSubtitle: '按月变化',
    donutTitle: '项目',
    donutSubtitle: '项目分布',
    topProcedures: '热门项目',
    topProceduresSubtitle: '执行最多',
    barTitle: '每月数量',
    barSubtitle: '月度总计',
    procedures: {
      modeladora360: '塑形360',
      limpezaPele: '皮肤清洁',
      massagemRelaxante: '放松按摩',
      drenagemLinfatica: '淋巴引流',
      consultaPreventiva: '预防性咨询'
    },
    series: { revenue: '收入', sessions: '次数', recurring: '经常性', new: '新增' },
    paymentMethods: { credit_card: '信用卡', pix: 'Pix' },
    topBadge: '热门',
    performedCount: '{count} 次已执行'
  },
  metrics: {
    title: '运营指标',
    subtitle: '跟踪诊所的运营表现',
    cards: {
      totalAppointments: '总预约数',
      confirmationRate: '确认率',
      noShowRate: '未到诊率',
      reschedules: '改期数',
      cancellations: '取消数',
      newPatients: '新患者',
      occupancyRate: '占用率',
      avgTimePerConsult: '平均时间/次诊'
    },
    deltaSuffix: '百分点 vs 上周',
    areaTitle: '每周趋势',
    areaSubtitle: '每周预约追踪',
    barTitle: '按时间分布',
    barSubtitle: '一天各时段预约',
    recentAppointments: '最近的预约',
    series: {
      appointments: '预约',
      confirmed: '已确认',
      noShow: '未到诊',
      cancelled: '已取消',
      rescheduled: '改期'
    }
  },
  roles: {
    title: '角色',
    subtitle: '管理访问角色',
    searchPlaceholder: '搜索角色...',
    newRole: '新角色',
    createTitle: '创建角色',
    createSubtitle: '创建新的访问角色',
    editTitle: '编辑角色',
    editSubtitle: '更新访问角色',
    roleName: '角色名称',
    slug: 'Slug',
    description: '描述',
    placeholders: { roleName: '管理员', slug: 'admin', description: '管理权限' },
    created: '角色创建成功',
    updated: '角色更新成功',
    saveFailed: '保存失败',
    invalidData: '无效数据'
  },
  pagination: { page: '页', of: '的', itemsPerPage: '每页条目数:', prev: '上一页', next: '下一页' },
  Commons: {
    button: {
      aplicar: '应用',
      editar: '编辑',
      ver: '查看',
      salvar: '保存',
      restaurar_padroes: '恢复默认值',
      gradiente: '渐变',
      cor_solida: '纯色',
      copiar_json: '复制 JSON',
      exportar_css: '导出 CSS',
      fechar: '关闭',
      horizontal: '水平',
      vertical: '垂直',
      enviar: '发送',
      enviar_multiplos: '发送多个',
      inbox: '收件箱',
      zero: '零',
      overflow_10: '溢出 10',
      overflow_99: '溢出 99',
      notificacoes: '通知',
      offset: '偏移',
      custom_color: '自定义颜色',
      adicionar_item: '添加项目',
      perfil_square: '方形个人资料',
      inicial_circular: '圆形首字母',
      imagem_grande: '大图片',
      emoji_pequeno: '小表情符号'
    },
    text: {
      recomendacoes_pre_sessao: '会话前建议',
      recomendacoes_pos_sessao: '会话后建议',
      profissionais: '专业人员',
      sem_detalhes: '无详细信息',
      tema_claro: '浅色主题',
      tema_escuro: '深色主题',
      resultado: '结果',
      resultado_1: '结果 1',
      resultado_2: '结果 2',
      plano_ativo: '活跃计划:'
    },
    heading: {
      resultado_final: '最终结果'
    }
  },
  Ui: {
    SearchBar: {
      heading: {
        resultado_da_busca: '搜索结果'
      }
    }
  },
  Modules: {
    Services: {
      Ui: {
        Forms: {
          ServiceRecommendationsLine: {
            text: {
              sem_recomendacoes_pre_pos: '无会话前后建议',
              sem_recomendacoes_pre_sessao: '无会话前建议',
              sem_recomendacoes_pos_sessao: '无会话后建议'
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
          periodo_de_teste: '试用期'
        }
      },
      Tabs: {
        GeneralSettingsTab: {
          label: {
            fundo_do_login: '登录背景'
          }
        },
        CompanySettingsTab: {
          confirmDeletePeriod: '您确定要删除时间段 {start} - {end} 吗？'
        }
      }
    }
  }
};

export default zhCN;
