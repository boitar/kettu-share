// ============================================================================
// Kettu Share — Desktop Share Hub + Share Studio & Side Panel Controller
// Strictly offline, zero external requests, communicates exclusively via kettu.postMessage.
// ============================================================================

import {
  THEMES,
  THEME_TOKENS,
  WAX_PIGMENTS,
  CURRENCIES,
  SLOGAN_PRESETS,
  DEFAULT_PREFS,
  isZhLocale,
  resolveBotAvatarKey,
  resolveBotAvatarDataUrl,
  escapeHtml,
  formatDateStamp,
  formatDuration,
  getAgentBadgeMeta,
  buildThemeCssVarsRecord,
  resolveCardThemeBundle,
  resolveEffectiveTheme,
  renderMarkdownToHtml,
  renderCodeLinesHtml,
  buildFoxAvatarSvg,
  buildEmptyHubFoxEmblemSvg,
  buildImprintBundle,
  buildCardInnerHtml,
  buildMarkdownExport,
  buildStandaloneArtifactHtml,
} from './card-core.js'

import {
  bytesToBase64Chunks,
  dataUrlToBytes,
  renderCardToCanvas,
  renderCardToPdfBytes,
  compressAvatarFile,
} from './export-engine.js'

const UI_I18N = {
  hubTitle: ['分享', 'Share'],
  hubSubtitle: [
    '选择任意 Bot 对话、项目会话或工作流，制作离线盲压钢印长图、PDF 与卡片。',
    'Pick any Bot chat, project session, or workflow to craft offline blind-deboss PNGs, PDFs, and cards.',
  ],
  hubPrefsBtn: ['偏好与头像', 'Style & Avatars'],
  hubSearchPlaceholder: ['搜索会话标题、项目名、Bot 或 Git 分支…', 'Search titles, projects, Bots, or Git branches…'],
  hubClearSearch: ['清空搜索', 'Clear search'],
  hubFilterAria: ['按会话类型筛选', 'Filter by session type'],
  hubFilterAll: ['全部', 'All'],
  hubFilterBot: ['Bot 对话', 'Bot Chats'],
  hubFilterProject: ['项目会话', 'Projects'],
  hubFilterWorkflow: ['工作流', 'Workflows'],
  hubRecentAria: ['最近分享记录', 'Recent shares'],
  hubRecentTitle: ['最近分享', 'Recent Shares'],
  hubRecentMeta: ['仅存轻量本地记录 · 导出后自动更新', 'Lightweight local log · updates after export'],
  hubEmptyTitle: ['还没有可分享的会话', 'No sessions to share yet'],
  hubEmptyDesc: [
    '开始任意一段 Bot 对话、项目开发或工作流后，都会自动出现在这里。你也可以现在体验示例卡片，提前预览盲压钢印与信封火漆效果。',
    'Once you start a Bot chat, coding session, or workflow, it appears here automatically. You can also try a sample card right now to explore blind-deboss and wax-seal styles.',
  ],
  hubTryDemo: ['体验示例卡片', 'Try Sample Card'],
  hubEmptyPrefs: ['先配置默认样式与头像', 'Set Default Style & Avatars'],
  hubGuide1Title: ['消息底栏一键直达', 'One-Click Message Share'],
  hubGuide1Desc: ['悬停任意消息点击底栏分享图标，默认勾选该条直进工作台。', 'Hover any reply and click Share in its action bar to jump straight into Studio.'],
  hubGuide2Title: ['划词浮条精准摘录', 'Selection Excerpt Share'],
  hubGuide2Desc: ['选中长回复中的关键一段，在划词浮条点分享，仅摘录精华成图。', 'Highlight any passage and click Share in the popover to cardify just that excerpt.'],
  hubGuide3Title: ['侧栏主入口集中挑选', 'Browse from Share Hub'],
  hubGuide3Desc: ['随时从左侧「分享」按 Bot、项目或工作流检索历史，跨轮自由拼装卡片。', 'Open Share from the sidebar anytime to search history by Bot, project, or workflow.'],
  hubDrawerAria: ['默认偏好与 Bot 头像管理', 'Default Preferences & Bot Avatars'],
  hubDrawerTitle: ['默认偏好与头像', 'Default Style & Avatars'],
  hubDrawerSub: ['无需先选会话，修改即同步到工作台', 'Changes sync immediately to Share Studio'],
  backHub: ['分享中心', 'Share Hub'],
  backHubTitle: ['返回分享中心挑选其他会话', 'Return to Share Hub to pick another session'],
  backSessionShort: ['原会话 ↗', 'Session ↗'],
  backSessionTitle: ['返回原会话', 'Back to original session'],
  loading: ['加载中…', 'Loading…'],
  refresh: ['刷新', 'Refresh'],
  refreshTitle: ['刷新会话消息', 'Reload session messages'],
  selectSessionAria: ['选择会话或工作流', 'Select session or workflow'],
  loadingSessions: ['正在加载会话列表…', 'Loading sessions…'],
  tabContent: ['内容', 'Content'],
  tabTheme: ['主题', 'Theme'],
  tabChrome: ['窗口', 'Chrome'],
  tabTelemetry: ['参数', 'Metrics'],
  tabImprint: ['印记', 'Imprint'],
  selectedScope: ['已选内容范围', 'Selected Scope'],
  visualPickerTitle: ['可视化点选会话消息', 'Visual Message Picker'],
  visualPickerSub: [
    '在右侧全文对话流中勾选气泡、Shift+点击连选或搜索关键词。',
    'Pick messages in the full thread, Shift-click ranges, or search keywords.',
  ],
  selectedOrder: ['已选顺序（点击 × 移除）', 'Selected Order (click × to remove)'],
  resetToTrigger: ['重置为触发条', 'Reset'],
  cardTitleExtras: ['卡片标题与附加信息', 'Title & Extras'],
  sessionTitleLabel: ['会话标题', 'Card Title'],
  wfRibbonTitle: ['显示工作流阶段进度条', 'Workflow Stage Ribbon'],
  wfRibbonSub: ['顶部展示各阶段状态与 Agent 徽标', 'Show stage progress and agent badges at top'],
  toolsSummaryTitle: ['附带工具调用摘要', 'Tool Call Trace'],
  enableMetaTitle: ['启用引擎与消耗参数', 'Model & Usage Telemetry'],
  enableMetaSub: ['前往「参数」标签页细选模型/速度/货币', 'Configure model, speed & currency in Metrics'],
  colorTheme: ['色彩主题', 'Color Theme'],
  colorThemeMeta: ['跟随 Kettu 或 7 套预设', 'Follow Kettu or 7 presets'],
  canvasBackdrop: ['外框画布背景', 'Outer Backdrop'],
  backdropNone: ['无外框', 'None'],
  backdropMatte: ['纸感留白', 'Matte'],
  backdropAmbient: ['主题柔光', 'Ambient'],
  exportWidth: ['导出宽度', 'Card Width'],
  width440: ['440 手机', '440 Mobile'],
  width640: ['640 标准', '640 Standard'],
  width780: ['780 宽幅', '780 Wide'],
  staticOverflowTitle: ['静态防截断（PNG / PDF）', 'Anti-Clipping (PNG / PDF)'],
  staticOverflowMeta: ['防宽表与长代码被切', 'Prevent wide table/code clipping'],
  wideTableHandling: ['宽表格处理', 'Wide Tables'],
  longCodeHandling: ['长代码块处理', 'Long Code Blocks'],
  ovCardify: ['卡片重排', 'Cardify'],
  ovExpand: ['自动拓宽', 'Auto Widen'],
  ovFit: ['等比缩放', 'Scale Fit'],
  ovWrap: ['行号折行', 'Line Wrap'],
  ovScale: ['缩字防裁', 'Shrink Font'],
  overflowHintNote: [
    'PNG / PDF 预览严格无内部滚动；切到 Artifact / HTML 时自动恢复原生横向滚动与一键复制。',
    'PNG / PDF stays strictly scroll-free; Artifact / HTML restores native horizontal scroll & copy.',
  ],
  bodyTypography: ['正文排版字体', 'Body Typography'],
  fontSans: ['现代无衬线', 'Modern Sans'],
  fontSerif: ['书香衬线', 'Editorial Serif'],
  fontSystem: ['系统原生', 'System'],
  titleBarStyle: ['标题栏样式', 'Title Bar Style'],
  tbContext: ['项目 / 工作流上下文顶栏（含仓库·分支·PR）', 'Project / Workflow Context Bar (Repo · Branch · PR)'],
  tbMacos: ['macOS 窗口', 'macOS Window'],
  tbQq: ['QQ 聊天顶栏', 'Chat Header'],
  tbEditorial: ['极简文档头', 'Editorial Header'],
  tbNoneBadge: ['无', 'None'],
  tbNone: ['隐藏标题栏', 'Hide Title Bar'],
  identityLayout: ['对话身份与布局', 'Identity & Layout'],
  messageLayout: ['消息排布样式', 'Message Layout'],
  layoutKettu: ['Kettu 富文本流', 'Kettu Stream'],
  layoutQq: ['类 QQ 气泡', 'Chat Bubbles'],
  botNameLabel: ['Bot 名称', 'Bot Name'],
  userNameLabel: ['用户昵称', 'Your Name'],
  showAvatarsTitle: ['显示头像', 'Show Avatars'],
  showAvatarsSub: ['关闭后仅保留名称徽标', 'Show name badges only when off'],
  customAvatarCaption: ['自定义本地头像（自动压缩 ≤64KB 存入插件本地缓存）', 'Custom Local Avatars (auto-compressed ≤64KB in local cache)'],
  avatarApiNote: [
    '提示：Kettu 插件 API 暂未开放读取 Bot 头像；上传一次后会按当前 Bot 自动记住在本地缓存中。',
    "Note: Kettu's plugin API doesn't expose Bot avatars yet. Upload once and it is remembered locally for this Bot.",
  ],
  uploadBotAvatar: ['上传 Bot 头像', 'Upload Bot Avatar'],
  restoreFox: ['恢复狐狸', 'Default Fox'],
  uploadUserAvatar: ['上传用户头像', 'Upload User Avatar'],
  restoreInitial: ['恢复首字母', 'Default Initial'],
  metaPlacementTitle: ['参数展示位置', 'Telemetry Placement'],
  metaPlacementMeta: ['三种排布', '3 layouts'],
  placeExif: ['底部 EXIF', 'Bottom EXIF'],
  placePerMsg: ['逐条分别', 'Per Message'],
  placeBoth: ['逐条 + 汇总', 'Both'],
  agentModelSpecs: ['智能体与模型规格', 'Agent & Model Specs'],
  omitMissing: ['缺失项自动省略', 'Missing fields omitted'],
  chipAgent: ['智能体', 'Agent'],
  chipModel: ['模型名', 'Model'],
  chipEffort: ['思考强度', 'Effort'],
  perfTokensTitle: ['耗时、速度与 Token', 'Duration, Speed & Tokens'],
  perfTokensMeta: ['来自 turnEnded 实时采样', 'Sampled live via turnEnded'],
  chipDuration: ['用时', 'Duration'],
  chipTps: ['速度 tok/s', 'Speed tok/s'],
  chipTokens: ['Token 消耗', 'Tokens'],
  tokenGranularity: ['Token 展示粒度', 'Token Display'],
  tokenCompact: ['总计 (24.8k)', 'Total (24.8k)'],
  tokenSplit: ['输入/输出 (↑ ↓)', 'In / Out (↑ ↓)'],
  showCostTitle: ['显示费用与等价货币', 'Cost & Currency'],
  showCostSub: ['默认仅显示美元，支持多币种折算', 'USD by default, with local FX conversion'],
  displayCurrency: ['显示货币', 'Currency'],
  dualCurrencyMode: ['双币显示方式', 'Display Mode'],
  currBoth: ['双币 ($ / 折算)', 'Dual ($ / FX)'],
  currTarget: ['仅折算', 'Converted only'],
  fxLabel: ['参考汇率：1 USD =', 'Rate: 1 USD ='],
  imprintToggleTitle: ['底部 Kettu 印记 Slogan', 'Bottom Kettu Imprint'],
  imprintToggleSub: ['物理内凹盲压钢印 / 信封火漆蜡封', 'Blind-deboss stamp or envelope wax seal'],
  imprintCraftTitle: ['印记工艺', 'Imprint Craft'],
  imprintCraftMeta: ['官方无边框小狐狸', 'Official Kettu Fox'],
  stampDeboss: ['盲压钢印', 'Blind Deboss'],
  stampEngraved: ['精细蚀刻', 'Fine Engraved'],
  stampSeal: ['居中压印', 'Centered Crest'],
  stampWax: ['火漆蜡封', 'Wax Seal'],
  stampDepthTitle: ['钢印压痕力度', 'Deboss Depth'],
  depthSubtle: ['克制浅压', 'Subtle'],
  depthCrisp: ['标准钢印', 'Crisp'],
  depthDeep: ['重锤深压', 'Deep'],
  waxColorTitle: ['火漆蜡色', 'Wax Pigment'],
  waxColorMeta: ['5 色熔蜡质感', '5 melted wax tones'],
  sloganPresetsTitle: ['铭文预设', 'Slogan Presets'],
  imprintMainLabel: ['主铭文（印记大写）', 'Primary Inscription'],
  imprintSubLabel: ['副 Slogan', 'Subtitle Slogan'],
  stampDateTitle: ['右侧加盖日期与域名戳', 'Date & Domain Stamp'],
  exportFormatAria: ['导出格式', 'Export format'],
  stagePreview: ['卡片预览', 'Preview'],
  stagePicker: ['可视化选消息', 'Pick Messages'],
  zoomFit: ['适配', 'Fit'],
  fpSearchPlaceholder: [
    '搜索全文、代码或命令（Shift+点击连续范围勾选）…',
    'Search text, code, or commands (Shift-click to select range)…',
  ],
  fpFilterAll: ['全部', 'All'],
  fpFilterSelected: ['仅看已选', 'Selected'],
  fpFilterAssistant: ['仅回复', 'Replies'],
  fpFilterRich: ['含代码/表格', 'Code / Tables'],
  fpJumpTrigger: ['定位触发处', 'Jump to Trigger'],
  fpSelectAll: ['全选', 'Select All'],
  fpClear: ['清空', 'Clear'],
  fpDone: ['选好了，去预览 →', 'Done, Preview →'],
  dialogDefaultTitle: ['导出预览', 'Export Preview'],
  close: ['关闭', 'Close'],
  createShareArtifact: ['生成分享 Artifact', 'Create Share Artifact'],
  saveToExportDir: ['保存到导出目录', 'Save to Export Folder'],
  done: ['完成', 'Done'],
}

const hostApi = typeof globalThis.kettu !== 'undefined' ? globalThis.kettu : null

const state = {
  view: (hostApi && hostApi.view) || 'share-studio',
  screen: (hostApi && hostApi.view) === 'share-pane' ? 'studio' : 'hub',
  locale:
    (hostApi && hostApi.locale) ||
    (typeof navigator !== 'undefined' && navigator.language) ||
    'zh-CN',
  hostMode: (hostApi && hostApi.theme && hostApi.theme.mode) || 'light',
  hostTokens: {},
  prefs: Object.assign({}, DEFAULT_PREFS, { botAvatars: {} }),
  hub: {
    recentSessions: [],
    recentTasks: [],
    bots: [],
    recentShares: [],
    lastDraft: null,
  },
  hubFilter: 'all',
  hubQuery: '',
  hubPrefsOpen: false,
  resumeDismissed: false,
  bundle: null,
  cardTitle: 'Kettu Share',
  selectedIds: new Set(),
  triggeredId: null,
  selectionSnippet: null,
  lastClickedMsgId: null,
  stageMode: 'preview',
  fpQuery: '',
  fpFilter: 'all',
  fpExpandedIds: new Set(),
  effectiveWidth: 640,
  overflowReport: null,
  lastImprintBundle: null,
  zoom: 'auto',
  exportDirConfigured: false,
  exportDir: '',
  hubExportBannerDismissed: false,
  activeDialogKind: '',
  pendingDialogPngBytes: null,
  pendingDialogFileName: '',
  pendingDialogArtifactPayload: null,
  busy: false,
}

function uiIsZh() {
  return isZhLocale(state.locale)
}

function uiT(zhText, enText) {
  return uiIsZh() ? zhText : enText
}

function formatRelativeTime(ts) {
  if (!ts) return ''
  const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts)) / 1000))
  if (diffSec < 60) return uiT('刚刚', 'Just now')
  const mins = Math.floor(diffSec / 60)
  if (mins < 60) return uiT(`${mins} 分钟前`, `${mins}m ago`)
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return uiT(`${hrs} 小时前`, `${hrs}h ago`)
  const days = Math.floor(hrs / 24)
  if (days < 30) return uiT(`${days} 天前`, `${days}d ago`)
  const d = new Date(ts)
  return `${d.getMonth() + 1}/${d.getDate()}`
}

function buildSampleBundle() {
  const zh = uiIsZh()
  return {
    empty: false,
    context: {
      scenario: 'bot',
      origin: 'bot_main',
      sessionId: null,
      botId: 'sample-kettu',
      botName: 'Kettu',
      isSample: true,
      title: zh ? 'Kettu Share 盲压钢印示例卡片' : 'Kettu Share Sample Card',
      turnCount: 2,
      defaultTitleBar: 'macos',
      defaultShowTools: false,
      defaultMetaPlacement: 'exif',
    },
    messages: [
      {
        id: 'sample-1-u',
        turn: 1,
        role: 'user',
        shortTitle: zh ? '帮我对比 PNG 长图与 HTML Artifact 的适用场景' : 'Compare Retina PNG vs HTML Artifact exports',
        tags: [],
        markdown: zh
          ? '帮我整理一下：什么场景适合导 **PNG 长图**，什么场景适合导 **HTML Artifact**？'
          : 'Quick comparison: when should I export a **Retina PNG** vs an **HTML Artifact**?',
      },
      {
        id: 'sample-1-a',
        turn: 1,
        role: 'assistant',
        agent: 'antigravity',
        model: 'gemini-4-neon',
        effort: 'high',
        telemetry: { durationSec: 12.4, inputTokens: 2180, outputTokens: 640, reasoningTokens: 180, usd: 0.04 },
        shortTitle: zh ? '按传播渠道选择导出格式' : 'Choose export format by destination',
        tags: ['表格'],
        markdown: zh
          ? [
              '可以按分享场景来选，两种格式全部在本地离线生成：',
              '',
              '| 格式 | 最佳场景 | 宽表/代码表现 | 特色 |',
              '| --- | --- | --- | --- |',
              '| **Retina PNG** | 微信、QQ、X/小红书配图 | 自动卡片重排 + 带行号折行 | 物理盲压钢印 / 5 色火漆 |',
              '| **HTML Artifact** | 手机存相册、团队交互阅读 | 原生横向滚动 + 一键复制 | 内置离线出图引擎 |',
            ].join('\n')
          : [
              'Pick based on where you are sharing — both render 100% locally offline:',
              '',
              '| Format | Best For | Wide Tables & Code | Highlight |',
              '| --- | --- | --- | --- |',
              '| **Retina PNG** | Messaging apps, posts, docs | Auto card-reflow & line wrap | Blind-deboss stamp & wax seal |',
              '| **HTML Artifact** | Mobile Save to Photos, reviews | Native scroll & copy | Built-in offline PNG renderer |',
            ].join('\n'),
      },
    ],
    triggeredId: 'sample-1-a',
    defaultSelectedIds: ['sample-1-u', 'sample-1-a'],
    selectionSnippet: null,
    recentSessions: state.hub.recentSessions || [],
    recentTasks: state.hub.recentTasks || [],
  }
}

function getPlacementTip(key) {
  if (key === 'exif') {
    return uiT(
      '正文保持纯净，只在底部印记上方用双列 EXIF 铭牌统一展示（多轮自动汇总总时长、均速、总 Token 与总价）。',
      'Keeps messages clean and shows a unified two-column EXIF plate above the imprint (auto-totals multi-turn stats).',
    )
  }
  if (key === 'per-msg') {
    return uiT(
      '每条 AI 回复各自独立标注所用智能体 / 模型 / 思考强度，并在各自底部左右分列耗时与费用。',
      'Annotates each AI reply with its own agent, model, effort, duration, and cost footer.',
    )
  }
  if (key === 'both') {
    return uiT(
      '每条回复独立展示单轮规格与耗费；勾选 ≥2 条回复时，底部印记上方额外自动汇总总耗时与总费用。',
      'Shows per-reply specs & cost, plus an automatic summary EXIF plate when 2+ replies are selected.',
    )
  }
  return ''
}

function getFormatMeta(fmt) {
  const map = {
    png: {
      label: uiT('导出 PNG 长图', 'Export PNG Image'),
      secondary: uiT('复制图片', 'Copy Image'),
      options: [{ key: 'pngScale', vals: [{ v: '2', t: '2× Retina' }, { v: '3', t: uiT('3× 超清', '3× Ultra') }] }],
      hint: uiT('离线长图 · SVG 钢印', 'Offline Retina PNG'),
    },
    pdf: {
      label: uiT('导出 PDF 文档', 'Export PDF'),
      secondary: uiT('分页预览', 'PDF Summary'),
      options: [{ key: 'pdfMode', vals: [{ v: 'long', t: uiT('连续长页', 'Continuous') }, { v: 'a4', t: uiT('A4 分页', 'A4 Paged') }] }],
      hint: uiT('离线文档 · 智能防劈裂', 'Offline PDF · Smart break'),
    },
    artifact: {
      label: uiT('生成 HTML Artifact', 'Create HTML Artifact'),
      secondary: uiT('查看源码', 'View Source'),
      options: [{ key: 'artifactAutoOpen', vals: [{ v: 'open', t: uiT('自动打开', 'Auto-open') }, { v: 'silent', t: uiT('仅存项目', 'Save only') }] }],
      hint: uiT('内置离线出图引擎', 'Built-in PNG exporter'),
    },
    html: {
      label: uiT('导出独立 HTML', 'Export HTML File'),
      secondary: uiT('预览源码', 'View Source'),
      options: [{ key: 'htmlSelf', vals: [{ v: 'single', t: uiT('单文件', 'Single file') }, { v: 'print', t: uiT('可打印', 'Print-ready') }] }],
      hint: uiT('单文件零外链', 'Self-contained HTML'),
    },
    md: {
      label: uiT('复制富文本 Markdown', 'Copy Markdown'),
      secondary: uiT('保存 .md', 'Save .md'),
      options: [{ key: 'mdStyle', vals: [{ v: 'clean', t: uiT('标准 MD', 'Clean MD') }, { v: 'quote', t: uiT('带角色标', 'With roles') }] }],
      hint: uiT('写入系统剪贴板', 'Write to clipboard'),
    },
  }
  return map[fmt] || map.png
}

// DOM refs
const appRoot = document.getElementById('appRoot')
const hubRefreshBtn = document.getElementById('hubRefreshBtn')
const hubPrefsToggleBtn = document.getElementById('hubPrefsToggleBtn')
const hubExportDirBanner = document.getElementById('hubExportDirBanner')
const hubResumeBar = document.getElementById('hubResumeBar')
const hubPopulatedBody = document.getElementById('hubPopulatedBody')
const hubEmptyBody = document.getElementById('hubEmptyBody')
const hubEmptyEmblem = document.getElementById('hubEmptyEmblem')
const hubTryDemoBtn = document.getElementById('hubTryDemoBtn')
const hubEmptyPrefsBtn = document.getElementById('hubEmptyPrefsBtn')
const hubSearchInput = document.getElementById('hubSearchInput')
const hubSearchClearBtn = document.getElementById('hubSearchClearBtn')
const hubTypeTabs = document.getElementById('hubTypeTabs')
const hubCountAll = document.getElementById('hubCountAll')
const hubCountBot = document.getElementById('hubCountBot')
const hubCountProject = document.getElementById('hubCountProject')
const hubCountWorkflow = document.getElementById('hubCountWorkflow')
const hubSessionGrid = document.getElementById('hubSessionGrid')
const hubRecentSection = document.getElementById('hubRecentSection')
const hubRecentList = document.getElementById('hubRecentList')
const hubPrefsDrawer = document.getElementById('hubPrefsDrawer')
const hubPrefsCloseBtn = document.getElementById('hubPrefsCloseBtn')
const hubPrefsDrawerBody = document.getElementById('hubPrefsDrawerBody')

const studioShell = document.getElementById('studioShell')
const backHubBtn = document.getElementById('backHubBtn')
const backSessionBtn = document.getElementById('backSessionBtn')
const refreshBtn = document.getElementById('refreshBtn')
const sessionSelect = document.getElementById('sessionSelect')
const selectedCountBadge = document.getElementById('selectedCountBadge')
const wordCountMeta = document.getElementById('wordCountMeta')
const contentPresetRow = document.getElementById('contentPresetRow')
const selectedPillsWrap = document.getElementById('selectedPillsWrap')
const openFullPickerBtn = document.getElementById('openFullPickerBtn')
const vplCtaLabel = document.getElementById('vplCtaLabel')
const cardTitleInput = document.getElementById('cardTitleInput')
const workflowRibbonToggleRow = document.getElementById('workflowRibbonToggleRow')
const toggleWorkflowRibbon = document.getElementById('toggleWorkflowRibbon')
const toggleTools = document.getElementById('toggleTools')
const toggleToolsSub = document.getElementById('toggleToolsSub')
const toggleMeta = document.getElementById('toggleMeta')
const themeGrid = document.getElementById('themeGrid')
const widthValLabel = document.getElementById('widthValLabel')
const identityToggleTitle = document.getElementById('identityToggleTitle')
const identityToggleSub = document.getElementById('identityToggleSub')
const identitySubOptions = document.getElementById('identitySubOptions')
const toggleIdentity = document.getElementById('toggleIdentity')
const botNameInput = document.getElementById('botNameInput')
const userNameInput = document.getElementById('userNameInput')
const toggleAvatars = document.getElementById('toggleAvatars')
const botAvatarFile = document.getElementById('botAvatarFile')
const userAvatarFile = document.getElementById('userAvatarFile')
const clearBotAvatarBtn = document.getElementById('clearBotAvatarBtn')
const clearUserAvatarBtn = document.getElementById('clearUserAvatarBtn')
const placementTip = document.getElementById('placementTip')
const tokenDetailWrap = document.getElementById('tokenDetailWrap')
const toggleCost = document.getElementById('toggleCost')
const costSubOptions = document.getElementById('costSubOptions')
const currencyControl = document.getElementById('currencyControl')
const currencyModeWrap = document.getElementById('currencyModeWrap')
const fxRateInput = document.getElementById('fxRateInput')
const fxCode = document.getElementById('fxCode')
const toggleImprint = document.getElementById('toggleImprint')
const imprintSubOptions = document.getElementById('imprintSubOptions')
const waxColorGroup = document.getElementById('waxColorGroup')
const waxColorControl = document.getElementById('waxColorControl')
const sloganPresets = document.getElementById('sloganPresets')
const imprintTitleInput = document.getElementById('imprintTitleInput')
const imprintSubInput = document.getElementById('imprintSubInput')
const toggleStampDate = document.getElementById('toggleStampDate')
const fmtDetailRow = document.getElementById('fmtDetailRow')
const primaryExportBtn = document.getElementById('primaryExportBtn')
const primaryExportLabel = document.getElementById('primaryExportLabel')
const secondaryExportBtn = document.getElementById('secondaryExportBtn')
const toggleInspectorBtn = document.getElementById('toggleInspectorBtn')
const pickerCountPill = document.getElementById('pickerCountPill')
const stageDimBadge = document.getElementById('stageDimBadge')
const stageThemeBadge = document.getElementById('stageThemeBadge')
const stageZoomBar = document.getElementById('stageZoomBar')
const stageOverflowBar = document.getElementById('stageOverflowBar')
const stageViewport = document.getElementById('stageViewport')
const stagePrevBar = document.getElementById('stagePrevBar')
const stageNextBar = document.getElementById('stageNextBar')
const stageScaleWrap = document.getElementById('stageScaleWrap')
const exportBackdrop = document.getElementById('exportBackdrop')
const shareCard = document.getElementById('shareCard')
const cardChrome = document.getElementById('cardChrome')
const cardWorkflowRibbon = document.getElementById('cardWorkflowRibbon')
const cardMessages = document.getElementById('cardMessages')
const cardExifBar = document.getElementById('cardExifBar')
const cardImprint = document.getElementById('cardImprint')
const fullPickerPane = document.getElementById('fullPickerPane')
const fpSearchInput = document.getElementById('fpSearchInput')
const fpList = document.getElementById('fpList')
const exportDialog = document.getElementById('exportDialog')
const dialogTitle = document.getElementById('dialogTitle')
const dialogBody = document.getElementById('dialogBody')
const dialogHint = document.getElementById('dialogHint')
const dialogSaveDirBtn = document.getElementById('dialogSaveDirBtn')
const dialogArtifactBtn = document.getElementById('dialogArtifactBtn')
const toastEl = document.getElementById('toast')

let toastTimer = null
let savePrefsTimer = null
let pendingPrefsPatch = {}
let svgCounter = 0

function setScreen(screen) {
  state.screen = screen === 'studio' ? 'studio' : 'hub'
  appRoot.dataset.screen = state.screen
  if (state.screen === 'hub') {
    renderHub()
  } else {
    syncAllControlsFromState()
    renderCard()
  }
}

function applyLocaleToDom() {
  const zh = uiIsZh()
  document.documentElement.lang = zh ? 'zh-CN' : 'en'
  const idx = zh ? 0 : 1
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const entry = UI_I18N[el.dataset.i18n]
    if (entry) el.textContent = entry[idx]
  })
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const entry = UI_I18N[el.dataset.i18nTitle]
    if (entry) el.setAttribute('title', entry[idx])
  })
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const entry = UI_I18N[el.dataset.i18nPlaceholder]
    if (entry) el.setAttribute('placeholder', entry[idx])
  })
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const entry = UI_I18N[el.dataset.i18nAria]
    if (entry) el.setAttribute('aria-label', entry[idx])
  })
  const hidden = studioShell.classList.contains('is-inspector-hidden')
  toggleInspectorBtn.textContent = hidden ? uiT('展开配置', 'Show Panel') : uiT('收起配置', 'Hide Panel')
  vplCtaLabel.textContent =
    state.stageMode === 'picker' ? uiT('正在点选 ✓', 'Picking ✓') : uiT('进入画布 →', 'Open Canvas →')
}

function showToast(msg) {
  toastEl.textContent = msg
  toastEl.classList.add('is-show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600)
}

function postToHost(payload) {
  if (hostApi && typeof hostApi.postMessage === 'function') {
    hostApi.postMessage(payload)
  }
}

function scheduleSavePrefs(patch) {
  Object.assign(state.prefs, patch)
  Object.assign(pendingPrefsPatch, patch)
  clearTimeout(savePrefsTimer)
  savePrefsTimer = setTimeout(() => {
    const toSend = pendingPrefsPatch
    pendingPrefsPatch = {}
    postToHost({ type: 'prefs.save', patch: toSend })
  }, 320)
}

function getContext() {
  return (state.bundle && state.bundle.context) || { scenario: 'bot', title: 'Kettu Share', botId: null }
}

function getCurrentBotAvatarKey() {
  return resolveBotAvatarKey(getContext(), state.prefs) || 'default'
}

function getMessages() {
  return (state.bundle && Array.isArray(state.bundle.messages) && state.bundle.messages) || []
}

function getActiveItems() {
  const msgs = getMessages()
  if (state.selectionSnippet) {
    const base = msgs.find((m) => m.id === state.triggeredId) || msgs[msgs.length - 1] || {}
    return [
      {
        id: 'snippet',
        turn: base.turn || 1,
        role: base.role || 'assistant',
        agent: base.agent || '',
        model: base.model || '',
        effort: base.effort || '',
        telemetry: base.telemetry || null,
        markdown: state.selectionSnippet,
      },
    ]
  }
  return msgs.filter((m) => state.selectedIds.has(m.id))
}

const HOST_THEME_TOKEN_KEYS = [
  '--bg-app',
  '--bg-surface',
  '--bg-raised',
  '--bg-subtle',
  '--bg-hover',
  '--bg-code-block',
  '--border-default',
  '--border-subtle',
  '--border-strong',
  '--text-primary',
  '--text-secondary',
  '--text-tertiary',
  '--primary-from',
  '--primary-hover-from',
  '--primary-foreground',
  '--focus',
]

function sampleHostTokensFromCss() {
  const out = {}
  try {
    const cs = getComputedStyle(document.documentElement)
    for (const k of HOST_THEME_TOKEN_KEYS) {
      const val = cs.getPropertyValue(k)
      if (val && val.trim()) out[k] = val.trim()
    }
  } catch (_) {}
  return out
}

function getHostThemePayload() {
  return { mode: state.hostMode, tokens: state.hostTokens }
}

function syncBackdropThemeVars(themeBundle) {
  const vars = buildThemeCssVarsRecord(themeBundle.tokens)
  exportBackdrop.dataset.cardTheme = themeBundle.id
  exportBackdrop.dataset.cardDark = themeBundle.tokens.isDark ? 'true' : 'false'
  if (themeBundle.id === 'host') {
    for (const [k, v] of Object.entries(vars)) {
      exportBackdrop.style.setProperty(k, v)
    }
  } else {
    for (const k of Object.keys(vars)) {
      exportBackdrop.style.removeProperty(k)
    }
  }
}

function applyHostTheme(themeObj) {
  const mode = (themeObj && themeObj.mode) || 'light'
  state.hostMode = mode
  document.documentElement.dataset.theme = mode
  const fromCss = sampleHostTokensFromCss()
  const fromObj = themeObj && themeObj.tokens && typeof themeObj.tokens === 'object' ? themeObj.tokens : {}
  const merged = Object.assign({}, fromCss)
  for (const [rawK, rawV] of Object.entries(fromObj)) {
    if (typeof rawV === 'string' && rawV.trim()) {
      const k = rawK.startsWith('--') ? rawK : `--${rawK}`
      merged[k] = rawV.trim()
    }
  }
  state.hostTokens = merged
  if (state.screen === 'hub') {
    renderHub()
  } else {
    renderThemeGrid()
    renderCard()
  }
}

// ============================================================================
// Share Hub Rendering (Sidebar Main Entry + Slide-Over Preferences Drawer)
// ============================================================================

function buildUnifiedHubItems() {
  const sessions = Array.isArray(state.hub.recentSessions) ? state.hub.recentSessions : []
  const tasks = Array.isArray(state.hub.recentTasks) ? state.hub.recentTasks : []
  const items = []

  for (const s of sessions) {
    items.push({
      kind: 'session',
      id: s.id,
      scenario: s.scenario || (s.origin === 'bot_main' || s.origin === 'bot_work' ? 'bot' : s.projectName ? 'project' : 'bot'),
      title: s.title || 'Untitled',
      botId: s.botId || null,
      botName: s.botName || null,
      projectName: s.projectName || null,
      branch: s.branch || null,
      prLabel: s.prLabel || '',
      agent: s.agent || '',
      model: s.model || '',
      updatedAt: s.updatedAt || 0,
    })
  }

  for (const tk of tasks) {
    items.push({
      kind: 'task',
      id: tk.id,
      scenario: 'workflow',
      title: tk.title || tk.workflow || 'Workflow',
      workflow: tk.workflow || 'Workflow',
      projectName: tk.projectName || null,
      branch: tk.branch || null,
      state: tk.state || 'done',
      stepCount: tk.stepCount || 0,
      doneCount: tk.doneCount || 0,
      steps: Array.isArray(tk.steps) ? tk.steps : [],
      updatedAt: tk.updatedAt || 0,
    })
  }

  items.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
  return items
}

function renderHubExportDirBanner() {
  if (state.exportDirConfigured || state.hubExportBannerDismissed) {
    hubExportDirBanner.hidden = true
    hubExportDirBanner.innerHTML = ''
    return
  }
  const textHtml = uiIsZh()
    ? '尚未设置默认导出目录（建议选系统<strong>「下载 / Downloads」</strong>目录）· 请前往<strong>「市场 › 已安装 › Kettu Share」</strong>设置一次，即可直出 PNG / PDF / HTML（生成 Artifact 与复制 Markdown 可直接使用）。'
    : 'Default export folder is not set yet (recommended: your system <strong>Downloads</strong> folder) · Configure it once under <strong>Marketplace › Installed › Kettu Share</strong> to export PNG / PDF / HTML directly (Artifacts & Markdown copy work right away).'
  hubExportDirBanner.hidden = false
  hubExportDirBanner.innerHTML = `
    <div class="hub-export-dir-main">
      <svg class="ic-sm"><use href="#icon-folder" /></svg>
      <span>${textHtml}</span>
    </div>
    <button type="button" class="hub-export-dir-dismiss" id="hubExportDirDismissBtn" aria-label="${escapeHtml(uiT('暂时收起', 'Dismiss'))}" title="${escapeHtml(uiT('暂时收起', 'Dismiss'))}">
      <svg class="ic-sm"><use href="#icon-close" /></svg>
    </button>
  `
}

function renderHubResumeBar() {
  const draft = state.hub && state.hub.lastDraft
  if (!draft || state.resumeDismissed || (!draft.sessionId && !draft.taskId)) {
    hubResumeBar.hidden = true
    hubResumeBar.innerHTML = ''
    return
  }
  hubResumeBar.hidden = false
  hubResumeBar.innerHTML = `
    <div class="hub-resume-left">
      <span class="hub-resume-tag">${escapeHtml(uiT('上次编辑', 'Last edited'))}</span>
      <span class="hub-resume-title">${escapeHtml(draft.title || 'Kettu Share')}</span>
    </div>
    <div class="hub-resume-right">
      <button type="button" class="hub-resume-cta" id="hubResumeContinueBtn">${escapeHtml(uiT('继续编辑 →', 'Continue →'))}</button>
      <button type="button" class="hub-resume-dismiss" id="hubResumeDismissBtn" aria-label="${escapeHtml(uiT('收起', 'Dismiss'))}">
        <svg class="ic-sm"><use href="#icon-close" /></svg>
      </button>
    </div>
  `
}

function renderHubRecentShares() {
  const list = Array.isArray(state.hub.recentShares) ? state.hub.recentShares : []
  if (list.length === 0) {
    hubRecentSection.hidden = true
    hubRecentList.innerHTML = ''
    return
  }
  hubRecentSection.hidden = false
  hubRecentList.innerHTML = list
    .map((item) => {
      const canReopen = Boolean(item.sessionId || item.taskId)
      return `<div class="hub-recent-item">
        <div class="hub-recent-top">
          <span class="hub-recent-fmt">${escapeHtml(item.fmt || 'PNG')}</span>
          <span class="hub-card-time">${escapeHtml(formatRelativeTime(item.at))}</span>
        </div>
        <div class="hub-recent-title" title="${escapeHtml(item.title || '')}">${escapeHtml(item.title || 'Kettu Share')}</div>
        <div class="hub-recent-actions">
          ${item.artifactId ? `<button type="button" class="hub-recent-link" data-hub-open-art="${escapeHtml(item.artifactId)}">${escapeHtml(uiT('打开 Artifact', 'Open Artifact'))}</button>` : ''}
          ${canReopen ? `<button type="button" class="hub-recent-link is-muted" data-hub-reedit-sid="${escapeHtml(item.sessionId || '')}" data-hub-reedit-tid="${escapeHtml(item.taskId || '')}">${escapeHtml(uiT('再次编辑', 'Edit Again'))}</button>` : ''}
        </div>
      </div>`
    })
    .join('')
}

function renderHubPrefsDrawer() {
  hubPrefsDrawer.hidden = !state.hubPrefsOpen
  hubPrefsToggleBtn.classList.toggle('is-open', state.hubPrefsOpen)
  if (!state.hubPrefsOpen) return

  const p = state.prefs
  const hostThemeBundle = resolveCardThemeBundle('follow', state.hostMode, state.hostTokens)
  const tokens = hostThemeBundle.tokens
  const bots = Array.isArray(state.hub.bots) ? state.hub.bots : []
  const stampChoices = [
    { id: 'deboss', label: uiT('盲压钢印', 'Blind Deboss') },
    { id: 'engraved', label: uiT('精细蚀刻', 'Fine Engraved') },
    { id: 'seal', label: uiT('居中压印', 'Centered Crest') },
    { id: 'wax', label: uiT('火漆蜡封', 'Wax Seal') },
  ]

  const botRows = bots.length
    ? bots
        .map((b) => {
          const bKey = b.id || String(b.name || '').toLowerCase()
          const avUrl = resolveBotAvatarDataUrl({ botId: b.id, botName: b.name }, p)
          const avatarHtml = avUrl
            ? `<img class="hub-bot-avatar" src="${escapeHtml(avUrl)}" alt="${escapeHtml(b.name)}" />`
            : `<span class="hub-bot-avatar-svg">${buildFoxAvatarSvg(24, tokens.accent, '#ffffff', `dr-${bKey}`)}</span>`
          return `<div class="hub-avatar-row">
            <div class="hub-avatar-who">
              ${avatarHtml}
              <div style="min-width:0">
                <div class="hub-avatar-name">@${escapeHtml(b.name || b.handle || b.id)}</div>
                <div class="hub-avatar-state">${escapeHtml(avUrl ? uiT('已记忆本地头像', 'Custom avatar saved') : uiT('官方小狐狸', 'Default fox'))}</div>
              </div>
            </div>
            <div class="hub-avatar-btns">
              <label class="hub-upload-pill">
                <span>${escapeHtml(uiT('上传', 'Upload'))}</span>
                <input type="file" accept="image/*" data-hub-bot-avatar="${escapeHtml(bKey)}" />
              </label>
              ${avUrl ? `<button type="button" class="text-action-btn" data-hub-bot-clear="${escapeHtml(bKey)}">${escapeHtml(uiT('恢复', 'Reset'))}</button>` : ''}
            </div>
          </div>`
        })
        .join('')
    : `<div class="hub-avatar-state">${escapeHtml(uiT('暂无已配置的 Bot，创建 Bot 后可在此按 Bot 独立设置头像。', 'No Bots configured yet.'))}</div>`

  const userAv = p.userAvatarDataUrl || ''
  const userInitial = escapeHtml((String(p.userName || 'U').trim()[0] || 'U').toUpperCase())
  const userAvHtml = userAv
    ? `<img class="hub-bot-avatar" src="${escapeHtml(userAv)}" alt="User" />`
    : `<span class="hub-mono-badge">${userInitial}</span>`

  const dirCardHtml = state.exportDirConfigured
    ? `<div class="hub-dir-status-card">
        <div class="hub-dir-status-head">
          <span class="hub-dir-dot"></span>
          <span>${escapeHtml(uiT('当前导出目录（已配置）', 'Default Export Folder (Configured)'))}</span>
        </div>
        <div class="hub-dir-path">${escapeHtml(state.exportDir || uiT('已在插件设置中指定', 'Configured in plugin settings'))}</div>
      </div>`
    : `<div class="hub-dir-status-card">
        <div class="hub-dir-status-head">
          <span class="hub-dir-dot is-unset"></span>
          <span>${escapeHtml(uiT('当前导出目录（未配置）', 'Default Export Folder (Not Set)'))}</span>
        </div>
        <div class="hub-dir-hint">${escapeHtml(
          uiT(
            '请前往「市场 › 已安装 › Kettu Share」选择导出目录（建议系统 Downloads 目录），即可直出 PNG / PDF / HTML。',
            'Open Marketplace › Installed › Kettu Share to pick a folder (recommended: Downloads) for direct PNG / PDF / HTML export.',
          ),
        )}</div>
      </div>`

  hubPrefsDrawerBody.innerHTML = `
    <div class="hub-pref-block">
      <div class="hub-pref-label">${escapeHtml(uiT('文件导出位置', 'Export Destination'))}</div>
      ${dirCardHtml}
    </div>

    <div class="hub-pref-block">
      <div class="hub-pref-label">${escapeHtml(uiT('默认主题', 'Default Theme'))}</div>
      <div class="hub-pref-chips">
        ${THEMES.map(
          (th) =>
            `<button type="button" class="hub-pref-chip${p.theme === th.id ? ' is-active' : ''}" data-hub-pref-theme="${th.id}">${escapeHtml(uiIsZh() ? th.name : th.enName)}</button>`,
        ).join('')}
      </div>
    </div>

    <div class="hub-pref-block">
      <div class="hub-pref-label">${escapeHtml(uiT('默认底部印记', 'Default Bottom Imprint'))}</div>
      <div class="hub-pref-chips">
        ${stampChoices
          .map(
            (st) =>
              `<button type="button" class="hub-pref-chip${p.stampStyle === st.id ? ' is-active' : ''}" data-hub-pref-stamp="${st.id}">${escapeHtml(st.label)}</button>`,
          )
          .join('')}
      </div>
    </div>

    <div class="hub-pref-block">
      <div class="hub-pref-label">${escapeHtml(uiT('默认费用货币', 'Default Currency'))}</div>
      <div class="hub-pref-chips">
        ${CURRENCIES.map(
          (c) =>
            `<button type="button" class="hub-pref-chip${p.currency === c.code ? ' is-active' : ''}" data-hub-pref-curr="${c.code}">${c.symbol} ${escapeHtml(uiIsZh() ? c.name : c.enName)}</button>`,
        ).join('')}
      </div>
    </div>

    <div class="hub-pref-block">
      <div class="hub-pref-label">${escapeHtml(uiT('按 Bot 独立头像与用户头像', 'Per-Bot & User Local Avatars'))}</div>
      <div class="hub-avatar-note">${escapeHtml(
        uiT(
          '提示：Kettu 插件 API 暂未开放读取 Bot 头像；上传一次后会按对应 Bot 自动记住在本地缓存中（≤64KB），各 Bot 互不串台。',
          "Note: Kettu's plugin API doesn't expose Bot avatars yet. Upload once per Bot to remember it locally (≤64KB).",
        ),
      )}</div>
      <div class="hub-avatar-list">
        ${botRows}
        <div class="hub-avatar-row">
          <div class="hub-avatar-who">
            ${userAvHtml}
            <div style="min-width:0">
              <div class="hub-avatar-name">${escapeHtml(p.userName || uiT('我的头像', 'Your Avatar'))}</div>
              <div class="hub-avatar-state">${escapeHtml(userAv ? uiT('已记忆本地头像', 'Custom avatar saved') : uiT('默认首字母', 'Default initial'))}</div>
            </div>
          </div>
          <div class="hub-avatar-btns">
            <label class="hub-upload-pill">
              <span>${escapeHtml(uiT('上传', 'Upload'))}</span>
              <input type="file" accept="image/*" data-hub-user-avatar="1" />
            </label>
            ${userAv ? `<button type="button" class="text-action-btn" data-hub-user-clear="1">${escapeHtml(uiT('恢复', 'Reset'))}</button>` : ''}
          </div>
        </div>
      </div>
    </div>
  `
}

function renderHub() {
  applyLocaleToDom()
  renderHubExportDirBanner()
  renderHubResumeBar()
  renderHubPrefsDrawer()

  const allItems = buildUnifiedHubItems()
  const isEmpty = allItems.length === 0
  hubPopulatedBody.hidden = isEmpty
  hubEmptyBody.hidden = !isEmpty

  if (isEmpty) {
    hubEmptyEmblem.innerHTML = buildEmptyHubFoxEmblemSvg(state.hostMode, `em-${++svgCounter}`, state.hostTokens)
    return
  }

  const botCount = allItems.filter((x) => x.scenario === 'bot').length
  const projCount = allItems.filter((x) => x.scenario === 'project').length
  const wfCount = allItems.filter((x) => x.scenario === 'workflow').length
  hubCountAll.textContent = String(allItems.length)
  hubCountBot.textContent = String(botCount)
  hubCountProject.textContent = String(projCount)
  hubCountWorkflow.textContent = String(wfCount)

  hubTypeTabs.querySelectorAll('[data-hub-filter]').forEach((btn) => {
    const on = btn.dataset.hubFilter === state.hubFilter
    btn.classList.toggle('is-active', on)
    btn.setAttribute('aria-selected', String(on))
  })

  const q = state.hubQuery.trim().toLowerCase()
  hubSearchClearBtn.hidden = !q

  const filtered = allItems.filter((item) => {
    if (state.hubFilter !== 'all' && item.scenario !== state.hubFilter) return false
    if (!q) return true
    const hay = [item.title, item.botName, item.projectName, item.branch, item.workflow, item.agent, item.model]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })

  const tokens = resolveCardThemeBundle('follow', state.hostMode, state.hostTokens).tokens

  if (filtered.length === 0) {
    hubSessionGrid.innerHTML = `<div class="hub-search-empty"><span>${escapeHtml(
      uiT('没有匹配的会话或工作流', 'No matching sessions or workflows'),
    )}</span><button type="button" class="subtle-btn" id="hubResetFilterBtn">${escapeHtml(uiT('重置筛选', 'Reset filters'))}</button></div>`
  } else {
    hubSessionGrid.innerHTML = filtered
      .map((item) => {
        const timeStr = formatRelativeTime(item.updatedAt)
        const ctaText = uiT('制作卡片', 'Open')
        if (item.scenario === 'workflow') {
          const dots = (item.steps || [])
            .slice(0, 6)
            .map((st) => `<span class="hub-wf-dot${st.state === 'done' ? '' : ' is-pending'}"></span>`)
            .join('')
          return `<button type="button" class="hub-card" data-hub-open-kind="task" data-hub-open-id="${escapeHtml(item.id)}">
            <div class="hub-card-top">
              <div class="hub-card-identity">
                <span class="hub-mono-badge is-workflow">WF</span>
                <span class="hub-card-source">${escapeHtml(item.workflow || 'Workflow')}</span>
                ${item.projectName ? `<span class="hub-card-branch">${escapeHtml(item.projectName)}</span>` : ''}
              </div>
              <span class="hub-card-time">${escapeHtml(timeStr)}</span>
            </div>
            <div class="hub-card-title">${escapeHtml(item.title)}</div>
            <div class="hub-card-foot">
              <div class="hub-card-tags">
                ${dots ? `<span class="hub-wf-dots">${dots}</span>` : ''}
                <span class="hub-meta-pill">${item.doneCount}/${item.stepCount} ${escapeHtml(uiT('阶段', 'steps'))}</span>
                ${item.branch ? `<span class="hub-meta-pill">⎇ ${escapeHtml(item.branch)}</span>` : ''}
              </div>
              <span class="hub-card-cta">${escapeHtml(ctaText)} →</span>
            </div>
          </button>`
        }

        if (item.scenario === 'project') {
          const ag = getAgentBadgeMeta(item.agent)
          return `<button type="button" class="hub-card" data-hub-open-kind="session" data-hub-open-id="${escapeHtml(item.id)}">
            <div class="hub-card-top">
              <div class="hub-card-identity">
                <span class="hub-mono-badge ${ag.cls}">${ag.abbr}</span>
                <span class="hub-card-source">${escapeHtml(item.projectName || 'Project')}</span>
                ${item.branch ? `<span class="hub-card-branch">⎇ ${escapeHtml(item.branch)}</span>` : ''}
              </div>
              <span class="hub-card-time">${escapeHtml(timeStr)}</span>
            </div>
            <div class="hub-card-title">${escapeHtml(item.title)}</div>
            <div class="hub-card-foot">
              <div class="hub-card-tags">
                <span class="hub-meta-pill">${escapeHtml(ag.label)}</span>
                ${item.prLabel ? `<span class="hub-meta-pill is-pr">${escapeHtml(item.prLabel)}</span>` : ''}
                ${item.model ? `<span class="hub-meta-pill">${escapeHtml(item.model)}</span>` : ''}
              </div>
              <span class="hub-card-cta">${escapeHtml(ctaText)} →</span>
            </div>
          </button>`
        }

        // Bot chat
        const avUrl = resolveBotAvatarDataUrl({ botId: item.botId, botName: item.botName }, state.prefs)
        const avatarHtml = avUrl
          ? `<img class="hub-bot-avatar" src="${escapeHtml(avUrl)}" alt="${escapeHtml(item.botName || 'Bot')}" />`
          : `<span class="hub-bot-avatar-svg">${buildFoxAvatarSvg(24, tokens.accent, '#ffffff', `hc-${item.id.slice(0, 8)}`)}</span>`
        return `<button type="button" class="hub-card" data-hub-open-kind="session" data-hub-open-id="${escapeHtml(item.id)}">
          <div class="hub-card-top">
            <div class="hub-card-identity">
              ${avatarHtml}
              <span class="hub-card-source">@${escapeHtml(item.botName || 'Kettu')}</span>
            </div>
            <span class="hub-card-time">${escapeHtml(timeStr)}</span>
          </div>
          <div class="hub-card-title">${escapeHtml(item.title)}</div>
          <div class="hub-card-foot">
            <div class="hub-card-tags">
              <span class="hub-meta-pill">Bot</span>
              ${item.model ? `<span class="hub-meta-pill">${escapeHtml(item.model)}</span>` : ''}
            </div>
            <span class="hub-card-cta">${escapeHtml(ctaText)} →</span>
          </div>
        </button>`
      })
      .join('')
  }

  renderHubRecentShares()
}

// ============================================================================
// Sync Studio Controls With State
// ============================================================================

function syncSegActive(containerId, val) {
  const el = document.getElementById(containerId)
  if (!el) return
  el.querySelectorAll('[data-val]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.val === String(val))
  })
}

function syncAllControlsFromState() {
  applyLocaleToDom()
  const p = state.prefs
  const ctx = getContext()
  const resolvedTitleBar = p.titleBar === 'auto' ? (ctx.defaultTitleBar || 'macos') : p.titleBar
  studioShell.dataset.viewMode = state.view
  backHubBtn.hidden = state.view === 'share-pane'
  backSessionBtn.hidden = state.view === 'share-pane' || !ctx.sessionId || Boolean(ctx.isSample)

  cardTitleInput.value = state.cardTitle
  workflowRibbonToggleRow.hidden = ctx.scenario !== 'workflow'
  toggleWorkflowRibbon.checked = p.showWorkflowRibbon !== false
  toggleTools.checked = p.showTools === true
  toggleMeta.checked = p.showMeta !== false

  toggleToolsSub.textContent =
    ctx.scenario === 'bot'
      ? uiT('折叠展示联网搜索与命令记录', 'Show compact search and command activity')
      : uiT('展示 Read / Edit / Bash 执行轨迹与验收状态', 'Show Read / Edit / Bash tool traces & status')
  identityToggleTitle.textContent =
    ctx.scenario === 'bot'
      ? uiT('显示 Bot 名称与头像', 'Show Bot Name & Avatar')
      : uiT('显示执行 Agent 与用户身份', 'Show Agent & User Identity')
  identityToggleSub.textContent =
    ctx.scenario === 'bot'
      ? uiT('类似聊天窗口展示发送者身份', 'Display sender headers like a chat thread')
      : uiT('自动展示 Claude Code / Antigravity / Codex 徽标', 'Auto-badge Claude Code, Antigravity, Codex, etc.')

  widthValLabel.textContent = `${p.width} px`
  syncSegActive('backdropControl', p.backdrop)
  syncSegActive('widthControl', p.width)
  syncSegActive('tableOverflowControl', p.tableOverflow)
  syncSegActive('codeOverflowControl', p.codeOverflow)
  syncSegActive('fontControl', p.font)
  syncSegActive('titleBarControl', resolvedTitleBar)
  syncSegActive('layoutControl', p.layout)
  syncSegActive('metaPlacementControl', p.metaPlacement)
  syncSegActive('tokenFormatControl', p.tokenFormat)
  syncSegActive('currencyModeControl', p.currencyMode)
  syncSegActive('stampStyleControl', p.stampStyle)
  syncSegActive('stampDepthControl', p.stampDepth)

  toggleIdentity.checked = p.showIdentity !== false
  identitySubOptions.classList.toggle('is-disabled', !toggleIdentity.checked)
  botNameInput.value = p.botName || ''
  botNameInput.placeholder = ctx.botName || uiT('自动识别', 'Auto-detected')
  userNameInput.value = p.userName || 'You'
  toggleAvatars.checked = p.showAvatars !== false

  placementTip.textContent = getPlacementTip(p.metaPlacement)
  document.querySelectorAll('#specChips [data-spec], #perfChips [data-spec]').forEach((btn) => {
    btn.classList.toggle('is-on', p[btn.dataset.spec] !== false)
  })
  tokenDetailWrap.hidden = p.showTokens === false

  toggleCost.checked = p.showCost !== false
  costSubOptions.classList.toggle('is-disabled', !toggleCost.checked)
  renderCurrencyControls()

  toggleImprint.checked = p.showImprint !== false
  imprintSubOptions.style.display = toggleImprint.checked ? '' : 'none'
  imprintTitleInput.value = p.imprintTitle || 'SHARED VIA KETTU'
  imprintSubInput.value = p.imprintSub == null ? 'WHERE THOUGHTS BECOME ACTION' : p.imprintSub
  toggleStampDate.checked = p.showStampDate !== false

  renderThemeGrid()
  renderWaxColors()
  renderSloganPresets()
  renderContentPresets()
  renderSessionSelector()
  renderChecklist()
  renderExportDock()
}

function renderSessionSelector() {
  const b = state.bundle
  const sessions = (b && b.recentSessions) || state.hub.recentSessions || []
  const tasks = (b && b.recentTasks) || state.hub.recentTasks || []
  const opts = []
  if (sessions.length > 0) {
    opts.push(
      `<optgroup label="${escapeHtml(uiT('最近会话', 'Recent Sessions'))}">${sessions
        .map((s) => {
          const prefix =
            s.origin === 'bot_main' || s.origin === 'bot_work'
              ? '[Bot] '
              : s.origin === 'task'
                ? uiT('[流] ', '[WF] ')
                : ''
          return `<option value="s:${escapeHtml(s.id)}">${escapeHtml(prefix + s.title)}</option>`
        })
        .join('')}</optgroup>`,
    )
  }
  if (tasks.length > 0) {
    opts.push(
      `<optgroup label="${escapeHtml(uiT('工作流任务', 'Workflow Tasks'))}">${tasks
        .map(
          (tk) =>
            `<option value="t:${escapeHtml(tk.id)}">${escapeHtml(uiT('[工作流] ', '[Workflow] ') + tk.title)} (${tk.stepCount}${uiT('步', ' steps')})</option>`,
        )
        .join('')}</optgroup>`,
    )
  }
  const ctx = getContext()
  if (opts.length === 0) {
    sessionSelect.innerHTML = `<option value="">${escapeHtml(ctx.isSample ? ctx.title : uiT('暂无可用会话', 'No sessions available'))}</option>`
    return
  }
  sessionSelect.innerHTML = opts.join('')
  const curVal = ctx.taskId ? `t:${ctx.taskId}` : ctx.sessionId ? `s:${ctx.sessionId}` : ''
  if (curVal) {
    if (![...sessionSelect.options].some((o) => o.value === curVal)) {
      const opt = document.createElement('option')
      opt.value = curVal
      opt.textContent = ctx.title || uiT('当前会话', 'Current session')
      sessionSelect.prepend(opt)
    }
    sessionSelect.value = curVal
  }
}

function renderThemeGrid() {
  const hostBundle = resolveCardThemeBundle('follow', state.hostMode, state.hostTokens)
  themeGrid.innerHTML = THEMES.map((t) => {
    const active = state.prefs.theme === t.id
    const dots =
      t.id === 'follow'
        ? [hostBundle.tokens.bg, hostBundle.tokens.accent]
        : t.dots
    return `<button type="button" class="theme-swatch-btn${t.full ? ' is-full' : ''}${active ? ' is-active' : ''}" data-theme-id="${t.id}">
      <span class="swatch-dots"><span class="swatch-dot" style="background:${dots[0]}"></span><span class="swatch-dot" style="background:${dots[1]}"></span></span>
      <span>${escapeHtml(uiIsZh() ? t.name : t.enName)}</span>
    </button>`
  }).join('')
}

function renderWaxColors() {
  waxColorControl.innerHTML = WAX_PIGMENTS.map((w) => {
    const active = state.prefs.waxColor === w.id
    return `<button type="button" class="wax-chip${active ? ' is-active' : ''}" data-wax-id="${w.id}">
      <span class="wax-dot" style="background:${w.swatch}"></span><span>${escapeHtml(uiIsZh() ? w.name : w.enName)}</span>
    </button>`
  }).join('')
  waxColorGroup.hidden = state.prefs.stampStyle !== 'wax'
}

function renderSloganPresets() {
  sloganPresets.innerHTML = SLOGAN_PRESETS.map((p, idx) => {
    const active = state.prefs.imprintTitle === p.main && state.prefs.imprintSub === p.sub
    return `<button type="button" class="slogan-preset-btn${active ? ' is-active' : ''}" data-slogan-idx="${idx}">
      <span class="sp-main">${escapeHtml(p.main)}</span>
      <span class="sp-sub">${escapeHtml(p.sub)}</span>
    </button>`
  }).join('')
}

function renderCurrencyControls() {
  const cur = state.prefs.currency || 'USD'
  currencyControl.innerHTML = CURRENCIES.map((c) => {
    const active = cur === c.code
    return `<button type="button" class="curr-btn${active ? ' is-active' : ''}" data-curr="${c.code}">${c.symbol} ${escapeHtml(uiIsZh() ? c.name : c.enName)}</button>`
  }).join('')
  currencyModeWrap.hidden = cur === 'USD'
  fxCode.textContent = cur
  const currObj = CURRENCIES.find((c) => c.code === cur) || CURRENCIES[0]
  const rate = (state.prefs.fxRates && state.prefs.fxRates[cur]) || currObj.rate
  fxRateInput.value = String(rate)
}

function renderContentPresets() {
  const ctx = getContext()
  if (ctx.scenario === 'workflow') {
    contentPresetRow.innerHTML = `
      <button type="button" class="pill-btn" data-preset="only-trigger">${escapeHtml(uiT('仅当前步骤产出', 'Current Step Output'))}</button>
      <button type="button" class="pill-btn" data-preset="trigger-pair">${escapeHtml(uiT('本步骤问答', 'Step Q&A'))}</button>
      <button type="button" class="pill-btn" data-preset="wf-summary">${escapeHtml(uiT('各阶段结论（工作流战报）', 'Stage Summary Report'))}</button>
      <button type="button" class="pill-btn" data-preset="wf-all">${escapeHtml(uiT('整条工作流全部', 'Entire Workflow'))}</button>
    `
  } else {
    contentPresetRow.innerHTML = `
      <button type="button" class="pill-btn" data-preset="only-trigger">${escapeHtml(uiT('仅当前回复', 'Triggered Reply'))}</button>
      <button type="button" class="pill-btn" data-preset="trigger-pair">${escapeHtml(uiT('含对应指令', 'Include Prompt'))}</button>
      <button type="button" class="pill-btn" data-preset="expand-prev">${escapeHtml(uiT('↑ 往上加 1 轮', '↑ Add Prev Turn'))}</button>
      <button type="button" class="pill-btn" data-preset="expand-next">${escapeHtml(uiT('↓ 往下加 1 轮', '↓ Add Next Turn'))}</button>
    `
  }
}

function renderChecklist() {
  const msgs = getMessages()
  const isWf = getContext().scenario === 'workflow'
  if (state.selectionSnippet) {
    selectedPillsWrap.innerHTML = `<span class="sel-pill"><span class="sel-pill-seq">${escapeHtml(uiT('片段', 'Clip'))}</span><span>${escapeHtml(state.selectionSnippet.slice(0, 20))}…</span><button type="button" class="sel-pill-rm" data-clear-snippet="1" title="${escapeHtml(uiT('取消片段', 'Clear snippet'))}">×</button></span>`
    selectedCountBadge.textContent = uiT('摘录片段', 'Snippet')
    wordCountMeta.textContent = uiT(`约 ${state.selectionSnippet.length} 字`, `~${state.selectionSnippet.length} chars`)
    pickerCountPill.textContent = uiT('片段', 'Clip')
    return
  }
  const selected = msgs.filter((m) => state.selectedIds.has(m.id))
  const chars = selected.reduce((sum, m) => sum + String(m.markdown || '').replace(/\s+/g, '').length, 0)
  selectedCountBadge.textContent = uiT(`已选 ${selected.length} 条`, `${selected.length} selected`)
  wordCountMeta.textContent = uiT(`约 ${chars} 字`, `~${chars} chars`)
  pickerCountPill.textContent = `${selected.length}/${msgs.length}`

  if (selected.length === 0) {
    selectedPillsWrap.innerHTML = `<span class="group-meta">${escapeHtml(uiT('暂未选择消息，请点击上方按钮在对话画布中点选', 'No messages selected yet. Use the picker above to choose.'))}</span>`
  } else {
    selectedPillsWrap.innerHTML = selected
      .map(
        (m, idx) => `<span class="sel-pill" title="${escapeHtml(m.shortTitle || '')}">
          <span class="sel-pill-seq">#${idx + 1}</span>
          <span>${isWf ? `Step ${m.stepNum} · ${escapeHtml(m.stepName || '')}` : uiT(`第 ${m.turn} 轮 · ${m.role === 'user' ? '问' : '答'}`, `Turn ${m.turn} · ${m.role === 'user' ? 'Q' : 'A'}`)}</span>
          <button type="button" class="sel-pill-rm" data-remove-msg="${escapeHtml(m.id)}" title="${escapeHtml(uiT('移除', 'Remove'))}">×</button>
        </span>`,
      )
      .join('')
  }
}

function renderExportDock() {
  const cfg = getFormatMeta(state.prefs.format)
  primaryExportLabel.textContent = cfg.label
  secondaryExportBtn.textContent = cfg.secondary
  document.querySelectorAll('#formatBar .fmt-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.fmt === state.prefs.format)
  })
  const opt = cfg.options[0]
  const pills = opt.vals
    .map(
      (item) =>
        `<button type="button" class="fmt-mini-pill${state.prefs[opt.key] === item.v ? ' is-active' : ''}" data-opt-key="${opt.key}" data-opt-val="${item.v}">${escapeHtml(item.t)}</button>`,
    )
    .join('')
  fmtDetailRow.innerHTML = `<span class="fmt-detail-hint" title="${escapeHtml(cfg.hint)}">${escapeHtml(cfg.hint)}</span><div class="fmt-mini-pills">${pills}</div>`
}

// ============================================================================
// Live Share Card Rendering + Static Anti-Clipping Engine (WYSIWYG)
// ============================================================================

function measureTableNaturalWidth(tableEl) {
  const probe = tableEl.cloneNode(true)
  probe.style.position = 'fixed'
  probe.style.left = '-99999px'
  probe.style.top = '0'
  probe.style.width = 'max-content'
  probe.style.maxWidth = 'none'
  probe.style.visibility = 'hidden'
  probe.style.margin = '0'
  probe.style.fontFamily = getComputedStyle(tableEl).fontFamily
  probe.style.fontSize = getComputedStyle(tableEl).fontSize
  probe.querySelectorAll('th, td').forEach((cell) => {
    cell.style.whiteSpace = 'nowrap'
    cell.style.padding = '7px 11px'
  })
  document.body.appendChild(probe)
  const w = Math.ceil(probe.getBoundingClientRect().width)
  document.body.removeChild(probe)
  return w
}

function buildCardifiedTableEl(tableEl) {
  const headers = [...tableEl.querySelectorAll('thead th')].map((th) => th.textContent.trim())
  const rows = [...tableEl.querySelectorAll('tbody tr')]
  const wrap = document.createElement('div')
  wrap.className = 'c-table-cards'
  wrap.innerHTML = rows
    .map((tr) => {
      const cells = [...tr.querySelectorAll('td')].map((td) => td.innerHTML.trim())
      if (!cells.length) return ''
      const hasSecondTag = cells.length >= 3 && cells[1].replace(/<[^>]+>/g, '').length <= 24
      const startIdx = hasSecondTag ? 2 : 1
      const kvHtml = cells
        .slice(startIdx)
        .map(
          (val, idx) =>
            `<div class="c-tcard-kv"><span class="c-tcard-k">${escapeHtml(headers[startIdx + idx] || uiT(`列 ${startIdx + idx + 1}`, `Col ${startIdx + idx + 1}`))}</span><span class="c-tcard-v">${val}</span></div>`,
        )
        .join('')
      return `<div class="c-tcard"><div class="c-tcard-head"><span class="c-tcard-title">${cells[0]}</span>${hasSecondTag ? `<span class="c-tcard-tag">${cells[1]}</span>` : ''}</div><div class="c-tcard-grid">${kvHtml}</div></div>`
    })
    .join('')
  return wrap
}

function transformCodeToLineNumberedWrap(preEl, markWrapped, wrapLines = true) {
  const isDiff = preEl.dataset.lang === 'diff'
  let raw = ''
  const existingLines = preEl.querySelectorAll('.c-code-txt')
  if (existingLines.length > 0) {
    raw = [...existingLines].map((n) => n.textContent || '').join('\n')
  } else {
    raw = preEl.textContent || ''
  }
  preEl.classList.remove('is-static-wrap', 'is-diff-scroll')
  preEl.classList.add(wrapLines ? 'is-static-wrap' : 'is-diff-scroll')
  preEl.innerHTML = renderCodeLinesHtml(raw, isDiff)

  if (markWrapped) {
    const bar = preEl.closest('.c-code-wrap')?.querySelector('.c-code-bar')
    if (bar && !bar.querySelector('.c-code-badge')) {
      const right = bar.querySelector('.c-code-bar-right') || bar.lastElementChild
      if (right) {
        const badge = document.createElement('span')
        badge.className = 'c-code-badge'
        badge.textContent = uiT('已带行号折行', 'Wrapped')
        right.appendChild(badge)
      }
    }
  }
}

function applyStaticOverflowProtection(effectiveTheme) {
  const p = state.prefs
  const isStatic = p.format === 'png' || p.format === 'pdf'
  const baseWidth = Number(p.width || 640)
  const MAX_EXPAND_W = 1080

  shareCard.style.width = `${baseWidth}px`
  shareCard.dataset.width = String(baseWidth)

  const tables = [...cardMessages.querySelectorAll('table.c-table')]
  const pres = [...cardMessages.querySelectorAll('pre.c-code-pre')]

  const fallbackInnerW = (inQQ, cardW) =>
    inQQ ? Math.floor((cardW - (cardW <= 440 ? 36 : 56) - 44) * 0.86 - 30) : cardW - (cardW <= 440 ? 36 : 56)

  const tableMeasurements = tables.map((tbl) => {
    const inQQ = Boolean(tbl.closest('.c-qq-bubble'))
    const availW = tbl.parentElement && tbl.parentElement.clientWidth > 40 ? tbl.parentElement.clientWidth : fallbackInnerW(inQQ, baseWidth)
    const natW = measureTableNaturalWidth(tbl)
    const inset = baseWidth - availW
    const neededCardW = inQQ ? Math.ceil((natW + 46) / 0.86 + 56) : Math.ceil(natW + inset + 6)
    return { tbl, inQQ, availW, natW, overflowing: natW > availW + 6, neededCardW }
  })

  const codeMeasurements = pres.map((pre) => {
    const inQQ = Boolean(pre.closest('.c-qq-bubble'))
    const availW = pre.clientWidth > 40 ? pre.clientWidth : fallbackInnerW(inQQ, baseWidth)
    const scrollW = pre.scrollWidth > 0 ? pre.scrollWidth : availW
    const overflowPx = Math.max(0, scrollW - availW)
    const neededCardW = overflowPx > 2 ? Math.ceil(baseWidth + (inQQ ? overflowPx / 0.86 : overflowPx) + 14) : baseWidth
    return { pre, inQQ, availW, scrollW, overflowing: overflowPx > 2, neededCardW }
  })

  const wideTables = tableMeasurements.filter((m) => m.overflowing)
  const wideCodes = codeMeasurements.filter((m) => m.overflowing)

  let effectiveWidth = baseWidth
  if (isStatic) {
    if (p.tableOverflow === 'expand' && wideTables.length) {
      const req = Math.max(...wideTables.map((m) => m.neededCardW))
      effectiveWidth = Math.max(effectiveWidth, Math.min(MAX_EXPAND_W, Math.ceil(req / 20) * 20))
    }
    if (p.codeOverflow === 'expand' && wideCodes.length) {
      const req = Math.max(...wideCodes.map((m) => m.neededCardW))
      effectiveWidth = Math.max(effectiveWidth, Math.min(MAX_EXPAND_W, Math.ceil(req / 20) * 20))
    }
  }

  state.effectiveWidth = effectiveWidth
  shareCard.style.width = `${effectiveWidth}px`
  shareCard.dataset.width = String(effectiveWidth <= 440 ? 440 : effectiveWidth)

  let tableMinScale = 1
  let codeMinFont = 12

  for (const tm of tableMeasurements) {
    const tbl = tm.tbl
    if (!isStatic) {
      const scroller = document.createElement('div')
      scroller.className = 'c-table-scroll'
      tbl.parentNode.insertBefore(scroller, tbl)
      scroller.appendChild(tbl)
      continue
    }
    const curAvailW = tbl.parentElement && tbl.parentElement.clientWidth > 40 ? tbl.parentElement.clientWidth : fallbackInnerW(tm.inQQ, effectiveWidth)
    const stillOver = tm.natW > curAvailW + 6
    if (p.tableOverflow === 'auto-card' && stillOver) {
      tbl.parentNode.replaceChild(buildCardifiedTableEl(tbl), tbl)
    } else if ((p.tableOverflow === 'fit' || p.tableOverflow === 'expand') && stillOver) {
      const ratio = Math.max(0.54, curAvailW / tm.natW)
      tableMinScale = Math.min(tableMinScale, ratio)
      const stage = document.createElement('div')
      stage.className = 'c-table-fit-stage'
      const inner = document.createElement('div')
      inner.className = 'c-table-fit-inner'
      inner.style.width = `${tm.natW}px`
      tbl.style.width = `${tm.natW}px`
      tbl.querySelectorAll('th, td').forEach((c) => {
        c.style.whiteSpace = 'nowrap'
      })
      tbl.parentNode.insertBefore(stage, tbl)
      inner.appendChild(tbl)
      stage.appendChild(inner)
      const natH = inner.offsetHeight
      inner.style.transform = `scale(${ratio.toFixed(4)})`
      stage.style.height = `${Math.ceil(natH * ratio) + 2}px`
    }
  }

  for (const cm of codeMeasurements) {
    const pre = cm.pre
    if (!isStatic) {
      const bar = pre.closest('.c-code-wrap')?.querySelector('.c-code-bar')
      if (bar && !bar.querySelector('.c-code-copy-pill')) {
        const right = bar.querySelector('.c-code-bar-right') || bar.lastElementChild
        if (right) {
          const pill = document.createElement('span')
          pill.className = 'c-code-copy-pill'
          pill.textContent = uiT('横向滚动 · 复制', 'Scroll · Copy')
          right.appendChild(pill)
        }
      }
      if (pre.dataset.lang === 'diff') transformCodeToLineNumberedWrap(pre, false, false)
      continue
    }

    const curAvailW = pre.clientWidth > 40 ? pre.clientWidth : fallbackInnerW(cm.inQQ, effectiveWidth)
    const curOver = (pre.scrollWidth || cm.scrollW) > curAvailW + 2
    if (p.codeOverflow === 'wrap') {
      transformCodeToLineNumberedWrap(pre, curOver, true)
    } else if (p.codeOverflow === 'scale') {
      if (curOver) {
        const ratio = curAvailW / Math.max(1, pre.scrollWidth)
        const nextFs = Math.max(9.5, Math.floor(12 * ratio * 10) / 10)
        pre.style.fontSize = `${nextFs}px`
        codeMinFont = Math.min(codeMinFont, nextFs)
        if (pre.scrollWidth > curAvailW + 2) {
          transformCodeToLineNumberedWrap(pre, true, true)
        }
      }
    } else if (p.codeOverflow === 'expand') {
      if (curOver) {
        transformCodeToLineNumberedWrap(pre, true, true)
      } else if (pre.dataset.lang === 'diff') {
        transformCodeToLineNumberedWrap(pre, false, false)
      }
    }
  }

  state.overflowReport = {
    isStatic,
    wideTables: wideTables.length,
    wideCodes: wideCodes.length,
    expanded: effectiveWidth > baseWidth,
    baseWidth,
    effectiveWidth,
    tableMinScale,
    codeMinFont,
  }

  const themeBundle = resolveCardThemeBundle(p.theme, state.hostMode, state.hostTokens)
  const imp = buildImprintBundle({
    showImprint: p.showImprint !== false,
    effectiveTheme: themeBundle.id,
    themeBundle,
    hostMode: state.hostMode,
    hostTokens: state.hostTokens,
    stampStyle: p.stampStyle,
    stampDepth: p.stampDepth,
    waxColor: p.waxColor,
    imprintTitle: p.imprintTitle,
    imprintSub: p.imprintSub,
    showStampDate: p.showStampDate !== false,
    dateStamp: formatDateStamp(Date.now()),
    width: effectiveWidth,
    uid: String(++svgCounter),
  })
  state.lastImprintBundle = imp
  cardImprint.innerHTML = imp.html
  renderOverflowDiagnosticBar()
}

function renderOverflowDiagnosticBar() {
  if (state.stageMode === 'picker') {
    stageOverflowBar.hidden = true
    return
  }
  const r = state.overflowReport
  const p = state.prefs
  if (!r || (r.wideTables === 0 && r.wideCodes === 0 && !(p.format === 'pdf' && p.pdfMode === 'a4'))) {
    stageOverflowBar.hidden = true
    return
  }
  stageOverflowBar.hidden = false
  if (!r.isStatic) {
    const items = []
    if (r.wideTables) items.push(uiT(`${r.wideTables} 个宽表`, `${r.wideTables} wide table(s)`))
    if (r.wideCodes) items.push(uiT(`${r.wideCodes} 处长代码`, `${r.wideCodes} long code block(s)`))
    stageOverflowBar.innerHTML = `<div class="ov-status"><span class="ov-dot is-info"></span><span>${escapeHtml(
      uiT(
        `交互式格式（${p.format.toUpperCase()}）：检测到的 ${items.join('、')} 原生支持横向滚动与一键复制。`,
        `Interactive (${p.format.toUpperCase()}): ${items.join(', ')} use native horizontal scroll & copy.`,
      ),
    )}</span></div>`
    return
  }
  const parts = []
  if (r.wideTables) {
    const td =
      p.tableOverflow === 'auto-card'
        ? uiT('已卡片重排', 'cardified')
        : p.tableOverflow === 'expand'
          ? uiT(`拓宽至 ${r.effectiveWidth}px`, `widened to ${r.effectiveWidth}px`)
          : uiT(`等比缩放 ${Math.round(r.tableMinScale * 100)}%`, `scaled ${Math.round(r.tableMinScale * 100)}%`)
    parts.push(uiT(`${r.wideTables} 个宽表（${td}）`, `${r.wideTables} table(s) (${td})`))
  }
  if (r.wideCodes) {
    const cd =
      p.codeOverflow === 'wrap'
        ? uiT('带行号折行', 'line-wrapped')
        : p.codeOverflow === 'expand'
          ? uiT(`拓宽至 ${r.effectiveWidth}px`, `widened to ${r.effectiveWidth}px`)
          : uiT(`缩字至 ${r.codeMinFont}px`, `font ${r.codeMinFont}px`)
    parts.push(uiT(`${r.wideCodes} 处长代码（${cd}）`, `${r.wideCodes} code block(s) (${cd})`))
  }
  if (p.format === 'pdf' && p.pdfMode === 'a4') {
    parts.push(uiT('A4 智能防劈裂分页', 'A4 anti-split pagination'))
  }
  const warnSmall = p.tableOverflow === 'fit' && r.tableMinScale < 0.72
  const tableBtns = r.wideTables
    ? `<div class="ov-quick-group"><span class="ov-quick-label">${escapeHtml(uiT('宽表', 'Tables'))}</span>
        <button type="button" class="ov-qbtn${p.tableOverflow === 'auto-card' ? ' is-active' : ''}" data-ov-table="auto-card">${escapeHtml(uiT('卡片重排', 'Cardify'))}</button>
        <button type="button" class="ov-qbtn${p.tableOverflow === 'expand' ? ' is-active' : ''}" data-ov-table="expand">${escapeHtml(uiT('自动拓宽', 'Widen'))}</button>
        <button type="button" class="ov-qbtn${p.tableOverflow === 'fit' ? ' is-active' : ''}" data-ov-table="fit">${escapeHtml(uiT('等比缩放', 'Fit'))}</button>
      </div>`
    : ''
  const codeBtns = r.wideCodes
    ? `<div class="ov-quick-group"><span class="ov-quick-label">${escapeHtml(uiT('代码', 'Code'))}</span>
        <button type="button" class="ov-qbtn${p.codeOverflow === 'wrap' ? ' is-active' : ''}" data-ov-code="wrap">${escapeHtml(uiT('行号折行', 'Wrap'))}</button>
        <button type="button" class="ov-qbtn${p.codeOverflow === 'expand' ? ' is-active' : ''}" data-ov-code="expand">${escapeHtml(uiT('自动拓宽', 'Widen'))}</button>
        <button type="button" class="ov-qbtn${p.codeOverflow === 'scale' ? ' is-active' : ''}" data-ov-code="scale">${escapeHtml(uiT('缩字防裁', 'Shrink'))}</button>
      </div>`
    : ''
  stageOverflowBar.innerHTML = `<div class="ov-status"><span class="ov-dot${warnSmall ? ' is-warn' : ''}"></span><span>${escapeHtml(
    uiT('静态防截断已生效：', 'Anti-clipping active: '),
  )}${escapeHtml(parts.join(' · '))}</span></div><div class="ov-quick-controls">${tableBtns}${codeBtns}</div>`
}

function renderStageNeighborBars() {
  const msgs = getMessages()
  const isWf = getContext().scenario === 'workflow'
  if (state.selectionSnippet || state.selectedIds.size === 0 || msgs.length === 0) {
    stagePrevBar.innerHTML = ''
    stageNextBar.innerHTML = ''
    return
  }
  const turns = msgs.filter((m) => state.selectedIds.has(m.id)).map((m) => m.turn)
  const minT = Math.min(...turns)
  const maxT = Math.max(...turns)
  const lastTurn = Math.max(...msgs.map((m) => m.turn))
  const cut = (s) => (s && s.length > 20 ? `${s.slice(0, 20)}…` : s || '')

  if (minT > 1) {
    const prevMsg = msgs.find((m) => m.turn === minT - 1 && (isWf ? m.isStepOutput : m.role === 'user')) || msgs.find((m) => m.turn === minT - 1)
    const label = isWf
      ? uiT(`+ 向上带入 Step ${minT - 1}：`, `+ Include Step ${minT - 1}: `)
      : uiT(`+ 向上带入第 ${minT - 1} 轮：`, `+ Include Turn ${minT - 1}: `)
    stagePrevBar.innerHTML = `<button type="button" class="neighbor-ghost-btn" data-neighbor-turn="${minT - 1}">${escapeHtml(label)}${escapeHtml(cut(prevMsg && prevMsg.shortTitle))}</button>`
  } else {
    stagePrevBar.innerHTML = ''
  }

  if (maxT < lastTurn) {
    const nextMsg = msgs.find((m) => m.turn === maxT + 1 && (isWf ? m.isStepOutput : m.role === 'user')) || msgs.find((m) => m.turn === maxT + 1)
    const label = isWf
      ? uiT(`+ 向下带入 Step ${maxT + 1}：`, `+ Include Step ${maxT + 1}: `)
      : uiT(`+ 向下带入第 ${maxT + 1} 轮：`, `+ Include Turn ${maxT + 1}: `)
    stageNextBar.innerHTML = `<button type="button" class="neighbor-ghost-btn" data-neighbor-turn="${maxT + 1}">${escapeHtml(label)}${escapeHtml(cut(nextMsg && nextMsg.shortTitle))}</button>`
  } else {
    stageNextBar.innerHTML = ''
  }
}

function renderCard() {
  const p = state.prefs
  const ctx = getContext()
  const items = getActiveItems()
  const themeBundle = resolveCardThemeBundle(p.theme, state.hostMode, state.hostTokens)
  const effectiveTheme = themeBundle.id

  syncBackdropThemeVars(themeBundle)
  exportBackdrop.dataset.backdrop = p.backdrop
  shareCard.dataset.layout = p.layout
  shareCard.dataset.font = p.font

  const themeObj = THEMES.find((t) => t.id === p.theme)
  stageThemeBadge.textContent =
    p.theme === 'follow'
      ? uiT(
          `套用 Kettu（${state.hostMode === 'dark' ? '深色' : '浅色'}）`,
          `Follow Kettu (${state.hostMode === 'dark' ? 'Dark' : 'Light'})`,
        )
      : (themeObj && (uiIsZh() ? themeObj.name : themeObj.enName)) || p.theme

  const built = buildCardInnerHtml({
    locale: state.locale,
    title: state.cardTitle,
    context: ctx,
    messages: items,
    prefs: p,
    hostMode: state.hostMode,
    hostTheme: getHostThemePayload(),
    staticExport: false,
    uid: String(++svgCounter),
  })

  cardChrome.innerHTML = built.chromeHtml
  cardWorkflowRibbon.innerHTML = built.ribbonHtml
  cardMessages.innerHTML = built.messagesHtml
  cardExifBar.innerHTML = built.exifHtml

  if (!state.selectionSnippet && items.length > 1) {
    const msgEls = cardMessages.querySelectorAll('.c-msg-kettu, .c-msg-qq')
    msgEls.forEach((el, idx) => {
      const item = items[idx]
      if (!item) return
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'card-msg-rm-btn'
      btn.dataset.cardRm = item.id
      btn.textContent = uiT('× 移除', '× Remove')
      el.prepend(btn)
    })
  }

  applyStaticOverflowProtection(effectiveTheme)
  renderStageNeighborBars()
  requestAnimationFrame(updateStageMetrics)
}

function updateStageMetrics() {
  const naturalW = exportBackdrop.offsetWidth
  const naturalH = exportBackdrop.offsetHeight
  if (!naturalW || !naturalH) return
  const p = state.prefs
  const suffix = p.format === 'png' ? ` · @${p.pngScale}x` : ` · ${p.format.toUpperCase()}`
  const expandNote =
    state.effectiveWidth > Number(p.width)
      ? uiT(`（自适应 ${p.width}→${state.effectiveWidth}px）`, ` (Auto ${p.width}→${state.effectiveWidth}px)`)
      : ''
  stageDimBadge.textContent = `${naturalW} × ${naturalH} px${suffix}${expandNote}`
  applyZoom(naturalW)
}

function applyZoom(naturalW) {
  let targetScale = 1
  if (state.zoom === 'auto') {
    const availW = stageViewport.clientWidth - 40
    if (availW > 120 && naturalW > availW) {
      targetScale = Math.max(0.42, Math.min(1, availW / naturalW))
    }
  } else {
    targetScale = parseFloat(state.zoom) || 1
  }
  stageScaleWrap.style.transform = targetScale === 1 ? '' : `scale(${targetScale.toFixed(3)})`
}

// ============================================================================
// Wide Full-Markdown Message Picker
// ============================================================================

function highlightTextHtml(html, query) {
  if (!query) return html
  const safeQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return html.replace(/(>[^<]+<)/g, (seg) => seg.replace(new RegExp(`(${safeQ})`, 'gi'), '<mark class="fp-hl">$1</mark>'))
}

function renderFullPicker() {
  const q = state.fpQuery.trim().toLowerCase()
  const ctx = getContext()
  const msgsAll = getMessages()
  const isWf = ctx.scenario === 'workflow'
  const isBot = ctx.scenario === 'bot'
  const botDisplay = escapeHtml((state.prefs.botName || ctx.botName || 'Kettu').trim())
  const userDisplay = escapeHtml((state.prefs.userName || 'You').trim())

  const turnMap = new Map()
  for (const m of msgsAll) {
    if (!turnMap.has(m.turn)) turnMap.set(m.turn, [])
    turnMap.get(m.turn).push(m)
  }
  const turns = [...turnMap.entries()].map(([turn, msgs]) => ({ turn, msgs }))
  const allChip = document.querySelector('[data-fp-filter="all"]')
  if (allChip) {
    allChip.textContent = isWf
      ? uiT(`全部 ${turns.length} 阶段`, `All ${turns.length} steps`)
      : uiT(`全部 ${turns.length} 轮`, `All ${turns.length} turns`)
  }

  const orderedSelected = msgsAll.filter((m) => state.selectedIds.has(m.id)).map((m) => m.id)

  const html = turns
    .map(({ turn, msgs }) => {
      const visible = msgs.filter((m) => {
        if (state.fpFilter === 'selected' && !state.selectedIds.has(m.id)) return false
        if (state.fpFilter === 'assistant' && m.role !== 'assistant') return false
        if (state.fpFilter === 'rich' && !(m.tags && m.tags.length)) return false
        if (!q) return true
        return (
          String(m.shortTitle || '').toLowerCase().includes(q) ||
          String(m.stepName || '').toLowerCase().includes(q) ||
          String(m.markdown || '').toLowerCase().includes(q)
        )
      })
      if (!visible.length) return ''

      const allSelected = msgs.every((m) => !state.selectionSnippet && state.selectedIds.has(m.id))
      const cards = visible
        .map((m) => {
          const checked = !state.selectionSnippet && state.selectedIds.has(m.id)
          const seqIndex = checked ? orderedSelected.indexOf(m.id) + 1 : 0
          const isTrig = m.id === state.triggeredId
          const isLong = String(m.markdown || '').length > 240
          const expanded = state.fpExpandedIds.has(m.id)
          const rendered = highlightTextHtml(
            renderMarkdownToHtml(m.markdown, { staticCardTables: false, staticWrapCode: false, locale: state.locale }),
            state.fpQuery.trim(),
          )
          const ag = getAgentBadgeMeta(m.agent)
          const whoHtml =
            m.role === 'user'
              ? `<span>${userDisplay}</span><span class="role-chip">${escapeHtml(isWf ? uiT('步骤输入', 'Step Input') : uiT('指令', 'Prompt'))}</span>`
              : isBot
                ? `<span>${botDisplay}</span><span class="role-chip">${escapeHtml(m.model || 'Bot')}${m.effort ? ` · ${escapeHtml(m.effort)}` : ''}</span>`
                : `<span class="c-agent-monogram ${ag.cls}" style="width:20px;height:20px;font-size:9px">${ag.abbr}</span><span>${escapeHtml(ag.label)}</span><span class="role-chip">${escapeHtml(m.model || '')}${m.effort ? ` · ${escapeHtml(m.effort)}` : ''}</span>`
          const metaRight = m.telemetry
            ? [formatDuration(m.telemetry.durationSec), m.telemetry.usd != null ? `$${m.telemetry.usd.toFixed(2)}` : ''].filter(Boolean).join(' · ')
            : ''
          return `<div class="fp-msg-card${m.role === 'user' ? ' is-user-msg' : ''}${checked ? ' is-checked' : orderedSelected.length > 0 ? ' is-dimmed' : ''}" data-fp-toggle="${escapeHtml(m.id)}" id="fp-msg-${escapeHtml(m.id)}">
            <span class="fp-check-box">${checked ? seqIndex : ''}</span>
            <div class="fp-msg-main">
              <div class="fp-msg-top">
                <div class="fp-msg-who">${whoHtml}${isTrig ? `<span class="trigger-chip">${escapeHtml(uiT('· 当前触发', '· Triggered'))}</span>` : ''}</div>
                <div class="fp-msg-meta">${escapeHtml(metaRight)}</div>
              </div>
              <div class="fp-msg-body${isLong && !expanded ? ' is-clamped' : ''}">${rendered}</div>
              ${isLong ? `<button type="button" class="fp-expand-btn" data-fp-expand="${escapeHtml(m.id)}">${escapeHtml(expanded ? uiT('收起长回复 ↑', 'Collapse ↑') : uiT('展开查看全文 ↓', 'Expand full text ↓'))}</button>` : ''}
            </div>
          </div>`
        })
        .join('')

      const stepMeta = isWf && Array.isArray(ctx.steps) ? ctx.steps.find((s) => s.num === turn) : null
      const headerTitle =
        isWf && stepMeta
          ? `STEP 0${stepMeta.num} · ${escapeHtml(stepMeta.name)} · ${escapeHtml(stepMeta.agent || '')}`
          : uiT(`第 ${turn} 轮`, `Turn ${turn}`)

      const turnToggleText = allSelected
        ? isWf
          ? uiT('取消本阶段', 'Deselect step')
          : uiT('取消本轮', 'Deselect turn')
        : isWf
          ? uiT('全选本阶段', 'Select step')
          : uiT('全选本轮', 'Select turn')

      return `<div class="fp-turn-block">
        <div class="fp-turn-header">
          <span class="fp-turn-title">${headerTitle}</span>
          <button type="button" class="subtle-btn" style="height:22px;font-size:11px;padding:0 8px" data-toggle-turn="${turn}">${escapeHtml(turnToggleText)}</button>
        </div>
        ${cards}
      </div>`
    })
    .filter(Boolean)
    .join('')

  fpList.innerHTML =
    html || `<div class="fp-empty">${escapeHtml(uiT('当前筛选条件下没有匹配的消息。', 'No messages match the current filter.'))}</div>`
}

function setStageMode(mode) {
  state.stageMode = mode
  const isPicker = mode === 'picker'
  stageViewport.hidden = isPicker
  fullPickerPane.hidden = !isPicker
  stageZoomBar.style.visibility = isPicker ? 'hidden' : 'visible'
  if (isPicker) stageOverflowBar.hidden = true
  openFullPickerBtn.classList.toggle('is-active', isPicker)
  vplCtaLabel.textContent = isPicker ? uiT('正在点选 ✓', 'Picking ✓') : uiT('进入画布 →', 'Open Canvas →')
  document.querySelectorAll('[data-stage-mode]').forEach((b) => {
    const on = b.dataset.stageMode === mode
    b.classList.toggle('is-active', on)
    b.setAttribute('aria-selected', String(on))
  })
  if (isPicker) {
    renderFullPicker()
    requestAnimationFrame(() => {
      const el = document.getElementById(`fp-msg-${state.triggeredId}`)
      if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    })
  } else {
    renderCard()
  }
}

// ============================================================================
// Real Exports (PNG / Honest Copy Dialog / PDF 1.4 / Artifact / HTML / Markdown)
// ============================================================================

function buildSafeBaseName() {
  const slug = String(state.cardTitle || 'kettu-share')
    .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32)
  const d = new Date()
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `kettu-share-${slug || 'card'}-${stamp}`
}

function sendBinaryChunks(bytes, fileName) {
  const chunks = bytesToBase64Chunks(bytes, 360000)
  const transferId = `exp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const ctx = getContext()
  for (let i = 0; i < chunks.length; i++) {
    postToHost({
      type: 'export.chunk',
      transferId,
      index: i,
      total: chunks.length,
      base64: chunks[i],
      fileName,
      cardTitle: state.cardTitle,
      projectKey: ctx.projectKey || null,
      sessionId: ctx.sessionId || null,
      taskId: ctx.taskId || null,
    })
  }
}

function buildFallbackPayload(ctx, p, items) {
  const resolvedTitleBar = p.titleBar === 'auto' ? (ctx.defaultTitleBar || (ctx.scenario === 'bot' ? 'macos' : 'context')) : p.titleBar
  return {
    title: state.cardTitle,
    scenario: ctx.scenario || 'bot',
    titleBar: resolvedTitleBar,
    userName: p.userName || 'You',
    botName: p.botName || ctx.botName || 'Kettu',
    botAvatarDataUrl: resolveBotAvatarDataUrl(ctx, p),
    userAvatarDataUrl: p.userAvatarDataUrl || '',
    projectName: ctx.projectName || '',
    branch: ctx.branch || '',
    prLabel: ctx.prLabel || '',
    workflowName: ctx.workflowName || '',
    imprintTitle: p.imprintTitle,
    prefs: p,
    messages: items,
  }
}

function buildCurrentArtifactPayload() {
  const items = getActiveItems()
  const ctx = getContext()
  const p = state.prefs
  return {
    locale: state.locale,
    title: state.cardTitle,
    context: ctx,
    messages: items,
    prefs: Object.assign({}, p, { width: state.effectiveWidth || p.width }),
    hostMode: state.hostMode,
    hostTheme: getHostThemePayload(),
    staticExport: false,
    autoExportPng: false,
  }
}

function openNeedsExportDirDialog(errMsg) {
  state.activeDialogKind = 'needsExportDir'
  state.pendingDialogPngBytes = null
  state.pendingDialogFileName = ''
  state.pendingDialogArtifactPayload = buildCurrentArtifactPayload()
  dialogTitle.textContent = uiT('尚未设置默认导出目录', 'Default Export Folder Not Set')
  dialogHint.textContent = uiT('设置一次即可长期生效，选完后自动识别', 'Set once — detected automatically right away')
  dialogSaveDirBtn.hidden = true
  dialogArtifactBtn.hidden = false
  dialogArtifactBtn.textContent = uiT('改用 HTML Artifact（免目录立即可用）', 'Use HTML Artifact (No Folder Needed)')
  dialogOkBtn.textContent = uiT('知道了', 'Got It')
  const lead = errMsg
    ? `<p style="margin:0 0 8px">${escapeHtml(errMsg)}</p>`
    : ''
  const guideHtml = uiIsZh()
    ? `<div class="dialog-setup-box">
        <div><strong>配置步骤（仅需 5 秒）：</strong></div>
        <div>1. 打开左侧 <strong>「市场 › 已安装 › Kettu Share」</strong>；</div>
        <div>2. 在 <strong>「默认导出目录」</strong> 中选择系统 <strong>下载（Downloads）</strong> 目录；</div>
        <div>3. 返回本页即可一键直出 PNG / PDF / 独立 HTML（无需重启或刷新）。</div>
        <div style="margin-top:8px">如果暂时不想配置本地目录，可直接点下方<strong>「改用 HTML Artifact」</strong>，同样自带离线高清长图导出能力。</div>
      </div>`
    : `<div class="dialog-setup-box">
        <div><strong>Quick setup (takes 5 seconds):</strong></div>
        <div>1. Open <strong>Marketplace › Installed › Kettu Share</strong>;</div>
        <div>2. Choose your system <strong>Downloads</strong> folder under <strong>Default export folder</strong>;</div>
        <div>3. Return here and export PNG / PDF / HTML directly (updates live without reload).</div>
        <div style="margin-top:8px">Or click <strong>Use HTML Artifact</strong> below — works immediately with no folder required and includes the built-in Retina PNG exporter.</div>
      </div>`
  dialogBody.innerHTML = `${lead}${guideHtml}`
  if (!exportDialog.open) exportDialog.showModal()
}

async function runExport(isSecondary) {
  const items = getActiveItems()
  if (items.length === 0) {
    showToast(uiT('请先至少勾选一条消息', 'Please select at least one message first'))
    return
  }
  if (state.busy) return

  const p = state.prefs
  const ctx = getContext()
  const themeBundle = resolveCardThemeBundle(p.theme, state.hostMode, state.hostTokens)
  const effectiveTheme = themeBundle.id
  const payload = {
    locale: state.locale,
    title: state.cardTitle,
    context: ctx,
    messages: items,
    prefs: Object.assign({}, p, { width: state.effectiveWidth || p.width }),
    hostMode: state.hostMode,
    hostTheme: getHostThemePayload(),
    staticExport: p.format === 'png' || p.format === 'pdf',
    autoExportPng: false,
  }
  const fallbackData = buildFallbackPayload(ctx, p, items)

  state.busy = true
  primaryExportBtn.disabled = true
  secondaryExportBtn.disabled = true

  try {
    if (p.format === 'png') {
      if (state.stageMode === 'picker') setStageMode('preview')
      const scale = Number(p.pngScale || 2)
      const rendered = await renderCardToCanvas({
        backdropEl: exportBackdrop,
        cardEl: shareCard,
        imprintEl: cardImprint,
        effectiveTheme,
        themeBundle,
        hostMode: state.hostMode,
        hostTokens: state.hostTokens,
        backdropMode: p.backdrop,
        scale,
        imprintBundle: state.lastImprintBundle,
        fallbackData,
      })
      const dataUrl = rendered.canvas.toDataURL('image/png')
      const pngBytes = dataUrlToBytes(dataUrl)
      const fileName = `${buildSafeBaseName()}.png`

      if (isSecondary) {
        let copied = false
        try {
          if (navigator.clipboard && typeof navigator.clipboard.write === 'function' && typeof ClipboardItem !== 'undefined') {
            const blob = await new Promise((res) => rendered.canvas.toBlob(res, 'image/png'))
            if (blob) {
              await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
              copied = true
            }
          }
        } catch (_) {
          copied = false
        }

        if (copied) {
          showToast(
            uiT(
              `已复制 ${rendered.canvas.width}×${rendered.canvas.height} 高清 PNG 到剪贴板`,
              `Copied ${rendered.canvas.width}×${rendered.canvas.height} PNG to clipboard`,
            ),
          )
        } else {
          state.activeDialogKind = 'pngPreview'
          state.pendingDialogPngBytes = pngBytes
          state.pendingDialogFileName = fileName
          state.pendingDialogArtifactPayload = Object.assign({}, payload, { autoExportPng: false })
          dialogTitle.textContent = uiT('高清 PNG 已生成', 'Retina PNG Ready')
          dialogHint.textContent = `${rendered.canvas.width} × ${rendered.canvas.height} px · @${scale}x`
          dialogSaveDirBtn.hidden = false
          dialogArtifactBtn.hidden = false
          dialogArtifactBtn.textContent = uiT('生成分享 Artifact', 'Create Share Artifact')
          dialogOkBtn.textContent = uiT('完成', 'Done')
          const tipHtml = uiIsZh()
            ? 'Kettu 插件沙箱暂未向页面开放系统图片剪贴板与右键菜单。建议点击下方<strong>「保存到导出目录」</strong>后直接拖入微信 / QQ / 访达，或点击<strong>「生成分享 Artifact」</strong>一键存图与系统分享：'
            : "Kettu's plugin sandbox doesn't expose image clipboard write or context menus. Click <strong>Save to Export Folder</strong> to drag into any app, or <strong>Create Share Artifact</strong> for built-in save & share:"
          dialogBody.innerHTML = `<p style="margin:0 0 8px">${tipHtml}</p><div class="dialog-img-wrap"><img src="${dataUrl}" alt="${escapeHtml(state.cardTitle)}" /></div>`
          exportDialog.showModal()
        }
        return
      }

      sendBinaryChunks(pngBytes, fileName)
      showToast(uiT(`正在导出 ${fileName}…`, `Exporting ${fileName}…`))
      return
    }

    if (p.format === 'pdf') {
      if (state.stageMode === 'picker') setStageMode('preview')
      const { pdfBytes, pageCount } = await renderCardToPdfBytes({
        backdropEl: exportBackdrop,
        cardEl: shareCard,
        imprintEl: cardImprint,
        effectiveTheme,
        themeBundle,
        hostMode: state.hostMode,
        hostTokens: state.hostTokens,
        backdropMode: p.backdrop,
        pdfMode: p.pdfMode,
        imprintBundle: state.lastImprintBundle,
        fallbackData,
      })
      const fileName = `${buildSafeBaseName()}.pdf`
      if (isSecondary) {
        state.activeDialogKind = 'pdfSummary'
        dialogTitle.textContent = uiT('PDF 导出摘要', 'PDF Export Summary')
        dialogHint.textContent = `${pageCount} ${uiT('页', pageCount === 1 ? 'page' : 'pages')} · ${(pdfBytes.length / 1024).toFixed(1)} KB`
        dialogSaveDirBtn.hidden = false
        dialogArtifactBtn.hidden = true
        dialogOkBtn.textContent = uiT('完成', 'Done')
        state.pendingDialogPngBytes = pdfBytes
        state.pendingDialogFileName = fileName
        state.pendingDialogArtifactPayload = null
        const summaryText = uiIsZh()
          ? `文件名：${fileName}\n分页模式：${p.pdfMode === 'a4' ? 'A4 智能防劈裂分页' : '连续长页（无断页）'}\n总页数：${pageCount} 页\nPDF 版本：PDF 1.4（纯 JS 本地写入，零外链）\n文件大小：${(pdfBytes.length / 1024).toFixed(1)} KB`
          : `File: ${fileName}\nLayout: ${p.pdfMode === 'a4' ? 'A4 smart anti-split pages' : 'Continuous single page'}\nPages: ${pageCount}\nFormat: PDF 1.4 (offline pure-JS writer)\nSize: ${(pdfBytes.length / 1024).toFixed(1)} KB`
        dialogBody.innerHTML = `<pre class="dialog-code">${escapeHtml(summaryText)}</pre>`
        exportDialog.showModal()
        return
      }
      sendBinaryChunks(pdfBytes, fileName)
      showToast(uiT(`正在导出 ${pageCount} 页 PDF…`, `Exporting ${pageCount}-page PDF…`))
      return
    }

    if (p.format === 'artifact') {
      const html = buildStandaloneArtifactHtml(payload)
      if (isSecondary) {
        dialogTitle.textContent = uiT('HTML Artifact 源码预览', 'HTML Artifact Source Preview')
        dialogHint.textContent = `${(html.length / 1024).toFixed(1)} KB · ${uiT('含离线出图引擎', 'Built-in PNG exporter')}`
        dialogSaveDirBtn.hidden = true
        dialogArtifactBtn.hidden = true
        dialogBody.innerHTML = `<pre class="dialog-code">${escapeHtml(html.slice(0, 6000))}${html.length > 6000 ? uiT('\n…（已截断预览）', '\n…(truncated preview)') : ''}</pre>`
        exportDialog.showModal()
        return
      }
      postToHost({
        type: 'artifact.create',
        title: uiT(`${state.cardTitle}（分享卡片）`, `${state.cardTitle} (Share Card)`),
        cardTitle: state.cardTitle,
        html,
        hostTheme: getHostThemePayload(),
        projectKey: ctx.projectKey || null,
        sessionId: ctx.sessionId || null,
        taskId: ctx.taskId || null,
        autoOpen: p.artifactAutoOpen !== 'silent',
        note: 'Generated by Kettu Share Studio',
      })
      showToast(uiT('正在创建 Kettu HTML Artifact…', 'Creating Kettu HTML Artifact…'))
      return
    }

    if (p.format === 'html') {
      const html = buildStandaloneArtifactHtml(payload)
      const fileName = `${buildSafeBaseName()}.html`
      if (isSecondary) {
        dialogTitle.textContent = uiT('独立 HTML 源码预览', 'Standalone HTML Source Preview')
        dialogHint.textContent = `${(html.length / 1024).toFixed(1)} KB · ${uiT('离线单文件', 'Offline single file')}`
        dialogSaveDirBtn.hidden = true
        dialogArtifactBtn.hidden = true
        dialogBody.innerHTML = `<pre class="dialog-code">${escapeHtml(html.slice(0, 6000))}${html.length > 6000 ? uiT('\n…（已截断预览）', '\n…(truncated preview)') : ''}</pre>`
        exportDialog.showModal()
        return
      }
      postToHost({
        type: 'export.text',
        fileName,
        cardTitle: state.cardTitle,
        text: html,
        hostTheme: getHostThemePayload(),
        projectKey: ctx.projectKey || null,
        sessionId: ctx.sessionId || null,
        taskId: ctx.taskId || null,
      })
      showToast(uiT(`正在导出 ${fileName}…`, `Exporting ${fileName}…`))
      return
    }

    if (p.format === 'md') {
      const md = buildMarkdownExport(payload)
      if (!isSecondary) {
        postToHost({ type: 'clipboard.write', text: md })
        return
      }
      const fileName = `${buildSafeBaseName()}.md`
      postToHost({
        type: 'export.text',
        fileName,
        cardTitle: state.cardTitle,
        text: md,
        projectKey: ctx.projectKey || null,
        sessionId: ctx.sessionId || null,
        taskId: ctx.taskId || null,
      })
      showToast(uiT(`正在导出 ${fileName}…`, `Exporting ${fileName}…`))
    }
  } catch (err) {
    showToast(`${uiT('导出失败：', 'Export failed: ')}${err && err.message ? err.message : String(err)}`)
  } finally {
    state.busy = false
    primaryExportBtn.disabled = false
    secondaryExportBtn.disabled = false
  }
}

// ============================================================================
// Share Hub Event Wiring
// ============================================================================

hubRefreshBtn.addEventListener('click', () => {
  postToHost({ type: 'hub.list' })
  showToast(uiT('正在刷新列表…', 'Refreshing list…'))
})

hubPrefsToggleBtn.addEventListener('click', () => {
  state.hubPrefsOpen = !state.hubPrefsOpen
  renderHubPrefsDrawer()
})
hubPrefsCloseBtn.addEventListener('click', () => {
  state.hubPrefsOpen = false
  renderHubPrefsDrawer()
})
hubEmptyPrefsBtn.addEventListener('click', () => {
  state.hubPrefsOpen = true
  renderHubPrefsDrawer()
})

hubTryDemoBtn.addEventListener('click', () => {
  const sample = buildSampleBundle()
  state.bundle = sample
  state.cardTitle = sample.context.title
  state.triggeredId = sample.triggeredId
  state.lastClickedMsgId = sample.triggeredId
  state.selectionSnippet = null
  state.selectedIds = new Set(sample.defaultSelectedIds)
  state.stageMode = 'preview'
  setScreen('studio')
})

hubSearchInput.addEventListener('input', (e) => {
  state.hubQuery = e.target.value
  renderHub()
})
hubSearchClearBtn.addEventListener('click', () => {
  state.hubQuery = ''
  hubSearchInput.value = ''
  renderHub()
})

hubTypeTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-hub-filter]')
  if (!btn) return
  state.hubFilter = btn.dataset.hubFilter
  renderHub()
})

hubExportDirBanner.addEventListener('click', (e) => {
  if (e.target.closest('#hubExportDirDismissBtn')) {
    state.hubExportBannerDismissed = true
    renderHubExportDirBanner()
  }
})

hubResumeBar.addEventListener('click', (e) => {
  if (e.target.closest('#hubResumeDismissBtn')) {
    state.resumeDismissed = true
    state.hub.lastDraft = null
    postToHost({ type: 'draft.save', draft: null })
    renderHubResumeBar()
    return
  }
  if (e.target.closest('#hubResumeContinueBtn')) {
    const draft = state.hub && state.hub.lastDraft
    if (!draft) return
    postToHost({ type: 'loadSession', sessionId: draft.sessionId || null, taskId: draft.taskId || null })
  }
})

hubSessionGrid.addEventListener('click', (e) => {
  if (e.target.closest('#hubResetFilterBtn')) {
    state.hubFilter = 'all'
    state.hubQuery = ''
    hubSearchInput.value = ''
    renderHub()
    return
  }
  const card = e.target.closest('[data-hub-open-id]')
  if (!card) return
  const kind = card.dataset.hubOpenKind
  const id = card.dataset.hubOpenId
  if (kind === 'task') {
    postToHost({ type: 'loadSession', taskId: id, sessionId: null })
  } else {
    postToHost({ type: 'loadSession', sessionId: id, taskId: null })
  }
})

hubRecentList.addEventListener('click', (e) => {
  const artBtn = e.target.closest('[data-hub-open-art]')
  if (artBtn) {
    postToHost({ type: 'artifact.open', artifactId: artBtn.dataset.hubOpenArt })
    return
  }
  const editBtn = e.target.closest('[data-hub-reedit-sid], [data-hub-reedit-tid]')
  if (editBtn) {
    const sid = editBtn.dataset.hubReeditSid || null
    const tid = editBtn.dataset.hubReeditTid || null
    postToHost({ type: 'loadSession', sessionId: sid, taskId: tid })
  }
})

hubPrefsDrawerBody.addEventListener('click', (e) => {
  const thBtn = e.target.closest('[data-hub-pref-theme]')
  if (thBtn) {
    scheduleSavePrefs({ theme: thBtn.dataset.hubPrefTheme })
    renderHubPrefsDrawer()
    return
  }
  const stBtn = e.target.closest('[data-hub-pref-stamp]')
  if (stBtn) {
    scheduleSavePrefs({ stampStyle: stBtn.dataset.hubPrefStamp, showImprint: true })
    renderHubPrefsDrawer()
    return
  }
  const curBtn = e.target.closest('[data-hub-pref-curr]')
  if (curBtn) {
    scheduleSavePrefs({ currency: curBtn.dataset.hubPrefCurr })
    renderHubPrefsDrawer()
    return
  }
  const clrBot = e.target.closest('[data-hub-bot-clear]')
  if (clrBot) {
    const botKey = clrBot.dataset.hubBotClear
    const nextMap = Object.assign({}, state.prefs.botAvatars || {})
    delete nextMap[botKey]
    state.prefs.botAvatars = nextMap
    state.prefs.botAvatarDataUrl = ''
    postToHost({ type: 'prefs.save', patch: { botAvatars: { [botKey]: '' }, botAvatarDataUrl: '' } })
    renderHub()
    showToast(uiT('已恢复官方小狐狸头像', 'Restored default fox avatar'))
    return
  }
  if (e.target.closest('[data-hub-user-clear]')) {
    state.prefs.userAvatarDataUrl = ''
    postToHost({ type: 'prefs.save', patch: { userAvatarDataUrl: '' } })
    renderHubPrefsDrawer()
    showToast(uiT('已恢复用户首字母头像', 'Restored default user avatar'))
  }
})

hubPrefsDrawerBody.addEventListener('change', async (e) => {
  const botInput = e.target.closest('[data-hub-bot-avatar]')
  if (botInput && botInput.files && botInput.files[0]) {
    const botKey = botInput.dataset.hubBotAvatar
    try {
      const dataUrl = await compressAvatarFile(botInput.files[0])
      state.prefs.botAvatars = Object.assign({}, state.prefs.botAvatars || {}, { [botKey]: dataUrl })
      state.prefs.botAvatarDataUrl = ''
      postToHost({ type: 'prefs.save', patch: { botAvatars: { [botKey]: dataUrl }, botAvatarDataUrl: '' } })
      renderHub()
      showToast(uiT('已保存 Bot 自定义头像', 'Saved Bot avatar'))
    } catch (_) {
      showToast(uiT('头像读取失败，请选择 PNG/JPEG/WebP 图片', 'Failed to read image'))
    }
    botInput.value = ''
    return
  }
  const userInput = e.target.closest('[data-hub-user-avatar]')
  if (userInput && userInput.files && userInput.files[0]) {
    try {
      const dataUrl = await compressAvatarFile(userInput.files[0])
      state.prefs.userAvatarDataUrl = dataUrl
      postToHost({ type: 'prefs.save', patch: { userAvatarDataUrl: dataUrl } })
      renderHubPrefsDrawer()
      showToast(uiT('已保存自定义用户头像', 'Saved user avatar'))
    } catch (_) {
      showToast(uiT('头像读取失败，请选择 PNG/JPEG/WebP 图片', 'Failed to read image'))
    }
    userInput.value = ''
  }
})

// ============================================================================
// Studio Event Wiring
// ============================================================================

document.querySelectorAll('.ins-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.tab
    document.querySelectorAll('.ins-tab').forEach((t) => {
      const on = t.dataset.tab === id
      t.classList.toggle('is-active', on)
      t.setAttribute('aria-selected', String(on))
    })
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.panel === id)
    })
  })
})

backHubBtn.addEventListener('click', () => {
  const ctx = getContext()
  if (!ctx.isSample && (ctx.sessionId || ctx.taskId)) {
    const draft = {
      sessionId: ctx.sessionId || null,
      taskId: ctx.taskId || null,
      title: state.cardTitle || ctx.title || 'Kettu Share',
      scenario: ctx.scenario || 'bot',
      updatedAt: Date.now(),
    }
    state.hub.lastDraft = draft
    state.resumeDismissed = false
    postToHost({ type: 'draft.save', draft })
  }
  setScreen('hub')
  postToHost({ type: 'hub.list' })
})

backSessionBtn.addEventListener('click', () => {
  const ctx = getContext()
  if (ctx.sessionId && !ctx.isSample) postToHost({ type: 'session.focus', sessionId: ctx.sessionId })
})

refreshBtn.addEventListener('click', () => {
  const ctx = getContext()
  if (ctx.isSample) return
  postToHost({ type: 'loadSession', sessionId: ctx.sessionId || null, taskId: ctx.taskId || null })
  showToast(uiT('正在刷新会话…', 'Reloading session…'))
})

sessionSelect.addEventListener('change', () => {
  const val = sessionSelect.value
  if (!val) return
  if (val.startsWith('t:')) {
    postToHost({ type: 'loadSession', taskId: val.slice(2), sessionId: null })
  } else if (val.startsWith('s:')) {
    postToHost({ type: 'loadSession', sessionId: val.slice(2), taskId: null })
  }
})

toggleInspectorBtn.addEventListener('click', () => {
  const hidden = studioShell.classList.toggle('is-inspector-hidden')
  toggleInspectorBtn.textContent = hidden ? uiT('展开配置', 'Show Panel') : uiT('收起配置', 'Hide Panel')
  toggleInspectorBtn.classList.toggle('is-active', hidden)
  requestAnimationFrame(updateStageMetrics)
})

openFullPickerBtn.addEventListener('click', () => setStageMode(state.stageMode === 'picker' ? 'preview' : 'picker'))
document.getElementById('fpDoneBtn').addEventListener('click', () => setStageMode('preview'))
document.querySelectorAll('[data-stage-mode]').forEach((btn) => {
  btn.addEventListener('click', () => setStageMode(btn.dataset.stageMode))
})

contentPresetRow.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-preset]')
  if (!btn) return
  const msgs = getMessages()
  if (!msgs.length) return
  state.selectionSnippet = null
  const p = btn.dataset.preset
  if (p === 'only-trigger') {
    state.selectedIds = new Set([state.triggeredId || msgs[msgs.length - 1].id])
  } else if (p === 'trigger-pair') {
    const trig = msgs.find((m) => m.id === state.triggeredId) || msgs[msgs.length - 1]
    state.selectedIds = new Set(msgs.filter((m) => m.turn === trig.turn).map((m) => m.id))
  } else if (p === 'wf-summary') {
    const outs = msgs.filter((m) => m.isStepOutput).map((m) => m.id)
    state.selectedIds = new Set(outs.length ? outs : msgs.map((m) => m.id))
    showToast(uiT(`已选中 ${state.selectedIds.size} 个阶段的关键产出`, `Selected ${state.selectedIds.size} stage outputs`))
  } else if (p === 'wf-all') {
    state.selectedIds = new Set(msgs.map((m) => m.id))
  } else if (p === 'expand-prev' || p === 'expand-next') {
    const selTurns = msgs.filter((m) => state.selectedIds.has(m.id)).map((m) => m.turn)
    const maxTurn = Math.max(...msgs.map((m) => m.turn))
    const baseTurn = selTurns.length ? (p === 'expand-prev' ? Math.min(...selTurns) : Math.max(...selTurns)) : 1
    const targetTurn = p === 'expand-prev' ? Math.max(1, baseTurn - 1) : Math.min(maxTurn, baseTurn + 1)
    msgs.filter((m) => m.turn === targetTurn).forEach((m) => state.selectedIds.add(m.id))
  }
  renderChecklist()
  if (state.stageMode === 'picker') renderFullPicker()
  renderCard()
})

selectedPillsWrap.addEventListener('click', (e) => {
  if (e.target.closest('[data-clear-snippet]')) {
    state.selectionSnippet = null
    renderChecklist()
    renderCard()
    return
  }
  const rm = e.target.closest('[data-remove-msg]')
  if (!rm) return
  state.selectedIds.delete(rm.dataset.removeMsg)
  renderChecklist()
  if (state.stageMode === 'picker') renderFullPicker()
  renderCard()
})

document.getElementById('clearSelectedMiniBtn').addEventListener('click', () => {
  state.selectionSnippet = null
  state.selectedIds = new Set(state.triggeredId ? [state.triggeredId] : [])
  renderChecklist()
  if (state.stageMode === 'picker') renderFullPicker()
  renderCard()
})

stageViewport.addEventListener('click', (e) => {
  const nb = e.target.closest('[data-neighbor-turn]')
  if (nb) {
    const t = Number(nb.dataset.neighborTurn)
    const isWf = getContext().scenario === 'workflow'
    getMessages()
      .filter((m) => m.turn === t && (!isWf || m.isStepOutput))
      .forEach((m) => state.selectedIds.add(m.id))
    renderChecklist()
    renderCard()
    return
  }
  const rm = e.target.closest('[data-card-rm]')
  if (rm) {
    state.selectedIds.delete(rm.dataset.cardRm)
    renderChecklist()
    renderCard()
  }
})

fpSearchInput.addEventListener('input', (e) => {
  state.fpQuery = e.target.value
  renderFullPicker()
})

document.getElementById('fpFilterBar').addEventListener('click', (e) => {
  const chip = e.target.closest('[data-fp-filter]')
  if (!chip) return
  state.fpFilter = chip.dataset.fpFilter
  document.querySelectorAll('[data-fp-filter]').forEach((c) => c.classList.toggle('is-active', c === chip))
  renderFullPicker()
})

document.getElementById('fpJumpTriggerBtn').addEventListener('click', () => {
  state.fpQuery = ''
  fpSearchInput.value = ''
  state.fpFilter = 'all'
  renderFullPicker()
  const el = document.getElementById(`fp-msg-${state.triggeredId}`)
  if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
})

document.getElementById('fpSelectAllBtn').addEventListener('click', () => {
  state.selectionSnippet = null
  state.selectedIds = new Set(getMessages().map((m) => m.id))
  renderChecklist()
  renderFullPicker()
  renderCard()
})

document.getElementById('fpClearBtn').addEventListener('click', () => {
  state.selectionSnippet = null
  state.selectedIds.clear()
  renderChecklist()
  renderFullPicker()
  renderCard()
})

fpList.addEventListener('click', (e) => {
  const exp = e.target.closest('[data-fp-expand]')
  if (exp) {
    e.stopPropagation()
    const id = exp.dataset.fpExpand
    if (state.fpExpandedIds.has(id)) state.fpExpandedIds.delete(id)
    else state.fpExpandedIds.add(id)
    renderFullPicker()
    return
  }
  const turnBtn = e.target.closest('[data-toggle-turn]')
  if (turnBtn) {
    const turnNum = Number(turnBtn.dataset.toggleTurn)
    const turnMsgs = getMessages().filter((m) => m.turn === turnNum)
    const allOn = turnMsgs.every((m) => state.selectedIds.has(m.id))
    for (const m of turnMsgs) {
      if (allOn) state.selectedIds.delete(m.id)
      else state.selectedIds.add(m.id)
    }
    state.selectionSnippet = null
    renderChecklist()
    renderFullPicker()
    renderCard()
    return
  }
  const card = e.target.closest('[data-fp-toggle]')
  if (!card) return
  const id = card.dataset.fpToggle
  const msgs = getMessages()
  state.selectionSnippet = null
  if (e.shiftKey && state.lastClickedMsgId && state.lastClickedMsgId !== id) {
    const a = msgs.findIndex((m) => m.id === state.lastClickedMsgId)
    const b = msgs.findIndex((m) => m.id === id)
    if (a !== -1 && b !== -1) {
      const [s, end] = a < b ? [a, b] : [b, a]
      for (let i = s; i <= end; i++) state.selectedIds.add(msgs[i].id)
      state.lastClickedMsgId = id
      renderChecklist()
      renderFullPicker()
      renderCard()
      return
    }
  }
  if (state.selectedIds.has(id)) state.selectedIds.delete(id)
  else state.selectedIds.add(id)
  state.lastClickedMsgId = id
  renderChecklist()
  renderFullPicker()
  renderCard()
})

cardTitleInput.addEventListener('input', (e) => {
  state.cardTitle = e.target.value
  renderCard()
})
toggleWorkflowRibbon.addEventListener('change', (e) => {
  scheduleSavePrefs({ showWorkflowRibbon: e.target.checked })
  renderCard()
})
toggleTools.addEventListener('change', (e) => {
  scheduleSavePrefs({ showTools: e.target.checked })
  renderCard()
})
toggleMeta.addEventListener('change', (e) => {
  scheduleSavePrefs({ showMeta: e.target.checked })
  renderCard()
})

themeGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-theme-id]')
  if (!btn) return
  scheduleSavePrefs({ theme: btn.dataset.themeId })
  renderThemeGrid()
  renderCard()
})

function wireSeg(containerId, prefKey, transform) {
  const el = document.getElementById(containerId)
  if (!el) return
  el.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-val]')
    if (!btn) return
    const val = transform ? transform(btn.dataset.val) : btn.dataset.val
    scheduleSavePrefs({ [prefKey]: val })
    syncSegActive(containerId, val)
    if (prefKey === 'width') widthValLabel.textContent = `${val} px`
    if (prefKey === 'metaPlacement') placementTip.textContent = getPlacementTip(val)
    if (prefKey === 'stampStyle') renderWaxColors()
    renderCard()
  })
}

wireSeg('backdropControl', 'backdrop')
wireSeg('widthControl', 'width', Number)
wireSeg('tableOverflowControl', 'tableOverflow')
wireSeg('codeOverflowControl', 'codeOverflow')
wireSeg('fontControl', 'font')
wireSeg('titleBarControl', 'titleBar')
wireSeg('layoutControl', 'layout')
wireSeg('metaPlacementControl', 'metaPlacement')
wireSeg('tokenFormatControl', 'tokenFormat')
wireSeg('currencyModeControl', 'currencyMode')
wireSeg('stampStyleControl', 'stampStyle')
wireSeg('stampDepthControl', 'stampDepth')

stageOverflowBar.addEventListener('click', (e) => {
  const tb = e.target.closest('[data-ov-table]')
  if (tb) {
    scheduleSavePrefs({ tableOverflow: tb.dataset.ovTable })
    syncSegActive('tableOverflowControl', tb.dataset.ovTable)
    renderCard()
    return
  }
  const cb = e.target.closest('[data-ov-code]')
  if (cb) {
    scheduleSavePrefs({ codeOverflow: cb.dataset.ovCode })
    syncSegActive('codeOverflowControl', cb.dataset.ovCode)
    renderCard()
  }
})

toggleIdentity.addEventListener('change', (e) => {
  identitySubOptions.classList.toggle('is-disabled', !e.target.checked)
  scheduleSavePrefs({ showIdentity: e.target.checked })
  renderCard()
})
botNameInput.addEventListener('input', (e) => {
  scheduleSavePrefs({ botName: e.target.value })
  renderCard()
})
userNameInput.addEventListener('input', (e) => {
  scheduleSavePrefs({ userName: e.target.value })
  renderCard()
})
toggleAvatars.addEventListener('change', (e) => {
  scheduleSavePrefs({ showAvatars: e.target.checked })
  renderCard()
})

botAvatarFile.addEventListener('change', async (e) => {
  const f = e.target.files && e.target.files[0]
  if (!f) return
  try {
    const dataUrl = await compressAvatarFile(f)
    const botKey = getCurrentBotAvatarKey()
    state.prefs.botAvatars = Object.assign({}, state.prefs.botAvatars || {}, { [botKey]: dataUrl })
    state.prefs.botAvatarDataUrl = ''
    postToHost({ type: 'prefs.save', patch: { botAvatars: { [botKey]: dataUrl }, botAvatarDataUrl: '' } })
    renderCard()
    showToast(uiT('已为当前 Bot 保存自定义头像', 'Saved custom avatar for this Bot'))
  } catch (_) {
    showToast(uiT('头像读取失败，请选择 PNG/JPEG/WebP 图片', 'Failed to read image. Choose a PNG, JPEG, or WebP file.'))
  }
  botAvatarFile.value = ''
})
clearBotAvatarBtn.addEventListener('click', () => {
  const botKey = getCurrentBotAvatarKey()
  const nextMap = Object.assign({}, state.prefs.botAvatars || {})
  delete nextMap[botKey]
  state.prefs.botAvatars = nextMap
  state.prefs.botAvatarDataUrl = ''
  postToHost({ type: 'prefs.save', patch: { botAvatars: { [botKey]: '' }, botAvatarDataUrl: '' } })
  renderCard()
  showToast(uiT('已恢复当前 Bot 的官方 Kettu 狐狸头像', 'Restored default Kettu fox avatar for this Bot'))
})
userAvatarFile.addEventListener('change', async (e) => {
  const f = e.target.files && e.target.files[0]
  if (!f) return
  try {
    const dataUrl = await compressAvatarFile(f)
    state.prefs.userAvatarDataUrl = dataUrl
    postToHost({ type: 'prefs.save', patch: { userAvatarDataUrl: dataUrl } })
    renderCard()
    showToast(uiT('已更新自定义用户头像', 'Updated custom user avatar'))
  } catch (_) {
    showToast(uiT('头像读取失败，请选择 PNG/JPEG/WebP 图片', 'Failed to read image. Choose a PNG, JPEG, or WebP file.'))
  }
  userAvatarFile.value = ''
})
clearUserAvatarBtn.addEventListener('click', () => {
  state.prefs.userAvatarDataUrl = ''
  postToHost({ type: 'prefs.save', patch: { userAvatarDataUrl: '' } })
  renderCard()
  showToast(uiT('已恢复用户首字母头像', 'Restored default user initial avatar'))
})

document.getElementById('specChips').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-spec]')
  if (!btn) return
  const k = btn.dataset.spec
  const next = state.prefs[k] === false
  btn.classList.toggle('is-on', next)
  scheduleSavePrefs({ [k]: next })
  renderCard()
})
document.getElementById('perfChips').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-spec]')
  if (!btn) return
  const k = btn.dataset.spec
  const next = state.prefs[k] === false
  btn.classList.toggle('is-on', next)
  if (k === 'showTokens') tokenDetailWrap.hidden = !next
  scheduleSavePrefs({ [k]: next })
  renderCard()
})

toggleCost.addEventListener('change', (e) => {
  costSubOptions.classList.toggle('is-disabled', !e.target.checked)
  scheduleSavePrefs({ showCost: e.target.checked })
  renderCard()
})
currencyControl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-curr]')
  if (!btn) return
  scheduleSavePrefs({ currency: btn.dataset.curr })
  renderCurrencyControls()
  renderCard()
})
fxRateInput.addEventListener('input', (e) => {
  const val = parseFloat(e.target.value)
  if (!Number.isFinite(val) || val <= 0) return
  const nextRates = Object.assign({}, state.prefs.fxRates || {}, { [state.prefs.currency]: val })
  scheduleSavePrefs({ fxRates: nextRates })
  renderCard()
})

toggleImprint.addEventListener('change', (e) => {
  imprintSubOptions.style.display = e.target.checked ? '' : 'none'
  scheduleSavePrefs({ showImprint: e.target.checked })
  renderCard()
})
waxColorControl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-wax-id]')
  if (!btn) return
  scheduleSavePrefs({ waxColor: btn.dataset.waxId })
  renderWaxColors()
  renderCard()
})
sloganPresets.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-slogan-idx]')
  if (!btn) return
  const preset = SLOGAN_PRESETS[Number(btn.dataset.sloganIdx)]
  if (!preset) return
  imprintTitleInput.value = preset.main
  imprintSubInput.value = preset.sub
  scheduleSavePrefs({ imprintTitle: preset.main, imprintSub: preset.sub })
  renderSloganPresets()
  renderCard()
})
imprintTitleInput.addEventListener('input', (e) => {
  scheduleSavePrefs({ imprintTitle: e.target.value })
  renderSloganPresets()
  renderCard()
})
imprintSubInput.addEventListener('input', (e) => {
  scheduleSavePrefs({ imprintSub: e.target.value })
  renderSloganPresets()
  renderCard()
})
toggleStampDate.addEventListener('change', (e) => {
  scheduleSavePrefs({ showStampDate: e.target.checked })
  renderCard()
})

document.getElementById('formatBar').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-fmt]')
  if (!btn) return
  scheduleSavePrefs({ format: btn.dataset.fmt })
  renderExportDock()
  renderCard()
})
fmtDetailRow.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-opt-key]')
  if (!btn) return
  scheduleSavePrefs({ [btn.dataset.optKey]: btn.dataset.optVal })
  renderExportDock()
  renderCard()
})

primaryExportBtn.addEventListener('click', () => runExport(false))
secondaryExportBtn.addEventListener('click', () => runExport(true))

stageZoomBar.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-zoom]')
  if (!btn) return
  state.zoom = btn.dataset.zoom
  stageZoomBar.querySelectorAll('.zoom-btn').forEach((b) => b.classList.toggle('is-active', b === btn))
  updateStageMetrics()
})

document.getElementById('dialogCloseBtn').addEventListener('click', () => exportDialog.close())
document.getElementById('dialogOkBtn').addEventListener('click', () => exportDialog.close())
dialogSaveDirBtn.addEventListener('click', () => {
  if (state.pendingDialogPngBytes && state.pendingDialogFileName) {
    sendBinaryChunks(state.pendingDialogPngBytes, state.pendingDialogFileName)
    showToast(uiT(`正在保存 ${state.pendingDialogFileName}…`, `Saving ${state.pendingDialogFileName}…`))
    exportDialog.close()
  }
})
dialogArtifactBtn.addEventListener('click', () => {
  if (!state.pendingDialogArtifactPayload) return
  const ctx = getContext()
  const html = buildStandaloneArtifactHtml(state.pendingDialogArtifactPayload)
  postToHost({
    type: 'artifact.create',
    title: uiT(`${state.cardTitle}（分享卡片）`, `${state.cardTitle} (Share Card)`),
    cardTitle: state.cardTitle,
    html,
    hostTheme: getHostThemePayload(),
    projectKey: ctx.projectKey || null,
    sessionId: ctx.sessionId || null,
    taskId: ctx.taskId || null,
    autoOpen: true,
    note: 'Created from Kettu Share PNG dialog',
  })
  showToast(uiT('正在创建分享 Artifact…', 'Creating Share Artifact…'))
  exportDialog.close()
})

window.addEventListener('resize', () => {
  if (state.screen === 'studio') requestAnimationFrame(updateStageMetrics)
})

// ============================================================================
// Kettu Host Bridge Initialization
// ============================================================================

applyLocaleToDom()

if (hostApi) {
  applyHostTheme(hostApi.theme)
  if (typeof hostApi.onTheme === 'function') {
    hostApi.onTheme((nextTheme) => applyHostTheme(nextTheme))
  }
  hostApi.onMessage((msg) => {
    if (!msg || typeof msg !== 'object') return
    if (msg.type === 'hub') {
      state.view = msg.view || state.view
      if (msg.locale) state.locale = msg.locale
      state.exportDirConfigured = Boolean(msg.exportDirConfigured)
      state.exportDir = typeof msg.exportDir === 'string' ? msg.exportDir : ''
      state.prefs = Object.assign({}, DEFAULT_PREFS, msg.prefs || {})
      state.prefs.botAvatars = Object.assign({}, (msg.prefs && msg.prefs.botAvatars) || {})
      state.hub = Object.assign(
        { recentSessions: [], recentTasks: [], bots: [], recentShares: [], lastDraft: null },
        msg.hub || {},
      )
      setScreen('hub')
      return
    }
    if (msg.type === 'state') {
      state.view = msg.view || state.view
      if (msg.locale) state.locale = msg.locale
      state.exportDirConfigured = Boolean(msg.exportDirConfigured)
      state.exportDir = typeof msg.exportDir === 'string' ? msg.exportDir : ''
      state.prefs = Object.assign({}, DEFAULT_PREFS, msg.prefs || {})
      state.prefs.botAvatars = Object.assign({}, (msg.prefs && msg.prefs.botAvatars) || {})
      if (msg.hub) {
        state.hub = Object.assign(
          { recentSessions: [], recentTasks: [], bots: [], recentShares: [], lastDraft: null },
          msg.hub,
        )
      }
      state.bundle = msg.bundle || null
      const ctx = getContext()
      state.cardTitle = ctx.title || 'Kettu Share'
      state.triggeredId = (state.bundle && state.bundle.triggeredId) || null
      state.lastClickedMsgId = state.triggeredId
      state.selectionSnippet = (state.bundle && state.bundle.selectionSnippet) || null
      state.selectedIds = new Set((state.bundle && state.bundle.defaultSelectedIds) || [])
      state.stageMode = 'preview'
      if (ctx.scenario === 'project' || ctx.scenario === 'workflow') {
        if (state.prefs.showTools === false && ctx.defaultShowTools) {
          state.prefs.showTools = true
        }
      }
      if (!ctx.isSample && (ctx.sessionId || ctx.taskId)) {
        const draft = {
          sessionId: ctx.sessionId || null,
          taskId: ctx.taskId || null,
          title: state.cardTitle,
          scenario: ctx.scenario || 'bot',
          updatedAt: Date.now(),
        }
        state.hub.lastDraft = draft
        postToHost({ type: 'draft.save', draft })
      }
      setScreen('studio')
    } else if (msg.type === 'settings.exportDir') {
      const wasConfigured = state.exportDirConfigured
      state.exportDirConfigured = Boolean(msg.exportDirConfigured)
      state.exportDir = typeof msg.exportDir === 'string' ? msg.exportDir : ''
      if (state.exportDirConfigured) {
        state.hubExportBannerDismissed = false
      }
      renderHubExportDirBanner()
      renderHubPrefsDrawer()
      if (state.exportDirConfigured && !wasConfigured) {
        if (exportDialog.open && state.activeDialogKind === 'needsExportDir') {
          exportDialog.close()
        }
        showToast(uiT('已检测到默认导出目录，现在可以直接导出文件啦', 'Default export folder configured — ready to export'))
      }
    } else if (msg.type === 'prefs.saved' && msg.prefs) {
      if (msg.prefs.botAvatars && typeof msg.prefs.botAvatars === 'object') {
        state.prefs.botAvatars = Object.assign({}, msg.prefs.botAvatars)
      }
      if (typeof msg.prefs.botAvatarDataUrl === 'string') {
        state.prefs.botAvatarDataUrl = msg.prefs.botAvatarDataUrl
      }
    } else if (msg.type === 'export.result' || msg.type === 'export.textResult') {
      if (Array.isArray(msg.recentShares)) state.hub.recentShares = msg.recentShares
      if (msg.ok && (msg.complete || msg.type === 'export.textResult')) {
        showToast(`${uiT('导出成功：', 'Exported: ')}${msg.path}`)
      } else if (!msg.ok) {
        showToast(msg.error || uiT('导出失败', 'Export failed'))
        if (msg.needsExportDir) {
          openNeedsExportDirDialog(msg.error)
        }
      }
    } else if (msg.type === 'artifact.result') {
      if (Array.isArray(msg.recentShares)) state.hub.recentShares = msg.recentShares
      if (msg.ok) {
        showToast(
          msg.artifactId
            ? uiT(`已创建 Artifact (${msg.artifactId})`, `Artifact created (${msg.artifactId})`)
            : uiT('已创建 HTML Artifact', 'HTML Artifact created'),
        )
      } else {
        showToast(`${uiT('Artifact 创建失败：', 'Artifact creation failed: ')}${msg.error || ''}`)
      }
    } else if (msg.type === 'clipboard.done') {
      showToast(msg.notice || uiT('已复制到剪贴板', 'Copied to clipboard'))
    } else if (msg.type === 'toast' && msg.text) {
      showToast(msg.text)
    } else if (msg.type === 'error' && msg.message) {
      showToast(`${uiT('错误：', 'Error: ')}${msg.message}`)
    }
  })
  postToHost({ type: 'init' })
} else {
  // Local browser preview fallback: show Share Hub empty state with interactive Sample Card!
  setScreen('hub')
}
