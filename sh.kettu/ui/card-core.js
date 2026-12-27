// Generated cleanly (unminified, readable) by scripts/build.mjs from src/shared/card-core.js + src/shared/mobile-studio.js

// ============================================================================
// Kettu Share — Shared Pure-JS Card Core
// Runs identically in QuickJS (sh.kettu/main.js), Browser UI, and Node tests.
// Zero external dependencies, zero network requests, zero DOM assumptions.
// ============================================================================

const THEMES = [
  { id: 'follow', name: '套用当前 Kettu 主题', enName: 'Follow Kettu Theme', dots: ['#faf9fc', '#6b5594'], full: true },
  { id: 'light', name: '纯净浅色', enName: 'Pure Light', dots: ['#ffffff', '#d45a28'] },
  { id: 'dark', name: '深色曜石', enName: 'Obsidian Dark', dots: ['#161619', '#eb7a47'] },
  { id: 'wisteria-light', name: 'Wisteria 浅', enName: 'Wisteria Light', dots: ['#faf9fc', '#6b5594'] },
  { id: 'wisteria-dark', name: 'Wisteria 深', enName: 'Wisteria Dark', dots: ['#19181e', '#b5a4d6'] },
  { id: 'rose-dawn', name: 'Rosé Dawn', enName: 'Rosé Dawn', dots: ['#fffaf3', '#b4637a'] },
  { id: 'rose-dark', name: 'Rosé Moon', enName: 'Rosé Moon', dots: ['#1f1d2e', '#ebbcba'] },
  { id: 'tokyo-night', name: 'Tokyo Night', enName: 'Tokyo Night', dots: ['#1a1b26', '#7aa2f7'] },
]

const THEME_TOKENS = {
  light: {
    isDark: false,
    canvasMatte: '#e8e7e4',
    canvasGrad: 'linear-gradient(145deg, #eceae6 0%, #f7f6f4 55%, #e5e3de 100%)',
    bg: '#ffffff',
    bgChrome: '#fbfbfa',
    bgSubtle: '#f4f3f0',
    bgCode: '#f6f6f4',
    bgUserBubble: '#f1f0ec',
    bgQqUser: '#222226',
    fgQqUser: '#ffffff',
    bgQqBot: '#f4f4f6',
    border: 'rgba(20, 20, 22, 0.1)',
    borderSubtle: 'rgba(20, 20, 22, 0.06)',
    text: '#18181b',
    textSec: '#4b4b52',
    textMuted: '#76767f',
    accent: '#d45a28',
    accentSoft: 'rgba(212, 90, 40, 0.1)',
    shadow: '0 22px 54px -18px rgba(28, 25, 38, 0.18), 0 4px 14px -4px rgba(28, 25, 38, 0.06)',
    stampBand: '#f2f3f5',
    stampRule: 'rgba(20, 20, 22, 0.08)',
    waxSeam: 'rgba(20, 20, 22, 0.11)',
  },
  dark: {
    isDark: true,
    canvasMatte: '#0c0c0e',
    canvasGrad: 'linear-gradient(145deg, #1b1817 0%, #111114 55%, #17151a 100%)',
    bg: '#161619',
    bgChrome: '#1c1c20',
    bgSubtle: '#222227',
    bgCode: '#101013',
    bgUserBubble: '#25252b',
    bgQqUser: '#d96b38',
    fgQqUser: '#ffffff',
    bgQqBot: '#222228',
    border: 'rgba(255, 255, 255, 0.09)',
    borderSubtle: 'rgba(255, 255, 255, 0.055)',
    text: '#f2f2f5',
    textSec: '#b4b4be',
    textMuted: '#82828e',
    accent: '#eb7a47',
    accentSoft: 'rgba(235, 122, 71, 0.16)',
    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06)',
    stampBand: '#18181d',
    stampRule: 'rgba(255, 255, 255, 0.08)',
    waxSeam: 'rgba(255, 255, 255, 0.1)',
  },
  'wisteria-light': {
    isDark: false,
    canvasMatte: '#ebe7f4',
    canvasGrad: 'linear-gradient(145deg, #e3dcf1 0%, #f5f3fa 52%, #e8e1f5 100%)',
    bg: '#ffffff',
    bgChrome: '#faf9fc',
    bgSubtle: '#f0edf6',
    bgCode: '#f5f3f9',
    bgUserBubble: '#ebe7f4',
    bgQqUser: '#6b5594',
    fgQqUser: '#ffffff',
    bgQqBot: '#f3f1f7',
    border: 'rgba(38, 32, 54, 0.105)',
    borderSubtle: 'rgba(38, 32, 54, 0.06)',
    text: '#1c1926',
    textSec: '#4c465c',
    textMuted: '#6e6781',
    accent: '#6b5594',
    accentSoft: 'rgba(107, 85, 148, 0.12)',
    shadow: '0 22px 54px -18px rgba(28, 25, 38, 0.18), 0 4px 14px -4px rgba(28, 25, 38, 0.06)',
    stampBand: '#f1eef7',
    stampRule: 'rgba(38, 32, 54, 0.08)',
    waxSeam: 'rgba(74, 58, 108, 0.14)',
  },
  'wisteria-dark': {
    isDark: true,
    canvasMatte: '#0d0c11',
    canvasGrad: 'linear-gradient(145deg, #211c2d 0%, #131217 55%, #1c1828 100%)',
    bg: '#19181e',
    bgChrome: '#1e1c25',
    bgSubtle: '#222029',
    bgCode: '#0f0e14',
    bgUserBubble: '#2a2636',
    bgQqUser: '#7b67a0',
    fgQqUser: '#ffffff',
    bgQqBot: '#23212c',
    border: 'rgba(232, 227, 245, 0.1)',
    borderSubtle: 'rgba(232, 227, 245, 0.06)',
    text: '#f0eef6',
    textSec: '#b5b0c4',
    textMuted: '#958fa8',
    accent: '#b5a4d6',
    accentSoft: 'rgba(181, 164, 214, 0.16)',
    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(232, 227, 245, 0.07)',
    stampBand: '#1b1922',
    stampRule: 'rgba(232, 227, 245, 0.085)',
    waxSeam: 'rgba(232, 227, 245, 0.11)',
  },
  'rose-dawn': {
    isDark: false,
    canvasMatte: '#f2e9e1',
    canvasGrad: 'linear-gradient(145deg, #f2e4df 0%, #faf4ed 52%, #ebe1ea 100%)',
    bg: '#fffaf3',
    bgChrome: '#faf4ed',
    bgSubtle: '#f2e9e1',
    bgCode: '#f5eee6',
    bgUserBubble: '#f2e9e1',
    bgQqUser: '#907aa9',
    fgQqUser: '#fffaf3',
    bgQqBot: '#f4ece4',
    border: 'rgba(70, 66, 97, 0.125)',
    borderSubtle: 'rgba(70, 66, 97, 0.075)',
    text: '#464261',
    textSec: '#605c79',
    textMuted: '#797593',
    accent: '#b4637a',
    accentSoft: 'rgba(180, 99, 122, 0.12)',
    shadow: '0 22px 54px -18px rgba(70, 66, 97, 0.15), 0 4px 14px -4px rgba(70, 66, 97, 0.06)',
    stampBand: '#f4ece3',
    stampRule: 'rgba(70, 66, 97, 0.09)',
    waxSeam: 'rgba(70, 66, 97, 0.13)',
  },
  'rose-dark': {
    isDark: true,
    canvasMatte: '#12101a',
    canvasGrad: 'linear-gradient(145deg, #2a2135 0%, #191724 55%, #241f36 100%)',
    bg: '#1f1d2e',
    bgChrome: '#242136',
    bgSubtle: '#26233a',
    bgCode: '#171522',
    bgUserBubble: '#2e2b41',
    bgQqUser: '#c4a7e7',
    fgQqUser: '#191724',
    bgQqBot: '#27243b',
    border: 'rgba(224, 222, 244, 0.11)',
    borderSubtle: 'rgba(224, 222, 244, 0.075)',
    text: '#e0def4',
    textSec: '#a6a2c2',
    textMuted: '#908caa',
    accent: '#ebbcba',
    accentSoft: 'rgba(235, 188, 186, 0.15)',
    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(224, 222, 244, 0.07)',
    stampBand: '#211e31',
    stampRule: 'rgba(224, 222, 244, 0.09)',
    waxSeam: 'rgba(224, 222, 244, 0.11)',
  },
  'tokyo-night': {
    isDark: true,
    canvasMatte: '#101118',
    canvasGrad: 'linear-gradient(145deg, #1f2438 0%, #16161e 55%, #1d1e33 100%)',
    bg: '#1a1b26',
    bgChrome: '#202330',
    bgSubtle: '#24283b',
    bgCode: '#14151e',
    bgUserBubble: '#292e42',
    bgQqUser: '#7aa2f7',
    fgQqUser: '#14151e',
    bgQqBot: '#24283b',
    border: 'rgba(192, 202, 245, 0.115)',
    borderSubtle: 'rgba(192, 202, 245, 0.075)',
    text: '#c0caf5',
    textSec: '#a9b1d6',
    textMuted: '#787c99',
    accent: '#7aa2f7',
    accentSoft: 'rgba(122, 162, 247, 0.15)',
    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(192, 202, 245, 0.07)',
    stampBand: '#1c1e2b',
    stampRule: 'rgba(192, 202, 245, 0.09)',
    waxSeam: 'rgba(192, 202, 245, 0.11)',
  },
}

const DEBOSS_PALETTES = {
  light: {
    face: '#E2E3E7',
    subFace: '#DFE0E5',
    shadow: 'rgba(0, 0, 0, 0.22)',
    hi: 'rgba(255, 255, 255, 0.92)',
    rule: 'rgba(0, 0, 0, 0.11)',
    dy: 0.9,
    sigma: 0.65,
    isDark: false,
  },
  'wisteria-light': {
    face: '#E0DAE9',
    subFace: '#DED8E8',
    shadow: 'rgba(28, 20, 46, 0.24)',
    hi: 'rgba(255, 255, 255, 0.94)',
    rule: 'rgba(54, 42, 82, 0.12)',
    dy: 0.9,
    sigma: 0.65,
    isDark: false,
  },
  'rose-dawn': {
    face: '#E4D8CC',
    subFace: '#E2D6CA',
    shadow: 'rgba(52, 42, 68, 0.23)',
    hi: 'rgba(255, 252, 248, 0.94)',
    rule: 'rgba(70, 66, 97, 0.12)',
    dy: 0.9,
    sigma: 0.65,
    isDark: false,
  },
  dark: {
    face: '#0A0A0D',
    subFace: '#0D0D11',
    shadow: 'rgba(0, 0, 0, 0.92)',
    hi: 'rgba(255, 255, 255, 0.24)',
    rule: 'rgba(255, 255, 255, 0.09)',
    dy: 0.9,
    sigma: 0.58,
    isDark: true,
  },
  'wisteria-dark': {
    face: '#0B0A10',
    subFace: '#0E0D14',
    shadow: 'rgba(0, 0, 0, 0.94)',
    hi: 'rgba(232, 227, 245, 0.25)',
    rule: 'rgba(232, 227, 245, 0.10)',
    dy: 0.9,
    sigma: 0.58,
    isDark: true,
  },
  'rose-dark': {
    face: '#100E19',
    subFace: '#141120',
    shadow: 'rgba(0, 0, 0, 0.92)',
    hi: 'rgba(235, 226, 246, 0.24)',
    rule: 'rgba(224, 222, 244, 0.10)',
    dy: 0.9,
    sigma: 0.58,
    isDark: true,
  },
  'tokyo-night': {
    face: '#0B0C14',
    subFace: '#0E101A',
    shadow: 'rgba(0, 0, 0, 0.94)',
    hi: 'rgba(192, 202, 245, 0.25)',
    rule: 'rgba(192, 202, 245, 0.10)',
    dy: 0.9,
    sigma: 0.58,
    isDark: true,
  },
}

const DEPTH_MULT = {
  subtle: { dy: 0.78, sigma: 0.82, sh: 0.78, hi: 0.82 },
  crisp: { dy: 1.0, sigma: 1.0, sh: 1.0, hi: 1.0 },
  deep: { dy: 1.32, sigma: 1.18, sh: 1.32, hi: 1.18 },
}

const WAX_PIGMENTS = [
  {
    id: 'burgundy',
    name: '酒红',
    enName: 'Burgundy',
    swatch: '#8f2232',
    light: '#c94c5f',
    mid: '#922334',
    deep: '#57101b',
    well: '#671522',
    rimHi: 'rgba(255, 222, 226, 0.52)',
    embossHi: 'rgba(255, 210, 216, 0.72)',
    embossSh: 'rgba(34, 2, 8, 0.82)',
    foxFill: '#b53a4c',
  },
  {
    id: 'wisteria',
    name: '紫藤',
    enName: 'Wisteria',
    swatch: '#654b8c',
    light: '#9c7fc9',
    mid: '#674d8f',
    deep: '#392657',
    well: '#473069',
    rimHi: 'rgba(242, 232, 255, 0.52)',
    embossHi: 'rgba(235, 222, 255, 0.72)',
    embossSh: 'rgba(20, 10, 36, 0.82)',
    foxFill: '#8669b3',
  },
  {
    id: 'bronze',
    name: '古铜',
    enName: 'Bronze',
    swatch: '#8b6a3e',
    light: '#cca46d',
    mid: '#8f6d40',
    deep: '#4e3719',
    well: '#634824',
    rimHi: 'rgba(255, 242, 208, 0.55)',
    embossHi: 'rgba(255, 234, 186, 0.75)',
    embossSh: 'rgba(32, 18, 5, 0.80)',
    foxFill: '#b48d57',
  },
  {
    id: 'pine',
    name: '松绿',
    enName: 'Pine',
    swatch: '#2a5a4e',
    light: '#4f9180',
    mid: '#2b5e51',
    deep: '#122e27',
    well: '#1a3e35',
    rimHi: 'rgba(210, 250, 238, 0.48)',
    embossHi: 'rgba(196, 242, 228, 0.68)',
    embossSh: 'rgba(6, 20, 15, 0.84)',
    foxFill: '#418070',
  },
  {
    id: 'obsidian',
    name: '黑曜',
    enName: 'Obsidian',
    swatch: '#2c2b33',
    light: '#5c5a6a',
    mid: '#2e2d36',
    deep: '#100f14',
    well: '#1a1920',
    rimHi: 'rgba(240, 238, 252, 0.44)',
    embossHi: 'rgba(232, 228, 248, 0.64)',
    embossSh: 'rgba(0, 0, 0, 0.90)',
    foxFill: '#494756',
  },
]

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: '仅美元', enName: 'USD only', rate: 1, decimals: 2 },
  { code: 'CNY', symbol: '¥', name: '人民币', enName: 'CNY', rate: 7.26, decimals: 2 },
  { code: 'JPY', symbol: '¥', name: '日元', enName: 'JPY', rate: 156.5, decimals: 0 },
  { code: 'EUR', symbol: '€', name: '欧元', enName: 'EUR', rate: 0.92, decimals: 2 },
  { code: 'HKD', symbol: 'HK$', name: '港币', enName: 'HKD', rate: 7.78, decimals: 2 },
  { code: 'TWD', symbol: 'NT$', name: '新台币', enName: 'TWD', rate: 32.4, decimals: 1 },
]

const SLOGAN_PRESETS = [
  { main: 'SHARED VIA KETTU', sub: 'WHERE THOUGHTS BECOME ACTION' },
  { main: 'SHARED BY KETTU', sub: 'CONVERSATIONS WORTH KEEPING' },
  { main: 'CRAFTED WITH KETTU', sub: 'FROM DIALOGUE TO CRAFT' },
  { main: 'DISTILLED IN KETTU', sub: 'INTELLIGENCE, COMPOSED.' },
  { main: 'FORGED IN KETTU', sub: '思想落笔，步步成章' },
]

// Official Kettu Fox Bezier geometry (brand/fox.svg)
// Native bounding box: x=[297..943] (w=646), y=[324..930] (h=606)
const KETTU_OFFICIAL = {
  earLeft:
    'M 328 324.5 C 353 323.5 493.8 388.3 559.5 494.5 C 526 560.5 425 635.5 350.5 638.5 C 311.5 583.8 292.6 489.2 300 408 C 307.2 358.1 316.5 325.1 328 324.5 Z',
  earRight:
    'M 912 324.5 C 887 323.5 746.2 388.3 680.5 494.5 C 714 560.5 815 635.5 889.5 638.5 C 928.5 583.8 947.4 489.2 940 408 C 932.8 358.1 923.5 325.1 912 324.5 Z',
  forehead:
    'M 362 633 C 417.3 543.8 521.9 488 620 488 C 718.1 488 822.7 543.8 878 633 C 882 651 861.6 709.9 847.6 719.9 C 786.5 754.8 730.1 804.6 687.6 847.9 C 657.2 879.4 630 928 620 928 C 610 928 582.8 879.4 552.4 847.9 C 509.9 804.6 453.5 754.8 392.4 719.9 C 378.4 709.9 358 651 362 633 Z',
  cheekLeft:
    'M 360.5 624.5 C 413.1 605.5 475.4 636.9 512.5 675.5 C 589.4 755.3 595 844.1 620 922 L 624 925 L 626.9 928.8 C 622.9 929.5 623 929.5 620 929.5 C 590.6 929.5 568.5 890.1 539.5 860.5 C 497.5 817.6 443.1 769.4 383.5 735.5 C 359.9 722.1 339.5 712.3 323.5 700.5 C 306.7 688.1 309.8 670 319.5 657.5 C 330.1 643.8 345.8 629.8 360.5 624.5 Z',
  cheekRight:
    'M 879.5 624.5 C 826.9 605.5 764.6 636.9 727.5 675.5 C 650.6 755.3 645 844.1 620 922 L 616 925 L 613.1 928.8 C 617.1 929.5 617 929.5 620 929.5 C 649.4 929.5 671.5 890.1 700.5 860.5 C 742.5 817.6 796.9 769.4 856.5 735.5 C 880.1 722.1 900.5 712.3 916.5 700.5 C 933.3 688.1 930.2 670 920.5 657.5 C 909.9 643.8 894.2 629.8 879.5 624.5 Z',
  domeSeam: 'M 362 633 C 417.3 543.8 521.9 488 620 488 C 718.1 488 822.7 543.8 878 633',
  cheekSeamL: 'M 360.5 624.5 C 413.1 605.5 475.4 636.9 512.5 675.5 C 589.4 755.3 595 844.1 620 922',
  cheekSeamR: 'M 879.5 624.5 C 826.9 605.5 764.6 636.9 727.5 675.5 C 650.6 755.3 645 844.1 620 922',
  earOuterL: 'M 350.5 638.5 C 311.5 583.8 292.6 489.2 300 408 C 307.2 358.1 316.5 325.1 328 324.5 C 353 323.5 493.8 388.3 559.5 494.5',
  earOuterR: 'M 889.5 638.5 C 928.5 583.8 947.4 489.2 940 408 C 932.8 358.1 923.5 325.1 912 324.5 C 887 323.5 746.2 388.3 680.5 494.5',
  earInnerCreaseL: 'M 328 324.5 C 378 368 421 442 448 530',
  earInnerCreaseR: 'M 912 324.5 C 862 368 819 442 792 530',
  cheekOuterL: 'M 360.5 624.5 C 345.8 629.8 330.1 643.8 319.5 657.5 C 309.8 670 306.7 688.1 323.5 700.5 C 339.5 712.3 359.9 722.1 383.5 735.5 C 443.1 769.4 497.5 817.6 539.5 860.5 C 568.5 890.1 590.6 929.5 620 929.5',
  cheekOuterR: 'M 879.5 624.5 C 894.2 629.8 909.9 643.8 920.5 657.5 C 930.2 670 933.3 688.1 916.5 700.5 C 900.5 712.3 880.1 722.1 856.5 735.5 C 796.9 769.4 742.5 817.6 700.5 860.5 C 671.5 890.1 649.4 929.5 620 929.5',
}

const DEFAULT_PREFS = {
  theme: 'follow',
  backdrop: 'matte',
  width: 640,
  font: 'sans',
  tableOverflow: 'auto-card',
  codeOverflow: 'wrap',
  titleBar: 'auto',
  showIdentity: true,
  layout: 'kettu',
  showAvatars: true,
  botName: '',
  userName: 'You',
  botAvatarDataUrl: '',
  botAvatars: {},
  userAvatarDataUrl: '',
  showTools: false,
  showWorkflowRibbon: true,
  showMeta: true,
  metaPlacement: 'exif',
  showAgent: true,
  showModel: true,
  showEffort: true,
  showDuration: true,
  showTps: true,
  showTokens: true,
  tokenFormat: 'compact',
  showCost: true,
  currency: 'USD',
  currencyMode: 'both',
  fxRates: {
    USD: 1,
    CNY: 7.26,
    JPY: 156.5,
    EUR: 0.92,
    HKD: 7.78,
    TWD: 32.4,
  },
  showImprint: true,
  stampStyle: 'deboss',
  stampDepth: 'crisp',
  waxColor: 'burgundy',
  imprintTitle: 'SHARED VIA KETTU',
  imprintSub: 'WHERE THOUGHTS BECOME ACTION',
  showStampDate: true,
  format: 'png',
  pngScale: '2',
  pdfMode: 'long',
  artifactAutoOpen: 'open',
  htmlSelf: 'single',
  mdStyle: 'quote',
}

const FONT_STACK_UI = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", sans-serif'
const FONT_STACK_SERIF = '"Songti SC", "STSong", "Noto Serif CJK SC", Georgia, "Times New Roman", serif'
const FONT_STACK_STAMP = 'Didot, "Bodoni MT", "Times New Roman", "Songti SC", Georgia, serif'
const FONT_STACK_MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'

function isZhLocale(locale) {
  if (!locale) return true
  return String(locale).toLowerCase().startsWith('zh')
}

function resolveBotAvatarKey(context, prefs) {
  const botId = context && typeof context.botId === 'string' ? context.botId.trim() : ''
  if (botId) return botId.slice(0, 64)
  const rawName =
    (context && typeof context.botName === 'string' && context.botName.trim()) ||
    (prefs && typeof prefs.botName === 'string' && prefs.botName.trim()) ||
    ''
  return rawName ? rawName.toLowerCase().slice(0, 64) : ''
}

function resolveBotAvatarDataUrl(context, prefs) {
  if (!prefs || typeof prefs !== 'object') return ''
  const map =
    prefs.botAvatars && typeof prefs.botAvatars === 'object' && !Array.isArray(prefs.botAvatars)
      ? prefs.botAvatars
      : null
  const key = resolveBotAvatarKey(context, prefs)
  if (map && key && Object.prototype.hasOwnProperty.call(map, key)) {
    return typeof map[key] === 'string' ? map[key] : ''
  }
  const hasPerBotEntries = Boolean(map && Object.keys(map).length > 0)
  if (!hasPerBotEntries && typeof prefs.botAvatarDataUrl === 'string' && prefs.botAvatarDataUrl) {
    return prefs.botAvatarDataUrl
  }
  return ''
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function scaleRgba(rgbaStr, mult) {
  const m = String(rgbaStr).match(/rgba\(([^,]+),([^,]+),([^,]+),([^)]+)\)/)
  if (!m) return rgbaStr
  const a = Math.max(0.04, Math.min(0.98, parseFloat(m[4]) * mult))
  return `rgba(${m[1].trim()},${m[2].trim()},${m[3].trim()},${a.toFixed(3)})`
}

function formatDateStamp(ts) {
  const d = ts ? new Date(ts) : new Date()
  if (Number.isNaN(d.getTime())) return 'KETTU.SH'
  const y = d.getFullYear()
  const mo = String(d.getMonth() + 1).padStart(2, '0')
  const da = String(d.getDate()).padStart(2, '0')
  return `${y}.${mo}.${da} · KETTU.SH`
}

function formatShortTime(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  if (Number.isNaN(d.getTime())) return ''
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function formatDuration(sec) {
  if (sec == null || !Number.isFinite(sec) || sec <= 0) return ''
  const total = Math.round(sec)
  const m = Math.floor(total / 60)
  const s = total % 60
  return m > 0 ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`
}

function formatTok(n) {
  if (n == null || !Number.isFinite(n) || n < 0) return ''
  if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(Math.round(n))
}

function getAgentBadgeMeta(agentName) {
  const raw = String(agentName || '').trim()
  const n = raw.toLowerCase()
  if (n.includes('claude')) return { abbr: 'CC', cls: 'is-claude', label: 'Claude Code' }
  if (n.includes('codex')) return { abbr: 'CX', cls: 'is-codex', label: 'Codex' }
  if (n.includes('antigravity') || n.includes('gemini')) {
    return { abbr: 'AG', cls: 'is-antigravity', label: 'Antigravity' }
  }
  if (n.includes('pi')) return { abbr: 'PI', cls: 'is-antigravity', label: 'Pi' }
  if (!raw) return { abbr: 'AI', cls: 'is-antigravity', label: 'Agent' }
  const clean = raw.split('~')[0]
  const abbr = clean.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'AI'
  return { abbr, cls: 'is-antigravity', label: clean }
}

function getCostParts(usd, opts) {
  if (usd == null || !Number.isFinite(usd) || !(opts && opts.showCost)) return null
  const currency = (opts && opts.currency) || 'USD'
  const currencyMode = (opts && opts.currencyMode) || 'both'
  const usdStr = `$${usd.toFixed(usd >= 10 ? 2 : usd >= 0.01 ? 2 : 3)}`
  if (currency === 'USD') {
    return { primary: usdStr, secondary: 'USD', code: 'USD' }
  }
  const curr = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0]
  const customRate = opts && opts.fxRates && Number(opts.fxRates[currency])
  const rate = customRate > 0 ? customRate : curr.rate
  const val = usd * rate
  const targetStr = `${curr.symbol}${val.toFixed(curr.decimals)}`
  if (currencyMode === 'target') {
    return { primary: targetStr, secondary: curr.code, code: curr.code }
  }
  return { primary: usdStr, secondary: `≈ ${targetStr}`, slashSecondary: targetStr, code: curr.code }
}

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(n)))
}

function parseCssColor(raw) {
  const s = String(raw || '').trim()
  if (!s) return null
  if (s[0] === '#') {
    const hex = s.slice(1)
    if (hex.length === 3 || hex.length === 4) {
      const r = parseInt(hex[0] + hex[0], 16)
      const g = parseInt(hex[1] + hex[1], 16)
      const b = parseInt(hex[2] + hex[2], 16)
      const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) return { r, g, b, a }
    } else if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16)
      const g = parseInt(hex.slice(2, 4), 16)
      const b = parseInt(hex.slice(4, 6), 16)
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) return { r, g, b, a }
    }
    return null
  }
  const fn = s.match(/^rgba?\(\s*([^)]+)\s*\)$/i)
  if (fn) {
    const parts = fn[1].replace(/\s*\/\s*/, ',').split(/[\s,]+/).filter(Boolean)
    if (parts.length >= 3) {
      const parseCh = (v) => (v.endsWith('%') ? (parseFloat(v) / 100) * 255 : parseFloat(v))
      const r = parseCh(parts[0])
      const g = parseCh(parts[1])
      const b = parseCh(parts[2])
      const a = parts[3] !== undefined ? (parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])) : 1
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
        return {
          r: clampByte(r),
          g: clampByte(g),
          b: clampByte(b),
          a: Number.isFinite(a) ? Math.max(0, Math.min(1, a)) : 1,
        }
      }
    }
  }
  return null
}

function rgbToHex(r, g, b) {
  const h = (n) => clampByte(n).toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

function mixCssColors(baseStr, targetStr, weight) {
  const w = Math.max(0, Math.min(1, Number(weight) || 0))
  const c1 = parseCssColor(baseStr)
  const c2 = parseCssColor(targetStr)
  if (!c1 && !c2) return '#808080'
  if (!c1) return rgbToHex(c2.r, c2.g, c2.b)
  if (!c2) return rgbToHex(c1.r, c1.g, c1.b)
  return rgbToHex(c1.r + (c2.r - c1.r) * w, c1.g + (c2.g - c1.g) * w, c1.b + (c2.b - c1.b) * w)
}

function withCssAlpha(colorStr, alpha, fallbackRgba) {
  const a = Math.max(0, Math.min(1, Number(alpha)))
  const c = parseCssColor(colorStr)
  if (!c) return fallbackRgba || `rgba(128, 128, 128, ${a.toFixed(3)})`
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a.toFixed(3)})`
}

function relativeLuminance(rgb) {
  if (!rgb) return 0.5
  const ch = (v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * ch(rgb.r) + 0.7152 * ch(rgb.g) + 0.0722 * ch(rgb.b)
}

function readHostTokenValue(hostTokens, names) {
  if (!hostTokens || typeof hostTokens !== 'object') return ''
  for (let i = 0; i < names.length; i++) {
    const k = names[i]
    const v1 = hostTokens[k]
    if (typeof v1 === 'string' && v1.trim()) return v1.trim()
    const alt = k.startsWith('--') ? k.slice(2) : `--${k}`
    const v2 = hostTokens[alt]
    if (typeof v2 === 'string' && v2.trim()) return v2.trim()
  }
  return ''
}

function buildHostCardTheme(hostMode, hostTokens) {
  if (!hostTokens || typeof hostTokens !== 'object') return null
  const rawBg = readHostTokenValue(hostTokens, ['--bg-surface', '--bg-raised', '--bg-app'])
  const rawApp = readHostTokenValue(hostTokens, ['--bg-app', '--bg-surface'])
  const rawSubtle = readHostTokenValue(hostTokens, ['--bg-subtle', '--bg-hover'])
  const rawHover = readHostTokenValue(hostTokens, ['--bg-hover', '--bg-subtle'])
  const rawCode = readHostTokenValue(hostTokens, ['--bg-code-block'])
  const rawText = readHostTokenValue(hostTokens, ['--text-primary'])
  const rawTextSec = readHostTokenValue(hostTokens, ['--text-secondary'])
  const rawTextMuted = readHostTokenValue(hostTokens, ['--text-tertiary'])
  const rawAccent = readHostTokenValue(hostTokens, ['--primary-from', '--accent', '--primary'])
  const rawAccentFg = readHostTokenValue(hostTokens, ['--primary-foreground'])
  const rawBorder = readHostTokenValue(hostTokens, ['--border-default'])
  const rawBorderSubtle = readHostTokenValue(hostTokens, ['--border-subtle'])

  // Need at least one parseable host color to activate dynamic host theme
  const parsedProbe = parseCssColor(rawBg) || parseCssColor(rawApp) || parseCssColor(rawAccent) || parseCssColor(rawText)
  if (!parsedProbe) return null

  const bgProbe = parseCssColor(rawBg) || parseCssColor(rawApp)
  const inferredDark = bgProbe ? relativeLuminance(bgProbe) < 0.24 : false
  const isDark = hostMode === 'dark' ? true : hostMode === 'light' ? false : inferredDark
  const base = THEME_TOKENS[isDark ? 'dark' : 'light']

  const bg = parseCssColor(rawBg) ? rawBg : base.bg
  const bgApp = parseCssColor(rawApp) ? rawApp : isDark ? mixCssColors(bg, '#000000', 0.14) : mixCssColors(bg, '#000000', 0.025)
  const bgSubtle = parseCssColor(rawSubtle)
    ? rawSubtle
    : isDark
      ? mixCssColors(bg, '#ffffff', 0.06)
      : mixCssColors(bg, '#000000', 0.045)
  const bgHover = parseCssColor(rawHover)
    ? rawHover
    : isDark
      ? mixCssColors(bgSubtle, '#ffffff', 0.06)
      : mixCssColors(bgSubtle, '#000000', 0.04)
  const bgChrome = isDark
    ? mixCssColors(bg, bgSubtle, 0.42)
    : parseCssColor(rawApp)
      ? mixCssColors(bg, bgApp, 0.72)
      : mixCssColors(bg, bgSubtle, 0.35)
  const bgCode = parseCssColor(rawCode)
    ? rawCode
    : isDark
      ? mixCssColors(bg, '#000000', 0.28)
      : mixCssColors(bg, bgSubtle, 0.55)
  const text = parseCssColor(rawText) ? rawText : base.text
  const textSec = parseCssColor(rawTextSec)
    ? rawTextSec
    : mixCssColors(text, bg, isDark ? 0.28 : 0.26)
  const textMuted = parseCssColor(rawTextMuted)
    ? rawTextMuted
    : mixCssColors(text, bg, isDark ? 0.46 : 0.45)
  const accent = parseCssColor(rawAccent) ? rawAccent : base.accent
  const accentRgb = parseCssColor(accent)
  const fgQqUser = parseCssColor(rawAccentFg)
    ? rawAccentFg
    : relativeLuminance(accentRgb) > 0.46
      ? '#141418'
      : '#ffffff'
  const border = parseCssColor(rawBorder) ? rawBorder : withCssAlpha(text, isDark ? 0.11 : 0.11, base.border)
  const borderSubtle = parseCssColor(rawBorderSubtle)
    ? rawBorderSubtle
    : withCssAlpha(text, isDark ? 0.065 : 0.065, base.borderSubtle)
  const accentSoft = withCssAlpha(accent, isDark ? 0.16 : 0.12, base.accentSoft)

  const bgUserBubble = parseCssColor(rawHover)
    ? mixCssColors(bgHover, accent, isDark ? 0.08 : 0.05)
    : mixCssColors(bgSubtle, accent, isDark ? 0.12 : 0.07)
  const canvasMatte = isDark ? mixCssColors(bgApp, '#000000', 0.30) : mixCssColors(bgSubtle, bgApp, 0.48)
  const canvasGrad = isDark
    ? `linear-gradient(145deg, ${mixCssColors(bg, accent, 0.12)} 0%, ${mixCssColors(bgApp, '#000000', 0.28)} 55%, ${mixCssColors(bgSubtle, accent, 0.10)} 100%)`
    : `linear-gradient(145deg, ${mixCssColors(bgSubtle, accent, 0.10)} 0%, ${mixCssColors(bg, bgApp, 0.50)} 54%, ${mixCssColors(bgSubtle, accent, 0.08)} 100%)`

  // Cotton paper stamp band subtly tinted by host surface & subtle tone
  const stampBand = isDark ? mixCssColors(bg, '#000000', 0.08) : mixCssColors(bg, bgSubtle, 0.64)
  const stampRule = borderSubtle
  const waxSeam = withCssAlpha(text, isDark ? 0.115 : 0.13, base.waxSeam)
  const shadow = isDark
    ? `0 28px 64px -18px rgba(0, 0, 0, 0.68), 0 0 0 1px ${withCssAlpha(text, 0.07, 'rgba(255,255,255,0.07)')}`
    : `0 22px 54px -18px ${withCssAlpha(mixCssColors(text, '#000000', 0.35), 0.18, 'rgba(20,20,28,0.18)')}, 0 4px 14px -4px ${withCssAlpha(text, 0.06, 'rgba(20,20,28,0.06)')}`

  const tokens = {
    isDark,
    canvasMatte,
    canvasGrad,
    bg,
    bgChrome,
    bgSubtle,
    bgCode,
    bgUserBubble,
    bgQqUser: accent,
    fgQqUser,
    bgQqBot: bgSubtle,
    border,
    borderSubtle,
    text,
    textSec,
    textMuted,
    accent,
    accentSoft,
    shadow,
    stampBand,
    stampRule,
    waxSeam,
  }

  // Eros-FE blind-deboss palette derived mathematically from stampBand so the recessed face
  // sits naturally one tactile step deeper than the paper in ANY light or dark host theme.
  const deboss = isDark
    ? {
        face: mixCssColors(stampBand, '#000000', 0.46),
        subFace: mixCssColors(stampBand, '#000000', 0.36),
        shadow: 'rgba(0, 0, 0, 0.93)',
        hi: withCssAlpha(text, 0.24, 'rgba(255, 255, 255, 0.24)'),
        rule: withCssAlpha(text, 0.10, 'rgba(255, 255, 255, 0.10)'),
        dy: 0.9,
        sigma: 0.58,
        isDark: true,
      }
    : {
        face: mixCssColors(stampBand, text, 0.10),
        subFace: mixCssColors(stampBand, text, 0.12),
        shadow: withCssAlpha(mixCssColors(text, '#000000', 0.40), 0.23, 'rgba(0, 0, 0, 0.23)'),
        hi: 'rgba(255, 255, 255, 0.93)',
        rule: withCssAlpha(text, 0.12, 'rgba(0, 0, 0, 0.12)'),
        dy: 0.9,
        sigma: 0.65,
        isDark: false,
      }

  return { id: 'host', tokens, deboss }
}

function buildThemeCssVarsRecord(tokens) {
  const t = tokens || THEME_TOKENS.light
  return {
    '--c-canvas-matte': t.canvasMatte,
    '--c-canvas-grad': t.canvasGrad,
    '--c-bg': t.bg,
    '--c-bg-chrome': t.bgChrome,
    '--c-bg-subtle': t.bgSubtle,
    '--c-bg-code': t.bgCode,
    '--c-bg-user-bubble': t.bgUserBubble,
    '--c-bg-qq-user': t.bgQqUser,
    '--c-fg-qq-user': t.fgQqUser,
    '--c-bg-qq-bot': t.bgQqBot,
    '--c-border': t.border,
    '--c-border-subtle': t.borderSubtle,
    '--c-text': t.text,
    '--c-text-sec': t.textSec,
    '--c-text-muted': t.textMuted,
    '--c-accent': t.accent,
    '--c-accent-soft': t.accentSoft,
    '--c-shadow': t.shadow,
    '--c-stamp-band': t.stampBand,
    '--c-stamp-rule': t.stampRule,
    '--c-wax-seam': t.waxSeam,
  }
}

function resolveCardThemeBundle(themeId, hostMode, hostTokens) {
  if (!themeId || themeId === 'follow' || themeId === 'host') {
    const dynamic = buildHostCardTheme(hostMode, hostTokens)
    if (dynamic) return dynamic
    const fallbackId = hostMode === 'dark' ? 'dark' : 'light'
    return {
      id: fallbackId,
      tokens: THEME_TOKENS[fallbackId],
      deboss: DEBOSS_PALETTES[fallbackId],
    }
  }
  const id = THEME_TOKENS[themeId] ? themeId : hostMode === 'dark' ? 'dark' : 'light'
  return {
    id,
    tokens: THEME_TOKENS[id],
    deboss: DEBOSS_PALETTES[id],
  }
}

function resolveEffectiveTheme(themeId, hostMode, hostTokens) {
  return resolveCardThemeBundle(themeId, hostMode, hostTokens).id
}

// ============================================================================
// Pure-JS Markdown Parser (Tables, Code Fences, Diff Tinting, Inline Formatting)
// ============================================================================

function renderInlineMarkdown(text) {
  let out = escapeHtml(text)
  const codeSpans = []
  out = out.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeSpans.length
    codeSpans.push(`<code>${code}</code>`)
    return `\u0000CODE${idx}\u0000`
  })
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, (_, label, url) => {
    return `<span class="c-link" data-href="${url}">${label}</span>`
  })
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/__([^_\n]+)__/g, '<strong>$1</strong>')
  out = out.replace(/~~([^~\n]+)~~/g, '<del>$1</del>')
  out = out.replace(/(^|[^*\w])\*([^*\n]+)\*(?=[^*\w]|$)/g, '$1<em>$2</em>')
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)] || '')
  return out
}

function isTableSeparatorLine(line) {
  const trimmed = line.trim()
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false
  const stripped = trimmed.replace(/^\|/, '').replace(/\|$/, '')
  const cells = stripped.split('|')
  if (cells.length < 2) return false
  return cells.every((cell) => /^\s*:?-{2,}:?\s*$/.test(cell))
}

function splitTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  const cells = []
  let cur = ''
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
      cur += '|'
      i++
    } else if (trimmed[i] === '|') {
      cells.push(cur.trim())
      cur = ''
    } else {
      cur += trimmed[i]
    }
  }
  cells.push(cur.trim())
  return cells
}

function detectDiffCode(lang, codeText) {
  const l = String(lang || '').toLowerCase()
  if (l === 'diff' || l === 'patch') return true
  if (l) return false
  const lines = codeText.split('\n').slice(0, 12)
  let hasHeader = false
  let hasHunk = false
  for (const line of lines) {
    if (line.startsWith('--- ') || line.startsWith('+++ ')) hasHeader = true
    if (line.startsWith('@@ ')) hasHunk = true
  }
  return hasHeader && hasHunk
}

function renderCodeLinesHtml(rawCode, isDiff) {
  const lines = String(rawCode || '').split('\n')
  return `<div class="c-code-lines">${lines
    .map((line, idx) => {
      let rowCls = ''
      if (isDiff) {
        if (line.startsWith('+') && !line.startsWith('+++')) rowCls = ' is-diff-add'
        else if (line.startsWith('-') && !line.startsWith('---')) rowCls = ' is-diff-del'
        else if (line.startsWith('@@')) rowCls = ' is-diff-hunk'
      }
      return `<div class="c-code-row${rowCls}"><span class="c-code-ln">${idx + 1}</span><span class="c-code-txt">${escapeHtml(line) || '&nbsp;'}</span></div>`
    })
    .join('')}</div>`
}

function buildCardifiedTableHtml(headers, bodyRows, locale) {
  const zh = isZhLocale(locale)
  const cards = bodyRows
    .map((cells) => {
      if (!cells.length) return ''
      const title = renderInlineMarkdown(cells[0] || '')
      const plainSecond = String(cells[1] || '').replace(/[*_`~]/g, '')
      const hasSecondTag = cells.length >= 3 && plainSecond.length > 0 && plainSecond.length <= 24
      const startIdx = hasSecondTag ? 2 : 1
      const kvs = cells
        .slice(startIdx)
        .map((val, idx) => {
          const h = headers[startIdx + idx] || (zh ? `列 ${startIdx + idx + 1}` : `Col ${startIdx + idx + 1}`)
          return `<div class="c-tcard-kv"><span class="c-tcard-k">${escapeHtml(h)}</span><span class="c-tcard-v">${renderInlineMarkdown(val)}</span></div>`
        })
        .join('')
      return `<div class="c-tcard"><div class="c-tcard-head"><span class="c-tcard-title">${title}</span>${hasSecondTag ? `<span class="c-tcard-tag">${renderInlineMarkdown(cells[1])}</span>` : ''}</div><div class="c-tcard-grid">${kvs}</div></div>`
    })
    .join('')
  return `<div class="c-table-cards">${cards}</div>`
}

function renderMarkdownToHtml(markdown, options) {
  const opts = options || {}
  const staticCardTables = opts.staticCardTables === true
  const staticWrapCode = opts.staticWrapCode === true
  const cardWidth = Number(opts.cardWidth || 640)
  const src = String(markdown || '').replace(/\r\n/g, '\n')
  const lines = src.split('\n')
  const out = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    // Fenced code block
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})\s*(.*)$/)
    if (fenceMatch) {
      const fenceChar = fenceMatch[1][0]
      const fenceLen = fenceMatch[1].length
      const info = fenceMatch[2].trim()
      const lang = info.split(/\s+/)[0] || ''
      const codeLines = []
      i++
      while (i < lines.length) {
        const closeRe = new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`)
        if (closeRe.test(lines[i])) {
          i++
          break
        }
        codeLines.push(lines[i])
        i++
      }
      const rawCode = codeLines.join('\n')
      const isDiff = detectDiffCode(lang, rawCode)
      const label = escapeHtml(info || (isDiff ? 'diff' : 'code'))
      const lineCount = codeLines.length
      const preAttrs = isDiff ? ' data-lang="diff"' : lang ? ` data-lang="${escapeHtml(lang)}"` : ''
      if (staticWrapCode) {
        out.push(
          `<div class="c-code-wrap"><div class="c-code-bar"><span>${label}</span><span class="c-code-bar-right"><span>${lineCount} lines</span></span></div><pre class="c-code-pre is-static-wrap"${preAttrs}>${renderCodeLinesHtml(rawCode, isDiff)}</pre></div>`,
        )
      } else {
        const preContent = isDiff ? renderCodeLinesHtml(rawCode, true) : escapeHtml(rawCode)
        const preCls = isDiff ? 'c-code-pre is-diff-scroll' : 'c-code-pre'
        out.push(
          `<div class="c-code-wrap"><div class="c-code-bar"><span>${label}</span><span class="c-code-bar-right"><span>${lineCount} lines</span></span></div><pre class="${preCls}"${preAttrs}>${preContent}</pre></div>`,
        )
      }
      continue
    }

    // Horizontal rule
    if (/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(line)) {
      out.push('<hr />')
      i++
      continue
    }

    // Heading
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/)
    if (headingMatch) {
      const level = Math.min(4, Math.max(2, headingMatch[1].length + 1))
      out.push(`<h${level} class="c-h${headingMatch[1].length}">${renderInlineMarkdown(headingMatch[2].trim())}</h${level}>`)
      i++
      continue
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      const headers = splitTableRow(line)
      i += 2
      const bodyRows = []
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        bodyRows.push(splitTableRow(lines[i]))
        i++
      }
      const approxCols = headers.length
      const approxMaxRowChars = bodyRows.reduce(
        (mx, r) => Math.max(mx, r.reduce((s, c) => s + c.length, 0)),
        headers.reduce((s, c) => s + c.length, 0),
      )
      const isWideTable = approxCols >= 4 || (cardWidth <= 480 && (approxCols >= 3 || approxMaxRowChars > 36)) || approxMaxRowChars > 60
      if (staticCardTables && isWideTable) {
        out.push(buildCardifiedTableHtml(headers, bodyRows, opts.locale))
      } else {
        const thead = `<thead><tr>${headers.map((h) => `<th>${renderInlineMarkdown(h)}</th>`).join('')}</tr></thead>`
        const tbody = `<tbody>${bodyRows
          .map((row) => `<tr>${headers.map((_, idx) => `<td>${renderInlineMarkdown(row[idx] || '')}</td>`).join('')}</tr>`)
          .join('')}</tbody>`
        out.push(`<table class="c-table">${thead}${tbody}</table>`)
      }
      continue
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const qLines = []
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        qLines.push(lines[i].replace(/^\s*>\s?/, ''))
        i++
      }
      out.push(`<blockquote class="c-quote">${qLines.map((l) => `<p>${renderInlineMarkdown(l)}</p>`).join('')}</blockquote>`)
      continue
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(`<li>${renderInlineMarkdown(lines[i].replace(/^\s*[-*+]\s+/, ''))}</li>`)
        i++
      }
      out.push(`<ul class="c-list">${items.join('')}</ul>`)
      continue
    }

    // Ordered list
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(`<li>${renderInlineMarkdown(lines[i].replace(/^\s*\d+[.)]\s+/, ''))}</li>`)
        i++
      }
      out.push(`<ol class="c-list">${items.join('')}</ol>`)
      continue
    }

    // Paragraph
    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^\s*(`{3,}|~{3,})/.test(lines[i]) &&
      !/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(lines[i]) &&
      !/^#{1,4}\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+[.)]\s+/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))
    ) {
      paraLines.push(lines[i])
      i++
    }
    if (paraLines.length) {
      out.push(`<p>${paraLines.map((l) => renderInlineMarkdown(l)).join('<br />')}</p>`)
    }
  }

  return out.join('\n') || '<p></p>'
}

// ============================================================================
// Official Kettu Fox SVG + Eros-FE Physical Blind-Deboss Filter + Wax Seal
// ============================================================================

function buildDebossFilterDef(filterId, palette, depthKey) {
  const dm = DEPTH_MULT[depthKey] || DEPTH_MULT.crisp
  const dy = (palette.dy * dm.dy).toFixed(2)
  const sigma = (palette.sigma * dm.sigma).toFixed(2)
  const shadow = scaleRgba(palette.shadow, dm.sh)
  const hi = scaleRgba(palette.hi, dm.hi)
  return `
    <filter id="${filterId}" x="-6%" y="-18%" width="112%" height="145%" color-interpolation-filters="sRGB">
      <feOffset in="SourceAlpha" dy="${dy}" result="dn" />
      <feGaussianBlur in="dn" stdDeviation="${sigma}" result="dnb" />
      <feComposite in="SourceAlpha" in2="dnb" operator="out" result="im" />
      <feFlood flood-color="${shadow}" result="shColor" />
      <feComposite in="shColor" in2="im" operator="in" result="inner" />
      <feComposite in="dn" in2="SourceAlpha" operator="out" result="hm" />
      <feFlood flood-color="${hi}" result="hiColor" />
      <feComposite in="hiColor" in2="hm" operator="in" result="hi" />
      <feMerge>
        <feMergeNode in="hi" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="inner" />
      </feMerge>
    </filter>
  `
}

function buildOfficialFoxDie(maskId, x, y, widthPx, fill, grooveWidth) {
  const gw = grooveWidth || 22
  const s = widthPx / 646
  return {
    maskDef: `
      <mask id="${maskId}" maskUnits="userSpaceOnUse" x="280" y="300" width="680" height="650">
        <rect x="280" y="300" width="680" height="650" fill="black" />
        <g fill="white" fill-rule="nonzero">
          <path d="${KETTU_OFFICIAL.earLeft}" />
          <path d="${KETTU_OFFICIAL.earRight}" />
          <path d="${KETTU_OFFICIAL.forehead}" />
          <path d="${KETTU_OFFICIAL.cheekLeft}" />
          <path d="${KETTU_OFFICIAL.cheekRight}" />
        </g>
        <g fill="none" stroke="black" stroke-width="${gw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="${KETTU_OFFICIAL.domeSeam}" />
          <path d="${KETTU_OFFICIAL.cheekSeamL}" />
          <path d="${KETTU_OFFICIAL.cheekSeamR}" />
        </g>
      </mask>
    `,
    shape: `
      <g transform="translate(${x} ${y}) scale(${s.toFixed(5)}) translate(-297 -324)">
        <g mask="url(#${maskId})" fill="${fill}" fill-rule="nonzero">
          <path d="${KETTU_OFFICIAL.earLeft}" />
          <path d="${KETTU_OFFICIAL.earRight}" />
          <path d="${KETTU_OFFICIAL.forehead}" />
          <path d="${KETTU_OFFICIAL.cheekLeft}" />
          <path d="${KETTU_OFFICIAL.cheekRight}" />
        </g>
      </g>
    `,
  }
}

function buildOfficialFoxEngraved(x, y, widthPx, stroke) {
  const s = widthPx / 646
  return `
    <g transform="translate(${x} ${y}) scale(${s.toFixed(5)}) translate(-297 -324)" fill="none" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round">
      <path d="${KETTU_OFFICIAL.earOuterL}" stroke-width="26" />
      <path d="${KETTU_OFFICIAL.earOuterR}" stroke-width="26" />
      <path d="${KETTU_OFFICIAL.domeSeam}" stroke-width="26" />
      <path d="${KETTU_OFFICIAL.cheekOuterL}" stroke-width="26" />
      <path d="${KETTU_OFFICIAL.cheekOuterR}" stroke-width="26" />
      <path d="${KETTU_OFFICIAL.cheekSeamL}" stroke-width="24" />
      <path d="${KETTU_OFFICIAL.cheekSeamR}" stroke-width="24" />
      <path d="${KETTU_OFFICIAL.earInnerCreaseL}" stroke-width="17" opacity="0.7" />
      <path d="${KETTU_OFFICIAL.earInnerCreaseR}" stroke-width="17" opacity="0.7" />
    </g>
  `
}

function buildFoxAvatarSvg(sizePx, bgColor, foxColor, uid) {
  const foxW = Math.round(sizePx * 0.68)
  const padX = ((sizePx - foxW) / 2).toFixed(2)
  const foxH = foxW * (606 / 646)
  const padY = ((sizePx - foxH) / 2).toFixed(2)
  const maskId = `fox-av-${uid || '1'}`
  const fox = buildOfficialFoxDie(maskId, padX, padY, foxW, foxColor || '#ffffff', 28)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sizePx} ${sizePx}" width="${sizePx}" height="${sizePx}" aria-hidden="true"><defs>${fox.maskDef}</defs><rect width="${sizePx}" height="${sizePx}" rx="${(sizePx / 2).toFixed(1)}" fill="${bgColor || '#6b5594'}" />${fox.shape}</svg>`
}

function buildEmptyHubFoxEmblemSvg(hostMode, uid, hostTokens) {
  const bundle = resolveCardThemeBundle('follow', hostMode, hostTokens)
  const tokens = bundle.tokens
  const pal = bundle.deboss
  const id = String(uid || 'hub-empty')
  const fid = `hub-deb-${id}`
  const mid = `hub-fox-${id}`
  const fox = buildOfficialFoxDie(mid, 24, 24, 52, pal.face, 24)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
    <defs>${buildDebossFilterDef(fid, pal, 'crisp')}${fox.maskDef}</defs>
    <rect x="4" y="4" width="92" height="92" rx="24" fill="${tokens.stampBand}" stroke="${tokens.stampRule}" stroke-width="1.5" />
    <g filter="url(#${fid})" fill="${pal.face}">${fox.shape}</g>
  </svg>`
}

function buildWaxSealInner(pigmentId, uid) {
  const p = WAX_PIGMENTS.find((w) => w.id === pigmentId) || WAX_PIGMENTS[0]
  const gradOuter = `wx-out-${uid}`
  const gradWell = `wx-well-${uid}`
  const dropF = `wx-drop-${uid}`
  const reliefF = `wx-rel-${uid}`
  const foxMaskId = `wx-fox-m-${uid}`
  const fox = buildOfficialFoxDie(foxMaskId, 33.5, 35.5, 45, p.foxFill, 26)
  const waxBlobPath =
    'M56 5 C65 4.2, 74 7.8, 82 11.4 C90 15, 97.6 21.8, 102.2 30.8 C106.4 39, 107.6 49.4, 106 59.4 C104.5 69.2, 102.2 78.6, 95.8 86.6 C89.6 94.4, 80.4 99.6, 70.6 103.2 C61.2 106.6, 50.2 107.6, 40.4 104.4 C30.6 101.2, 22.8 94.6, 16.2 86.8 C9.8 79.2, 5.2 69.8, 4.8 59.2 C4.4 49.2, 7.6 38.8, 12.8 29.8 C18 20.8, 25.4 14.2, 34.4 10 C42.2 6.4, 48.2 5.6, 56 5 Z'

  return {
    defs: `
      ${fox.maskDef}
      <radialGradient id="${gradOuter}" cx="36%" cy="30%" r="68%">
        <stop offset="0%" stop-color="${p.light}" />
        <stop offset="48%" stop-color="${p.mid}" />
        <stop offset="86%" stop-color="${p.deep}" />
        <stop offset="100%" stop-color="${p.deep}" />
      </radialGradient>
      <radialGradient id="${gradWell}" cx="62%" cy="66%" r="66%">
        <stop offset="0%" stop-color="${p.mid}" />
        <stop offset="68%" stop-color="${p.well}" />
        <stop offset="100%" stop-color="${p.deep}" />
      </radialGradient>
      <filter id="${dropF}" x="-18%" y="-18%" width="140%" height="145%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.8" flood-color="rgba(16,8,12,0.34)" />
        <feDropShadow dx="0" dy="1.2" stdDeviation="1.1" flood-color="rgba(16,8,12,0.28)" />
      </filter>
      <filter id="${reliefF}" x="-16%" y="-16%" width="136%" height="136%" color-interpolation-filters="sRGB">
        <feOffset in="SourceAlpha" dx="-0.9" dy="-0.9" result="up" />
        <feComposite in="up" in2="SourceAlpha" operator="out" result="hiMask" />
        <feFlood flood-color="${p.embossHi}" result="hiC" />
        <feComposite in="hiC" in2="hiMask" operator="in" result="hiEdge" />
        <feOffset in="SourceAlpha" dx="1.1" dy="1.35" result="dn" />
        <feGaussianBlur in="dn" stdDeviation="0.95" result="dnb" />
        <feComposite in="dnb" in2="SourceAlpha" operator="out" result="shMask" />
        <feFlood flood-color="${p.embossSh}" result="shC" />
        <feComposite in="shC" in2="shMask" operator="in" result="shEdge" />
        <feMerge>
          <feMergeNode in="shEdge" />
          <feMergeNode in="hiEdge" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    `,
    body: `
      <g filter="url(#${dropF})">
        <path d="${waxBlobPath}" fill="url(#${gradOuter})" />
        <path d="M21 31 C28 19, 41 12.5, 57 12 C69 11.6, 80 15.5, 88 23" fill="none" stroke="${p.rimHi}" stroke-width="3.2" stroke-linecap="round" opacity="0.62" />
        <circle cx="56" cy="56" r="39.5" fill="none" stroke="${p.light}" stroke-width="2.4" opacity="0.28" />
        <circle cx="56" cy="56" r="38" fill="none" stroke="${p.deep}" stroke-width="2.5" opacity="0.48" />
        <circle cx="56" cy="56" r="34.8" fill="url(#${gradWell})" />
        <path d="M28.5 76 A34 34 0 0 1 78 29.5" fill="none" stroke="${p.embossSh}" stroke-width="2.2" opacity="0.58" />
        <path d="M83 36 A34 34 0 0 1 35 82.5" fill="none" stroke="${p.rimHi}" stroke-width="1.6" opacity="0.52" />
        <circle cx="56" cy="56" r="29.8" fill="none" stroke="${p.embossHi}" stroke-width="0.9" stroke-dasharray="1.8 2.4" opacity="0.52" />
        <g filter="url(#${reliefF})">
          ${fox.shape}
        </g>
      </g>
    `,
  }
}

function buildWaxSealSvg(pigmentId, uid) {
  const inner = buildWaxSealInner(pigmentId, uid || '1')
  return `<svg xmlns="http://www.w3.org/2000/svg" class="wax-seal-svg" viewBox="0 0 112 112" aria-hidden="true"><defs>${inner.defs}</defs>${inner.body}</svg>`
}

/**
 * Builds both the inline HTML band for DOM rendering AND a self-contained pure SVG
 * with explicit pixel dimensions and background band for sharp direct canvas compositing.
 */
function buildImprintBundle(opts) {
  if (opts.showImprint === false) {
    return { html: '', standaloneSvg: '', width: 0, height: 0 }
  }
  const bundle =
    opts.themeBundle && opts.themeBundle.tokens && opts.themeBundle.deboss
      ? opts.themeBundle
      : resolveCardThemeBundle(opts.effectiveTheme || 'light', opts.hostMode || 'light', opts.hostTokens)
  const tokens = bundle.tokens
  const pal = bundle.deboss
  const stampStyle = opts.stampStyle || 'deboss'
  const stampDepth = opts.stampDepth || 'crisp'
  const waxColor = opts.waxColor || 'burgundy'
  const brand = escapeHtml(String(opts.imprintTitle || 'SHARED VIA KETTU').trim() || 'SHARED VIA KETTU')
  const sub = escapeHtml(String(opts.imprintSub == null ? 'WHERE THOUGHTS BECOME ACTION' : opts.imprintSub).trim())
  const dateStamp = opts.showStampDate !== false ? escapeHtml(opts.dateStamp || formatDateStamp(opts.timestamp)) : ''
  const W = Math.max(320, Number(opts.width || 640))
  const padX = W <= 440 ? 20 : 28
  const uid = String(opts.uid || '1')
  const fid = `kettu-deboss-${uid}`
  const filterDef = buildDebossFilterDef(fid, pal, stampDepth)
  const compact = W <= 440
  const stampFont = FONT_STACK_STAMP
  const serifFont = FONT_STACK_SERIF
  const monoFont = FONT_STACK_MONO

  if (stampStyle === 'deboss') {
    const H = compact ? (dateStamp ? 94 : 76) : 76
    const foxW = compact ? 31 : 35
    const foxX = padX
    const foxY = compact ? 18 : 21
    const textX = padX + (compact ? 42 : 48)
    const brandY = compact ? (sub ? 32 : 39) : sub ? 35 : 43
    const subY = compact ? 49 : 53
    const brandSize = compact ? 13 : 14.5
    const subSize = compact ? 9.5 : 10
    const foxMaskId = `fox-deb-m-${uid}`
    const fox = buildOfficialFoxDie(foxMaskId, foxX, foxY, foxW, pal.face, 24)
    const innerContent = `
      <defs>${filterDef}${fox.maskDef}</defs>
      <g filter="url(#${fid})" fill="${pal.face}">
        ${fox.shape}
        <text x="${textX}" y="${brandY}" font-family="${escapeHtml(stampFont)}" font-size="${brandSize}" font-weight="700" letter-spacing="3.2">${brand}</text>
        ${sub ? `<text x="${textX}" y="${subY}" font-family="${escapeHtml(stampFont)}" font-size="${subSize}" font-weight="600" letter-spacing="2.1" fill="${pal.subFace}">${sub}</text>` : ''}
        ${
          dateStamp
            ? compact
              ? `<text x="${textX}" y="72" font-family="${escapeHtml(monoFont)}" font-size="9.2" font-weight="500" letter-spacing="1.2" fill="${pal.subFace}">${dateStamp}</text>`
              : `<text x="${W - padX}" y="43" text-anchor="end" font-family="${escapeHtml(monoFont)}" font-size="10" font-weight="500" letter-spacing="1.4" fill="${pal.subFace}">${dateStamp}</text>`
            : ''
        }
      </g>
    `
    const domSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="imprint-svg-stage" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${brand}">${innerContent}</svg>`
    const standaloneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${tokens.stampBand}" /><line x1="0" y1="0.5" x2="${W}" y2="0.5" stroke="${tokens.stampRule}" stroke-width="1" />${innerContent}</svg>`
    return {
      html: `<div class="imprint-band">${domSvg}</div>`,
      standaloneSvg,
      width: W,
      height: H,
    }
  }

  if (stampStyle === 'engraved') {
    const H = compact ? (dateStamp ? 94 : 76) : 76
    const foxW = compact ? 30 : 34
    const foxX = padX
    const foxY = compact ? 19 : 21
    const textX = padX + (compact ? 40 : 46)
    const brandY = compact ? 32 : sub ? 35 : 43
    const subY = compact ? 50 : 54
    const innerContent = `
      <defs>${filterDef}</defs>
      <g filter="url(#${fid})">
        ${buildOfficialFoxEngraved(foxX, foxY, foxW, pal.face)}
        <text x="${textX}" y="${brandY}" fill="${pal.face}" font-family="${escapeHtml(stampFont)}" font-size="${compact ? 12 : 13.5}" font-weight="600" letter-spacing="3.8">${brand}</text>
        ${sub ? `<text x="${textX}" y="${subY}" fill="${pal.subFace}" font-family="${escapeHtml(serifFont)}" font-style="italic" font-size="${compact ? 12.5 : 13.5}" font-weight="600" letter-spacing="0.8">${sub}</text>` : ''}
        ${
          dateStamp
            ? compact
              ? `<text x="${textX}" y="72" fill="${pal.subFace}" font-family="${escapeHtml(monoFont)}" font-size="9" letter-spacing="1.2">${dateStamp}</text>`
              : `<text x="${W - padX}" y="43" text-anchor="end" fill="${pal.subFace}" font-family="${escapeHtml(monoFont)}" font-size="9.8" letter-spacing="1.4">${dateStamp}</text>`
            : ''
        }
      </g>
    `
    const domSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="imprint-svg-stage" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${brand}">${innerContent}</svg>`
    const standaloneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${tokens.stampBand}" /><line x1="0" y1="0.5" x2="${W}" y2="0.5" stroke="${tokens.stampRule}" stroke-width="1" />${innerContent}</svg>`
    return {
      html: `<div class="imprint-band">${domSvg}</div>`,
      standaloneSvg,
      width: W,
      height: H,
    }
  }

  if (stampStyle === 'seal') {
    const cx = W / 2
    const H = dateStamp ? 116 : 98
    const foxW = 36
    const ruleGap = 32
    const ruleInset = padX + 12
    const foxMaskId = `fox-seal-m-${uid}`
    const fox = buildOfficialFoxDie(foxMaskId, cx - foxW / 2, 18, foxW, pal.face, 24)
    const innerContent = `
      <defs>${filterDef}${fox.maskDef}</defs>
      <line x1="${ruleInset}" y1="36" x2="${cx - ruleGap}" y2="36" stroke="${pal.rule}" stroke-width="1" />
      <line x1="${cx + ruleGap}" y1="36" x2="${W - ruleInset}" y2="36" stroke="${pal.rule}" stroke-width="1" />
      <g filter="url(#${fid})" fill="${pal.face}">
        ${fox.shape}
        <text x="${cx}" y="73" text-anchor="middle" font-family="${escapeHtml(stampFont)}" font-size="${compact ? 12.5 : 14}" font-weight="700" letter-spacing="3.6">${brand}</text>
        ${sub ? `<text x="${cx}" y="90" text-anchor="middle" font-family="${escapeHtml(stampFont)}" font-size="9.5" font-weight="600" letter-spacing="2.2" fill="${pal.subFace}">${sub}</text>` : ''}
        ${dateStamp ? `<text x="${cx}" y="106" text-anchor="middle" font-family="${escapeHtml(monoFont)}" font-size="8.8" letter-spacing="1.4" fill="${pal.subFace}">${dateStamp}</text>` : ''}
      </g>
    `
    const domSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="imprint-svg-stage" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${brand}">${innerContent}</svg>`
    const standaloneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${tokens.stampBand}" /><line x1="0" y1="0.5" x2="${W}" y2="0.5" stroke="${tokens.stampRule}" stroke-width="1" />${innerContent}</svg>`
    return {
      html: `<div class="imprint-band">${domSvg}</div>`,
      standaloneSvg,
      width: W,
      height: H,
    }
  }

  // Envelope Wax Seal (火漆蜡封)
  const H = compact ? (dateStamp ? 104 : 94) : 104
  const sealSize = compact ? 54 : 62
  const sealX = compact ? 18 : 28
  const sealY = Math.round((H - sealSize) / 2)
  const sealScale = (sealSize / 112).toFixed(5)
  const copyX = sealX + sealSize + 14
  const copyRight = W - (compact ? 18 : 28)
  const brandY = compact ? (dateStamp ? 38 : 44) : sub ? 47 : 56
  const subY = compact ? (dateStamp ? 56 : 62) : 65
  const waxInner = buildWaxSealInner(waxColor, `st-${uid}`)
  const seamX = sealX + Math.round(sealSize * 0.5)
  const standaloneSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <defs>${filterDef}${waxInner.defs}</defs>
      <rect width="${W}" height="${H}" fill="${tokens.stampBand}" />
      <line x1="0" y1="0.5" x2="${W}" y2="0.5" stroke="${tokens.stampRule}" stroke-width="1" />
      <path d="M0 0 L${seamX} ${Math.round(H / 2)} L0 ${H}" fill="none" stroke="${tokens.waxSeam}" stroke-width="1" />
      <g transform="translate(${sealX} ${sealY}) scale(${sealScale})">${waxInner.body}</g>
      <g filter="url(#${fid})" fill="${pal.face}">
        <text x="${copyX}" y="${brandY}" font-family="${escapeHtml(stampFont)}" font-size="${compact ? 12.5 : 14.5}" font-weight="700" letter-spacing="3.2">${brand}</text>
        ${sub ? `<text x="${copyX}" y="${subY}" font-family="${escapeHtml(serifFont)}" font-style="italic" font-size="${compact ? 12.5 : 13.5}" font-weight="600" letter-spacing="0.9" fill="${pal.subFace}">${sub}</text>` : ''}
        ${
          dateStamp
            ? compact
              ? `<text x="${copyX}" y="75" font-family="${escapeHtml(monoFont)}" font-size="9" letter-spacing="1.1" fill="${pal.subFace}">${dateStamp}</text>`
              : `<text x="${copyRight}" y="55" text-anchor="end" font-family="${escapeHtml(monoFont)}" font-size="9.8" letter-spacing="1.4" fill="${pal.subFace}">${dateStamp}</text>`
            : ''
        }
      </g>
    </svg>
  `
  const copyW = Math.max(220, copyRight - copyX)
  const copyH = compact && dateStamp ? 64 : 52
  const domHtml = `
    <div class="imprint-wax-band">
      <svg xmlns="http://www.w3.org/2000/svg" class="wax-envelope-lines" viewBox="0 0 640 104" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 L59 52 L0 104" fill="none" stroke="var(--c-wax-seam)" stroke-width="1" />
      </svg>
      <div class="wax-footer-inner">
        <div class="wax-left-group">
          ${buildWaxSealSvg(waxColor, `dom-${uid}`)}
          <svg xmlns="http://www.w3.org/2000/svg" class="wax-copy-svg" viewBox="0 0 ${copyW} ${copyH}" role="img" aria-label="${brand}">
            <defs>${filterDef}</defs>
            <g filter="url(#${fid})" fill="${pal.face}">
              <text x="0" y="${sub ? 22 : 31}" font-family="${escapeHtml(stampFont)}" font-size="${compact ? 12.5 : 14.5}" font-weight="700" letter-spacing="3.2">${brand}</text>
              ${sub ? `<text x="0" y="40" font-family="${escapeHtml(serifFont)}" font-style="italic" font-size="${compact ? 12.5 : 13.5}" font-weight="600" letter-spacing="0.9" fill="${pal.subFace}">${sub}</text>` : ''}
              ${
                dateStamp
                  ? compact
                    ? `<text x="0" y="57" font-family="${escapeHtml(monoFont)}" font-size="9" letter-spacing="1.1" fill="${pal.subFace}">${dateStamp}</text>`
                    : `<text x="${copyW}" y="30" text-anchor="end" font-family="${escapeHtml(monoFont)}" font-size="9.8" letter-spacing="1.4" fill="${pal.subFace}">${dateStamp}</text>`
                  : ''
              }
            </g>
          </svg>
        </div>
      </div>
    </div>
  `
  return { html: domHtml, standaloneSvg, width: W, height: H }
}

// ============================================================================
// Message Matching & Conversation Markdown Parsing
// ============================================================================

function normalizeMatchText(s) {
  return String(s || '')
    .replace(/\r\n/g, '\n')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Matches a trigger text from `slot.run` (message.action) against `sessions.read` turns.
 * Preserves full `triggerText` when `sessions.read` cut a long message at 24 KB.
 */
function matchTriggerInMessages(messages, triggerText, isCut) {
  const raw = String(triggerText || '')
  const norm = normalizeMatchText(raw)
  if (!norm || !Array.isArray(messages) || messages.length === 0) {
    return { matchedId: null, snippet: null, replacedFullText: false }
  }

  // 1. Exact or prefix match (accounting for 24 KB truncation in sessions.read)
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    const mNorm = normalizeMatchText(m.markdown)
    if (!mNorm) continue
    if (mNorm === norm) {
      return { matchedId: m.id, snippet: null, replacedFullText: false }
    }
    // sessions.read truncates at 24 KB (~24576 chars); if triggerText is longer and starts with m.markdown
    const prefixLen = Math.min(mNorm.length, 4000)
    if (
      raw.length > m.markdown.length &&
      m.markdown.length >= 20000 &&
      norm.startsWith(mNorm.slice(0, prefixLen))
    ) {
      m.markdown = raw
      m.wasRestoredFromTrigger = true
      return { matchedId: m.id, snippet: null, replacedFullText: true }
    }
    if (isCut && mNorm.startsWith(norm.slice(0, Math.min(norm.length, 4000)))) {
      return { matchedId: m.id, snippet: null, replacedFullText: false }
    }
  }

  // 2. Substring match -> user selected a passage (selection snippet)
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    const mNorm = normalizeMatchText(m.markdown)
    if (mNorm && norm.length < mNorm.length && mNorm.includes(norm)) {
      return { matchedId: m.id, snippet: raw.trim(), replacedFullText: false }
    }
  }

  // 3. Fallback: match by first 120 chars overlap (handles Markdown vs rendered text differences)
  const head = norm.slice(0, Math.min(120, norm.length))
  if (head.length >= 12) {
    const strippedHead = head.replace(/[*_`#>\[\]()]/g, '').trim()
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i]
      const mPlain = normalizeMatchText(m.markdown).replace(/[*_`#>\[\]()]/g, '')
      if (mPlain.includes(strippedHead)) {
        const isWhole = Math.abs(mPlain.length - norm.replace(/[*_`#>\[\]()]/g, '').length) <= Math.max(40, mPlain.length * 0.15)
        return {
          matchedId: m.id,
          snippet: isWhole ? null : raw.trim(),
          replacedFullText: false,
        }
      }
    }
  }

  // 4. Unmatched selection -> treat as standalone snippet attached to latest assistant message
  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant')
  return {
    matchedId: lastAssistant ? lastAssistant.id : messages[messages.length - 1].id,
    snippet: raw.trim(),
    replacedFullText: false,
  }
}

/**
 * Parses Kettu conversation export Markdown (`slot.export`) into structured messages.
 */
function parseExportConversationMarkdown(mdText, fallbackTitle) {
  const src = String(mdText || '').replace(/\r\n/g, '\n').trim()
  if (!src) return { title: fallbackTitle || 'Kettu Conversation', messages: [] }

  let title = fallbackTitle || 'Kettu Conversation'
  const lines = src.split('\n')
  let startIdx = 0
  if (lines[0] && /^#\s+/.test(lines[0])) {
    title = lines[0].replace(/^#\s+/, '').trim() || title
    startIdx = 1
  }

  const messages = []
  let currentRole = null
  let currentBuf = []
  let turn = 0

  const flush = () => {
    const text = currentBuf.join('\n').trim()
    if (!text) return
    if (!currentRole) currentRole = 'assistant'
    if (currentRole === 'user' || turn === 0) turn++
    messages.push({
      id: `exp-${messages.length + 1}`,
      turn,
      role: currentRole,
      markdown: text,
      time: '',
      agent: '',
      model: '',
      effort: '',
    })
    currentBuf = []
  }

  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i]
    const roleHeading = line.match(/^#{2,3}\s+(User|You|Human|用户|Assistant|Agent|Bot|AI|助手)\b(.*)$/i)
    if (roleHeading) {
      flush()
      const label = roleHeading[1].toLowerCase()
      currentRole = label === 'user' || label === 'you' || label === 'human' || label === '用户' ? 'user' : 'assistant'
      continue
    }
    currentBuf.push(line)
  }
  flush()

  if (messages.length === 0) {
    messages.push({
      id: 'exp-1',
      turn: 1,
      role: 'assistant',
      markdown: src,
      time: '',
      agent: '',
      model: '',
      effort: '',
    })
  }
  return { title, messages }
}

// ============================================================================
// Card HTML & Markdown Export Builders (Shared by Desktop, Mobile Fallback, Export Slot)
// ============================================================================

function buildSpecHtml(agent, model, effort, prefs) {
  const parts = []
  if (prefs.showAgent !== false && agent) {
    parts.push(`<span class="spec-agent-dot"></span><span class="spec-agent-name">${escapeHtml(agent)}</span>`)
  }
  if (prefs.showModel !== false && model) {
    if (parts.length) parts.push('<span class="spec-sep">·</span>')
    parts.push(`<span class="spec-model-name">${escapeHtml(model)}</span>`)
  }
  if (prefs.showEffort !== false && effort) {
    parts.push(`<span class="spec-effort-pill">${escapeHtml(effort)}</span>`)
  }
  return parts.join('')
}

function buildPerfMetricsHtml(t, prefs) {
  if (!t) return ''
  const parts = []
  const durSec = t.durationSec != null ? t.durationSec : t.durationMs != null ? t.durationMs / 1000 : null
  if (prefs.showDuration !== false && durSec != null && durSec > 0) {
    parts.push(`<span class="exif-metric"><strong>${formatDuration(durSec)}</strong></span>`)
  }
  const outAll = (t.outputTokens || 0) + (t.reasoningTokens || 0)
  if (prefs.showTps !== false && durSec > 0 && outAll > 0) {
    const tps = (outAll / durSec).toFixed(1)
    parts.push(`<span class="exif-metric"><strong>${tps}</strong> tok/s</span>`)
  }
  if (prefs.showTokens !== false && ((t.inputTokens || 0) > 0 || outAll > 0)) {
    const total = (t.inputTokens || 0) + outAll
    const tokText =
      prefs.tokenFormat === 'split'
        ? `↑${formatTok(t.inputTokens || 0)} ↓${formatTok(outAll)}`
        : `${formatTok(total)} tok`
    parts.push(`<span class="exif-metric">${tokText}</span>`)
  }
  return parts.join('<span class="spec-sep">·</span>')
}

function buildInlineCostHtml(usd, prefs) {
  const cp = getCostParts(usd, prefs)
  if (!cp) return ''
  if (cp.slashSecondary) {
    return `<span class="c-inline-cost"><span class="c-inline-cost-main">${escapeHtml(cp.primary)}</span><span class="spec-sep">/</span><span class="c-inline-cost-eq">${escapeHtml(cp.slashSecondary)}</span></span>`
  }
  return `<span class="c-inline-cost"><span class="c-inline-cost-main">${escapeHtml(cp.primary)}</span></span>`
}

function aggregateTelemetry(items) {
  const assistantItems = items.filter((m) => m.role === 'assistant')
  let durationSec = 0
  let hasDuration = false
  let inputTokens = 0
  let outputTokens = 0
  let reasoningTokens = 0
  let hasTokens = false
  let usd = 0
  let hasUsd = false

  for (const m of assistantItems) {
    const t = m.telemetry
    if (!t) continue
    const d = t.durationSec != null ? t.durationSec : t.durationMs != null ? t.durationMs / 1000 : null
    if (d != null && d > 0) {
      durationSec += d
      hasDuration = true
    }
    if ((t.inputTokens || 0) > 0 || (t.outputTokens || 0) > 0 || (t.reasoningTokens || 0) > 0) {
      inputTokens += t.inputTokens || 0
      outputTokens += t.outputTokens || 0
      reasoningTokens += t.reasoningTokens || 0
      hasTokens = true
    }
    const cost = t.usd != null ? t.usd : t.estUsd
    if (cost != null && Number.isFinite(cost)) {
      usd += cost
      hasUsd = true
    }
  }

  const uniq = (arr) => [...new Set(arr.filter(Boolean))]
  return {
    assistantCount: assistantItems.length,
    agents: uniq(assistantItems.map((m) => m.agent)),
    models: uniq(assistantItems.map((m) => m.model)),
    efforts: uniq(assistantItems.map((m) => m.effort)),
    telemetry:
      hasDuration || hasTokens || hasUsd
        ? {
            durationSec: hasDuration ? durationSec : null,
            inputTokens: hasTokens ? inputTokens : 0,
            outputTokens: hasTokens ? outputTokens : 0,
            reasoningTokens: hasTokens ? reasoningTokens : 0,
            usd: hasUsd ? usd : null,
          }
        : null,
  }
}

function buildToolTraceHtml(m) {
  if (Array.isArray(m.toolTrace) && m.toolTrace.length > 0) {
    return `<div class="c-tool-trace">${m.toolTrace
      .map(
        (t) =>
          `<span class="c-trace-chip${t.pass ? ' is-pass' : ''}"><span class="c-trace-kind">${escapeHtml(t.kind || 'Tool')}</span><span>${escapeHtml(t.label || '')}</span></span>`,
      )
      .join('')}</div>`
  }
  if (m.toolSummary) {
    return `<div class="c-tool-strip"><span>${escapeHtml(m.toolSummary)}</span></div>`
  }
  return ''
}

function buildCardInnerHtml(payload) {
  const ctx = payload.context || {}
  const zh = isZhLocale(payload.locale)
  const scenario = ctx.scenario || 'bot'
  const prefs = Object.assign({}, DEFAULT_PREFS, payload.prefs || {})
  const hostMode = (payload.hostTheme && payload.hostTheme.mode) || payload.hostMode || 'light'
  const hostTokens = (payload.hostTheme && payload.hostTheme.tokens) || payload.hostTokens || null
  const themeBundle = resolveCardThemeBundle(prefs.theme, hostMode, hostTokens)
  const effectiveTheme = themeBundle.id
  const tokens = themeBundle.tokens
  const width = Number(prefs.width || 640)
  const isBot = scenario === 'bot'
  const isWf = scenario === 'workflow'
  const titleBar = prefs.titleBar === 'auto' ? (isBot ? 'macos' : 'context') : prefs.titleBar || 'macos'
  const titleText = escapeHtml(String(payload.title || ctx.title || 'Kettu Share').trim())
  const botDisplay = escapeHtml(String(prefs.botName || ctx.botName || 'Kettu').trim())
  const userDisplay = escapeHtml(String(prefs.userName || 'You').trim())
  const userInitial = escapeHtml((String(prefs.userName || 'U').trim()[0] || 'U').toUpperCase())
  const botAvatarUrl = resolveBotAvatarDataUrl(ctx, prefs)
  const dateStamp = payload.dateStamp || formatDateStamp(payload.timestamp)
  const items = Array.isArray(payload.messages) ? payload.messages : []

  // 1. Chrome
  let chromeHtml = ''
  if (titleBar === 'context') {
    if (scenario === 'project') {
      const prBadge = ctx.prLabel ? `<span class="ctx-pill is-pr">${escapeHtml(ctx.prLabel)}</span>` : ''
      const stat = ctx.changedFiles != null ? `${ctx.changedFiles} files` : ''
      chromeHtml = `<div class="chrome-context"><div class="chrome-ctx-top"><div class="chrome-ctx-tags">${ctx.projectName ? `<span class="ctx-pill is-repo">${escapeHtml(ctx.projectName)}</span>` : ''}${ctx.branch ? `<span class="ctx-pill">⎇ ${escapeHtml(ctx.branch)}</span>` : ''}${prBadge}</div>${stat ? `<span class="chrome-ctx-stat">${escapeHtml(stat)}</span>` : ''}</div><div class="chrome-ctx-title">${titleText}</div></div>`
    } else if (scenario === 'workflow') {
      const doneCount = Array.isArray(ctx.steps) ? ctx.steps.filter((s) => s.state === 'done').length : 0
      const totalCount = Array.isArray(ctx.steps) ? ctx.steps.length : 0
      const wfIcon =
        '<svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0"><circle cx="3.5" cy="8" r="2"/><circle cx="12.5" cy="4" r="2"/><circle cx="12.5" cy="12" r="2"/><path d="M5.5 7.2L10.6 4.8M5.5 8.8L10.6 11.2"/></svg>'
      chromeHtml = `<div class="chrome-context"><div class="chrome-ctx-top"><div class="chrome-ctx-tags"><span class="ctx-pill is-repo">${wfIcon}${escapeHtml(ctx.workflowName || 'Workflow')}</span>${ctx.projectName ? `<span class="ctx-pill">${escapeHtml(ctx.projectName)}</span>` : ''}${ctx.branch ? `<span class="ctx-pill">⎇ ${escapeHtml(ctx.branch)}</span>` : ''}</div>${totalCount ? `<span class="ctx-pill is-pr">${doneCount}/${totalCount} ${zh ? '阶段' : 'steps'}</span>` : ''}</div><div class="chrome-ctx-title">${titleText}</div></div>`
    } else {
      const turnText = zh ? `${ctx.turnCount} 轮会话` : `${ctx.turnCount} ${ctx.turnCount === 1 ? 'turn' : 'turns'}`
      chromeHtml = `<div class="chrome-context"><div class="chrome-ctx-top"><div class="chrome-ctx-tags"><span class="ctx-pill is-repo">@${botDisplay} · Kettu</span>${ctx.turnCount ? `<span class="ctx-pill">${turnText}</span>` : ''}</div><span class="chrome-ctx-stat">${escapeHtml(dateStamp.split(' · ')[0])}</span></div><div class="chrome-ctx-title">${titleText}</div></div>`
    }
  } else if (titleBar === 'macos') {
    const rightPill = scenario === 'project' ? escapeHtml(ctx.projectName || 'Project') : scenario === 'workflow' ? 'Workflow' : 'Kettu'
    chromeHtml = `<div class="chrome-macos"><div class="traffic-lights"><span class="tl-r"></span><span class="tl-y"></span><span class="tl-g"></span></div><div class="chrome-macos-title">${titleText}</div><div class="chrome-macos-right">${prefs.showMeta !== false ? `<span class="chrome-model-pill">${rightPill}</span>` : ''}</div></div>`
  } else if (titleBar === 'qq') {
    const topName = isBot ? botDisplay : scenario === 'project' ? escapeHtml(ctx.projectName || 'Project') : escapeHtml(ctx.workflowName || 'Workflow')
    const topBadge = isBot ? 'BOT' : scenario === 'project' ? 'REPO' : 'FLOW'
    const qqAvatar =
      prefs.showAvatars && isBot
        ? botAvatarUrl
          ? `<img class="chrome-qq-avatar" src="${escapeHtml(botAvatarUrl)}" alt="${botDisplay}" />`
          : `<span class="chrome-qq-avatar-svg">${buildFoxAvatarSvg(30, tokens.accent, '#ffffff', 'qqa')}</span>`
        : ''
    chromeHtml = `<div class="chrome-qq"><div class="chrome-qq-left"><span class="chrome-qq-back">‹</span>${qqAvatar}<div class="chrome-qq-info"><div class="chrome-qq-name-row"><span class="chrome-qq-name">${topName}</span><span class="chrome-qq-badge">${topBadge}</span></div><div class="chrome-qq-status"><span class="online-dot"></span><span>${titleText}</span></div></div></div><span class="chrome-qq-back">···</span></div>`
  } else if (titleBar === 'editorial') {
    chromeHtml = `<div class="chrome-editorial"><div class="chrome-ed-title">${titleText}</div><div class="chrome-ed-date">${escapeHtml(dateStamp.split(' · ')[0])}</div></div>`
  }

  // 2. Workflow Ribbon
  let ribbonHtml = ''
  if (isWf && prefs.showWorkflowRibbon !== false && Array.isArray(ctx.steps) && ctx.steps.length > 0) {
    const includedStepIds = new Set(items.map((m) => m.stepId).filter(Boolean))
    ribbonHtml = `<div class="wf-ribbon-inner">${ctx.steps
      .map((st, idx) => {
        const on = includedStepIds.has(st.id)
        const arrow = idx > 0 ? '<span class="wf-r-arrow">→</span>' : ''
        const mark = st.state === 'done' ? '✓' : st.state === 'error' ? '!' : String(st.num || idx + 1)
        return `${arrow}<span class="wf-r-node${on ? ' is-included' : ''}"><span class="wf-r-num">${mark}</span><span class="wf-r-name">${escapeHtml(st.name)}</span>${st.shortAgent ? `<span class="wf-r-agent">${escapeHtml(st.shortAgent)}</span>` : ''}</span>`
      })
      .join('')}</div>`
  }

  // 3. Telemetry & Messages
  const agg = aggregateTelemetry(items)
  const showPerMsg = prefs.showMeta !== false && (prefs.metaPlacement === 'per-msg' || prefs.metaPlacement === 'both')
  const showBottomExif =
    prefs.showMeta !== false && (prefs.metaPlacement === 'exif' || (prefs.metaPlacement === 'both' && agg.assistantCount >= 2))

  const renderAssistantAvatar = (m, isQQ) => {
    if (!prefs.showAvatars) return ''
    if (isBot) {
      if (botAvatarUrl) {
        return `<img class="${isQQ ? 'c-qq-avatar' : 'c-avatar'}" src="${escapeHtml(botAvatarUrl)}" alt="${botDisplay}" />`
      }
      return `<span class="${isQQ ? 'c-qq-avatar-svg' : 'c-avatar-svg'}">${buildFoxAvatarSvg(isQQ ? 34 : 24, tokens.accent, '#ffffff', `${isQQ ? 'q' : 'k'}-${m.id}`)}</span>`
    }
    const ag = getAgentBadgeMeta(m.agent)
    return `<span class="c-agent-monogram ${ag.cls}${isQQ ? ' c-qq-agent-monogram' : ''}">${ag.abbr}</span>`
  }

  const renderUserAvatar = (isQQ) => {
    if (!prefs.showAvatars) return ''
    if (prefs.userAvatarDataUrl) {
      return `<img class="${isQQ ? 'c-qq-avatar' : 'c-avatar'}" src="${escapeHtml(prefs.userAvatarDataUrl)}" alt="${userDisplay}" />`
    }
    return `<span class="${isQQ ? 'c-qq-user-monogram' : 'c-user-monogram'}">${userInitial}</span>`
  }

  const renderAssistantName = (m) => (isBot ? botDisplay : escapeHtml(getAgentBadgeMeta(m.agent).label))

  const renderStepBannerIfNeeded = (m, idx) => {
    if (!isWf || !m.stepId || !Array.isArray(ctx.steps)) return ''
    const prevStepId = idx > 0 ? items[idx - 1].stepId : null
    if (prevStepId === m.stepId) return ''
    const st = ctx.steps.find((s) => s.id === m.stepId)
    if (!st) return ''
    const dur = st.durationSec ? ` · ${formatDuration(st.durationSec)}` : ''
    return `<div class="c-step-banner"><span class="c-step-banner-left"><span class="c-step-code">STEP 0${st.num || 1}</span><span class="c-step-title">${escapeHtml(st.name)}</span></span><span class="c-step-meta">${st.state === 'done' ? (zh ? '✓ 已完成' : '✓ Done') : escapeHtml(st.state || '')}${dur}</span></div>`
  }

  const buildPerMsgFooter = (m) => {
    if (!showPerMsg || m.role === 'user') return ''
    const perf = buildPerfMetricsHtml(m.telemetry, prefs)
    const costVal = m.telemetry ? (m.telemetry.usd != null ? m.telemetry.usd : m.telemetry.estUsd) : null
    const costHtml = buildInlineCostHtml(costVal, prefs)
    if (!perf && !costHtml) return ''
    return `<div class="c-inline-telemetry">${perf ? `<span class="c-inline-left">${perf}</span>` : ''}${costHtml}</div>`
  }

  const buildRowSpec = (m) => buildSpecHtml(!isBot && prefs.showIdentity ? null : m.agent, m.model, m.effort, prefs)

  const mdRenderOpts = {
    staticCardTables: payload.staticExport === true && prefs.tableOverflow !== 'fit',
    staticWrapCode: payload.staticExport === true && prefs.codeOverflow !== 'scale',
    cardWidth: width,
    locale: payload.locale,
  }

  let messagesHtml = ''
  if (items.length === 0) {
    messagesHtml = `<div class="card-empty">${zh ? '暂无选中的会话内容' : 'No messages selected'}</div>`
  } else if (prefs.layout === 'qq') {
    messagesHtml = items
      .map((m, i) => {
        const isUser = m.role === 'user'
        const bodyHtml = m.html || renderMarkdownToHtml(m.markdown, mdRenderOpts)
        const toolHtml = !isUser && prefs.showTools ? buildToolTraceHtml(m) : ''
        const perSpec = !isUser && showPerMsg ? buildRowSpec(m) : ''
        const stepBanner = renderStepBannerIfNeeded(m, i)
        const avatarHtml = prefs.showIdentity ? (isUser ? renderUserAvatar(true) : renderAssistantAvatar(m, true)) : ''
        const headHtml = prefs.showIdentity
          ? `<div class="c-qq-head-row"><span class="c-qq-name">${isUser ? userDisplay : renderAssistantName(m)}</span>${perSpec ? `<span class="c-qq-spec">${perSpec}</span>` : ''}</div>`
          : perSpec
            ? `<div class="c-qq-head-row"><span class="c-qq-spec">${perSpec}</span></div>`
            : ''
        return `${stepBanner}<div class="c-msg-qq ${isUser ? 'is-user' : 'is-bot'}">${avatarHtml}<div class="c-qq-col">${headHtml}<div class="c-qq-bubble">${toolHtml}<div class="c-prose">${bodyHtml}</div></div>${buildPerMsgFooter(m)}</div></div>`
      })
      .join('')
  } else {
    messagesHtml = items
      .map((m, i) => {
        const isUser = m.role === 'user'
        const bodyHtml = m.html || renderMarkdownToHtml(m.markdown, mdRenderOpts)
        const perSpec = !isUser && showPerMsg ? buildRowSpec(m) : ''
        const stepBanner = renderStepBannerIfNeeded(m, i)
        const identityRow = prefs.showIdentity
          ? `<div class="c-sender-row"><span class="c-sender-left">${isUser ? renderUserAvatar(false) : renderAssistantAvatar(m, false)}<span class="c-sender-name">${isUser ? userDisplay : renderAssistantName(m)}</span></span>${perSpec ? `<span class="c-sender-spec">${perSpec}</span>` : ''}</div>`
          : perSpec
            ? `<div class="c-standalone-spec">${perSpec}</div>`
            : ''
        const toolHtml = !isUser && prefs.showTools ? buildToolTraceHtml(m) : ''
        const body = isUser
          ? `<div class="c-kettu-user-box"><div class="c-prose">${bodyHtml}</div></div>`
          : `${toolHtml}<div class="c-prose">${bodyHtml}</div>`
        const sep = !stepBanner && i > 0 && !isUser && items[i - 1].role === 'assistant' ? '<div class="c-turn-divider"></div>' : ''
        return `${sep}${stepBanner}<div class="c-msg-kettu">${identityRow}${body}${buildPerMsgFooter(m)}</div>`
      })
      .join('')
  }

  // 4. Bottom EXIF
  let exifHtml = ''
  const aggSpecHtml = buildSpecHtml(
    agg.agents.map((a) => getAgentBadgeMeta(a).label).join(' / '),
    agg.models.join(' / '),
    agg.efforts.join(' · '),
    prefs,
  )
  const aggPerfHtml = buildPerfMetricsHtml(agg.telemetry, prefs)
  const aggCost = agg.telemetry && agg.telemetry.usd != null ? getCostParts(agg.telemetry.usd, prefs) : null
  if (showBottomExif && items.length > 0 && (aggSpecHtml || aggPerfHtml || aggCost)) {
    const unitLabel = isWf ? (zh ? '阶段合计' : 'steps total') : (zh ? '轮合计' : 'turns total')
    const summaryBadge = agg.assistantCount >= 2 ? `<span class="exif-summary-badge">${agg.assistantCount} ${unitLabel}</span>` : ''
    const costColHtml = aggCost
      ? `<div class="exif-cost-col"><div class="exif-cost-primary">${escapeHtml(aggCost.primary)}</div>${aggCost.secondary ? `<div class="exif-cost-sub">${escapeHtml(aggCost.secondary)}</div>` : ''}</div>`
      : ''
    exifHtml = `<div class="exif-strip${aggCost ? '' : ' is-no-cost'}"><div class="exif-main">${summaryBadge || aggSpecHtml ? `<div class="exif-spec-row">${summaryBadge}${aggSpecHtml}</div>` : ''}${aggPerfHtml ? `<div class="exif-perf-row">${aggPerfHtml}</div>` : ''}</div>${costColHtml}</div>`
  }

  // 5. Imprint
  const imprint = buildImprintBundle({
    showImprint: prefs.showImprint !== false,
    effectiveTheme,
    themeBundle,
    hostMode,
    hostTokens,
    stampStyle: prefs.stampStyle,
    stampDepth: prefs.stampDepth,
    waxColor: prefs.waxColor,
    imprintTitle: prefs.imprintTitle,
    imprintSub: prefs.imprintSub,
    showStampDate: prefs.showStampDate !== false,
    dateStamp,
    width,
    uid: payload.uid || 'card',
  })

  return {
    effectiveTheme,
    themeBundle,
    isDark: Boolean(tokens.isDark),
    chromeHtml,
    ribbonHtml,
    messagesHtml,
    exifHtml,
    imprint,
    width,
  }
}

function buildMarkdownExport(payload) {
  const ctx = payload.context || {}
  const prefs = Object.assign({}, DEFAULT_PREFS, payload.prefs || {})
  const items = Array.isArray(payload.messages) ? payload.messages : []
  const title = String(payload.title || ctx.title || 'Kettu Share').trim()
  const header = `# ${title}\n\n`
  const body = items
    .map((m) => {
      if (prefs.mdStyle === 'quote') {
        const who =
          m.role === 'user'
            ? `**${prefs.userName || 'You'}**`
            : ctx.scenario === 'bot'
              ? `**${prefs.botName || ctx.botName || 'Kettu'}**`
              : `**${getAgentBadgeMeta(m.agent).label}**${m.stepName ? ` · Step ${m.stepNum} ${m.stepName}` : ''}`
        return `### ${who}\n\n${m.markdown}`
      }
      return m.markdown
    })
    .join('\n\n---\n\n')
  const footer =
    prefs.showImprint !== false
      ? `\n\n---\n*${prefs.imprintTitle || 'SHARED VIA KETTU'}${prefs.imprintSub ? ` — ${prefs.imprintSub}` : ''}*`
      : ''
  return header + body + footer
}

// ============================================================================
// Standalone Offline HTML Artifact Generator
// Includes built-in Mobile/Desktop PNG Exporter (zero CDN, pure SVG stamp
// overlay + pixel check + full Canvas 2D fallback so iOS WebKit never blanks!)
// ============================================================================

function buildSingleThemeCssRule(id, t) {
  const vars = buildThemeCssVarsRecord(t)
  const lines = Object.keys(vars).map((k) => `  ${k}: ${vars[k]};`)
  return `.export-backdrop[data-card-theme="${id}"] {\n${lines.join('\n')}\n}`
}

function buildThemeCssRules(extraThemes) {
  const parts = Object.keys(THEME_TOKENS).map((id) => buildSingleThemeCssRule(id, THEME_TOKENS[id]))
  if (extraThemes && typeof extraThemes === 'object') {
    for (const id of Object.keys(extraThemes)) {
      if (extraThemes[id]) parts.push(buildSingleThemeCssRule(id, extraThemes[id]))
    }
  }
  return parts.join('\n')
}

function buildStandaloneArtifactCss(extraThemes) {
  return `
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  font-family: ${FONT_STACK_UI};
  -webkit-font-smoothing: antialiased;
  background: var(--page-bg, #ece9f2);
  color: var(--page-fg, #1c1926);
}
.ks-art-bar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(250, 249, 252, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(38, 32, 54, 0.1);
}
body[data-page-dark="1"] .ks-art-bar {
  background: rgba(22, 21, 28, 0.92);
  border-bottom-color: rgba(232, 227, 245, 0.12);
}
.ks-art-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.ks-art-select {
  height: 32px;
  padding: 0 8px;
  border-radius: 8px;
  border: 1px solid rgba(128, 120, 150, 0.28);
  background: rgba(255, 255, 255, 0.9);
  color: #1c1926;
  font-size: 12px;
  font-family: inherit;
}
body[data-page-dark="1"] .ks-art-select {
  background: rgba(34, 32, 42, 0.95);
  color: #f0eef6;
}
.ks-art-btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 9px;
  border: 0;
  background: #6b5594;
  color: #ffffff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.ks-art-btn:hover { opacity: 0.92; }
.ks-art-btn.is-secondary {
  background: transparent;
  color: inherit;
  border: 1px solid rgba(128, 120, 150, 0.32);
}
.ks-art-stage {
  display: flex;
  justify-content: center;
  padding: 20px 12px 48px;
  overflow-x: auto;
}
${buildThemeCssRules(extraThemes)}
.export-backdrop {
  border-radius: 20px;
  max-width: 100%;
}
.export-backdrop[data-backdrop="none"] { padding: 0; background: transparent; border-radius: 16px; }
.export-backdrop[data-backdrop="matte"] { padding: 24px; background: var(--c-canvas-matte); }
.export-backdrop[data-backdrop="ambient"] { padding: 28px; background: var(--c-canvas-grad); }
@media (max-width: 520px) {
  .export-backdrop[data-backdrop="matte"] { padding: 12px; }
  .export-backdrop[data-backdrop="ambient"] { padding: 14px; }
}
.share-card {
  width: 640px;
  max-width: 100%;
  background: var(--c-bg);
  color: var(--c-text);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--c-shadow);
}
.share-card[data-font="sans"] { font-family: ${FONT_STACK_UI}; }
.share-card[data-font="serif"] { font-family: ${FONT_STACK_SERIF}; }
.share-card[data-font="system"] { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif; }
.card-chrome:empty, .card-workflow-ribbon:empty, .card-exif-bar:empty, .card-imprint:empty { display: none; }
.chrome-macos {
  display: grid;
  grid-template-columns: 72px 1fr 72px;
  align-items: center;
  padding: 13px 18px;
  background: var(--c-bg-chrome);
  border-bottom: 1px solid var(--c-border-subtle);
}
.traffic-lights { display: flex; align-items: center; gap: 7px; }
.traffic-lights span { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
.tl-r { background: #ff5f57; } .tl-y { background: #febc2e; } .tl-g { background: #28c840; }
.chrome-macos-title { text-align: center; font-size: 12.5px; font-weight: 600; color: var(--c-text-sec); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.chrome-macos-right { display: flex; justify-content: flex-end; }
.chrome-model-pill { font-size: 10.5px; font-weight: 600; padding: 2px 7px; border-radius: 99px; color: var(--c-accent); background: var(--c-accent-soft); }
.chrome-qq { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; background: var(--c-bg-chrome); border-bottom: 1px solid var(--c-border-subtle); }
.chrome-qq-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
.chrome-qq-back { color: var(--c-text-muted); font-size: 18px; line-height: 1; }
.chrome-qq-avatar { width: 30px; height: 30px; border-radius: 50%; object-fit: cover; border: 1px solid var(--c-border); }
.chrome-qq-avatar-svg { width: 30px; height: 30px; display: inline-flex; flex-shrink: 0; }
.chrome-qq-info { display: flex; flex-direction: column; min-width: 0; }
.chrome-qq-name-row { display: flex; align-items: center; gap: 6px; }
.chrome-qq-name { font-size: 13.5px; font-weight: 650; color: var(--c-text); }
.chrome-qq-badge { font-size: 10px; font-weight: 600; padding: 1px 5px; border-radius: 4px; background: var(--c-accent-soft); color: var(--c-accent); }
.chrome-qq-status { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--c-text-muted); }
.online-dot { width: 6px; height: 6px; border-radius: 50%; background: #28b86a; display: inline-block; }
.chrome-editorial { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 22px 24px 14px; border-bottom: 1px solid var(--c-border-subtle); }
.chrome-ed-title { font-size: 17px; font-weight: 650; color: var(--c-text); }
.chrome-ed-date { font-size: 11.5px; color: var(--c-text-muted); white-space: nowrap; }
.chrome-context { padding: 15px 24px 13px; background: var(--c-bg-chrome); border-bottom: 1px solid var(--c-border-subtle); display: flex; flex-direction: column; gap: 6px; }
.chrome-ctx-top { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 10px; }
.chrome-ctx-tags { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 6px; font-family: ${FONT_STACK_MONO}; font-size: 11px; }
.ctx-pill { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 6px; background: var(--c-bg-subtle); border: 1px solid var(--c-border-subtle); color: var(--c-text-sec); font-weight: 550; }
.ctx-pill.is-repo { color: var(--c-accent); background: var(--c-accent-soft); border-color: transparent; font-weight: 650; }
.ctx-pill.is-pr { color: #1f8a54; background: rgba(36, 158, 97, 0.12); border-color: rgba(36, 158, 97, 0.24); }
.chrome-ctx-title { font-size: 15px; font-weight: 650; color: var(--c-text); line-height: 1.35; }
.chrome-ctx-stat { font-family: ${FONT_STACK_MONO}; font-size: 10.5px; color: var(--c-text-muted); }
.wf-ribbon-inner { padding: 10px 24px; background: var(--c-bg); border-bottom: 1px solid var(--c-border-subtle); display: flex; align-items: center; flex-wrap: wrap; gap: 6px 5px; }
.wf-r-node { display: inline-flex; align-items: center; gap: 5px; padding: 3.5px 8px; border-radius: 7px; border: 1px solid var(--c-border-subtle); background: var(--c-bg-chrome); font-size: 11px; color: var(--c-text-muted); opacity: 0.62; }
.wf-r-node.is-included { opacity: 1; border-color: var(--c-accent); background: var(--c-accent-soft); color: var(--c-text); }
.wf-r-num { width: 15px; height: 15px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-family: ${FONT_STACK_MONO}; font-size: 9.5px; font-weight: 700; background: rgba(36, 158, 97, 0.16); color: #1f8a54; }
.wf-r-name { font-weight: 600; }
.wf-r-agent { font-family: ${FONT_STACK_MONO}; font-size: 9.5px; color: var(--c-text-muted); }
.wf-r-arrow { font-size: 10.5px; color: var(--c-text-muted); opacity: 0.4; }
.c-step-banner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 10px; padding: 6px 11px; border-radius: 8px; background: var(--c-bg-subtle); border-left: 3px solid var(--c-accent); }
.c-step-banner-left { display: inline-flex; align-items: center; gap: 7px; }
.c-step-code { font-family: ${FONT_STACK_MONO}; font-size: 10px; font-weight: 700; color: var(--c-accent); }
.c-step-title { font-size: 12.5px; font-weight: 650; color: var(--c-text); }
.c-step-meta { font-family: ${FONT_STACK_MONO}; font-size: 10.5px; color: var(--c-text-muted); }
.card-messages { padding: 24px 28px 22px; display: flex; flex-direction: column; gap: 20px; }
.share-card[data-width="440"] .card-messages { padding: 18px 18px 16px; gap: 16px; }
.card-empty { padding: 36px 20px; text-align: center; color: var(--c-text-muted); }
.c-msg-kettu { display: flex; flex-direction: column; gap: 8px; }
.c-sender-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px 10px; }
.c-sender-left { display: inline-flex; align-items: center; gap: 8px; }
.c-sender-name { font-size: 12.5px; font-weight: 650; color: var(--c-text); }
.c-sender-spec, .c-standalone-spec, .c-qq-spec { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 5px; font-size: 11px; color: var(--c-text-muted); }
.c-avatar, .c-avatar-svg { width: 24px; height: 24px; border-radius: 50%; object-fit: cover; flex-shrink: 0; display: inline-flex; }
.c-user-monogram { width: 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; background: var(--c-accent-soft); color: var(--c-accent); border: 1px solid var(--c-border); flex-shrink: 0; }
.c-agent-monogram { width: 24px; height: 24px; border-radius: 7px; display: inline-flex; align-items: center; justify-content: center; font-family: ${FONT_STACK_MONO}; font-size: 10px; font-weight: 700; flex-shrink: 0; }
.c-agent-monogram.is-claude { background: rgba(212, 102, 58, 0.14); color: #c8582c; }
.c-agent-monogram.is-antigravity { background: var(--c-accent-soft); color: var(--c-accent); }
.c-agent-monogram.is-codex { background: rgba(34, 152, 98, 0.14); color: #1d8556; }
.c-qq-agent-monogram { width: 34px; height: 34px; border-radius: 10px; font-size: 12px; }
.c-kettu-user-box { padding: 12px 15px; border-radius: 12px; background: var(--c-bg-user-bubble); color: var(--c-text); font-size: 14.5px; line-height: 1.65; }
.c-msg-qq { display: flex; align-items: flex-start; gap: 10px; }
.c-msg-qq.is-user { flex-direction: row-reverse; }
.c-qq-avatar, .c-qq-avatar-svg { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; flex-shrink: 0; display: inline-flex; }
.c-qq-user-monogram { width: 34px; height: 34px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; background: var(--c-accent-soft); color: var(--c-accent); flex-shrink: 0; }
.c-qq-col { display: flex; flex-direction: column; gap: 4px; max-width: 86%; min-width: 0; }
.c-msg-qq.is-user .c-qq-col { align-items: flex-end; }
.c-qq-head-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; padding: 0 3px; }
.c-qq-name { font-size: 11.5px; font-weight: 600; color: var(--c-text-muted); }
.c-qq-bubble { padding: 12px 15px; border-radius: 4px 14px 14px 14px; background: var(--c-bg-qq-bot); color: var(--c-text); border: 1px solid var(--c-border-subtle); max-width: 100%; }
.c-msg-qq.is-user .c-qq-bubble { border-radius: 14px 4px 14px 14px; background: var(--c-bg-qq-user); color: var(--c-fg-qq-user); border-color: transparent; }
.c-msg-qq.is-user .c-prose code { background: color-mix(in srgb, currentColor 16%, transparent); color: inherit; }
.c-msg-qq.is-user .c-prose .c-link { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.c-msg-qq.is-user .c-prose .c-quote { background: color-mix(in srgb, currentColor 10%, transparent); border-left-color: currentColor; }
.c-prose { font-size: 14.5px; line-height: 1.72; color: inherit; word-break: break-word; }
.c-prose p { margin: 0 0 11px; } .c-prose p:last-child { margin-bottom: 0; }
.c-prose strong { font-weight: 650; }
.c-prose hr { border: 0; border-top: 1px solid var(--c-border-subtle); margin: 14px 0; }
.c-prose code { font-family: ${FONT_STACK_MONO}; font-size: 0.85em; padding: 1.5px 5px; border-radius: 5px; background: var(--c-bg-subtle); }
.c-prose h2, .c-prose h3, .c-prose h4 { margin: 12px 0 8px; line-height: 1.35; }
.c-prose .c-list { margin: 0 0 11px; padding-left: 20px; }
.c-prose .c-quote { margin: 8px 0; padding: 6px 12px; border-left: 3px solid var(--c-accent); background: var(--c-bg-subtle); border-radius: 0 8px 8px 0; }
.c-prose .c-link { color: var(--c-accent); text-decoration: underline; }
.c-tool-trace { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-bottom: 9px; }
.c-trace-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2.5px 8px; border-radius: 6px; background: var(--c-bg-subtle); border: 1px solid var(--c-border-subtle); font-family: ${FONT_STACK_MONO}; font-size: 10.5px; color: var(--c-text-sec); }
.c-trace-kind { font-weight: 700; color: var(--c-accent); }
.c-trace-chip.is-pass .c-trace-kind { color: #1f8a54; }
.c-tool-strip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 9px; margin-bottom: 8px; border-radius: 7px; background: var(--c-bg-subtle); border: 1px solid var(--c-border-subtle); font-size: 11.5px; color: var(--c-text-muted); }
.c-code-wrap { margin: 11px 0; border-radius: 10px; background: var(--c-bg-code); border: 1px solid var(--c-border-subtle); overflow: hidden; }
.c-code-bar { display: flex; justify-content: space-between; align-items: center; padding: 5px 12px; font-family: ${FONT_STACK_MONO}; font-size: 10.5px; color: var(--c-text-muted); border-bottom: 1px solid var(--c-border-subtle); }
.c-code-bar-right { display: inline-flex; align-items: center; gap: 8px; }
.c-code-pre { margin: 0; padding: 11px 13px; font-family: ${FONT_STACK_MONO}; font-size: 12px; line-height: 1.6; overflow-x: auto; color: var(--c-text); }
.c-code-pre.is-static-wrap { overflow-x: visible; padding: 9px 0; }
.c-code-pre.is-diff-scroll { overflow-x: auto; padding: 9px 0; }
.c-code-lines { display: table; width: 100%; border-collapse: collapse; }
.c-code-row { display: table-row; }
.c-code-ln { display: table-cell; width: 34px; padding: 0 9px 0 8px; text-align: right; vertical-align: top; user-select: none; color: var(--c-text-muted); opacity: 0.56; font-size: 10.5px; border-right: 1px solid var(--c-border-subtle); }
.c-code-txt { display: table-cell; padding: 0 13px 0 11px; white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word; }
.c-code-row.is-diff-add .c-code-txt { background: rgba(36, 158, 97, 0.14); color: #166b41; }
.c-code-row.is-diff-del .c-code-txt { background: rgba(214, 58, 76, 0.13); color: #a82436; }
.c-code-row.is-diff-hunk .c-code-txt { background: var(--c-accent-soft); color: var(--c-accent); }
.export-backdrop[data-card-dark="true"] .c-code-row.is-diff-add .c-code-txt,
.export-backdrop[data-card-theme="dark"] .c-code-row.is-diff-add .c-code-txt,
.export-backdrop[data-card-theme="wisteria-dark"] .c-code-row.is-diff-add .c-code-txt,
.export-backdrop[data-card-theme="rose-dark"] .c-code-row.is-diff-add .c-code-txt,
.export-backdrop[data-card-theme="tokyo-night"] .c-code-row.is-diff-add .c-code-txt { background: rgba(66, 204, 134, 0.14); color: #7ee8b0; }
.export-backdrop[data-card-dark="true"] .c-code-row.is-diff-del .c-code-txt,
.export-backdrop[data-card-theme="dark"] .c-code-row.is-diff-del .c-code-txt,
.export-backdrop[data-card-theme="wisteria-dark"] .c-code-row.is-diff-del .c-code-txt,
.export-backdrop[data-card-theme="rose-dark"] .c-code-row.is-diff-del .c-code-txt,
.export-backdrop[data-card-theme="tokyo-night"] .c-code-row.is-diff-del .c-code-txt { background: rgba(242, 92, 112, 0.15); color: #ff98a6; }
.c-table-scroll { width: 100%; overflow-x: auto; margin: 11px 0; border-radius: 9px; border: 1px solid var(--c-border-subtle); }
.c-table { width: 100%; border-collapse: collapse; margin: 11px 0; font-size: 12.5px; }
.c-table th, .c-table td { text-align: left; padding: 7px 9px; border-bottom: 1px solid var(--c-border-subtle); vertical-align: top; }
.c-table th { font-weight: 600; color: var(--c-text-sec); background: var(--c-bg-subtle); white-space: nowrap; }
.c-table-cards { display: flex; flex-direction: column; gap: 8px; margin: 11px 0; }
.c-tcard { border-radius: 10px; border: 1px solid var(--c-border-subtle); background: var(--c-bg-chrome); overflow: hidden; }
.c-tcard-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 12px; background: var(--c-bg-subtle); border-bottom: 1px solid var(--c-border-subtle); }
.c-tcard-title { font-size: 12.5px; font-weight: 650; color: var(--c-text); }
.c-tcard-tag { font-size: 11px; font-weight: 600; color: var(--c-accent); background: var(--c-accent-soft); padding: 1px 7px; border-radius: 99px; white-space: nowrap; }
.c-tcard-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 14px; padding: 9px 12px 10px; }
.share-card[data-width="440"] .c-tcard-grid, .c-qq-bubble .c-tcard-grid { grid-template-columns: 1fr; gap: 6px; }
.c-tcard-kv { display: flex; flex-direction: column; gap: 1.5px; min-width: 0; }
.c-tcard-k { font-size: 10px; font-weight: 600; color: var(--c-text-muted); }
.c-tcard-v { font-size: 12px; line-height: 1.45; color: var(--c-text); word-break: break-word; }
.c-turn-divider { height: 1px; background: var(--c-border-subtle); margin: 2px 0; }
.spec-agent-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--c-accent); display: inline-block; }
.spec-agent-name { font-weight: 650; color: var(--c-text); }
.spec-model-name { font-weight: 550; color: var(--c-text-sec); }
.spec-sep { opacity: 0.35; }
.spec-effort-pill { display: inline-flex; align-items: center; padding: 1px 6px; border-radius: 5px; background: var(--c-accent-soft); color: var(--c-accent); font-family: ${FONT_STACK_MONO}; font-size: 10px; font-weight: 600; }
.exif-strip { padding: 12px 28px; background: var(--c-bg); border-top: 1px dashed var(--c-border-subtle); display: flex; align-items: center; justify-content: space-between; gap: 16px; font-variant-numeric: tabular-nums; }
.exif-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
.exif-spec-row { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 11.5px; color: var(--c-text-sec); }
.exif-perf-row { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; font-family: ${FONT_STACK_MONO}; font-size: 10.5px; color: var(--c-text-muted); }
.exif-summary-badge { padding: 1px 6px; border-radius: 5px; background: var(--c-bg-subtle); color: var(--c-text-sec); font-size: 10px; font-weight: 600; }
.exif-cost-col { display: flex; flex-direction: column; align-items: flex-end; padding-left: 16px; border-left: 1px solid var(--c-border-subtle); flex-shrink: 0; font-family: ${FONT_STACK_MONO}; text-align: right; }
.exif-cost-primary { font-size: 13px; font-weight: 650; color: var(--c-text); }
.exif-cost-sub { font-size: 10px; color: var(--c-text-muted); }
.c-inline-telemetry { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 4px 12px; margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--c-border-subtle); font-family: ${FONT_STACK_MONO}; font-size: 10.5px; color: var(--c-text-muted); }
.c-inline-left { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 4px 7px; }
.c-inline-cost { display: inline-flex; align-items: baseline; gap: 4px; margin-left: auto; }
.c-inline-cost-main { font-weight: 600; color: var(--c-text-sec); }
.imprint-band { background: var(--c-stamp-band); border-top: 1px solid var(--c-stamp-rule); }
.imprint-svg-stage { display: block; width: 100%; height: auto; }
.imprint-wax-band { background: var(--c-stamp-band); border-top: 1px solid var(--c-stamp-rule); padding: 20px 28px 22px; position: relative; overflow: hidden; }
.wax-envelope-lines { position: absolute; inset: 0; pointer-events: none; width: 100%; height: 100%; }
.wax-footer-inner { position: relative; z-index: 1; display: flex; align-items: center; gap: 18px; }
.wax-left-group { display: flex; align-items: center; gap: 14px; min-width: 0; flex: 1; }
.wax-seal-svg { width: 62px; height: 62px; flex-shrink: 0; display: block; }
.wax-copy-svg { flex: 1; min-width: 0; height: 50px; display: block; }
.share-card[data-width="440"] .exif-strip { padding: 12px 18px; }
.share-card[data-width="440"] .imprint-wax-band { padding: 18px; }
.share-card[data-width="440"] .wax-seal-svg { width: 54px; height: 54px; }
.ks-png-dialog {
  width: min(520px, calc(100vw - 24px));
  max-height: 90vh;
  padding: 0;
  border-radius: 16px;
  border: 1px solid rgba(128, 120, 150, 0.25);
  background: #ffffff;
  color: #1c1926;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.32);
  overflow: hidden;
}
body[data-page-dark="1"] .ks-png-dialog { background: #19181e; color: #f0eef6; }
.ks-png-dialog::backdrop { background: rgba(12, 10, 18, 0.62); }
.ks-png-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(128, 120, 150, 0.16); font-weight: 650; }
.ks-png-tip { padding: 10px 16px; font-size: 12.5px; line-height: 1.5; background: rgba(107, 85, 148, 0.1); }
.ks-png-preview-wrap { padding: 12px 16px; max-height: 58vh; overflow: auto; text-align: center; background: rgba(128, 120, 150, 0.08); }
.ks-png-preview-wrap img { max-width: 100%; height: auto; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.18); -webkit-touch-callout: default; user-select: auto; }
.ks-png-foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding: 12px 16px; border-top: 1px solid rgba(128, 120, 150, 0.16); }
@media print { .ks-art-bar, .ks-png-dialog { display: none !important; } .ks-art-stage { padding: 0; } }
`
}

function buildArtifactInlineExporterScript(artifactDataJson, extraThemes, extraDeboss) {
  const mergedThemes = Object.assign({}, THEME_TOKENS, extraThemes || {})
  const mergedDeboss = Object.assign({}, DEBOSS_PALETTES, extraDeboss || {})
  // Pure offline JS embedded inside the HTML Artifact:
  // 1) Supports live switching of theme / width / stamp / table mode
  // 2) Renders Retina PNG (@2x/@3x) via foreignObject + separate crisp pure-SVG imprint overlay
  // 3) Pixel-checks the output and automatically falls back to pure Canvas 2D card rendering
  //    if iOS WebKit / Safari blocks foreignObject rasterization (never outputs a blank image!)
  // 4) Displays <img> for iOS long-press "Save to Photos" + Web Share API / download button.
  return `
(function () {
  var DATA = ${artifactDataJson};
  var THEMES_MAP = ${JSON.stringify(mergedThemes)};
  var DEBOSS_MAP = ${JSON.stringify(mergedDeboss)};
  var DEPTH_MAP = ${JSON.stringify(DEPTH_MULT)};
  var WAX_LIST = ${JSON.stringify(WAX_PIGMENTS)};
  var FOX = ${JSON.stringify(KETTU_OFFICIAL)};
  var state = {
    theme: DATA.effectiveTheme || 'wisteria-light',
    width: Number(DATA.width || 640),
    stampStyle: DATA.stampStyle || 'deboss',
    stampDepth: DATA.stampDepth || 'crisp',
    waxColor: DATA.waxColor || 'burgundy',
    tableMode: DATA.tableMode || 'auto-card',
    scale: Number(DATA.pngScale || 2),
  };
  var backdrop = document.getElementById('exportBackdrop');
  var card = document.getElementById('shareCard');
  var imprintEl = document.getElementById('cardImprint');
  var themeSel = document.getElementById('artThemeSel');
  var widthSel = document.getElementById('artWidthSel');
  var stampSel = document.getElementById('artStampSel');
  var tableSel = document.getElementById('artTableSel');
  var exportBtn = document.getElementById('artExportPngBtn');
  var statusEl = document.getElementById('artStatusText');
  var dlg = document.getElementById('ksPngDialog');
  var dlgImg = document.getElementById('ksPngImg');
  var dlgShareBtn = document.getElementById('ksPngShareBtn');
  var dlgDlLink = document.getElementById('ksPngDownloadLink');
  var dlgCloseBtn = document.getElementById('ksPngCloseBtn');
  var lastBlob = null;
  var lastDataUrl = '';
  var svgUid = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function scaleRgba(str, mult) {
    var m = String(str).match(/rgba\\(([^,]+),([^,]+),([^,]+),([^)]+)\\)/);
    if (!m) return str;
    var a = Math.max(0.04, Math.min(0.98, parseFloat(m[4]) * mult));
    return 'rgba(' + m[1].trim() + ',' + m[2].trim() + ',' + m[3].trim() + ',' + a.toFixed(3) + ')';
  }
  function buildFilter(fid, pal, depthKey) {
    var dm = DEPTH_MAP[depthKey] || DEPTH_MAP.crisp;
    return '<filter id="' + fid + '" x="-6%" y="-18%" width="112%" height="145%" color-interpolation-filters="sRGB">' +
      '<feOffset in="SourceAlpha" dy="' + (pal.dy * dm.dy).toFixed(2) + '" result="dn"/>' +
      '<feGaussianBlur in="dn" stdDeviation="' + (pal.sigma * dm.sigma).toFixed(2) + '" result="dnb"/>' +
      '<feComposite in="SourceAlpha" in2="dnb" operator="out" result="im"/>' +
      '<feFlood flood-color="' + scaleRgba(pal.shadow, dm.sh) + '" result="shColor"/>' +
      '<feComposite in="shColor" in2="im" operator="in" result="inner"/>' +
      '<feComposite in="dn" in2="SourceAlpha" operator="out" result="hm"/>' +
      '<feFlood flood-color="' + scaleRgba(pal.hi, dm.hi) + '" result="hiColor"/>' +
      '<feComposite in="hiColor" in2="hm" operator="in" result="hi"/>' +
      '<feMerge><feMergeNode in="hi"/><feMergeNode in="SourceGraphic"/><feMergeNode in="inner"/></feMerge></filter>';
  }
  function buildFoxDie(mid, x, y, w, fill, gw) {
    var s = w / 646;
    return {
      mask: '<mask id="' + mid + '" maskUnits="userSpaceOnUse" x="280" y="300" width="680" height="650"><rect x="280" y="300" width="680" height="650" fill="black"/>' +
        '<g fill="white"><path d="' + FOX.earLeft + '"/><path d="' + FOX.earRight + '"/><path d="' + FOX.forehead + '"/><path d="' + FOX.cheekLeft + '"/><path d="' + FOX.cheekRight + '"/></g>' +
        '<g fill="none" stroke="black" stroke-width="' + (gw || 24) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + FOX.domeSeam + '"/><path d="' + FOX.cheekSeamL + '"/><path d="' + FOX.cheekSeamR + '"/></g></mask>',
      shape: '<g transform="translate(' + x + ' ' + y + ') scale(' + s.toFixed(5) + ') translate(-297 -324)"><g mask="url(#' + mid + ')" fill="' + fill + '"><path d="' + FOX.earLeft + '"/><path d="' + FOX.earRight + '"/><path d="' + FOX.forehead + '"/><path d="' + FOX.cheekLeft + '"/><path d="' + FOX.cheekRight + '"/></g></g>'
    };
  }
  function buildImprintSvg(W) {
    if (!DATA.showImprint) return { svg: '', width: W, height: 0 };
    var t = THEMES_MAP[state.theme] || THEMES_MAP['wisteria-light'];
    var pal = DEBOSS_MAP[state.theme] || DEBOSS_MAP['wisteria-light'];
    var compact = W <= 440;
    var padX = compact ? 20 : 28;
    var uid = String(++svgUid);
    var fid = 'art-deb-' + uid;
    var brand = esc(DATA.imprintTitle || 'SHARED VIA KETTU');
    var sub = esc(DATA.imprintSub || '');
    var dateStamp = DATA.showStampDate ? esc(DATA.dateStamp || '') : '';
    var st = state.stampStyle;
    var stampF = 'Didot, Times New Roman, Songti SC, Georgia, serif';
    var monoF = 'SF Mono, Menlo, monospace';
    if (st === 'seal') {
      var cx = W / 2, H = dateStamp ? 116 : 98;
      var fox = buildFoxDie('am-' + uid, cx - 18, 18, 36, pal.face, 24);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
        '<defs>' + buildFilter(fid, pal, state.stampDepth) + fox.mask + '</defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="' + t.stampBand + '"/>' +
        '<line x1="0" y1="0.5" x2="' + W + '" y2="0.5" stroke="' + t.stampRule + '" stroke-width="1"/>' +
        '<line x1="' + (padX + 12) + '" y1="36" x2="' + (cx - 32) + '" y2="36" stroke="' + pal.rule + '" stroke-width="1"/>' +
        '<line x1="' + (cx + 32) + '" y1="36" x2="' + (W - padX - 12) + '" y2="36" stroke="' + pal.rule + '" stroke-width="1"/>' +
        '<g filter="url(#' + fid + ')" fill="' + pal.face + '">' + fox.shape +
        '<text x="' + cx + '" y="73" text-anchor="middle" font-family="' + stampF + '" font-size="' + (compact ? 12.5 : 14) + '" font-weight="700" letter-spacing="3.6">' + brand + '</text>' +
        (sub ? '<text x="' + cx + '" y="90" text-anchor="middle" font-family="' + stampF + '" font-size="9.5" font-weight="600" letter-spacing="2.2" fill="' + pal.subFace + '">' + sub + '</text>' : '') +
        (dateStamp ? '<text x="' + cx + '" y="106" text-anchor="middle" font-family="' + monoF + '" font-size="8.8" letter-spacing="1.4" fill="' + pal.subFace + '">' + dateStamp + '</text>' : '') +
        '</g></svg>';
      return { svg: svg, width: W, height: H };
    }
    if (st === 'wax') {
      var p = WAX_LIST.find(function (x) { return x.id === state.waxColor; }) || WAX_LIST[0];
      var Hw = compact ? (dateStamp ? 104 : 94) : 104;
      var sz = compact ? 54 : 62;
      var sx = compact ? 18 : 28;
      var sy = Math.round((Hw - sz) / 2);
      var sc = (sz / 112).toFixed(5);
      var cx2 = sx + sz + 14;
      var foxW = buildFoxDie('awm-' + uid, 33.5, 35.5, 45, p.foxFill, 26);
      var blob = 'M56 5 C65 4.2, 74 7.8, 82 11.4 C90 15, 97.6 21.8, 102.2 30.8 C106.4 39, 107.6 49.4, 106 59.4 C104.5 69.2, 102.2 78.6, 95.8 86.6 C89.6 94.4, 80.4 99.6, 70.6 103.2 C61.2 106.6, 50.2 107.6, 40.4 104.4 C30.6 101.2, 22.8 94.6, 16.2 86.8 C9.8 79.2, 5.2 69.8, 4.8 59.2 C4.4 49.2, 7.6 38.8, 12.8 29.8 C18 20.8, 25.4 14.2, 34.4 10 C42.2 6.4, 48.2 5.6, 56 5 Z';
      var svgW = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hw + '" width="' + W + '" height="' + Hw + '">' +
        '<defs>' + buildFilter(fid, pal, state.stampDepth) + foxW.mask +
        '<radialGradient id="go-' + uid + '" cx="36%" cy="30%" r="68%"><stop offset="0%" stop-color="' + p.light + '"/><stop offset="50%" stop-color="' + p.mid + '"/><stop offset="100%" stop-color="' + p.deep + '"/></radialGradient>' +
        '<radialGradient id="gw-' + uid + '" cx="62%" cy="66%" r="66%"><stop offset="0%" stop-color="' + p.mid + '"/><stop offset="70%" stop-color="' + p.well + '"/><stop offset="100%" stop-color="' + p.deep + '"/></radialGradient>' +
        '</defs><rect width="' + W + '" height="' + Hw + '" fill="' + t.stampBand + '"/>' +
        '<line x1="0" y1="0.5" x2="' + W + '" y2="0.5" stroke="' + t.stampRule + '" stroke-width="1"/>' +
        '<path d="M0 0 L' + (sx + Math.round(sz / 2)) + ' ' + Math.round(Hw / 2) + ' L0 ' + Hw + '" fill="none" stroke="' + t.waxSeam + '" stroke-width="1"/>' +
        '<g transform="translate(' + sx + ' ' + sy + ') scale(' + sc + ')"><path d="' + blob + '" fill="url(#go-' + uid + ')"/><circle cx="56" cy="56" r="35" fill="url(#gw-' + uid + ')"/>' + foxW.shape + '</g>' +
        '<g filter="url(#' + fid + ')" fill="' + pal.face + '">' +
        '<text x="' + cx2 + '" y="' + (compact ? 38 : 47) + '" font-family="' + stampF + '" font-size="' + (compact ? 12.5 : 14.5) + '" font-weight="700" letter-spacing="3.2">' + brand + '</text>' +
        (sub ? '<text x="' + cx2 + '" y="' + (compact ? 56 : 65) + '" font-family="Georgia, serif" font-style="italic" font-size="' + (compact ? 12 : 13.5) + '" font-weight="600" fill="' + pal.subFace + '">' + sub + '</text>' : '') +
        (dateStamp ? (compact ? '<text x="' + cx2 + '" y="75" font-family="' + monoF + '" font-size="9" fill="' + pal.subFace + '">' + dateStamp + '</text>' : '<text x="' + (W - 28) + '" y="55" text-anchor="end" font-family="' + monoF + '" font-size="9.8" fill="' + pal.subFace + '">' + dateStamp + '</text>') : '') +
        '</g></svg>';
      return { svg: svgW, width: W, height: Hw };
    }
    var Hd = compact ? (dateStamp ? 94 : 76) : 76;
    var fw = compact ? 31 : 35;
    var tx = padX + (compact ? 42 : 48);
    var foxEl = st === 'engraved'
      ? '<g transform="translate(' + padX + ' ' + (compact ? 19 : 21) + ') scale(' + (fw / 646).toFixed(5) + ') translate(-297 -324)" fill="none" stroke="' + pal.face + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + FOX.earOuterL + '" stroke-width="26"/><path d="' + FOX.earOuterR + '" stroke-width="26"/><path d="' + FOX.domeSeam + '" stroke-width="26"/><path d="' + FOX.cheekOuterL + '" stroke-width="26"/><path d="' + FOX.cheekOuterR + '" stroke-width="26"/><path d="' + FOX.cheekSeamL + '" stroke-width="24"/><path d="' + FOX.cheekSeamR + '" stroke-width="24"/></g>'
      : '';
    var maskDef = '';
    if (st !== 'engraved') {
      var fd = buildFoxDie('ad-' + uid, padX, compact ? 18 : 21, fw, pal.face, 24);
      maskDef = fd.mask;
      foxEl = fd.shape;
    }
    var svgD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hd + '" width="' + W + '" height="' + Hd + '">' +
      '<defs>' + buildFilter(fid, pal, state.stampDepth) + maskDef + '</defs>' +
      '<rect width="' + W + '" height="' + Hd + '" fill="' + t.stampBand + '"/>' +
      '<line x1="0" y1="0.5" x2="' + W + '" y2="0.5" stroke="' + t.stampRule + '" stroke-width="1"/>' +
      '<g filter="url(#' + fid + ')" fill="' + pal.face + '">' + foxEl +
      '<text x="' + tx + '" y="' + (compact ? 32 : sub ? 35 : 43) + '" font-family="' + stampF + '" font-size="' + (compact ? 13 : 14.5) + '" font-weight="700" letter-spacing="3.2">' + brand + '</text>' +
      (sub ? '<text x="' + tx + '" y="' + (compact ? 49 : 53) + '" font-family="' + (st === 'engraved' ? 'Georgia, serif' : stampF) + '" font-size="' + (st === 'engraved' ? 13 : 10) + '" font-weight="600" letter-spacing="' + (st === 'engraved' ? 0.8 : 2.1) + '" fill="' + pal.subFace + '">' + sub + '</text>' : '') +
      (dateStamp ? (compact ? '<text x="' + tx + '" y="72" font-family="' + monoF + '" font-size="9.2" fill="' + pal.subFace + '">' + dateStamp + '</text>' : '<text x="' + (W - padX) + '" y="43" text-anchor="end" font-family="' + monoF + '" font-size="10" fill="' + pal.subFace + '">' + dateStamp + '</text>') : '') +
      '</g></svg>';
    return { svg: svgD, width: W, height: Hd };
  }

  function applyState() {
    var t = THEMES_MAP[state.theme] || THEMES_MAP.light;
    document.body.dataset.pageDark = t.isDark ? '1' : '0';
    document.documentElement.style.setProperty('--page-bg', t.canvasMatte);
    document.documentElement.style.setProperty('--page-fg', t.text);
    backdrop.dataset.cardTheme = state.theme;
    backdrop.dataset.cardDark = t.isDark ? 'true' : 'false';
    card.style.width = state.width + 'px';
    card.dataset.width = String(state.width);
    var imp = buildImprintSvg(state.width);
    imprintEl.innerHTML = imp.svg ? '<div class="imprint-band">' + imp.svg + '</div>' : '';
    var tables = card.querySelectorAll('table.c-table');
    tables.forEach(function (tbl) {
      if (state.tableMode === 'auto-card' && !tbl.dataset.cardified) {
        var headers = Array.from(tbl.querySelectorAll('thead th')).map(function (h) { return h.textContent.trim(); });
        if (headers.length >= 3 || state.width <= 480) {
          var rows = Array.from(tbl.querySelectorAll('tbody tr'));
          var wrap = document.createElement('div');
          wrap.className = 'c-table-cards';
          wrap.dataset.fromTable = '1';
          wrap.innerHTML = rows.map(function (tr) {
            var cells = Array.from(tr.querySelectorAll('td')).map(function (td) { return td.innerHTML.trim(); });
            if (!cells.length) return '';
            var hasTag = cells.length >= 3 && cells[1].replace(/<[^>]+>/g, '').length <= 24;
            var start = hasTag ? 2 : 1;
            var kvs = cells.slice(start).map(function (v, idx) {
              return '<div class="c-tcard-kv"><span class="c-tcard-k">' + esc(headers[start + idx] || '') + '</span><span class="c-tcard-v">' + v + '</span></div>';
            }).join('');
            return '<div class="c-tcard"><div class="c-tcard-head"><span class="c-tcard-title">' + cells[0] + '</span>' + (hasTag ? '<span class="c-tcard-tag">' + cells[1] + '</span>' : '') + '</div><div class="c-tcard-grid">' + kvs + '</div></div>';
          }).join('');
          tbl.style.display = 'none';
          tbl.dataset.cardified = '1';
          tbl.parentNode.insertBefore(wrap, tbl.nextSibling);
        }
      } else if (state.tableMode !== 'auto-card' && tbl.dataset.cardified) {
        tbl.style.display = '';
        delete tbl.dataset.cardified;
        if (tbl.nextSibling && tbl.nextSibling.dataset && tbl.nextSibling.dataset.fromTable) {
          tbl.nextSibling.remove();
        }
      }
    });
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function (e) { reject(e); };
      img.src = src;
    });
  }

  function svgToDataUrl(svgStr) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  }

  function isCanvasMostlyUniform(ctx, x, y, w, h) {
    try {
      var data = ctx.getImageData(x, y, Math.max(1, Math.min(w, 240)), Math.max(1, Math.min(h, 240))).data;
      if (!data || data.length < 16) return true;
      var r0 = data[0], g0 = data[1], b0 = data[2], a0 = data[3];
      var diffCount = 0;
      for (var i = 4; i < data.length; i += 16) {
        if (Math.abs(data[i] - r0) + Math.abs(data[i + 1] - g0) + Math.abs(data[i + 2] - b0) + Math.abs(data[i + 3] - a0) > 18) {
          diffCount++;
          if (diffCount > 12) return false;
        }
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function wrapCanvasText(ctx, text, maxW) {
    var lines = [];
    var paras = String(text || '').split('\\n');
    for (var p = 0; p < paras.length; p++) {
      var line = '';
      var chars = Array.from(paras[p]);
      if (chars.length === 0) { lines.push(''); continue; }
      for (var i = 0; i < chars.length; i++) {
        var test = line + chars[i];
        if (ctx.measureText(test).width > maxW && line.length > 0) {
          lines.push(line);
          line = chars[i];
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function renderPureCanvasFallback(scale, impBundle) {
    var t = THEMES_MAP[state.theme] || THEMES_MAP['wisteria-light'];
    var pad = DATA.backdrop === 'none' ? 0 : 24;
    var cardW = state.width;
    var innerPad = cardW <= 440 ? 18 : 26;
    var textW = cardW - innerPad * 2;
    var measureCanvas = document.createElement('canvas');
    var mctx = measureCanvas.getContext('2d');
    var blocks = [];
    var y = 0;

    // Header
    y += 52;
    var msgs = DATA.messages || [];
    for (var i = 0; i < msgs.length; i++) {
      var m = msgs[i];
      y += 24;
      mctx.font = '14px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
      var lines = wrapCanvasText(mctx, m.markdown || '', m.role === 'user' ? textW - 28 : textW);
      var boxH = Math.max(24, lines.length * 22) + (m.role === 'user' ? 22 : 6);
      blocks.push({ msg: m, lines: lines, height: boxH });
      y += boxH + 16;
    }
    var bodyH = Math.max(120, y + 12);
    var impH = impBundle.height || 0;
    var cardH = bodyH + impH;
    var totalW = cardW + pad * 2;
    var totalH = cardH + pad * 2;

    var canvas = document.createElement('canvas');
    canvas.width = Math.round(totalW * scale);
    canvas.height = Math.round(totalH * scale);
    var ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);

    ctx.fillStyle = DATA.backdrop === 'none' ? t.bg : t.canvasMatte;
    ctx.fillRect(0, 0, totalW, totalH);

    ctx.save();
    roundRectPath(ctx, pad, pad, cardW, cardH, 16);
    ctx.fillStyle = t.bg;
    ctx.fill();
    ctx.clip();

    // Top chrome bar
    ctx.fillStyle = t.bgChrome;
    ctx.fillRect(pad, pad, cardW, 46);
    ctx.fillStyle = '#ff5f57'; ctx.beginPath(); ctx.arc(pad + 20, pad + 23, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#febc2e'; ctx.beginPath(); ctx.arc(pad + 36, pad + 23, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#28c840'; ctx.beginPath(); ctx.arc(pad + 52, pad + 23, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = t.textSec;
    ctx.font = '600 13px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(DATA.title || 'Kettu Share').slice(0, 36), pad + cardW / 2, pad + 27);
    ctx.textAlign = 'left';

    var cy = pad + 64;
    for (var b = 0; b < blocks.length; b++) {
      var blk = blocks[b];
      var isU = blk.msg.role === 'user';
      ctx.fillStyle = t.textMuted;
      ctx.font = '600 12px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
      var who = isU ? (DATA.userName || 'You') : (blk.msg.agent || DATA.botName || 'Kettu');
      ctx.fillText(who, pad + innerPad, cy);
      cy += 10;
      if (isU) {
        roundRectPath(ctx, pad + innerPad, cy, textW, blk.height, 12);
        ctx.fillStyle = t.bgUserBubble;
        ctx.fill();
      }
      ctx.fillStyle = t.text;
      ctx.font = '14px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
      var ty = cy + (isU ? 24 : 16);
      var tx = pad + innerPad + (isU ? 14 : 0);
      for (var li = 0; li < blk.lines.length; li++) {
        ctx.fillText(blk.lines[li], tx, ty);
        ty += 22;
      }
      cy += blk.height + 16;
    }

    if (impBundle.svg && impH > 0) {
      try {
        var impImg = await loadImage(svgToDataUrl(impBundle.svg));
        ctx.drawImage(impImg, pad, pad + bodyH, cardW, impH);
      } catch (e) {
        ctx.fillStyle = t.stampBand;
        ctx.fillRect(pad, pad + bodyH, cardW, impH);
        ctx.fillStyle = t.textMuted;
        ctx.font = '700 13px Georgia, serif';
        ctx.fillText(DATA.imprintTitle || 'SHARED VIA KETTU', pad + innerPad, pad + bodyH + 34);
      }
    }
    ctx.restore();
    return canvas;
  }

  async function renderPng() {
    var zh = !DATA.locale || String(DATA.locale).toLowerCase().indexOf('zh') === 0;
    exportBtn.disabled = true;
    statusEl.textContent = zh ? '正在合成高清长图…' : 'Rendering Retina PNG…';
    try {
      var scale = state.scale;
      var t = THEMES_MAP[state.theme] || THEMES_MAP['wisteria-light'];
      var cardW = Math.round(card.getBoundingClientRect().width) || state.width;
      var pad = DATA.backdrop === 'none' ? 0 : (cardW <= 440 ? 16 : 24);
      var impBundle = buildImprintSvg(cardW);

      // Hide DOM imprint during foreignObject capture so we overlay pure crisp SVG stamp separately!
      var prevImpDisp = imprintEl.style.display;
      imprintEl.style.display = 'none';
      var bodyH = Math.ceil(card.getBoundingClientRect().height);
      var clone = card.cloneNode(true);
      var cloneImp = clone.querySelector('#cardImprint');
      if (cloneImp) cloneImp.remove();
      imprintEl.style.display = prevImpDisp;

      var styleTags = Array.from(document.querySelectorAll('style')).map(function (s) { return s.textContent; }).join('\\n');
      var themeVars = '--c-bg:' + t.bg + ';--c-bg-chrome:' + t.bgChrome + ';--c-bg-subtle:' + t.bgSubtle +
        ';--c-bg-code:' + t.bgCode + ';--c-bg-user-bubble:' + t.bgUserBubble + ';--c-bg-qq-user:' + t.bgQqUser +
        ';--c-fg-qq-user:' + t.fgQqUser + ';--c-bg-qq-bot:' + t.bgQqBot + ';--c-border:' + t.border +
        ';--c-border-subtle:' + t.borderSubtle + ';--c-text:' + t.text + ';--c-text-sec:' + t.textSec +
        ';--c-text-muted:' + t.textMuted + ';--c-accent:' + t.accent + ';--c-accent-soft:' + t.accentSoft +
        ';--c-stamp-band:' + t.stampBand + ';--c-stamp-rule:' + t.stampRule + ';--c-wax-seam:' + t.waxSeam + ';';

      var serialized = new XMLSerializer().serializeToString(clone);
      var safeCss = '<![CDATA[\\n' + styleTags.replace(/\\]\\]>/g, ']]]]><![CDATA[>') + '\\n]]>';
      var foSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + cardW + '" height="' + bodyH + '">' +
        '<foreignObject x="0" y="0" width="100%" height="100%">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" class="export-backdrop" data-card-theme="' + esc(state.theme) + '" data-card-dark="' + (t.isDark ? 'true' : 'false') + '" style="padding:0;background:transparent;' + themeVars + '">' +
        '<style>' + safeCss + '</style>' + serialized + '</div></foreignObject></svg>';

      var impH = impBundle.height || 0;
      var totalW = cardW + pad * 2;
      var totalH = bodyH + impH + pad * 2;
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(totalW * scale);
      canvas.height = Math.round(totalH * scale);
      var ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);

      ctx.fillStyle = DATA.backdrop === 'none' ? t.bg : t.canvasMatte;
      ctx.fillRect(0, 0, totalW, totalH);

      var usedFallback = false;
      try {
        var bodyImg = await loadImage(svgToDataUrl(foSvg));
        ctx.save();
        roundRectPath(ctx, pad, pad, cardW, bodyH + impH, 16);
        ctx.fillStyle = t.bg;
        ctx.fill();
        ctx.clip();
        ctx.drawImage(bodyImg, pad, pad, cardW, bodyH);
        if (impBundle.svg && impH > 0) {
          var impImg = await loadImage(svgToDataUrl(impBundle.svg));
          ctx.drawImage(impImg, pad, pad + bodyH, cardW, impH);
        }
        ctx.restore();
        if (isCanvasMostlyUniform(ctx, Math.round((pad + 16) * scale), Math.round((pad + 16) * scale), Math.round((cardW - 32) * scale), Math.round(Math.min(bodyH - 24, 200) * scale))) {
          usedFallback = true;
        }
      } catch (err) {
        usedFallback = true;
      }

      if (usedFallback) {
        canvas = await renderPureCanvasFallback(scale, impBundle);
      }

      lastDataUrl = canvas.toDataURL('image/png');
      lastBlob = await new Promise(function (res) { canvas.toBlob(res, 'image/png'); });
      dlgImg.src = lastDataUrl;
      var safeName = 'kettu-share-' + String(DATA.title || 'card').replace(/[^\\w\\u4e00-\\u9fa5-]+/g, '-').slice(0, 28) + '.png';
      dlgDlLink.href = lastDataUrl;
      dlgDlLink.download = safeName;
      var canNativeShare = Boolean(navigator.share && lastBlob && typeof File !== 'undefined');
      dlgShareBtn.style.display = canNativeShare ? '' : 'none';
      statusEl.textContent = (zh ? '已生成 ' : 'Ready ') + canvas.width + '×' + canvas.height + ' PNG';
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', 'open');
    } catch (e) {
      statusEl.textContent = (zh ? '生成失败：' : 'Failed: ') + (e && e.message ? e.message : String(e));
    } finally {
      exportBtn.disabled = false;
    }
  }

  themeSel.value = state.theme;
  widthSel.value = String(state.width);
  stampSel.value = state.stampStyle;
  tableSel.value = state.tableMode;
  themeSel.addEventListener('change', function () { state.theme = themeSel.value; applyState(); });
  widthSel.addEventListener('change', function () { state.width = Number(widthSel.value); applyState(); });
  stampSel.addEventListener('change', function () { state.stampStyle = stampSel.value; applyState(); });
  tableSel.addEventListener('change', function () { state.tableMode = tableSel.value; applyState(); });
  exportBtn.addEventListener('click', renderPng);
  dlgCloseBtn.addEventListener('click', function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); });
  dlgShareBtn.addEventListener('click', async function () {
    if (!lastBlob || !navigator.share) return;
    try {
      var f = new File([lastBlob], dlgDlLink.download || 'kettu-share.png', { type: 'image/png' });
      if (navigator.canShare && !navigator.canShare({ files: [f] })) return;
      await navigator.share({ files: [f], title: DATA.title || 'Kettu Share' });
    } catch (e) {}
  });

  applyState();
  if (DATA.autoExportPng) {
    setTimeout(renderPng, 260);
  }
})();
`
}

function buildStandaloneArtifactHtml(payload) {
  const zh = isZhLocale(payload.locale)
  const prefs = Object.assign({}, DEFAULT_PREFS, payload.prefs || {})
  const card = buildCardInnerHtml(
    Object.assign({}, payload, {
      staticExport: payload.staticExport === true || prefs.tableOverflow === 'auto-card',
    }),
  )
  const effectiveTheme = card.effectiveTheme
  const tokens = (card.themeBundle && card.themeBundle.tokens) || THEME_TOKENS[effectiveTheme] || THEME_TOKENS.light
  const extraThemes = effectiveTheme === 'host' && card.themeBundle ? { host: card.themeBundle.tokens } : null
  const extraDeboss = effectiveTheme === 'host' && card.themeBundle ? { host: card.themeBundle.deboss } : null
  const title = escapeHtml(String(payload.title || (payload.context && payload.context.title) || 'Kettu Share'))
  const dataForScript = {
    locale: zh ? 'zh-CN' : 'en',
    title: String(payload.title || (payload.context && payload.context.title) || 'Kettu Share'),
    effectiveTheme,
    width: card.width,
    backdrop: prefs.backdrop || 'matte',
    stampStyle: prefs.stampStyle || 'deboss',
    stampDepth: prefs.stampDepth || 'crisp',
    waxColor: prefs.waxColor || 'burgundy',
    showImprint: prefs.showImprint !== false,
    imprintTitle: prefs.imprintTitle || 'SHARED VIA KETTU',
    imprintSub: prefs.imprintSub == null ? 'WHERE THOUGHTS BECOME ACTION' : prefs.imprintSub,
    showStampDate: prefs.showStampDate !== false,
    dateStamp: payload.dateStamp || formatDateStamp(payload.timestamp),
    tableMode: prefs.tableOverflow || 'auto-card',
    pngScale: Number(prefs.pngScale || 2),
    autoExportPng: payload.autoExportPng === true,
    userName: prefs.userName || 'You',
    botName: prefs.botName || (payload.context && payload.context.botName) || 'Kettu',
    messages: (payload.messages || []).map((m) => ({
      role: m.role,
      agent: m.agent || '',
      markdown: String(m.markdown || '').slice(0, 24000),
    })),
  }
  const safeJson = JSON.stringify(dataForScript).replace(/<\//g, '<\\/')
  const hostOption =
    effectiveTheme === 'host'
      ? `<option value="host" selected>${escapeHtml(zh ? '当前 Kettu 主题' : 'Current Kettu Theme')}</option>`
      : ''
  const themeOptions =
    hostOption +
    THEMES.filter((t) => t.id !== 'follow')
      .map((t) => `<option value="${t.id}"${t.id === effectiveTheme ? ' selected' : ''}>${escapeHtml(zh ? t.name : t.enName)}</option>`)
      .join('')

  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Kettu Share</title>
  <style>${buildStandaloneArtifactCss(extraThemes)}</style>
</head>
<body data-page-dark="${tokens.isDark ? '1' : '0'}" style="--page-bg:${tokens.canvasMatte};--page-fg:${tokens.text}">
  <header class="ks-art-bar" data-kettu-no-export="1">
    <div class="ks-art-group">
      <select class="ks-art-select" id="artThemeSel" aria-label="${zh ? '主题' : 'Theme'}">${themeOptions}</select>
      <select class="ks-art-select" id="artWidthSel" aria-label="${zh ? '宽度' : 'Width'}">
        <option value="440"${card.width === 440 ? ' selected' : ''}>${zh ? '440 手机' : '440 Mobile'}</option>
        <option value="640"${card.width === 640 ? ' selected' : ''}>${zh ? '640 标准' : '640 Standard'}</option>
        <option value="780"${card.width === 780 ? ' selected' : ''}>${zh ? '780 宽幅' : '780 Wide'}</option>
      </select>
      <select class="ks-art-select" id="artStampSel" aria-label="${zh ? '印记' : 'Imprint'}">
        <option value="deboss"${prefs.stampStyle === 'deboss' ? ' selected' : ''}>${zh ? '盲压钢印' : 'Blind Deboss'}</option>
        <option value="engraved"${prefs.stampStyle === 'engraved' ? ' selected' : ''}>${zh ? '精细蚀刻' : 'Fine Engraved'}</option>
        <option value="seal"${prefs.stampStyle === 'seal' ? ' selected' : ''}>${zh ? '居中压印' : 'Centered Crest'}</option>
        <option value="wax"${prefs.stampStyle === 'wax' ? ' selected' : ''}>${zh ? '火漆蜡封' : 'Wax Seal'}</option>
      </select>
      <select class="ks-art-select" id="artTableSel" aria-label="${zh ? '表格' : 'Tables'}">
        <option value="auto-card"${prefs.tableOverflow !== 'fit' ? ' selected' : ''}>${zh ? '宽表卡片' : 'Card Tables'}</option>
        <option value="scroll"${prefs.tableOverflow === 'fit' ? ' selected' : ''}>${zh ? '原生表格' : 'Native Tables'}</option>
      </select>
    </div>
    <div class="ks-art-group">
      <span id="artStatusText" style="font-size:12px;opacity:0.75"></span>
      <button type="button" class="ks-art-btn" id="artExportPngBtn">${zh ? '生成高清 PNG 长图' : 'Export Retina PNG'}</button>
    </div>
  </header>

  <main class="ks-art-stage">
    <div class="export-backdrop" id="exportBackdrop" data-backdrop="${escapeHtml(prefs.backdrop || 'matte')}" data-card-theme="${escapeHtml(effectiveTheme)}" data-card-dark="${tokens.isDark ? 'true' : 'false'}">
      <article class="share-card" id="shareCard" style="width:${card.width}px" data-width="${card.width}" data-layout="${escapeHtml(prefs.layout || 'kettu')}" data-font="${escapeHtml(prefs.font || 'sans')}">
        <div class="card-chrome" id="cardChrome">${card.chromeHtml}</div>
        <div class="card-workflow-ribbon" id="cardWorkflowRibbon">${card.ribbonHtml}</div>
        <div class="card-messages" id="cardMessages">${card.messagesHtml}</div>
        <div class="card-exif-bar" id="cardExifBar">${card.exifHtml}</div>
        <footer class="card-imprint" id="cardImprint">${card.imprint.html}</footer>
      </article>
    </div>
  </main>

  <dialog class="ks-png-dialog" id="ksPngDialog">
    <div class="ks-png-head">
      <span>${zh ? '高清 PNG 长图已就绪' : 'Retina PNG Ready'}</span>
      <button type="button" class="ks-art-btn is-secondary" id="ksPngCloseBtn" style="height:28px;padding:0 10px">${zh ? '关闭' : 'Close'}</button>
    </div>
    <div class="ks-png-tip">${zh ? '<strong>手机存相册：</strong>长按下方图片 → 选择「存储到“照片”」/「拷贝」/「共享」，或点击下方系统分享按钮。' : '<strong>Save on Mobile:</strong> Long-press the image below to Save to Photos, Copy, or Share — or tap Share below.'}</div>
    <div class="ks-png-preview-wrap">
      <img id="ksPngImg" alt="Kettu Share PNG" />
    </div>
    <div class="ks-png-foot">
      <a id="ksPngDownloadLink" class="ks-art-btn is-secondary" download="kettu-share.png" style="text-decoration:none">${zh ? '下载 PNG' : 'Download PNG'}</a>
      <button type="button" class="ks-art-btn" id="ksPngShareBtn">${zh ? '系统分享 / 存相册' : 'Share / Save to Photos'}</button>
    </div>
  </dialog>

  <script>${buildArtifactInlineExporterScript(safeJson, extraThemes, extraDeboss)}</script>
</body>
</html>`
}

const MOBILE_STUDIO_CARD_CORE_SRC = "// ============================================================================\n// Kettu Share — Shared Pure-JS Card Core\n// Runs identically in QuickJS (sh.kettu/main.js), Browser UI, and Node tests.\n// Zero external dependencies, zero network requests, zero DOM assumptions.\n// ============================================================================\n\nconst THEMES = [\n  { id: 'follow', name: '套用当前 Kettu 主题', enName: 'Follow Kettu Theme', dots: ['#faf9fc', '#6b5594'], full: true },\n  { id: 'light', name: '纯净浅色', enName: 'Pure Light', dots: ['#ffffff', '#d45a28'] },\n  { id: 'dark', name: '深色曜石', enName: 'Obsidian Dark', dots: ['#161619', '#eb7a47'] },\n  { id: 'wisteria-light', name: 'Wisteria 浅', enName: 'Wisteria Light', dots: ['#faf9fc', '#6b5594'] },\n  { id: 'wisteria-dark', name: 'Wisteria 深', enName: 'Wisteria Dark', dots: ['#19181e', '#b5a4d6'] },\n  { id: 'rose-dawn', name: 'Rosé Dawn', enName: 'Rosé Dawn', dots: ['#fffaf3', '#b4637a'] },\n  { id: 'rose-dark', name: 'Rosé Moon', enName: 'Rosé Moon', dots: ['#1f1d2e', '#ebbcba'] },\n  { id: 'tokyo-night', name: 'Tokyo Night', enName: 'Tokyo Night', dots: ['#1a1b26', '#7aa2f7'] },\n]\n\nconst THEME_TOKENS = {\n  light: {\n    isDark: false,\n    canvasMatte: '#e8e7e4',\n    canvasGrad: 'linear-gradient(145deg, #eceae6 0%, #f7f6f4 55%, #e5e3de 100%)',\n    bg: '#ffffff',\n    bgChrome: '#fbfbfa',\n    bgSubtle: '#f4f3f0',\n    bgCode: '#f6f6f4',\n    bgUserBubble: '#f1f0ec',\n    bgQqUser: '#222226',\n    fgQqUser: '#ffffff',\n    bgQqBot: '#f4f4f6',\n    border: 'rgba(20, 20, 22, 0.1)',\n    borderSubtle: 'rgba(20, 20, 22, 0.06)',\n    text: '#18181b',\n    textSec: '#4b4b52',\n    textMuted: '#76767f',\n    accent: '#d45a28',\n    accentSoft: 'rgba(212, 90, 40, 0.1)',\n    shadow: '0 22px 54px -18px rgba(28, 25, 38, 0.18), 0 4px 14px -4px rgba(28, 25, 38, 0.06)',\n    stampBand: '#f2f3f5',\n    stampRule: 'rgba(20, 20, 22, 0.08)',\n    waxSeam: 'rgba(20, 20, 22, 0.11)',\n  },\n  dark: {\n    isDark: true,\n    canvasMatte: '#0c0c0e',\n    canvasGrad: 'linear-gradient(145deg, #1b1817 0%, #111114 55%, #17151a 100%)',\n    bg: '#161619',\n    bgChrome: '#1c1c20',\n    bgSubtle: '#222227',\n    bgCode: '#101013',\n    bgUserBubble: '#25252b',\n    bgQqUser: '#d96b38',\n    fgQqUser: '#ffffff',\n    bgQqBot: '#222228',\n    border: 'rgba(255, 255, 255, 0.09)',\n    borderSubtle: 'rgba(255, 255, 255, 0.055)',\n    text: '#f2f2f5',\n    textSec: '#b4b4be',\n    textMuted: '#82828e',\n    accent: '#eb7a47',\n    accentSoft: 'rgba(235, 122, 71, 0.16)',\n    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.06)',\n    stampBand: '#18181d',\n    stampRule: 'rgba(255, 255, 255, 0.08)',\n    waxSeam: 'rgba(255, 255, 255, 0.1)',\n  },\n  'wisteria-light': {\n    isDark: false,\n    canvasMatte: '#ebe7f4',\n    canvasGrad: 'linear-gradient(145deg, #e3dcf1 0%, #f5f3fa 52%, #e8e1f5 100%)',\n    bg: '#ffffff',\n    bgChrome: '#faf9fc',\n    bgSubtle: '#f0edf6',\n    bgCode: '#f5f3f9',\n    bgUserBubble: '#ebe7f4',\n    bgQqUser: '#6b5594',\n    fgQqUser: '#ffffff',\n    bgQqBot: '#f3f1f7',\n    border: 'rgba(38, 32, 54, 0.105)',\n    borderSubtle: 'rgba(38, 32, 54, 0.06)',\n    text: '#1c1926',\n    textSec: '#4c465c',\n    textMuted: '#6e6781',\n    accent: '#6b5594',\n    accentSoft: 'rgba(107, 85, 148, 0.12)',\n    shadow: '0 22px 54px -18px rgba(28, 25, 38, 0.18), 0 4px 14px -4px rgba(28, 25, 38, 0.06)',\n    stampBand: '#f1eef7',\n    stampRule: 'rgba(38, 32, 54, 0.08)',\n    waxSeam: 'rgba(74, 58, 108, 0.14)',\n  },\n  'wisteria-dark': {\n    isDark: true,\n    canvasMatte: '#0d0c11',\n    canvasGrad: 'linear-gradient(145deg, #211c2d 0%, #131217 55%, #1c1828 100%)',\n    bg: '#19181e',\n    bgChrome: '#1e1c25',\n    bgSubtle: '#222029',\n    bgCode: '#0f0e14',\n    bgUserBubble: '#2a2636',\n    bgQqUser: '#7b67a0',\n    fgQqUser: '#ffffff',\n    bgQqBot: '#23212c',\n    border: 'rgba(232, 227, 245, 0.1)',\n    borderSubtle: 'rgba(232, 227, 245, 0.06)',\n    text: '#f0eef6',\n    textSec: '#b5b0c4',\n    textMuted: '#958fa8',\n    accent: '#b5a4d6',\n    accentSoft: 'rgba(181, 164, 214, 0.16)',\n    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(232, 227, 245, 0.07)',\n    stampBand: '#1b1922',\n    stampRule: 'rgba(232, 227, 245, 0.085)',\n    waxSeam: 'rgba(232, 227, 245, 0.11)',\n  },\n  'rose-dawn': {\n    isDark: false,\n    canvasMatte: '#f2e9e1',\n    canvasGrad: 'linear-gradient(145deg, #f2e4df 0%, #faf4ed 52%, #ebe1ea 100%)',\n    bg: '#fffaf3',\n    bgChrome: '#faf4ed',\n    bgSubtle: '#f2e9e1',\n    bgCode: '#f5eee6',\n    bgUserBubble: '#f2e9e1',\n    bgQqUser: '#907aa9',\n    fgQqUser: '#fffaf3',\n    bgQqBot: '#f4ece4',\n    border: 'rgba(70, 66, 97, 0.125)',\n    borderSubtle: 'rgba(70, 66, 97, 0.075)',\n    text: '#464261',\n    textSec: '#605c79',\n    textMuted: '#797593',\n    accent: '#b4637a',\n    accentSoft: 'rgba(180, 99, 122, 0.12)',\n    shadow: '0 22px 54px -18px rgba(70, 66, 97, 0.15), 0 4px 14px -4px rgba(70, 66, 97, 0.06)',\n    stampBand: '#f4ece3',\n    stampRule: 'rgba(70, 66, 97, 0.09)',\n    waxSeam: 'rgba(70, 66, 97, 0.13)',\n  },\n  'rose-dark': {\n    isDark: true,\n    canvasMatte: '#12101a',\n    canvasGrad: 'linear-gradient(145deg, #2a2135 0%, #191724 55%, #241f36 100%)',\n    bg: '#1f1d2e',\n    bgChrome: '#242136',\n    bgSubtle: '#26233a',\n    bgCode: '#171522',\n    bgUserBubble: '#2e2b41',\n    bgQqUser: '#c4a7e7',\n    fgQqUser: '#191724',\n    bgQqBot: '#27243b',\n    border: 'rgba(224, 222, 244, 0.11)',\n    borderSubtle: 'rgba(224, 222, 244, 0.075)',\n    text: '#e0def4',\n    textSec: '#a6a2c2',\n    textMuted: '#908caa',\n    accent: '#ebbcba',\n    accentSoft: 'rgba(235, 188, 186, 0.15)',\n    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(224, 222, 244, 0.07)',\n    stampBand: '#211e31',\n    stampRule: 'rgba(224, 222, 244, 0.09)',\n    waxSeam: 'rgba(224, 222, 244, 0.11)',\n  },\n  'tokyo-night': {\n    isDark: true,\n    canvasMatte: '#101118',\n    canvasGrad: 'linear-gradient(145deg, #1f2438 0%, #16161e 55%, #1d1e33 100%)',\n    bg: '#1a1b26',\n    bgChrome: '#202330',\n    bgSubtle: '#24283b',\n    bgCode: '#14151e',\n    bgUserBubble: '#292e42',\n    bgQqUser: '#7aa2f7',\n    fgQqUser: '#14151e',\n    bgQqBot: '#24283b',\n    border: 'rgba(192, 202, 245, 0.115)',\n    borderSubtle: 'rgba(192, 202, 245, 0.075)',\n    text: '#c0caf5',\n    textSec: '#a9b1d6',\n    textMuted: '#787c99',\n    accent: '#7aa2f7',\n    accentSoft: 'rgba(122, 162, 247, 0.15)',\n    shadow: '0 28px 64px -18px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(192, 202, 245, 0.07)',\n    stampBand: '#1c1e2b',\n    stampRule: 'rgba(192, 202, 245, 0.09)',\n    waxSeam: 'rgba(192, 202, 245, 0.11)',\n  },\n}\n\nconst DEBOSS_PALETTES = {\n  light: {\n    face: '#E2E3E7',\n    subFace: '#DFE0E5',\n    shadow: 'rgba(0, 0, 0, 0.22)',\n    hi: 'rgba(255, 255, 255, 0.92)',\n    rule: 'rgba(0, 0, 0, 0.11)',\n    dy: 0.9,\n    sigma: 0.65,\n    isDark: false,\n  },\n  'wisteria-light': {\n    face: '#E0DAE9',\n    subFace: '#DED8E8',\n    shadow: 'rgba(28, 20, 46, 0.24)',\n    hi: 'rgba(255, 255, 255, 0.94)',\n    rule: 'rgba(54, 42, 82, 0.12)',\n    dy: 0.9,\n    sigma: 0.65,\n    isDark: false,\n  },\n  'rose-dawn': {\n    face: '#E4D8CC',\n    subFace: '#E2D6CA',\n    shadow: 'rgba(52, 42, 68, 0.23)',\n    hi: 'rgba(255, 252, 248, 0.94)',\n    rule: 'rgba(70, 66, 97, 0.12)',\n    dy: 0.9,\n    sigma: 0.65,\n    isDark: false,\n  },\n  dark: {\n    face: '#0A0A0D',\n    subFace: '#0D0D11',\n    shadow: 'rgba(0, 0, 0, 0.92)',\n    hi: 'rgba(255, 255, 255, 0.24)',\n    rule: 'rgba(255, 255, 255, 0.09)',\n    dy: 0.9,\n    sigma: 0.58,\n    isDark: true,\n  },\n  'wisteria-dark': {\n    face: '#0B0A10',\n    subFace: '#0E0D14',\n    shadow: 'rgba(0, 0, 0, 0.94)',\n    hi: 'rgba(232, 227, 245, 0.25)',\n    rule: 'rgba(232, 227, 245, 0.10)',\n    dy: 0.9,\n    sigma: 0.58,\n    isDark: true,\n  },\n  'rose-dark': {\n    face: '#100E19',\n    subFace: '#141120',\n    shadow: 'rgba(0, 0, 0, 0.92)',\n    hi: 'rgba(235, 226, 246, 0.24)',\n    rule: 'rgba(224, 222, 244, 0.10)',\n    dy: 0.9,\n    sigma: 0.58,\n    isDark: true,\n  },\n  'tokyo-night': {\n    face: '#0B0C14',\n    subFace: '#0E101A',\n    shadow: 'rgba(0, 0, 0, 0.94)',\n    hi: 'rgba(192, 202, 245, 0.25)',\n    rule: 'rgba(192, 202, 245, 0.10)',\n    dy: 0.9,\n    sigma: 0.58,\n    isDark: true,\n  },\n}\n\nconst DEPTH_MULT = {\n  subtle: { dy: 0.78, sigma: 0.82, sh: 0.78, hi: 0.82 },\n  crisp: { dy: 1.0, sigma: 1.0, sh: 1.0, hi: 1.0 },\n  deep: { dy: 1.32, sigma: 1.18, sh: 1.32, hi: 1.18 },\n}\n\nconst WAX_PIGMENTS = [\n  {\n    id: 'burgundy',\n    name: '酒红',\n    enName: 'Burgundy',\n    swatch: '#8f2232',\n    light: '#c94c5f',\n    mid: '#922334',\n    deep: '#57101b',\n    well: '#671522',\n    rimHi: 'rgba(255, 222, 226, 0.52)',\n    embossHi: 'rgba(255, 210, 216, 0.72)',\n    embossSh: 'rgba(34, 2, 8, 0.82)',\n    foxFill: '#b53a4c',\n  },\n  {\n    id: 'wisteria',\n    name: '紫藤',\n    enName: 'Wisteria',\n    swatch: '#654b8c',\n    light: '#9c7fc9',\n    mid: '#674d8f',\n    deep: '#392657',\n    well: '#473069',\n    rimHi: 'rgba(242, 232, 255, 0.52)',\n    embossHi: 'rgba(235, 222, 255, 0.72)',\n    embossSh: 'rgba(20, 10, 36, 0.82)',\n    foxFill: '#8669b3',\n  },\n  {\n    id: 'bronze',\n    name: '古铜',\n    enName: 'Bronze',\n    swatch: '#8b6a3e',\n    light: '#cca46d',\n    mid: '#8f6d40',\n    deep: '#4e3719',\n    well: '#634824',\n    rimHi: 'rgba(255, 242, 208, 0.55)',\n    embossHi: 'rgba(255, 234, 186, 0.75)',\n    embossSh: 'rgba(32, 18, 5, 0.80)',\n    foxFill: '#b48d57',\n  },\n  {\n    id: 'pine',\n    name: '松绿',\n    enName: 'Pine',\n    swatch: '#2a5a4e',\n    light: '#4f9180',\n    mid: '#2b5e51',\n    deep: '#122e27',\n    well: '#1a3e35',\n    rimHi: 'rgba(210, 250, 238, 0.48)',\n    embossHi: 'rgba(196, 242, 228, 0.68)',\n    embossSh: 'rgba(6, 20, 15, 0.84)',\n    foxFill: '#418070',\n  },\n  {\n    id: 'obsidian',\n    name: '黑曜',\n    enName: 'Obsidian',\n    swatch: '#2c2b33',\n    light: '#5c5a6a',\n    mid: '#2e2d36',\n    deep: '#100f14',\n    well: '#1a1920',\n    rimHi: 'rgba(240, 238, 252, 0.44)',\n    embossHi: 'rgba(232, 228, 248, 0.64)',\n    embossSh: 'rgba(0, 0, 0, 0.90)',\n    foxFill: '#494756',\n  },\n]\n\nconst CURRENCIES = [\n  { code: 'USD', symbol: '$', name: '仅美元', enName: 'USD only', rate: 1, decimals: 2 },\n  { code: 'CNY', symbol: '¥', name: '人民币', enName: 'CNY', rate: 7.26, decimals: 2 },\n  { code: 'JPY', symbol: '¥', name: '日元', enName: 'JPY', rate: 156.5, decimals: 0 },\n  { code: 'EUR', symbol: '€', name: '欧元', enName: 'EUR', rate: 0.92, decimals: 2 },\n  { code: 'HKD', symbol: 'HK$', name: '港币', enName: 'HKD', rate: 7.78, decimals: 2 },\n  { code: 'TWD', symbol: 'NT$', name: '新台币', enName: 'TWD', rate: 32.4, decimals: 1 },\n]\n\nconst SLOGAN_PRESETS = [\n  { main: 'SHARED VIA KETTU', sub: 'WHERE THOUGHTS BECOME ACTION' },\n  { main: 'SHARED BY KETTU', sub: 'CONVERSATIONS WORTH KEEPING' },\n  { main: 'CRAFTED WITH KETTU', sub: 'FROM DIALOGUE TO CRAFT' },\n  { main: 'DISTILLED IN KETTU', sub: 'INTELLIGENCE, COMPOSED.' },\n  { main: 'FORGED IN KETTU', sub: '思想落笔，步步成章' },\n]\n\n// Official Kettu Fox Bezier geometry (brand/fox.svg)\n// Native bounding box: x=[297..943] (w=646), y=[324..930] (h=606)\nconst KETTU_OFFICIAL = {\n  earLeft:\n    'M 328 324.5 C 353 323.5 493.8 388.3 559.5 494.5 C 526 560.5 425 635.5 350.5 638.5 C 311.5 583.8 292.6 489.2 300 408 C 307.2 358.1 316.5 325.1 328 324.5 Z',\n  earRight:\n    'M 912 324.5 C 887 323.5 746.2 388.3 680.5 494.5 C 714 560.5 815 635.5 889.5 638.5 C 928.5 583.8 947.4 489.2 940 408 C 932.8 358.1 923.5 325.1 912 324.5 Z',\n  forehead:\n    'M 362 633 C 417.3 543.8 521.9 488 620 488 C 718.1 488 822.7 543.8 878 633 C 882 651 861.6 709.9 847.6 719.9 C 786.5 754.8 730.1 804.6 687.6 847.9 C 657.2 879.4 630 928 620 928 C 610 928 582.8 879.4 552.4 847.9 C 509.9 804.6 453.5 754.8 392.4 719.9 C 378.4 709.9 358 651 362 633 Z',\n  cheekLeft:\n    'M 360.5 624.5 C 413.1 605.5 475.4 636.9 512.5 675.5 C 589.4 755.3 595 844.1 620 922 L 624 925 L 626.9 928.8 C 622.9 929.5 623 929.5 620 929.5 C 590.6 929.5 568.5 890.1 539.5 860.5 C 497.5 817.6 443.1 769.4 383.5 735.5 C 359.9 722.1 339.5 712.3 323.5 700.5 C 306.7 688.1 309.8 670 319.5 657.5 C 330.1 643.8 345.8 629.8 360.5 624.5 Z',\n  cheekRight:\n    'M 879.5 624.5 C 826.9 605.5 764.6 636.9 727.5 675.5 C 650.6 755.3 645 844.1 620 922 L 616 925 L 613.1 928.8 C 617.1 929.5 617 929.5 620 929.5 C 649.4 929.5 671.5 890.1 700.5 860.5 C 742.5 817.6 796.9 769.4 856.5 735.5 C 880.1 722.1 900.5 712.3 916.5 700.5 C 933.3 688.1 930.2 670 920.5 657.5 C 909.9 643.8 894.2 629.8 879.5 624.5 Z',\n  domeSeam: 'M 362 633 C 417.3 543.8 521.9 488 620 488 C 718.1 488 822.7 543.8 878 633',\n  cheekSeamL: 'M 360.5 624.5 C 413.1 605.5 475.4 636.9 512.5 675.5 C 589.4 755.3 595 844.1 620 922',\n  cheekSeamR: 'M 879.5 624.5 C 826.9 605.5 764.6 636.9 727.5 675.5 C 650.6 755.3 645 844.1 620 922',\n  earOuterL: 'M 350.5 638.5 C 311.5 583.8 292.6 489.2 300 408 C 307.2 358.1 316.5 325.1 328 324.5 C 353 323.5 493.8 388.3 559.5 494.5',\n  earOuterR: 'M 889.5 638.5 C 928.5 583.8 947.4 489.2 940 408 C 932.8 358.1 923.5 325.1 912 324.5 C 887 323.5 746.2 388.3 680.5 494.5',\n  earInnerCreaseL: 'M 328 324.5 C 378 368 421 442 448 530',\n  earInnerCreaseR: 'M 912 324.5 C 862 368 819 442 792 530',\n  cheekOuterL: 'M 360.5 624.5 C 345.8 629.8 330.1 643.8 319.5 657.5 C 309.8 670 306.7 688.1 323.5 700.5 C 339.5 712.3 359.9 722.1 383.5 735.5 C 443.1 769.4 497.5 817.6 539.5 860.5 C 568.5 890.1 590.6 929.5 620 929.5',\n  cheekOuterR: 'M 879.5 624.5 C 894.2 629.8 909.9 643.8 920.5 657.5 C 930.2 670 933.3 688.1 916.5 700.5 C 900.5 712.3 880.1 722.1 856.5 735.5 C 796.9 769.4 742.5 817.6 700.5 860.5 C 671.5 890.1 649.4 929.5 620 929.5',\n}\n\nconst DEFAULT_PREFS = {\n  theme: 'follow',\n  backdrop: 'matte',\n  width: 640,\n  font: 'sans',\n  tableOverflow: 'auto-card',\n  codeOverflow: 'wrap',\n  titleBar: 'auto',\n  showIdentity: true,\n  layout: 'kettu',\n  showAvatars: true,\n  botName: '',\n  userName: 'You',\n  botAvatarDataUrl: '',\n  botAvatars: {},\n  userAvatarDataUrl: '',\n  showTools: false,\n  showWorkflowRibbon: true,\n  showMeta: true,\n  metaPlacement: 'exif',\n  showAgent: true,\n  showModel: true,\n  showEffort: true,\n  showDuration: true,\n  showTps: true,\n  showTokens: true,\n  tokenFormat: 'compact',\n  showCost: true,\n  currency: 'USD',\n  currencyMode: 'both',\n  fxRates: {\n    USD: 1,\n    CNY: 7.26,\n    JPY: 156.5,\n    EUR: 0.92,\n    HKD: 7.78,\n    TWD: 32.4,\n  },\n  showImprint: true,\n  stampStyle: 'deboss',\n  stampDepth: 'crisp',\n  waxColor: 'burgundy',\n  imprintTitle: 'SHARED VIA KETTU',\n  imprintSub: 'WHERE THOUGHTS BECOME ACTION',\n  showStampDate: true,\n  format: 'png',\n  pngScale: '2',\n  pdfMode: 'long',\n  artifactAutoOpen: 'open',\n  htmlSelf: 'single',\n  mdStyle: 'quote',\n}\n\nconst FONT_STACK_UI = '-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Segoe UI\", sans-serif'\nconst FONT_STACK_SERIF = '\"Songti SC\", \"STSong\", \"Noto Serif CJK SC\", Georgia, \"Times New Roman\", serif'\nconst FONT_STACK_STAMP = 'Didot, \"Bodoni MT\", \"Times New Roman\", \"Songti SC\", Georgia, serif'\nconst FONT_STACK_MONO = '\"SF Mono\", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'\n\nfunction isZhLocale(locale) {\n  if (!locale) return true\n  return String(locale).toLowerCase().startsWith('zh')\n}\n\nfunction resolveBotAvatarKey(context, prefs) {\n  const botId = context && typeof context.botId === 'string' ? context.botId.trim() : ''\n  if (botId) return botId.slice(0, 64)\n  const rawName =\n    (context && typeof context.botName === 'string' && context.botName.trim()) ||\n    (prefs && typeof prefs.botName === 'string' && prefs.botName.trim()) ||\n    ''\n  return rawName ? rawName.toLowerCase().slice(0, 64) : ''\n}\n\nfunction resolveBotAvatarDataUrl(context, prefs) {\n  if (!prefs || typeof prefs !== 'object') return ''\n  const map =\n    prefs.botAvatars && typeof prefs.botAvatars === 'object' && !Array.isArray(prefs.botAvatars)\n      ? prefs.botAvatars\n      : null\n  const key = resolveBotAvatarKey(context, prefs)\n  if (map && key && Object.prototype.hasOwnProperty.call(map, key)) {\n    return typeof map[key] === 'string' ? map[key] : ''\n  }\n  const hasPerBotEntries = Boolean(map && Object.keys(map).length > 0)\n  if (!hasPerBotEntries && typeof prefs.botAvatarDataUrl === 'string' && prefs.botAvatarDataUrl) {\n    return prefs.botAvatarDataUrl\n  }\n  return ''\n}\n\nfunction escapeHtml(str) {\n  return String(str == null ? '' : str)\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;')\n    .replace(/'/g, '&#39;')\n}\n\nfunction scaleRgba(rgbaStr, mult) {\n  const m = String(rgbaStr).match(/rgba\\(([^,]+),([^,]+),([^,]+),([^)]+)\\)/)\n  if (!m) return rgbaStr\n  const a = Math.max(0.04, Math.min(0.98, parseFloat(m[4]) * mult))\n  return `rgba(${m[1].trim()},${m[2].trim()},${m[3].trim()},${a.toFixed(3)})`\n}\n\nfunction formatDateStamp(ts) {\n  const d = ts ? new Date(ts) : new Date()\n  if (Number.isNaN(d.getTime())) return 'KETTU.SH'\n  const y = d.getFullYear()\n  const mo = String(d.getMonth() + 1).padStart(2, '0')\n  const da = String(d.getDate()).padStart(2, '0')\n  return `${y}.${mo}.${da} · KETTU.SH`\n}\n\nfunction formatShortTime(ts) {\n  if (!ts) return ''\n  const d = new Date(ts)\n  if (Number.isNaN(d.getTime())) return ''\n  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`\n}\n\nfunction formatDuration(sec) {\n  if (sec == null || !Number.isFinite(sec) || sec <= 0) return ''\n  const total = Math.round(sec)\n  const m = Math.floor(total / 60)\n  const s = total % 60\n  return m > 0 ? `${m}m ${String(s).padStart(2, '0')}s` : `${s}s`\n}\n\nfunction formatTok(n) {\n  if (n == null || !Number.isFinite(n) || n < 0) return ''\n  if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`\n  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`\n  return String(Math.round(n))\n}\n\nfunction getAgentBadgeMeta(agentName) {\n  const raw = String(agentName || '').trim()\n  const n = raw.toLowerCase()\n  if (n.includes('claude')) return { abbr: 'CC', cls: 'is-claude', label: 'Claude Code' }\n  if (n.includes('codex')) return { abbr: 'CX', cls: 'is-codex', label: 'Codex' }\n  if (n.includes('antigravity') || n.includes('gemini')) {\n    return { abbr: 'AG', cls: 'is-antigravity', label: 'Antigravity' }\n  }\n  if (n.includes('pi')) return { abbr: 'PI', cls: 'is-antigravity', label: 'Pi' }\n  if (!raw) return { abbr: 'AI', cls: 'is-antigravity', label: 'Agent' }\n  const clean = raw.split('~')[0]\n  const abbr = clean.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'AI'\n  return { abbr, cls: 'is-antigravity', label: clean }\n}\n\nfunction getCostParts(usd, opts) {\n  if (usd == null || !Number.isFinite(usd) || !(opts && opts.showCost)) return null\n  const currency = (opts && opts.currency) || 'USD'\n  const currencyMode = (opts && opts.currencyMode) || 'both'\n  const usdStr = `$${usd.toFixed(usd >= 10 ? 2 : usd >= 0.01 ? 2 : 3)}`\n  if (currency === 'USD') {\n    return { primary: usdStr, secondary: 'USD', code: 'USD' }\n  }\n  const curr = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0]\n  const customRate = opts && opts.fxRates && Number(opts.fxRates[currency])\n  const rate = customRate > 0 ? customRate : curr.rate\n  const val = usd * rate\n  const targetStr = `${curr.symbol}${val.toFixed(curr.decimals)}`\n  if (currencyMode === 'target') {\n    return { primary: targetStr, secondary: curr.code, code: curr.code }\n  }\n  return { primary: usdStr, secondary: `≈ ${targetStr}`, slashSecondary: targetStr, code: curr.code }\n}\n\nfunction clampByte(n) {\n  return Math.max(0, Math.min(255, Math.round(n)))\n}\n\nfunction parseCssColor(raw) {\n  const s = String(raw || '').trim()\n  if (!s) return null\n  if (s[0] === '#') {\n    const hex = s.slice(1)\n    if (hex.length === 3 || hex.length === 4) {\n      const r = parseInt(hex[0] + hex[0], 16)\n      const g = parseInt(hex[1] + hex[1], 16)\n      const b = parseInt(hex[2] + hex[2], 16)\n      const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1\n      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) return { r, g, b, a }\n    } else if (hex.length === 6 || hex.length === 8) {\n      const r = parseInt(hex.slice(0, 2), 16)\n      const g = parseInt(hex.slice(2, 4), 16)\n      const b = parseInt(hex.slice(4, 6), 16)\n      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1\n      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) return { r, g, b, a }\n    }\n    return null\n  }\n  const fn = s.match(/^rgba?\\(\\s*([^)]+)\\s*\\)$/i)\n  if (fn) {\n    const parts = fn[1].replace(/\\s*\\/\\s*/, ',').split(/[\\s,]+/).filter(Boolean)\n    if (parts.length >= 3) {\n      const parseCh = (v) => (v.endsWith('%') ? (parseFloat(v) / 100) * 255 : parseFloat(v))\n      const r = parseCh(parts[0])\n      const g = parseCh(parts[1])\n      const b = parseCh(parts[2])\n      const a = parts[3] !== undefined ? (parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])) : 1\n      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {\n        return {\n          r: clampByte(r),\n          g: clampByte(g),\n          b: clampByte(b),\n          a: Number.isFinite(a) ? Math.max(0, Math.min(1, a)) : 1,\n        }\n      }\n    }\n  }\n  return null\n}\n\nfunction rgbToHex(r, g, b) {\n  const h = (n) => clampByte(n).toString(16).padStart(2, '0')\n  return `#${h(r)}${h(g)}${h(b)}`\n}\n\nfunction mixCssColors(baseStr, targetStr, weight) {\n  const w = Math.max(0, Math.min(1, Number(weight) || 0))\n  const c1 = parseCssColor(baseStr)\n  const c2 = parseCssColor(targetStr)\n  if (!c1 && !c2) return '#808080'\n  if (!c1) return rgbToHex(c2.r, c2.g, c2.b)\n  if (!c2) return rgbToHex(c1.r, c1.g, c1.b)\n  return rgbToHex(c1.r + (c2.r - c1.r) * w, c1.g + (c2.g - c1.g) * w, c1.b + (c2.b - c1.b) * w)\n}\n\nfunction withCssAlpha(colorStr, alpha, fallbackRgba) {\n  const a = Math.max(0, Math.min(1, Number(alpha)))\n  const c = parseCssColor(colorStr)\n  if (!c) return fallbackRgba || `rgba(128, 128, 128, ${a.toFixed(3)})`\n  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a.toFixed(3)})`\n}\n\nfunction relativeLuminance(rgb) {\n  if (!rgb) return 0.5\n  const ch = (v) => {\n    const s = v / 255\n    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)\n  }\n  return 0.2126 * ch(rgb.r) + 0.7152 * ch(rgb.g) + 0.0722 * ch(rgb.b)\n}\n\nfunction readHostTokenValue(hostTokens, names) {\n  if (!hostTokens || typeof hostTokens !== 'object') return ''\n  for (let i = 0; i < names.length; i++) {\n    const k = names[i]\n    const v1 = hostTokens[k]\n    if (typeof v1 === 'string' && v1.trim()) return v1.trim()\n    const alt = k.startsWith('--') ? k.slice(2) : `--${k}`\n    const v2 = hostTokens[alt]\n    if (typeof v2 === 'string' && v2.trim()) return v2.trim()\n  }\n  return ''\n}\n\nfunction buildHostCardTheme(hostMode, hostTokens) {\n  if (!hostTokens || typeof hostTokens !== 'object') return null\n  const rawBg = readHostTokenValue(hostTokens, ['--bg-surface', '--bg-raised', '--bg-app'])\n  const rawApp = readHostTokenValue(hostTokens, ['--bg-app', '--bg-surface'])\n  const rawSubtle = readHostTokenValue(hostTokens, ['--bg-subtle', '--bg-hover'])\n  const rawHover = readHostTokenValue(hostTokens, ['--bg-hover', '--bg-subtle'])\n  const rawCode = readHostTokenValue(hostTokens, ['--bg-code-block'])\n  const rawText = readHostTokenValue(hostTokens, ['--text-primary'])\n  const rawTextSec = readHostTokenValue(hostTokens, ['--text-secondary'])\n  const rawTextMuted = readHostTokenValue(hostTokens, ['--text-tertiary'])\n  const rawAccent = readHostTokenValue(hostTokens, ['--primary-from', '--accent', '--primary'])\n  const rawAccentFg = readHostTokenValue(hostTokens, ['--primary-foreground'])\n  const rawBorder = readHostTokenValue(hostTokens, ['--border-default'])\n  const rawBorderSubtle = readHostTokenValue(hostTokens, ['--border-subtle'])\n\n  // Need at least one parseable host color to activate dynamic host theme\n  const parsedProbe = parseCssColor(rawBg) || parseCssColor(rawApp) || parseCssColor(rawAccent) || parseCssColor(rawText)\n  if (!parsedProbe) return null\n\n  const bgProbe = parseCssColor(rawBg) || parseCssColor(rawApp)\n  const inferredDark = bgProbe ? relativeLuminance(bgProbe) < 0.24 : false\n  const isDark = hostMode === 'dark' ? true : hostMode === 'light' ? false : inferredDark\n  const base = THEME_TOKENS[isDark ? 'dark' : 'light']\n\n  const bg = parseCssColor(rawBg) ? rawBg : base.bg\n  const bgApp = parseCssColor(rawApp) ? rawApp : isDark ? mixCssColors(bg, '#000000', 0.14) : mixCssColors(bg, '#000000', 0.025)\n  const bgSubtle = parseCssColor(rawSubtle)\n    ? rawSubtle\n    : isDark\n      ? mixCssColors(bg, '#ffffff', 0.06)\n      : mixCssColors(bg, '#000000', 0.045)\n  const bgHover = parseCssColor(rawHover)\n    ? rawHover\n    : isDark\n      ? mixCssColors(bgSubtle, '#ffffff', 0.06)\n      : mixCssColors(bgSubtle, '#000000', 0.04)\n  const bgChrome = isDark\n    ? mixCssColors(bg, bgSubtle, 0.42)\n    : parseCssColor(rawApp)\n      ? mixCssColors(bg, bgApp, 0.72)\n      : mixCssColors(bg, bgSubtle, 0.35)\n  const bgCode = parseCssColor(rawCode)\n    ? rawCode\n    : isDark\n      ? mixCssColors(bg, '#000000', 0.28)\n      : mixCssColors(bg, bgSubtle, 0.55)\n  const text = parseCssColor(rawText) ? rawText : base.text\n  const textSec = parseCssColor(rawTextSec)\n    ? rawTextSec\n    : mixCssColors(text, bg, isDark ? 0.28 : 0.26)\n  const textMuted = parseCssColor(rawTextMuted)\n    ? rawTextMuted\n    : mixCssColors(text, bg, isDark ? 0.46 : 0.45)\n  const accent = parseCssColor(rawAccent) ? rawAccent : base.accent\n  const accentRgb = parseCssColor(accent)\n  const fgQqUser = parseCssColor(rawAccentFg)\n    ? rawAccentFg\n    : relativeLuminance(accentRgb) > 0.46\n      ? '#141418'\n      : '#ffffff'\n  const border = parseCssColor(rawBorder) ? rawBorder : withCssAlpha(text, isDark ? 0.11 : 0.11, base.border)\n  const borderSubtle = parseCssColor(rawBorderSubtle)\n    ? rawBorderSubtle\n    : withCssAlpha(text, isDark ? 0.065 : 0.065, base.borderSubtle)\n  const accentSoft = withCssAlpha(accent, isDark ? 0.16 : 0.12, base.accentSoft)\n\n  const bgUserBubble = parseCssColor(rawHover)\n    ? mixCssColors(bgHover, accent, isDark ? 0.08 : 0.05)\n    : mixCssColors(bgSubtle, accent, isDark ? 0.12 : 0.07)\n  const canvasMatte = isDark ? mixCssColors(bgApp, '#000000', 0.30) : mixCssColors(bgSubtle, bgApp, 0.48)\n  const canvasGrad = isDark\n    ? `linear-gradient(145deg, ${mixCssColors(bg, accent, 0.12)} 0%, ${mixCssColors(bgApp, '#000000', 0.28)} 55%, ${mixCssColors(bgSubtle, accent, 0.10)} 100%)`\n    : `linear-gradient(145deg, ${mixCssColors(bgSubtle, accent, 0.10)} 0%, ${mixCssColors(bg, bgApp, 0.50)} 54%, ${mixCssColors(bgSubtle, accent, 0.08)} 100%)`\n\n  // Cotton paper stamp band subtly tinted by host surface & subtle tone\n  const stampBand = isDark ? mixCssColors(bg, '#000000', 0.08) : mixCssColors(bg, bgSubtle, 0.64)\n  const stampRule = borderSubtle\n  const waxSeam = withCssAlpha(text, isDark ? 0.115 : 0.13, base.waxSeam)\n  const shadow = isDark\n    ? `0 28px 64px -18px rgba(0, 0, 0, 0.68), 0 0 0 1px ${withCssAlpha(text, 0.07, 'rgba(255,255,255,0.07)')}`\n    : `0 22px 54px -18px ${withCssAlpha(mixCssColors(text, '#000000', 0.35), 0.18, 'rgba(20,20,28,0.18)')}, 0 4px 14px -4px ${withCssAlpha(text, 0.06, 'rgba(20,20,28,0.06)')}`\n\n  const tokens = {\n    isDark,\n    canvasMatte,\n    canvasGrad,\n    bg,\n    bgChrome,\n    bgSubtle,\n    bgCode,\n    bgUserBubble,\n    bgQqUser: accent,\n    fgQqUser,\n    bgQqBot: bgSubtle,\n    border,\n    borderSubtle,\n    text,\n    textSec,\n    textMuted,\n    accent,\n    accentSoft,\n    shadow,\n    stampBand,\n    stampRule,\n    waxSeam,\n  }\n\n  // Eros-FE blind-deboss palette derived mathematically from stampBand so the recessed face\n  // sits naturally one tactile step deeper than the paper in ANY light or dark host theme.\n  const deboss = isDark\n    ? {\n        face: mixCssColors(stampBand, '#000000', 0.46),\n        subFace: mixCssColors(stampBand, '#000000', 0.36),\n        shadow: 'rgba(0, 0, 0, 0.93)',\n        hi: withCssAlpha(text, 0.24, 'rgba(255, 255, 255, 0.24)'),\n        rule: withCssAlpha(text, 0.10, 'rgba(255, 255, 255, 0.10)'),\n        dy: 0.9,\n        sigma: 0.58,\n        isDark: true,\n      }\n    : {\n        face: mixCssColors(stampBand, text, 0.10),\n        subFace: mixCssColors(stampBand, text, 0.12),\n        shadow: withCssAlpha(mixCssColors(text, '#000000', 0.40), 0.23, 'rgba(0, 0, 0, 0.23)'),\n        hi: 'rgba(255, 255, 255, 0.93)',\n        rule: withCssAlpha(text, 0.12, 'rgba(0, 0, 0, 0.12)'),\n        dy: 0.9,\n        sigma: 0.65,\n        isDark: false,\n      }\n\n  return { id: 'host', tokens, deboss }\n}\n\nfunction buildThemeCssVarsRecord(tokens) {\n  const t = tokens || THEME_TOKENS.light\n  return {\n    '--c-canvas-matte': t.canvasMatte,\n    '--c-canvas-grad': t.canvasGrad,\n    '--c-bg': t.bg,\n    '--c-bg-chrome': t.bgChrome,\n    '--c-bg-subtle': t.bgSubtle,\n    '--c-bg-code': t.bgCode,\n    '--c-bg-user-bubble': t.bgUserBubble,\n    '--c-bg-qq-user': t.bgQqUser,\n    '--c-fg-qq-user': t.fgQqUser,\n    '--c-bg-qq-bot': t.bgQqBot,\n    '--c-border': t.border,\n    '--c-border-subtle': t.borderSubtle,\n    '--c-text': t.text,\n    '--c-text-sec': t.textSec,\n    '--c-text-muted': t.textMuted,\n    '--c-accent': t.accent,\n    '--c-accent-soft': t.accentSoft,\n    '--c-shadow': t.shadow,\n    '--c-stamp-band': t.stampBand,\n    '--c-stamp-rule': t.stampRule,\n    '--c-wax-seam': t.waxSeam,\n  }\n}\n\nfunction resolveCardThemeBundle(themeId, hostMode, hostTokens) {\n  if (!themeId || themeId === 'follow' || themeId === 'host') {\n    const dynamic = buildHostCardTheme(hostMode, hostTokens)\n    if (dynamic) return dynamic\n    const fallbackId = hostMode === 'dark' ? 'dark' : 'light'\n    return {\n      id: fallbackId,\n      tokens: THEME_TOKENS[fallbackId],\n      deboss: DEBOSS_PALETTES[fallbackId],\n    }\n  }\n  const id = THEME_TOKENS[themeId] ? themeId : hostMode === 'dark' ? 'dark' : 'light'\n  return {\n    id,\n    tokens: THEME_TOKENS[id],\n    deboss: DEBOSS_PALETTES[id],\n  }\n}\n\nfunction resolveEffectiveTheme(themeId, hostMode, hostTokens) {\n  return resolveCardThemeBundle(themeId, hostMode, hostTokens).id\n}\n\n// ============================================================================\n// Pure-JS Markdown Parser (Tables, Code Fences, Diff Tinting, Inline Formatting)\n// ============================================================================\n\nfunction renderInlineMarkdown(text) {\n  let out = escapeHtml(text)\n  const codeSpans = []\n  out = out.replace(/`([^`\\n]+)`/g, (_, code) => {\n    const idx = codeSpans.length\n    codeSpans.push(`<code>${code}</code>`)\n    return `\\u0000CODE${idx}\\u0000`\n  })\n  out = out.replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)]+|mailto:[^\\s)]+)\\)/g, (_, label, url) => {\n    return `<span class=\"c-link\" data-href=\"${url}\">${label}</span>`\n  })\n  out = out.replace(/\\*\\*([^*\\n]+)\\*\\*/g, '<strong>$1</strong>')\n  out = out.replace(/__([^_\\n]+)__/g, '<strong>$1</strong>')\n  out = out.replace(/~~([^~\\n]+)~~/g, '<del>$1</del>')\n  out = out.replace(/(^|[^*\\w])\\*([^*\\n]+)\\*(?=[^*\\w]|$)/g, '$1<em>$2</em>')\n  out = out.replace(/\\u0000CODE(\\d+)\\u0000/g, (_, idx) => codeSpans[Number(idx)] || '')\n  return out\n}\n\nfunction isTableSeparatorLine(line) {\n  const trimmed = line.trim()\n  if (!trimmed.includes('|') || !trimmed.includes('-')) return false\n  const stripped = trimmed.replace(/^\\|/, '').replace(/\\|$/, '')\n  const cells = stripped.split('|')\n  if (cells.length < 2) return false\n  return cells.every((cell) => /^\\s*:?-{2,}:?\\s*$/.test(cell))\n}\n\nfunction splitTableRow(line) {\n  const trimmed = line.trim().replace(/^\\|/, '').replace(/\\|$/, '')\n  const cells = []\n  let cur = ''\n  for (let i = 0; i < trimmed.length; i++) {\n    if (trimmed[i] === '\\\\' && trimmed[i + 1] === '|') {\n      cur += '|'\n      i++\n    } else if (trimmed[i] === '|') {\n      cells.push(cur.trim())\n      cur = ''\n    } else {\n      cur += trimmed[i]\n    }\n  }\n  cells.push(cur.trim())\n  return cells\n}\n\nfunction detectDiffCode(lang, codeText) {\n  const l = String(lang || '').toLowerCase()\n  if (l === 'diff' || l === 'patch') return true\n  if (l) return false\n  const lines = codeText.split('\\n').slice(0, 12)\n  let hasHeader = false\n  let hasHunk = false\n  for (const line of lines) {\n    if (line.startsWith('--- ') || line.startsWith('+++ ')) hasHeader = true\n    if (line.startsWith('@@ ')) hasHunk = true\n  }\n  return hasHeader && hasHunk\n}\n\nfunction renderCodeLinesHtml(rawCode, isDiff) {\n  const lines = String(rawCode || '').split('\\n')\n  return `<div class=\"c-code-lines\">${lines\n    .map((line, idx) => {\n      let rowCls = ''\n      if (isDiff) {\n        if (line.startsWith('+') && !line.startsWith('+++')) rowCls = ' is-diff-add'\n        else if (line.startsWith('-') && !line.startsWith('---')) rowCls = ' is-diff-del'\n        else if (line.startsWith('@@')) rowCls = ' is-diff-hunk'\n      }\n      return `<div class=\"c-code-row${rowCls}\"><span class=\"c-code-ln\">${idx + 1}</span><span class=\"c-code-txt\">${escapeHtml(line) || '&nbsp;'}</span></div>`\n    })\n    .join('')}</div>`\n}\n\nfunction buildCardifiedTableHtml(headers, bodyRows, locale) {\n  const zh = isZhLocale(locale)\n  const cards = bodyRows\n    .map((cells) => {\n      if (!cells.length) return ''\n      const title = renderInlineMarkdown(cells[0] || '')\n      const plainSecond = String(cells[1] || '').replace(/[*_`~]/g, '')\n      const hasSecondTag = cells.length >= 3 && plainSecond.length > 0 && plainSecond.length <= 24\n      const startIdx = hasSecondTag ? 2 : 1\n      const kvs = cells\n        .slice(startIdx)\n        .map((val, idx) => {\n          const h = headers[startIdx + idx] || (zh ? `列 ${startIdx + idx + 1}` : `Col ${startIdx + idx + 1}`)\n          return `<div class=\"c-tcard-kv\"><span class=\"c-tcard-k\">${escapeHtml(h)}</span><span class=\"c-tcard-v\">${renderInlineMarkdown(val)}</span></div>`\n        })\n        .join('')\n      return `<div class=\"c-tcard\"><div class=\"c-tcard-head\"><span class=\"c-tcard-title\">${title}</span>${hasSecondTag ? `<span class=\"c-tcard-tag\">${renderInlineMarkdown(cells[1])}</span>` : ''}</div><div class=\"c-tcard-grid\">${kvs}</div></div>`\n    })\n    .join('')\n  return `<div class=\"c-table-cards\">${cards}</div>`\n}\n\nfunction renderMarkdownToHtml(markdown, options) {\n  const opts = options || {}\n  const staticCardTables = opts.staticCardTables === true\n  const staticWrapCode = opts.staticWrapCode === true\n  const cardWidth = Number(opts.cardWidth || 640)\n  const src = String(markdown || '').replace(/\\r\\n/g, '\\n')\n  const lines = src.split('\\n')\n  const out = []\n  let i = 0\n\n  while (i < lines.length) {\n    const line = lines[i]\n    if (!line.trim()) {\n      i++\n      continue\n    }\n\n    // Fenced code block\n    const fenceMatch = line.match(/^\\s*(`{3,}|~{3,})\\s*(.*)$/)\n    if (fenceMatch) {\n      const fenceChar = fenceMatch[1][0]\n      const fenceLen = fenceMatch[1].length\n      const info = fenceMatch[2].trim()\n      const lang = info.split(/\\s+/)[0] || ''\n      const codeLines = []\n      i++\n      while (i < lines.length) {\n        const closeRe = new RegExp(`^\\\\s*${fenceChar}{${fenceLen},}\\\\s*$`)\n        if (closeRe.test(lines[i])) {\n          i++\n          break\n        }\n        codeLines.push(lines[i])\n        i++\n      }\n      const rawCode = codeLines.join('\\n')\n      const isDiff = detectDiffCode(lang, rawCode)\n      const label = escapeHtml(info || (isDiff ? 'diff' : 'code'))\n      const lineCount = codeLines.length\n      const preAttrs = isDiff ? ' data-lang=\"diff\"' : lang ? ` data-lang=\"${escapeHtml(lang)}\"` : ''\n      if (staticWrapCode) {\n        out.push(\n          `<div class=\"c-code-wrap\"><div class=\"c-code-bar\"><span>${label}</span><span class=\"c-code-bar-right\"><span>${lineCount} lines</span></span></div><pre class=\"c-code-pre is-static-wrap\"${preAttrs}>${renderCodeLinesHtml(rawCode, isDiff)}</pre></div>`,\n        )\n      } else {\n        const preContent = isDiff ? renderCodeLinesHtml(rawCode, true) : escapeHtml(rawCode)\n        const preCls = isDiff ? 'c-code-pre is-diff-scroll' : 'c-code-pre'\n        out.push(\n          `<div class=\"c-code-wrap\"><div class=\"c-code-bar\"><span>${label}</span><span class=\"c-code-bar-right\"><span>${lineCount} lines</span></span></div><pre class=\"${preCls}\"${preAttrs}>${preContent}</pre></div>`,\n        )\n      }\n      continue\n    }\n\n    // Horizontal rule\n    if (/^\\s*(?:---+|\\*\\*\\*+|___+)\\s*$/.test(line)) {\n      out.push('<hr />')\n      i++\n      continue\n    }\n\n    // Heading\n    const headingMatch = line.match(/^(#{1,4})\\s+(.+)$/)\n    if (headingMatch) {\n      const level = Math.min(4, Math.max(2, headingMatch[1].length + 1))\n      out.push(`<h${level} class=\"c-h${headingMatch[1].length}\">${renderInlineMarkdown(headingMatch[2].trim())}</h${level}>`)\n      i++\n      continue\n    }\n\n    // GFM Table\n    if (line.includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {\n      const headers = splitTableRow(line)\n      i += 2\n      const bodyRows = []\n      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {\n        bodyRows.push(splitTableRow(lines[i]))\n        i++\n      }\n      const approxCols = headers.length\n      const approxMaxRowChars = bodyRows.reduce(\n        (mx, r) => Math.max(mx, r.reduce((s, c) => s + c.length, 0)),\n        headers.reduce((s, c) => s + c.length, 0),\n      )\n      const isWideTable = approxCols >= 4 || (cardWidth <= 480 && (approxCols >= 3 || approxMaxRowChars > 36)) || approxMaxRowChars > 60\n      if (staticCardTables && isWideTable) {\n        out.push(buildCardifiedTableHtml(headers, bodyRows, opts.locale))\n      } else {\n        const thead = `<thead><tr>${headers.map((h) => `<th>${renderInlineMarkdown(h)}</th>`).join('')}</tr></thead>`\n        const tbody = `<tbody>${bodyRows\n          .map((row) => `<tr>${headers.map((_, idx) => `<td>${renderInlineMarkdown(row[idx] || '')}</td>`).join('')}</tr>`)\n          .join('')}</tbody>`\n        out.push(`<table class=\"c-table\">${thead}${tbody}</table>`)\n      }\n      continue\n    }\n\n    // Blockquote\n    if (/^\\s*>\\s?/.test(line)) {\n      const qLines = []\n      while (i < lines.length && /^\\s*>\\s?/.test(lines[i])) {\n        qLines.push(lines[i].replace(/^\\s*>\\s?/, ''))\n        i++\n      }\n      out.push(`<blockquote class=\"c-quote\">${qLines.map((l) => `<p>${renderInlineMarkdown(l)}</p>`).join('')}</blockquote>`)\n      continue\n    }\n\n    // Unordered list\n    if (/^\\s*[-*+]\\s+/.test(line)) {\n      const items = []\n      while (i < lines.length && /^\\s*[-*+]\\s+/.test(lines[i])) {\n        items.push(`<li>${renderInlineMarkdown(lines[i].replace(/^\\s*[-*+]\\s+/, ''))}</li>`)\n        i++\n      }\n      out.push(`<ul class=\"c-list\">${items.join('')}</ul>`)\n      continue\n    }\n\n    // Ordered list\n    if (/^\\s*\\d+[.)]\\s+/.test(line)) {\n      const items = []\n      while (i < lines.length && /^\\s*\\d+[.)]\\s+/.test(lines[i])) {\n        items.push(`<li>${renderInlineMarkdown(lines[i].replace(/^\\s*\\d+[.)]\\s+/, ''))}</li>`)\n        i++\n      }\n      out.push(`<ol class=\"c-list\">${items.join('')}</ol>`)\n      continue\n    }\n\n    // Paragraph\n    const paraLines = []\n    while (\n      i < lines.length &&\n      lines[i].trim() &&\n      !/^\\s*(`{3,}|~{3,})/.test(lines[i]) &&\n      !/^\\s*(?:---+|\\*\\*\\*+|___+)\\s*$/.test(lines[i]) &&\n      !/^#{1,4}\\s+/.test(lines[i]) &&\n      !/^\\s*>\\s?/.test(lines[i]) &&\n      !/^\\s*[-*+]\\s+/.test(lines[i]) &&\n      !/^\\s*\\d+[.)]\\s+/.test(lines[i]) &&\n      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))\n    ) {\n      paraLines.push(lines[i])\n      i++\n    }\n    if (paraLines.length) {\n      out.push(`<p>${paraLines.map((l) => renderInlineMarkdown(l)).join('<br />')}</p>`)\n    }\n  }\n\n  return out.join('\\n') || '<p></p>'\n}\n\n// ============================================================================\n// Official Kettu Fox SVG + Eros-FE Physical Blind-Deboss Filter + Wax Seal\n// ============================================================================\n\nfunction buildDebossFilterDef(filterId, palette, depthKey) {\n  const dm = DEPTH_MULT[depthKey] || DEPTH_MULT.crisp\n  const dy = (palette.dy * dm.dy).toFixed(2)\n  const sigma = (palette.sigma * dm.sigma).toFixed(2)\n  const shadow = scaleRgba(palette.shadow, dm.sh)\n  const hi = scaleRgba(palette.hi, dm.hi)\n  return `\n    <filter id=\"${filterId}\" x=\"-6%\" y=\"-18%\" width=\"112%\" height=\"145%\" color-interpolation-filters=\"sRGB\">\n      <feOffset in=\"SourceAlpha\" dy=\"${dy}\" result=\"dn\" />\n      <feGaussianBlur in=\"dn\" stdDeviation=\"${sigma}\" result=\"dnb\" />\n      <feComposite in=\"SourceAlpha\" in2=\"dnb\" operator=\"out\" result=\"im\" />\n      <feFlood flood-color=\"${shadow}\" result=\"shColor\" />\n      <feComposite in=\"shColor\" in2=\"im\" operator=\"in\" result=\"inner\" />\n      <feComposite in=\"dn\" in2=\"SourceAlpha\" operator=\"out\" result=\"hm\" />\n      <feFlood flood-color=\"${hi}\" result=\"hiColor\" />\n      <feComposite in=\"hiColor\" in2=\"hm\" operator=\"in\" result=\"hi\" />\n      <feMerge>\n        <feMergeNode in=\"hi\" />\n        <feMergeNode in=\"SourceGraphic\" />\n        <feMergeNode in=\"inner\" />\n      </feMerge>\n    </filter>\n  `\n}\n\nfunction buildOfficialFoxDie(maskId, x, y, widthPx, fill, grooveWidth) {\n  const gw = grooveWidth || 22\n  const s = widthPx / 646\n  return {\n    maskDef: `\n      <mask id=\"${maskId}\" maskUnits=\"userSpaceOnUse\" x=\"280\" y=\"300\" width=\"680\" height=\"650\">\n        <rect x=\"280\" y=\"300\" width=\"680\" height=\"650\" fill=\"black\" />\n        <g fill=\"white\" fill-rule=\"nonzero\">\n          <path d=\"${KETTU_OFFICIAL.earLeft}\" />\n          <path d=\"${KETTU_OFFICIAL.earRight}\" />\n          <path d=\"${KETTU_OFFICIAL.forehead}\" />\n          <path d=\"${KETTU_OFFICIAL.cheekLeft}\" />\n          <path d=\"${KETTU_OFFICIAL.cheekRight}\" />\n        </g>\n        <g fill=\"none\" stroke=\"black\" stroke-width=\"${gw}\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n          <path d=\"${KETTU_OFFICIAL.domeSeam}\" />\n          <path d=\"${KETTU_OFFICIAL.cheekSeamL}\" />\n          <path d=\"${KETTU_OFFICIAL.cheekSeamR}\" />\n        </g>\n      </mask>\n    `,\n    shape: `\n      <g transform=\"translate(${x} ${y}) scale(${s.toFixed(5)}) translate(-297 -324)\">\n        <g mask=\"url(#${maskId})\" fill=\"${fill}\" fill-rule=\"nonzero\">\n          <path d=\"${KETTU_OFFICIAL.earLeft}\" />\n          <path d=\"${KETTU_OFFICIAL.earRight}\" />\n          <path d=\"${KETTU_OFFICIAL.forehead}\" />\n          <path d=\"${KETTU_OFFICIAL.cheekLeft}\" />\n          <path d=\"${KETTU_OFFICIAL.cheekRight}\" />\n        </g>\n      </g>\n    `,\n  }\n}\n\nfunction buildOfficialFoxEngraved(x, y, widthPx, stroke) {\n  const s = widthPx / 646\n  return `\n    <g transform=\"translate(${x} ${y}) scale(${s.toFixed(5)}) translate(-297 -324)\" fill=\"none\" stroke=\"${stroke}\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n      <path d=\"${KETTU_OFFICIAL.earOuterL}\" stroke-width=\"26\" />\n      <path d=\"${KETTU_OFFICIAL.earOuterR}\" stroke-width=\"26\" />\n      <path d=\"${KETTU_OFFICIAL.domeSeam}\" stroke-width=\"26\" />\n      <path d=\"${KETTU_OFFICIAL.cheekOuterL}\" stroke-width=\"26\" />\n      <path d=\"${KETTU_OFFICIAL.cheekOuterR}\" stroke-width=\"26\" />\n      <path d=\"${KETTU_OFFICIAL.cheekSeamL}\" stroke-width=\"24\" />\n      <path d=\"${KETTU_OFFICIAL.cheekSeamR}\" stroke-width=\"24\" />\n      <path d=\"${KETTU_OFFICIAL.earInnerCreaseL}\" stroke-width=\"17\" opacity=\"0.7\" />\n      <path d=\"${KETTU_OFFICIAL.earInnerCreaseR}\" stroke-width=\"17\" opacity=\"0.7\" />\n    </g>\n  `\n}\n\nfunction buildFoxAvatarSvg(sizePx, bgColor, foxColor, uid) {\n  const foxW = Math.round(sizePx * 0.68)\n  const padX = ((sizePx - foxW) / 2).toFixed(2)\n  const foxH = foxW * (606 / 646)\n  const padY = ((sizePx - foxH) / 2).toFixed(2)\n  const maskId = `fox-av-${uid || '1'}`\n  const fox = buildOfficialFoxDie(maskId, padX, padY, foxW, foxColor || '#ffffff', 28)\n  return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${sizePx} ${sizePx}\" width=\"${sizePx}\" height=\"${sizePx}\" aria-hidden=\"true\"><defs>${fox.maskDef}</defs><rect width=\"${sizePx}\" height=\"${sizePx}\" rx=\"${(sizePx / 2).toFixed(1)}\" fill=\"${bgColor || '#6b5594'}\" />${fox.shape}</svg>`\n}\n\nfunction buildEmptyHubFoxEmblemSvg(hostMode, uid, hostTokens) {\n  const bundle = resolveCardThemeBundle('follow', hostMode, hostTokens)\n  const tokens = bundle.tokens\n  const pal = bundle.deboss\n  const id = String(uid || 'hub-empty')\n  const fid = `hub-deb-${id}`\n  const mid = `hub-fox-${id}`\n  const fox = buildOfficialFoxDie(mid, 24, 24, 52, pal.face, 24)\n  return `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" width=\"84\" height=\"84\" aria-hidden=\"true\">\n    <defs>${buildDebossFilterDef(fid, pal, 'crisp')}${fox.maskDef}</defs>\n    <rect x=\"4\" y=\"4\" width=\"92\" height=\"92\" rx=\"24\" fill=\"${tokens.stampBand}\" stroke=\"${tokens.stampRule}\" stroke-width=\"1.5\" />\n    <g filter=\"url(#${fid})\" fill=\"${pal.face}\">${fox.shape}</g>\n  </svg>`\n}\n\nfunction buildWaxSealInner(pigmentId, uid) {\n  const p = WAX_PIGMENTS.find((w) => w.id === pigmentId) || WAX_PIGMENTS[0]\n  const gradOuter = `wx-out-${uid}`\n  const gradWell = `wx-well-${uid}`\n  const dropF = `wx-drop-${uid}`\n  const reliefF = `wx-rel-${uid}`\n  const foxMaskId = `wx-fox-m-${uid}`\n  const fox = buildOfficialFoxDie(foxMaskId, 33.5, 35.5, 45, p.foxFill, 26)\n  const waxBlobPath =\n    'M56 5 C65 4.2, 74 7.8, 82 11.4 C90 15, 97.6 21.8, 102.2 30.8 C106.4 39, 107.6 49.4, 106 59.4 C104.5 69.2, 102.2 78.6, 95.8 86.6 C89.6 94.4, 80.4 99.6, 70.6 103.2 C61.2 106.6, 50.2 107.6, 40.4 104.4 C30.6 101.2, 22.8 94.6, 16.2 86.8 C9.8 79.2, 5.2 69.8, 4.8 59.2 C4.4 49.2, 7.6 38.8, 12.8 29.8 C18 20.8, 25.4 14.2, 34.4 10 C42.2 6.4, 48.2 5.6, 56 5 Z'\n\n  return {\n    defs: `\n      ${fox.maskDef}\n      <radialGradient id=\"${gradOuter}\" cx=\"36%\" cy=\"30%\" r=\"68%\">\n        <stop offset=\"0%\" stop-color=\"${p.light}\" />\n        <stop offset=\"48%\" stop-color=\"${p.mid}\" />\n        <stop offset=\"86%\" stop-color=\"${p.deep}\" />\n        <stop offset=\"100%\" stop-color=\"${p.deep}\" />\n      </radialGradient>\n      <radialGradient id=\"${gradWell}\" cx=\"62%\" cy=\"66%\" r=\"66%\">\n        <stop offset=\"0%\" stop-color=\"${p.mid}\" />\n        <stop offset=\"68%\" stop-color=\"${p.well}\" />\n        <stop offset=\"100%\" stop-color=\"${p.deep}\" />\n      </radialGradient>\n      <filter id=\"${dropF}\" x=\"-18%\" y=\"-18%\" width=\"140%\" height=\"145%\">\n        <feDropShadow dx=\"0\" dy=\"4\" stdDeviation=\"3.8\" flood-color=\"rgba(16,8,12,0.34)\" />\n        <feDropShadow dx=\"0\" dy=\"1.2\" stdDeviation=\"1.1\" flood-color=\"rgba(16,8,12,0.28)\" />\n      </filter>\n      <filter id=\"${reliefF}\" x=\"-16%\" y=\"-16%\" width=\"136%\" height=\"136%\" color-interpolation-filters=\"sRGB\">\n        <feOffset in=\"SourceAlpha\" dx=\"-0.9\" dy=\"-0.9\" result=\"up\" />\n        <feComposite in=\"up\" in2=\"SourceAlpha\" operator=\"out\" result=\"hiMask\" />\n        <feFlood flood-color=\"${p.embossHi}\" result=\"hiC\" />\n        <feComposite in=\"hiC\" in2=\"hiMask\" operator=\"in\" result=\"hiEdge\" />\n        <feOffset in=\"SourceAlpha\" dx=\"1.1\" dy=\"1.35\" result=\"dn\" />\n        <feGaussianBlur in=\"dn\" stdDeviation=\"0.95\" result=\"dnb\" />\n        <feComposite in=\"dnb\" in2=\"SourceAlpha\" operator=\"out\" result=\"shMask\" />\n        <feFlood flood-color=\"${p.embossSh}\" result=\"shC\" />\n        <feComposite in=\"shC\" in2=\"shMask\" operator=\"in\" result=\"shEdge\" />\n        <feMerge>\n          <feMergeNode in=\"shEdge\" />\n          <feMergeNode in=\"hiEdge\" />\n          <feMergeNode in=\"SourceGraphic\" />\n        </feMerge>\n      </filter>\n    `,\n    body: `\n      <g filter=\"url(#${dropF})\">\n        <path d=\"${waxBlobPath}\" fill=\"url(#${gradOuter})\" />\n        <path d=\"M21 31 C28 19, 41 12.5, 57 12 C69 11.6, 80 15.5, 88 23\" fill=\"none\" stroke=\"${p.rimHi}\" stroke-width=\"3.2\" stroke-linecap=\"round\" opacity=\"0.62\" />\n        <circle cx=\"56\" cy=\"56\" r=\"39.5\" fill=\"none\" stroke=\"${p.light}\" stroke-width=\"2.4\" opacity=\"0.28\" />\n        <circle cx=\"56\" cy=\"56\" r=\"38\" fill=\"none\" stroke=\"${p.deep}\" stroke-width=\"2.5\" opacity=\"0.48\" />\n        <circle cx=\"56\" cy=\"56\" r=\"34.8\" fill=\"url(#${gradWell})\" />\n        <path d=\"M28.5 76 A34 34 0 0 1 78 29.5\" fill=\"none\" stroke=\"${p.embossSh}\" stroke-width=\"2.2\" opacity=\"0.58\" />\n        <path d=\"M83 36 A34 34 0 0 1 35 82.5\" fill=\"none\" stroke=\"${p.rimHi}\" stroke-width=\"1.6\" opacity=\"0.52\" />\n        <circle cx=\"56\" cy=\"56\" r=\"29.8\" fill=\"none\" stroke=\"${p.embossHi}\" stroke-width=\"0.9\" stroke-dasharray=\"1.8 2.4\" opacity=\"0.52\" />\n        <g filter=\"url(#${reliefF})\">\n          ${fox.shape}\n        </g>\n      </g>\n    `,\n  }\n}\n\nfunction buildWaxSealSvg(pigmentId, uid) {\n  const inner = buildWaxSealInner(pigmentId, uid || '1')\n  return `<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"wax-seal-svg\" viewBox=\"0 0 112 112\" aria-hidden=\"true\"><defs>${inner.defs}</defs>${inner.body}</svg>`\n}\n\n/**\n * Builds both the inline HTML band for DOM rendering AND a self-contained pure SVG\n * with explicit pixel dimensions and background band for sharp direct canvas compositing.\n */\nfunction buildImprintBundle(opts) {\n  if (opts.showImprint === false) {\n    return { html: '', standaloneSvg: '', width: 0, height: 0 }\n  }\n  const bundle =\n    opts.themeBundle && opts.themeBundle.tokens && opts.themeBundle.deboss\n      ? opts.themeBundle\n      : resolveCardThemeBundle(opts.effectiveTheme || 'light', opts.hostMode || 'light', opts.hostTokens)\n  const tokens = bundle.tokens\n  const pal = bundle.deboss\n  const stampStyle = opts.stampStyle || 'deboss'\n  const stampDepth = opts.stampDepth || 'crisp'\n  const waxColor = opts.waxColor || 'burgundy'\n  const brand = escapeHtml(String(opts.imprintTitle || 'SHARED VIA KETTU').trim() || 'SHARED VIA KETTU')\n  const sub = escapeHtml(String(opts.imprintSub == null ? 'WHERE THOUGHTS BECOME ACTION' : opts.imprintSub).trim())\n  const dateStamp = opts.showStampDate !== false ? escapeHtml(opts.dateStamp || formatDateStamp(opts.timestamp)) : ''\n  const W = Math.max(320, Number(opts.width || 640))\n  const padX = W <= 440 ? 20 : 28\n  const uid = String(opts.uid || '1')\n  const fid = `kettu-deboss-${uid}`\n  const filterDef = buildDebossFilterDef(fid, pal, stampDepth)\n  const compact = W <= 440\n  const stampFont = FONT_STACK_STAMP\n  const serifFont = FONT_STACK_SERIF\n  const monoFont = FONT_STACK_MONO\n\n  if (stampStyle === 'deboss') {\n    const H = compact ? (dateStamp ? 94 : 76) : 76\n    const foxW = compact ? 31 : 35\n    const foxX = padX\n    const foxY = compact ? 18 : 21\n    const textX = padX + (compact ? 42 : 48)\n    const brandY = compact ? (sub ? 32 : 39) : sub ? 35 : 43\n    const subY = compact ? 49 : 53\n    const brandSize = compact ? 13 : 14.5\n    const subSize = compact ? 9.5 : 10\n    const foxMaskId = `fox-deb-m-${uid}`\n    const fox = buildOfficialFoxDie(foxMaskId, foxX, foxY, foxW, pal.face, 24)\n    const innerContent = `\n      <defs>${filterDef}${fox.maskDef}</defs>\n      <g filter=\"url(#${fid})\" fill=\"${pal.face}\">\n        ${fox.shape}\n        <text x=\"${textX}\" y=\"${brandY}\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"${brandSize}\" font-weight=\"700\" letter-spacing=\"3.2\">${brand}</text>\n        ${sub ? `<text x=\"${textX}\" y=\"${subY}\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"${subSize}\" font-weight=\"600\" letter-spacing=\"2.1\" fill=\"${pal.subFace}\">${sub}</text>` : ''}\n        ${\n          dateStamp\n            ? compact\n              ? `<text x=\"${textX}\" y=\"72\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9.2\" font-weight=\"500\" letter-spacing=\"1.2\" fill=\"${pal.subFace}\">${dateStamp}</text>`\n              : `<text x=\"${W - padX}\" y=\"43\" text-anchor=\"end\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"10\" font-weight=\"500\" letter-spacing=\"1.4\" fill=\"${pal.subFace}\">${dateStamp}</text>`\n            : ''\n        }\n      </g>\n    `\n    const domSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"imprint-svg-stage\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\" role=\"img\" aria-label=\"${brand}\">${innerContent}</svg>`\n    const standaloneSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\"><rect width=\"${W}\" height=\"${H}\" fill=\"${tokens.stampBand}\" /><line x1=\"0\" y1=\"0.5\" x2=\"${W}\" y2=\"0.5\" stroke=\"${tokens.stampRule}\" stroke-width=\"1\" />${innerContent}</svg>`\n    return {\n      html: `<div class=\"imprint-band\">${domSvg}</div>`,\n      standaloneSvg,\n      width: W,\n      height: H,\n    }\n  }\n\n  if (stampStyle === 'engraved') {\n    const H = compact ? (dateStamp ? 94 : 76) : 76\n    const foxW = compact ? 30 : 34\n    const foxX = padX\n    const foxY = compact ? 19 : 21\n    const textX = padX + (compact ? 40 : 46)\n    const brandY = compact ? 32 : sub ? 35 : 43\n    const subY = compact ? 50 : 54\n    const innerContent = `\n      <defs>${filterDef}</defs>\n      <g filter=\"url(#${fid})\">\n        ${buildOfficialFoxEngraved(foxX, foxY, foxW, pal.face)}\n        <text x=\"${textX}\" y=\"${brandY}\" fill=\"${pal.face}\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"${compact ? 12 : 13.5}\" font-weight=\"600\" letter-spacing=\"3.8\">${brand}</text>\n        ${sub ? `<text x=\"${textX}\" y=\"${subY}\" fill=\"${pal.subFace}\" font-family=\"${escapeHtml(serifFont)}\" font-style=\"italic\" font-size=\"${compact ? 12.5 : 13.5}\" font-weight=\"600\" letter-spacing=\"0.8\">${sub}</text>` : ''}\n        ${\n          dateStamp\n            ? compact\n              ? `<text x=\"${textX}\" y=\"72\" fill=\"${pal.subFace}\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9\" letter-spacing=\"1.2\">${dateStamp}</text>`\n              : `<text x=\"${W - padX}\" y=\"43\" text-anchor=\"end\" fill=\"${pal.subFace}\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9.8\" letter-spacing=\"1.4\">${dateStamp}</text>`\n            : ''\n        }\n      </g>\n    `\n    const domSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"imprint-svg-stage\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\" role=\"img\" aria-label=\"${brand}\">${innerContent}</svg>`\n    const standaloneSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\"><rect width=\"${W}\" height=\"${H}\" fill=\"${tokens.stampBand}\" /><line x1=\"0\" y1=\"0.5\" x2=\"${W}\" y2=\"0.5\" stroke=\"${tokens.stampRule}\" stroke-width=\"1\" />${innerContent}</svg>`\n    return {\n      html: `<div class=\"imprint-band\">${domSvg}</div>`,\n      standaloneSvg,\n      width: W,\n      height: H,\n    }\n  }\n\n  if (stampStyle === 'seal') {\n    const cx = W / 2\n    const H = dateStamp ? 116 : 98\n    const foxW = 36\n    const ruleGap = 32\n    const ruleInset = padX + 12\n    const foxMaskId = `fox-seal-m-${uid}`\n    const fox = buildOfficialFoxDie(foxMaskId, cx - foxW / 2, 18, foxW, pal.face, 24)\n    const innerContent = `\n      <defs>${filterDef}${fox.maskDef}</defs>\n      <line x1=\"${ruleInset}\" y1=\"36\" x2=\"${cx - ruleGap}\" y2=\"36\" stroke=\"${pal.rule}\" stroke-width=\"1\" />\n      <line x1=\"${cx + ruleGap}\" y1=\"36\" x2=\"${W - ruleInset}\" y2=\"36\" stroke=\"${pal.rule}\" stroke-width=\"1\" />\n      <g filter=\"url(#${fid})\" fill=\"${pal.face}\">\n        ${fox.shape}\n        <text x=\"${cx}\" y=\"73\" text-anchor=\"middle\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"${compact ? 12.5 : 14}\" font-weight=\"700\" letter-spacing=\"3.6\">${brand}</text>\n        ${sub ? `<text x=\"${cx}\" y=\"90\" text-anchor=\"middle\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"9.5\" font-weight=\"600\" letter-spacing=\"2.2\" fill=\"${pal.subFace}\">${sub}</text>` : ''}\n        ${dateStamp ? `<text x=\"${cx}\" y=\"106\" text-anchor=\"middle\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"8.8\" letter-spacing=\"1.4\" fill=\"${pal.subFace}\">${dateStamp}</text>` : ''}\n      </g>\n    `\n    const domSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"imprint-svg-stage\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\" role=\"img\" aria-label=\"${brand}\">${innerContent}</svg>`\n    const standaloneSvg = `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\"><rect width=\"${W}\" height=\"${H}\" fill=\"${tokens.stampBand}\" /><line x1=\"0\" y1=\"0.5\" x2=\"${W}\" y2=\"0.5\" stroke=\"${tokens.stampRule}\" stroke-width=\"1\" />${innerContent}</svg>`\n    return {\n      html: `<div class=\"imprint-band\">${domSvg}</div>`,\n      standaloneSvg,\n      width: W,\n      height: H,\n    }\n  }\n\n  // Envelope Wax Seal (火漆蜡封)\n  const H = compact ? (dateStamp ? 104 : 94) : 104\n  const sealSize = compact ? 54 : 62\n  const sealX = compact ? 18 : 28\n  const sealY = Math.round((H - sealSize) / 2)\n  const sealScale = (sealSize / 112).toFixed(5)\n  const copyX = sealX + sealSize + 14\n  const copyRight = W - (compact ? 18 : 28)\n  const brandY = compact ? (dateStamp ? 38 : 44) : sub ? 47 : 56\n  const subY = compact ? (dateStamp ? 56 : 62) : 65\n  const waxInner = buildWaxSealInner(waxColor, `st-${uid}`)\n  const seamX = sealX + Math.round(sealSize * 0.5)\n  const standaloneSvg = `\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${W} ${H}\" width=\"${W}\" height=\"${H}\">\n      <defs>${filterDef}${waxInner.defs}</defs>\n      <rect width=\"${W}\" height=\"${H}\" fill=\"${tokens.stampBand}\" />\n      <line x1=\"0\" y1=\"0.5\" x2=\"${W}\" y2=\"0.5\" stroke=\"${tokens.stampRule}\" stroke-width=\"1\" />\n      <path d=\"M0 0 L${seamX} ${Math.round(H / 2)} L0 ${H}\" fill=\"none\" stroke=\"${tokens.waxSeam}\" stroke-width=\"1\" />\n      <g transform=\"translate(${sealX} ${sealY}) scale(${sealScale})\">${waxInner.body}</g>\n      <g filter=\"url(#${fid})\" fill=\"${pal.face}\">\n        <text x=\"${copyX}\" y=\"${brandY}\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"${compact ? 12.5 : 14.5}\" font-weight=\"700\" letter-spacing=\"3.2\">${brand}</text>\n        ${sub ? `<text x=\"${copyX}\" y=\"${subY}\" font-family=\"${escapeHtml(serifFont)}\" font-style=\"italic\" font-size=\"${compact ? 12.5 : 13.5}\" font-weight=\"600\" letter-spacing=\"0.9\" fill=\"${pal.subFace}\">${sub}</text>` : ''}\n        ${\n          dateStamp\n            ? compact\n              ? `<text x=\"${copyX}\" y=\"75\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9\" letter-spacing=\"1.1\" fill=\"${pal.subFace}\">${dateStamp}</text>`\n              : `<text x=\"${copyRight}\" y=\"55\" text-anchor=\"end\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9.8\" letter-spacing=\"1.4\" fill=\"${pal.subFace}\">${dateStamp}</text>`\n            : ''\n        }\n      </g>\n    </svg>\n  `\n  const copyW = Math.max(220, copyRight - copyX)\n  const copyH = compact && dateStamp ? 64 : 52\n  const domHtml = `\n    <div class=\"imprint-wax-band\">\n      <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"wax-envelope-lines\" viewBox=\"0 0 640 104\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n        <path d=\"M0 0 L59 52 L0 104\" fill=\"none\" stroke=\"var(--c-wax-seam)\" stroke-width=\"1\" />\n      </svg>\n      <div class=\"wax-footer-inner\">\n        <div class=\"wax-left-group\">\n          ${buildWaxSealSvg(waxColor, `dom-${uid}`)}\n          <svg xmlns=\"http://www.w3.org/2000/svg\" class=\"wax-copy-svg\" viewBox=\"0 0 ${copyW} ${copyH}\" role=\"img\" aria-label=\"${brand}\">\n            <defs>${filterDef}</defs>\n            <g filter=\"url(#${fid})\" fill=\"${pal.face}\">\n              <text x=\"0\" y=\"${sub ? 22 : 31}\" font-family=\"${escapeHtml(stampFont)}\" font-size=\"${compact ? 12.5 : 14.5}\" font-weight=\"700\" letter-spacing=\"3.2\">${brand}</text>\n              ${sub ? `<text x=\"0\" y=\"40\" font-family=\"${escapeHtml(serifFont)}\" font-style=\"italic\" font-size=\"${compact ? 12.5 : 13.5}\" font-weight=\"600\" letter-spacing=\"0.9\" fill=\"${pal.subFace}\">${sub}</text>` : ''}\n              ${\n                dateStamp\n                  ? compact\n                    ? `<text x=\"0\" y=\"57\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9\" letter-spacing=\"1.1\" fill=\"${pal.subFace}\">${dateStamp}</text>`\n                    : `<text x=\"${copyW}\" y=\"30\" text-anchor=\"end\" font-family=\"${escapeHtml(monoFont)}\" font-size=\"9.8\" letter-spacing=\"1.4\" fill=\"${pal.subFace}\">${dateStamp}</text>`\n                  : ''\n              }\n            </g>\n          </svg>\n        </div>\n      </div>\n    </div>\n  `\n  return { html: domHtml, standaloneSvg, width: W, height: H }\n}\n\n// ============================================================================\n// Message Matching & Conversation Markdown Parsing\n// ============================================================================\n\nfunction normalizeMatchText(s) {\n  return String(s || '')\n    .replace(/\\r\\n/g, '\\n')\n    .replace(/\\s+/g, ' ')\n    .trim()\n}\n\n/**\n * Matches a trigger text from `slot.run` (message.action) against `sessions.read` turns.\n * Preserves full `triggerText` when `sessions.read` cut a long message at 24 KB.\n */\nfunction matchTriggerInMessages(messages, triggerText, isCut) {\n  const raw = String(triggerText || '')\n  const norm = normalizeMatchText(raw)\n  if (!norm || !Array.isArray(messages) || messages.length === 0) {\n    return { matchedId: null, snippet: null, replacedFullText: false }\n  }\n\n  // 1. Exact or prefix match (accounting for 24 KB truncation in sessions.read)\n  for (let i = messages.length - 1; i >= 0; i--) {\n    const m = messages[i]\n    const mNorm = normalizeMatchText(m.markdown)\n    if (!mNorm) continue\n    if (mNorm === norm) {\n      return { matchedId: m.id, snippet: null, replacedFullText: false }\n    }\n    // sessions.read truncates at 24 KB (~24576 chars); if triggerText is longer and starts with m.markdown\n    const prefixLen = Math.min(mNorm.length, 4000)\n    if (\n      raw.length > m.markdown.length &&\n      m.markdown.length >= 20000 &&\n      norm.startsWith(mNorm.slice(0, prefixLen))\n    ) {\n      m.markdown = raw\n      m.wasRestoredFromTrigger = true\n      return { matchedId: m.id, snippet: null, replacedFullText: true }\n    }\n    if (isCut && mNorm.startsWith(norm.slice(0, Math.min(norm.length, 4000)))) {\n      return { matchedId: m.id, snippet: null, replacedFullText: false }\n    }\n  }\n\n  // 2. Substring match -> user selected a passage (selection snippet)\n  for (let i = messages.length - 1; i >= 0; i--) {\n    const m = messages[i]\n    const mNorm = normalizeMatchText(m.markdown)\n    if (mNorm && norm.length < mNorm.length && mNorm.includes(norm)) {\n      return { matchedId: m.id, snippet: raw.trim(), replacedFullText: false }\n    }\n  }\n\n  // 3. Fallback: match by first 120 chars overlap (handles Markdown vs rendered text differences)\n  const head = norm.slice(0, Math.min(120, norm.length))\n  if (head.length >= 12) {\n    const strippedHead = head.replace(/[*_`#>\\[\\]()]/g, '').trim()\n    for (let i = messages.length - 1; i >= 0; i--) {\n      const m = messages[i]\n      const mPlain = normalizeMatchText(m.markdown).replace(/[*_`#>\\[\\]()]/g, '')\n      if (mPlain.includes(strippedHead)) {\n        const isWhole = Math.abs(mPlain.length - norm.replace(/[*_`#>\\[\\]()]/g, '').length) <= Math.max(40, mPlain.length * 0.15)\n        return {\n          matchedId: m.id,\n          snippet: isWhole ? null : raw.trim(),\n          replacedFullText: false,\n        }\n      }\n    }\n  }\n\n  // 4. Unmatched selection -> treat as standalone snippet attached to latest assistant message\n  const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant')\n  return {\n    matchedId: lastAssistant ? lastAssistant.id : messages[messages.length - 1].id,\n    snippet: raw.trim(),\n    replacedFullText: false,\n  }\n}\n\n/**\n * Parses Kettu conversation export Markdown (`slot.export`) into structured messages.\n */\nfunction parseExportConversationMarkdown(mdText, fallbackTitle) {\n  const src = String(mdText || '').replace(/\\r\\n/g, '\\n').trim()\n  if (!src) return { title: fallbackTitle || 'Kettu Conversation', messages: [] }\n\n  let title = fallbackTitle || 'Kettu Conversation'\n  const lines = src.split('\\n')\n  let startIdx = 0\n  if (lines[0] && /^#\\s+/.test(lines[0])) {\n    title = lines[0].replace(/^#\\s+/, '').trim() || title\n    startIdx = 1\n  }\n\n  const messages = []\n  let currentRole = null\n  let currentBuf = []\n  let turn = 0\n\n  const flush = () => {\n    const text = currentBuf.join('\\n').trim()\n    if (!text) return\n    if (!currentRole) currentRole = 'assistant'\n    if (currentRole === 'user' || turn === 0) turn++\n    messages.push({\n      id: `exp-${messages.length + 1}`,\n      turn,\n      role: currentRole,\n      markdown: text,\n      time: '',\n      agent: '',\n      model: '',\n      effort: '',\n    })\n    currentBuf = []\n  }\n\n  for (let i = startIdx; i < lines.length; i++) {\n    const line = lines[i]\n    const roleHeading = line.match(/^#{2,3}\\s+(User|You|Human|用户|Assistant|Agent|Bot|AI|助手)\\b(.*)$/i)\n    if (roleHeading) {\n      flush()\n      const label = roleHeading[1].toLowerCase()\n      currentRole = label === 'user' || label === 'you' || label === 'human' || label === '用户' ? 'user' : 'assistant'\n      continue\n    }\n    currentBuf.push(line)\n  }\n  flush()\n\n  if (messages.length === 0) {\n    messages.push({\n      id: 'exp-1',\n      turn: 1,\n      role: 'assistant',\n      markdown: src,\n      time: '',\n      agent: '',\n      model: '',\n      effort: '',\n    })\n  }\n  return { title, messages }\n}\n\n// ============================================================================\n// Card HTML & Markdown Export Builders (Shared by Desktop, Mobile Fallback, Export Slot)\n// ============================================================================\n\nfunction buildSpecHtml(agent, model, effort, prefs) {\n  const parts = []\n  if (prefs.showAgent !== false && agent) {\n    parts.push(`<span class=\"spec-agent-dot\"></span><span class=\"spec-agent-name\">${escapeHtml(agent)}</span>`)\n  }\n  if (prefs.showModel !== false && model) {\n    if (parts.length) parts.push('<span class=\"spec-sep\">·</span>')\n    parts.push(`<span class=\"spec-model-name\">${escapeHtml(model)}</span>`)\n  }\n  if (prefs.showEffort !== false && effort) {\n    parts.push(`<span class=\"spec-effort-pill\">${escapeHtml(effort)}</span>`)\n  }\n  return parts.join('')\n}\n\nfunction buildPerfMetricsHtml(t, prefs) {\n  if (!t) return ''\n  const parts = []\n  const durSec = t.durationSec != null ? t.durationSec : t.durationMs != null ? t.durationMs / 1000 : null\n  if (prefs.showDuration !== false && durSec != null && durSec > 0) {\n    parts.push(`<span class=\"exif-metric\"><strong>${formatDuration(durSec)}</strong></span>`)\n  }\n  const outAll = (t.outputTokens || 0) + (t.reasoningTokens || 0)\n  if (prefs.showTps !== false && durSec > 0 && outAll > 0) {\n    const tps = (outAll / durSec).toFixed(1)\n    parts.push(`<span class=\"exif-metric\"><strong>${tps}</strong> tok/s</span>`)\n  }\n  if (prefs.showTokens !== false && ((t.inputTokens || 0) > 0 || outAll > 0)) {\n    const total = (t.inputTokens || 0) + outAll\n    const tokText =\n      prefs.tokenFormat === 'split'\n        ? `↑${formatTok(t.inputTokens || 0)} ↓${formatTok(outAll)}`\n        : `${formatTok(total)} tok`\n    parts.push(`<span class=\"exif-metric\">${tokText}</span>`)\n  }\n  return parts.join('<span class=\"spec-sep\">·</span>')\n}\n\nfunction buildInlineCostHtml(usd, prefs) {\n  const cp = getCostParts(usd, prefs)\n  if (!cp) return ''\n  if (cp.slashSecondary) {\n    return `<span class=\"c-inline-cost\"><span class=\"c-inline-cost-main\">${escapeHtml(cp.primary)}</span><span class=\"spec-sep\">/</span><span class=\"c-inline-cost-eq\">${escapeHtml(cp.slashSecondary)}</span></span>`\n  }\n  return `<span class=\"c-inline-cost\"><span class=\"c-inline-cost-main\">${escapeHtml(cp.primary)}</span></span>`\n}\n\nfunction aggregateTelemetry(items) {\n  const assistantItems = items.filter((m) => m.role === 'assistant')\n  let durationSec = 0\n  let hasDuration = false\n  let inputTokens = 0\n  let outputTokens = 0\n  let reasoningTokens = 0\n  let hasTokens = false\n  let usd = 0\n  let hasUsd = false\n\n  for (const m of assistantItems) {\n    const t = m.telemetry\n    if (!t) continue\n    const d = t.durationSec != null ? t.durationSec : t.durationMs != null ? t.durationMs / 1000 : null\n    if (d != null && d > 0) {\n      durationSec += d\n      hasDuration = true\n    }\n    if ((t.inputTokens || 0) > 0 || (t.outputTokens || 0) > 0 || (t.reasoningTokens || 0) > 0) {\n      inputTokens += t.inputTokens || 0\n      outputTokens += t.outputTokens || 0\n      reasoningTokens += t.reasoningTokens || 0\n      hasTokens = true\n    }\n    const cost = t.usd != null ? t.usd : t.estUsd\n    if (cost != null && Number.isFinite(cost)) {\n      usd += cost\n      hasUsd = true\n    }\n  }\n\n  const uniq = (arr) => [...new Set(arr.filter(Boolean))]\n  return {\n    assistantCount: assistantItems.length,\n    agents: uniq(assistantItems.map((m) => m.agent)),\n    models: uniq(assistantItems.map((m) => m.model)),\n    efforts: uniq(assistantItems.map((m) => m.effort)),\n    telemetry:\n      hasDuration || hasTokens || hasUsd\n        ? {\n            durationSec: hasDuration ? durationSec : null,\n            inputTokens: hasTokens ? inputTokens : 0,\n            outputTokens: hasTokens ? outputTokens : 0,\n            reasoningTokens: hasTokens ? reasoningTokens : 0,\n            usd: hasUsd ? usd : null,\n          }\n        : null,\n  }\n}\n\nfunction buildToolTraceHtml(m) {\n  if (Array.isArray(m.toolTrace) && m.toolTrace.length > 0) {\n    return `<div class=\"c-tool-trace\">${m.toolTrace\n      .map(\n        (t) =>\n          `<span class=\"c-trace-chip${t.pass ? ' is-pass' : ''}\"><span class=\"c-trace-kind\">${escapeHtml(t.kind || 'Tool')}</span><span>${escapeHtml(t.label || '')}</span></span>`,\n      )\n      .join('')}</div>`\n  }\n  if (m.toolSummary) {\n    return `<div class=\"c-tool-strip\"><span>${escapeHtml(m.toolSummary)}</span></div>`\n  }\n  return ''\n}\n\nfunction buildCardInnerHtml(payload) {\n  const ctx = payload.context || {}\n  const zh = isZhLocale(payload.locale)\n  const scenario = ctx.scenario || 'bot'\n  const prefs = Object.assign({}, DEFAULT_PREFS, payload.prefs || {})\n  const hostMode = (payload.hostTheme && payload.hostTheme.mode) || payload.hostMode || 'light'\n  const hostTokens = (payload.hostTheme && payload.hostTheme.tokens) || payload.hostTokens || null\n  const themeBundle = resolveCardThemeBundle(prefs.theme, hostMode, hostTokens)\n  const effectiveTheme = themeBundle.id\n  const tokens = themeBundle.tokens\n  const width = Number(prefs.width || 640)\n  const isBot = scenario === 'bot'\n  const isWf = scenario === 'workflow'\n  const titleBar = prefs.titleBar === 'auto' ? (isBot ? 'macos' : 'context') : prefs.titleBar || 'macos'\n  const titleText = escapeHtml(String(payload.title || ctx.title || 'Kettu Share').trim())\n  const botDisplay = escapeHtml(String(prefs.botName || ctx.botName || 'Kettu').trim())\n  const userDisplay = escapeHtml(String(prefs.userName || 'You').trim())\n  const userInitial = escapeHtml((String(prefs.userName || 'U').trim()[0] || 'U').toUpperCase())\n  const botAvatarUrl = resolveBotAvatarDataUrl(ctx, prefs)\n  const dateStamp = payload.dateStamp || formatDateStamp(payload.timestamp)\n  const items = Array.isArray(payload.messages) ? payload.messages : []\n\n  // 1. Chrome\n  let chromeHtml = ''\n  if (titleBar === 'context') {\n    if (scenario === 'project') {\n      const prBadge = ctx.prLabel ? `<span class=\"ctx-pill is-pr\">${escapeHtml(ctx.prLabel)}</span>` : ''\n      const stat = ctx.changedFiles != null ? `${ctx.changedFiles} files` : ''\n      chromeHtml = `<div class=\"chrome-context\"><div class=\"chrome-ctx-top\"><div class=\"chrome-ctx-tags\">${ctx.projectName ? `<span class=\"ctx-pill is-repo\">${escapeHtml(ctx.projectName)}</span>` : ''}${ctx.branch ? `<span class=\"ctx-pill\">⎇ ${escapeHtml(ctx.branch)}</span>` : ''}${prBadge}</div>${stat ? `<span class=\"chrome-ctx-stat\">${escapeHtml(stat)}</span>` : ''}</div><div class=\"chrome-ctx-title\">${titleText}</div></div>`\n    } else if (scenario === 'workflow') {\n      const doneCount = Array.isArray(ctx.steps) ? ctx.steps.filter((s) => s.state === 'done').length : 0\n      const totalCount = Array.isArray(ctx.steps) ? ctx.steps.length : 0\n      const wfIcon =\n        '<svg width=\"11\" height=\"11\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0\"><circle cx=\"3.5\" cy=\"8\" r=\"2\"/><circle cx=\"12.5\" cy=\"4\" r=\"2\"/><circle cx=\"12.5\" cy=\"12\" r=\"2\"/><path d=\"M5.5 7.2L10.6 4.8M5.5 8.8L10.6 11.2\"/></svg>'\n      chromeHtml = `<div class=\"chrome-context\"><div class=\"chrome-ctx-top\"><div class=\"chrome-ctx-tags\"><span class=\"ctx-pill is-repo\">${wfIcon}${escapeHtml(ctx.workflowName || 'Workflow')}</span>${ctx.projectName ? `<span class=\"ctx-pill\">${escapeHtml(ctx.projectName)}</span>` : ''}${ctx.branch ? `<span class=\"ctx-pill\">⎇ ${escapeHtml(ctx.branch)}</span>` : ''}</div>${totalCount ? `<span class=\"ctx-pill is-pr\">${doneCount}/${totalCount} ${zh ? '阶段' : 'steps'}</span>` : ''}</div><div class=\"chrome-ctx-title\">${titleText}</div></div>`\n    } else {\n      const turnText = zh ? `${ctx.turnCount} 轮会话` : `${ctx.turnCount} ${ctx.turnCount === 1 ? 'turn' : 'turns'}`\n      chromeHtml = `<div class=\"chrome-context\"><div class=\"chrome-ctx-top\"><div class=\"chrome-ctx-tags\"><span class=\"ctx-pill is-repo\">@${botDisplay} · Kettu</span>${ctx.turnCount ? `<span class=\"ctx-pill\">${turnText}</span>` : ''}</div><span class=\"chrome-ctx-stat\">${escapeHtml(dateStamp.split(' · ')[0])}</span></div><div class=\"chrome-ctx-title\">${titleText}</div></div>`\n    }\n  } else if (titleBar === 'macos') {\n    const rightPill = scenario === 'project' ? escapeHtml(ctx.projectName || 'Project') : scenario === 'workflow' ? 'Workflow' : 'Kettu'\n    chromeHtml = `<div class=\"chrome-macos\"><div class=\"traffic-lights\"><span class=\"tl-r\"></span><span class=\"tl-y\"></span><span class=\"tl-g\"></span></div><div class=\"chrome-macos-title\">${titleText}</div><div class=\"chrome-macos-right\">${prefs.showMeta !== false ? `<span class=\"chrome-model-pill\">${rightPill}</span>` : ''}</div></div>`\n  } else if (titleBar === 'qq') {\n    const topName = isBot ? botDisplay : scenario === 'project' ? escapeHtml(ctx.projectName || 'Project') : escapeHtml(ctx.workflowName || 'Workflow')\n    const topBadge = isBot ? 'BOT' : scenario === 'project' ? 'REPO' : 'FLOW'\n    const qqAvatar =\n      prefs.showAvatars && isBot\n        ? botAvatarUrl\n          ? `<img class=\"chrome-qq-avatar\" src=\"${escapeHtml(botAvatarUrl)}\" alt=\"${botDisplay}\" />`\n          : `<span class=\"chrome-qq-avatar-svg\">${buildFoxAvatarSvg(30, tokens.accent, '#ffffff', 'qqa')}</span>`\n        : ''\n    chromeHtml = `<div class=\"chrome-qq\"><div class=\"chrome-qq-left\"><span class=\"chrome-qq-back\">‹</span>${qqAvatar}<div class=\"chrome-qq-info\"><div class=\"chrome-qq-name-row\"><span class=\"chrome-qq-name\">${topName}</span><span class=\"chrome-qq-badge\">${topBadge}</span></div><div class=\"chrome-qq-status\"><span class=\"online-dot\"></span><span>${titleText}</span></div></div></div><span class=\"chrome-qq-back\">···</span></div>`\n  } else if (titleBar === 'editorial') {\n    chromeHtml = `<div class=\"chrome-editorial\"><div class=\"chrome-ed-title\">${titleText}</div><div class=\"chrome-ed-date\">${escapeHtml(dateStamp.split(' · ')[0])}</div></div>`\n  }\n\n  // 2. Workflow Ribbon\n  let ribbonHtml = ''\n  if (isWf && prefs.showWorkflowRibbon !== false && Array.isArray(ctx.steps) && ctx.steps.length > 0) {\n    const includedStepIds = new Set(items.map((m) => m.stepId).filter(Boolean))\n    ribbonHtml = `<div class=\"wf-ribbon-inner\">${ctx.steps\n      .map((st, idx) => {\n        const on = includedStepIds.has(st.id)\n        const arrow = idx > 0 ? '<span class=\"wf-r-arrow\">→</span>' : ''\n        const mark = st.state === 'done' ? '✓' : st.state === 'error' ? '!' : String(st.num || idx + 1)\n        return `${arrow}<span class=\"wf-r-node${on ? ' is-included' : ''}\"><span class=\"wf-r-num\">${mark}</span><span class=\"wf-r-name\">${escapeHtml(st.name)}</span>${st.shortAgent ? `<span class=\"wf-r-agent\">${escapeHtml(st.shortAgent)}</span>` : ''}</span>`\n      })\n      .join('')}</div>`\n  }\n\n  // 3. Telemetry & Messages\n  const agg = aggregateTelemetry(items)\n  const showPerMsg = prefs.showMeta !== false && (prefs.metaPlacement === 'per-msg' || prefs.metaPlacement === 'both')\n  const showBottomExif =\n    prefs.showMeta !== false && (prefs.metaPlacement === 'exif' || (prefs.metaPlacement === 'both' && agg.assistantCount >= 2))\n\n  const renderAssistantAvatar = (m, isQQ) => {\n    if (!prefs.showAvatars) return ''\n    if (isBot) {\n      if (botAvatarUrl) {\n        return `<img class=\"${isQQ ? 'c-qq-avatar' : 'c-avatar'}\" src=\"${escapeHtml(botAvatarUrl)}\" alt=\"${botDisplay}\" />`\n      }\n      return `<span class=\"${isQQ ? 'c-qq-avatar-svg' : 'c-avatar-svg'}\">${buildFoxAvatarSvg(isQQ ? 34 : 24, tokens.accent, '#ffffff', `${isQQ ? 'q' : 'k'}-${m.id}`)}</span>`\n    }\n    const ag = getAgentBadgeMeta(m.agent)\n    return `<span class=\"c-agent-monogram ${ag.cls}${isQQ ? ' c-qq-agent-monogram' : ''}\">${ag.abbr}</span>`\n  }\n\n  const renderUserAvatar = (isQQ) => {\n    if (!prefs.showAvatars) return ''\n    if (prefs.userAvatarDataUrl) {\n      return `<img class=\"${isQQ ? 'c-qq-avatar' : 'c-avatar'}\" src=\"${escapeHtml(prefs.userAvatarDataUrl)}\" alt=\"${userDisplay}\" />`\n    }\n    return `<span class=\"${isQQ ? 'c-qq-user-monogram' : 'c-user-monogram'}\">${userInitial}</span>`\n  }\n\n  const renderAssistantName = (m) => (isBot ? botDisplay : escapeHtml(getAgentBadgeMeta(m.agent).label))\n\n  const renderStepBannerIfNeeded = (m, idx) => {\n    if (!isWf || !m.stepId || !Array.isArray(ctx.steps)) return ''\n    const prevStepId = idx > 0 ? items[idx - 1].stepId : null\n    if (prevStepId === m.stepId) return ''\n    const st = ctx.steps.find((s) => s.id === m.stepId)\n    if (!st) return ''\n    const dur = st.durationSec ? ` · ${formatDuration(st.durationSec)}` : ''\n    return `<div class=\"c-step-banner\"><span class=\"c-step-banner-left\"><span class=\"c-step-code\">STEP 0${st.num || 1}</span><span class=\"c-step-title\">${escapeHtml(st.name)}</span></span><span class=\"c-step-meta\">${st.state === 'done' ? (zh ? '✓ 已完成' : '✓ Done') : escapeHtml(st.state || '')}${dur}</span></div>`\n  }\n\n  const buildPerMsgFooter = (m) => {\n    if (!showPerMsg || m.role === 'user') return ''\n    const perf = buildPerfMetricsHtml(m.telemetry, prefs)\n    const costVal = m.telemetry ? (m.telemetry.usd != null ? m.telemetry.usd : m.telemetry.estUsd) : null\n    const costHtml = buildInlineCostHtml(costVal, prefs)\n    if (!perf && !costHtml) return ''\n    return `<div class=\"c-inline-telemetry\">${perf ? `<span class=\"c-inline-left\">${perf}</span>` : ''}${costHtml}</div>`\n  }\n\n  const buildRowSpec = (m) => buildSpecHtml(!isBot && prefs.showIdentity ? null : m.agent, m.model, m.effort, prefs)\n\n  const mdRenderOpts = {\n    staticCardTables: payload.staticExport === true && prefs.tableOverflow !== 'fit',\n    staticWrapCode: payload.staticExport === true && prefs.codeOverflow !== 'scale',\n    cardWidth: width,\n    locale: payload.locale,\n  }\n\n  let messagesHtml = ''\n  if (items.length === 0) {\n    messagesHtml = `<div class=\"card-empty\">${zh ? '暂无选中的会话内容' : 'No messages selected'}</div>`\n  } else if (prefs.layout === 'qq') {\n    messagesHtml = items\n      .map((m, i) => {\n        const isUser = m.role === 'user'\n        const bodyHtml = m.html || renderMarkdownToHtml(m.markdown, mdRenderOpts)\n        const toolHtml = !isUser && prefs.showTools ? buildToolTraceHtml(m) : ''\n        const perSpec = !isUser && showPerMsg ? buildRowSpec(m) : ''\n        const stepBanner = renderStepBannerIfNeeded(m, i)\n        const avatarHtml = prefs.showIdentity ? (isUser ? renderUserAvatar(true) : renderAssistantAvatar(m, true)) : ''\n        const headHtml = prefs.showIdentity\n          ? `<div class=\"c-qq-head-row\"><span class=\"c-qq-name\">${isUser ? userDisplay : renderAssistantName(m)}</span>${perSpec ? `<span class=\"c-qq-spec\">${perSpec}</span>` : ''}</div>`\n          : perSpec\n            ? `<div class=\"c-qq-head-row\"><span class=\"c-qq-spec\">${perSpec}</span></div>`\n            : ''\n        return `${stepBanner}<div class=\"c-msg-qq ${isUser ? 'is-user' : 'is-bot'}\">${avatarHtml}<div class=\"c-qq-col\">${headHtml}<div class=\"c-qq-bubble\">${toolHtml}<div class=\"c-prose\">${bodyHtml}</div></div>${buildPerMsgFooter(m)}</div></div>`\n      })\n      .join('')\n  } else {\n    messagesHtml = items\n      .map((m, i) => {\n        const isUser = m.role === 'user'\n        const bodyHtml = m.html || renderMarkdownToHtml(m.markdown, mdRenderOpts)\n        const perSpec = !isUser && showPerMsg ? buildRowSpec(m) : ''\n        const stepBanner = renderStepBannerIfNeeded(m, i)\n        const identityRow = prefs.showIdentity\n          ? `<div class=\"c-sender-row\"><span class=\"c-sender-left\">${isUser ? renderUserAvatar(false) : renderAssistantAvatar(m, false)}<span class=\"c-sender-name\">${isUser ? userDisplay : renderAssistantName(m)}</span></span>${perSpec ? `<span class=\"c-sender-spec\">${perSpec}</span>` : ''}</div>`\n          : perSpec\n            ? `<div class=\"c-standalone-spec\">${perSpec}</div>`\n            : ''\n        const toolHtml = !isUser && prefs.showTools ? buildToolTraceHtml(m) : ''\n        const body = isUser\n          ? `<div class=\"c-kettu-user-box\"><div class=\"c-prose\">${bodyHtml}</div></div>`\n          : `${toolHtml}<div class=\"c-prose\">${bodyHtml}</div>`\n        const sep = !stepBanner && i > 0 && !isUser && items[i - 1].role === 'assistant' ? '<div class=\"c-turn-divider\"></div>' : ''\n        return `${sep}${stepBanner}<div class=\"c-msg-kettu\">${identityRow}${body}${buildPerMsgFooter(m)}</div>`\n      })\n      .join('')\n  }\n\n  // 4. Bottom EXIF\n  let exifHtml = ''\n  const aggSpecHtml = buildSpecHtml(\n    agg.agents.map((a) => getAgentBadgeMeta(a).label).join(' / '),\n    agg.models.join(' / '),\n    agg.efforts.join(' · '),\n    prefs,\n  )\n  const aggPerfHtml = buildPerfMetricsHtml(agg.telemetry, prefs)\n  const aggCost = agg.telemetry && agg.telemetry.usd != null ? getCostParts(agg.telemetry.usd, prefs) : null\n  if (showBottomExif && items.length > 0 && (aggSpecHtml || aggPerfHtml || aggCost)) {\n    const unitLabel = isWf ? (zh ? '阶段合计' : 'steps total') : (zh ? '轮合计' : 'turns total')\n    const summaryBadge = agg.assistantCount >= 2 ? `<span class=\"exif-summary-badge\">${agg.assistantCount} ${unitLabel}</span>` : ''\n    const costColHtml = aggCost\n      ? `<div class=\"exif-cost-col\"><div class=\"exif-cost-primary\">${escapeHtml(aggCost.primary)}</div>${aggCost.secondary ? `<div class=\"exif-cost-sub\">${escapeHtml(aggCost.secondary)}</div>` : ''}</div>`\n      : ''\n    exifHtml = `<div class=\"exif-strip${aggCost ? '' : ' is-no-cost'}\"><div class=\"exif-main\">${summaryBadge || aggSpecHtml ? `<div class=\"exif-spec-row\">${summaryBadge}${aggSpecHtml}</div>` : ''}${aggPerfHtml ? `<div class=\"exif-perf-row\">${aggPerfHtml}</div>` : ''}</div>${costColHtml}</div>`\n  }\n\n  // 5. Imprint\n  const imprint = buildImprintBundle({\n    showImprint: prefs.showImprint !== false,\n    effectiveTheme,\n    themeBundle,\n    hostMode,\n    hostTokens,\n    stampStyle: prefs.stampStyle,\n    stampDepth: prefs.stampDepth,\n    waxColor: prefs.waxColor,\n    imprintTitle: prefs.imprintTitle,\n    imprintSub: prefs.imprintSub,\n    showStampDate: prefs.showStampDate !== false,\n    dateStamp,\n    width,\n    uid: payload.uid || 'card',\n  })\n\n  return {\n    effectiveTheme,\n    themeBundle,\n    isDark: Boolean(tokens.isDark),\n    chromeHtml,\n    ribbonHtml,\n    messagesHtml,\n    exifHtml,\n    imprint,\n    width,\n  }\n}\n\nfunction buildMarkdownExport(payload) {\n  const ctx = payload.context || {}\n  const prefs = Object.assign({}, DEFAULT_PREFS, payload.prefs || {})\n  const items = Array.isArray(payload.messages) ? payload.messages : []\n  const title = String(payload.title || ctx.title || 'Kettu Share').trim()\n  const header = `# ${title}\\n\\n`\n  const body = items\n    .map((m) => {\n      if (prefs.mdStyle === 'quote') {\n        const who =\n          m.role === 'user'\n            ? `**${prefs.userName || 'You'}**`\n            : ctx.scenario === 'bot'\n              ? `**${prefs.botName || ctx.botName || 'Kettu'}**`\n              : `**${getAgentBadgeMeta(m.agent).label}**${m.stepName ? ` · Step ${m.stepNum} ${m.stepName}` : ''}`\n        return `### ${who}\\n\\n${m.markdown}`\n      }\n      return m.markdown\n    })\n    .join('\\n\\n---\\n\\n')\n  const footer =\n    prefs.showImprint !== false\n      ? `\\n\\n---\\n*${prefs.imprintTitle || 'SHARED VIA KETTU'}${prefs.imprintSub ? ` — ${prefs.imprintSub}` : ''}*`\n      : ''\n  return header + body + footer\n}"

// ============================================================================
// Kettu Share — Mobile Interactive Share Studio HTML Artifact Builder
// Generates a 100% offline, zero-CDN, touch-first Share Studio for iOS WKWebView
// & desktop browsers, reusing the exact same card-core.js rendering engine.
// ============================================================================

function serializeForInlineScript(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

function buildMobileStudioChromeCss() {
  return `
:root {
  --ms-bar-bg: rgba(250, 249, 252, 0.90);
  --ms-surface: #ffffff;
  --ms-subtle: #f1eef7;
  --ms-border: rgba(38, 32, 54, 0.11);
  --ms-text: #1c1926;
  --ms-text-sec: #57506a;
  --ms-accent: #6b5594;
  --ms-accent-soft: rgba(107, 85, 148, 0.13);
  --ms-shadow: 0 -8px 28px rgba(24, 18, 42, 0.12);
}
body[data-page-dark="1"] {
  --ms-bar-bg: rgba(22, 21, 29, 0.92);
  --ms-surface: #1b1a23;
  --ms-subtle: #252332;
  --ms-border: rgba(232, 227, 245, 0.13);
  --ms-text: #f0eef6;
  --ms-text-sec: #a6a0b8;
  --ms-accent: #b5a4d6;
  --ms-accent-soft: rgba(181, 164, 214, 0.18);
  --ms-shadow: 0 -10px 32px rgba(0, 0, 0, 0.55);
}
html, body {
  margin: 0;
  padding: 0;
  min-height: 100dvh;
  overflow-x: hidden;
  -webkit-tap-highlight-color: transparent;
  background: var(--page-bg, #ebe7f4);
  color: var(--ms-text);
  font-family: ${FONT_STACK_UI};
}
.ms-app {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  padding-bottom: calc(74px + env(safe-area-inset-bottom, 0px));
}
.ms-topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: calc(46px + env(safe-area-inset-top, 0px));
  padding: calc(6px + env(safe-area-inset-top, 0px)) 12px 6px;
  background: var(--ms-bar-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--ms-border);
}
.ms-top-left, .ms-top-right {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.ms-pill-btn {
  height: 30px;
  padding: 0 10px;
  border-radius: 99px;
  border: 1px solid var(--ms-border);
  background: var(--ms-surface);
  color: var(--ms-text);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  white-space: nowrap;
}
.ms-pill-btn.is-accent {
  border-color: transparent;
  background: var(--ms-accent-soft);
  color: var(--ms-accent);
}
.ms-pill-btn:disabled {
  opacity: 0.42;
  cursor: default;
}
.ms-scenario-tag {
  font-size: 10.5px;
  font-weight: 650;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--ms-subtle);
  color: var(--ms-text-sec);
  white-space: nowrap;
}
.ms-stage {
  flex: 1;
  width: 100%;
  padding: 14px 10px 24px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow-x: hidden;
}
.ms-scaler-wrap {
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  overflow: visible;
}
.ms-scaler-inner {
  transform-origin: top center;
  will-change: transform;
}
.ms-stage .export-backdrop {
  max-width: none;
}
.ms-stage .share-card {
  max-width: none;
}
.c-msg-kettu, .c-msg-qq {
  position: relative;
}
.ms-msg-remove {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 4;
  width: 22px;
  height: 22px;
  border-radius: 99px;
  border: 1px solid var(--c-border);
  background: var(--c-bg);
  color: var(--c-text-muted);
  font-size: 13px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0.72;
  padding: 0;
}
.ms-msg-remove:active {
  opacity: 1;
  transform: scale(0.94);
}
.ms-dock {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px calc(8px + env(safe-area-inset-bottom, 0px));
  background: var(--ms-bar-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-top: 1px solid var(--ms-border);
  box-shadow: var(--ms-shadow);
}
.ms-dock-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 1;
  min-width: 0;
}
.ms-dock-btn {
  flex: 1;
  min-width: 0;
  height: 46px;
  padding: 4px 2px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--ms-text-sec);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  cursor: pointer;
  white-space: nowrap;
}
.ms-dock-btn.is-active {
  background: var(--ms-accent-soft);
  color: var(--ms-accent);
}
.ms-dock-btn svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}
.ms-export-btn {
  height: 44px;
  padding: 0 16px;
  border: 0;
  border-radius: 14px;
  background: var(--ms-accent);
  color: #ffffff;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 650;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  box-shadow: 0 4px 14px rgba(107, 85, 148, 0.28);
}
body[data-page-dark="1"] .ms-export-btn {
  color: #161420;
}
.ms-export-btn:disabled {
  opacity: 0.6;
}
.ms-sheet-mask {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(14, 12, 22, 0.42);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease;
}
.ms-sheet-mask.is-open {
  opacity: 1;
  pointer-events: auto;
}
.ms-sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 65;
  max-height: 70dvh;
  display: flex;
  flex-direction: column;
  border-radius: 20px 20px 0 0;
  background: var(--ms-surface);
  color: var(--ms-text);
  border-top: 1px solid var(--ms-border);
  box-shadow: 0 -14px 44px rgba(0, 0, 0, 0.24);
  transform: translateY(104%);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.ms-sheet.is-open {
  transform: translateY(0);
}
.ms-sheet-handle {
  width: 36px;
  height: 4px;
  border-radius: 99px;
  background: var(--ms-border);
  margin: 8px auto 2px;
  flex-shrink: 0;
}
.ms-sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 16px 10px;
  border-bottom: 1px solid var(--ms-border);
  flex-shrink: 0;
}
.ms-sheet-title {
  font-size: 14.5px;
  font-weight: 700;
}
.ms-sheet-close {
  width: 28px;
  height: 28px;
  border-radius: 99px;
  border: 0;
  background: var(--ms-subtle);
  color: var(--ms-text-sec);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}
.ms-sheet-body {
  padding: 12px 16px 18px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.ms-sec-label {
  font-size: 11.5px;
  font-weight: 650;
  color: var(--ms-text-sec);
  margin-bottom: 6px;
}
.ms-search {
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid var(--ms-border);
  background: var(--ms-subtle);
  color: var(--ms-text);
  font-family: inherit;
  font-size: 13px;
  outline: none;
}
.ms-chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ms-chip {
  height: 30px;
  padding: 0 11px;
  border-radius: 99px;
  border: 1px solid var(--ms-border);
  background: var(--ms-subtle);
  color: var(--ms-text);
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}
.ms-chip.is-active {
  background: var(--ms-accent);
  color: #ffffff;
  border-color: transparent;
}
body[data-page-dark="1"] .ms-chip.is-active {
  color: #161420;
}
.ms-msg-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ms-msg-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 11px;
  border-radius: 12px;
  border: 1px solid var(--ms-border);
  background: var(--ms-surface);
  cursor: pointer;
  text-align: left;
  width: 100%;
  color: inherit;
  font-family: inherit;
}
.ms-msg-item.is-selected {
  border-color: var(--ms-accent);
  background: var(--ms-accent-soft);
}
.ms-msg-check {
  width: 18px;
  height: 18px;
  border-radius: 99px;
  border: 1.5px solid var(--ms-border);
  flex-shrink: 0;
  margin-top: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
}
.ms-msg-item.is-selected .ms-msg-check {
  background: var(--ms-accent);
  border-color: transparent;
  color: #ffffff;
}
body[data-page-dark="1"] .ms-msg-item.is-selected .ms-msg-check {
  color: #161420;
}
.ms-msg-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 650;
  color: var(--ms-text-sec);
  margin-bottom: 3px;
}
.ms-msg-text {
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ms-text);
  word-break: break-word;
}
.ms-theme-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.ms-theme-card {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border-radius: 12px;
  border: 1px solid var(--ms-border);
  background: var(--ms-subtle);
  color: var(--ms-text);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
}
.ms-theme-card.is-active {
  border-color: var(--ms-accent);
  box-shadow: 0 0 0 1.5px var(--ms-accent);
  background: var(--ms-surface);
}
.ms-swatch {
  width: 24px;
  height: 24px;
  border-radius: 99px;
  border: 1px solid rgba(128, 120, 150, 0.25);
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}
.ms-swatch-dot {
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 10px;
  height: 10px;
  border-radius: 99px;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
}
.ms-wax-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.ms-wax-dot {
  width: 30px;
  height: 30px;
  border-radius: 99px;
  border: 2px solid transparent;
  cursor: pointer;
  padding: 0;
  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.25), 0 2px 6px rgba(0, 0, 0, 0.16);
}
.ms-wax-dot.is-active {
  border-color: var(--ms-text);
  transform: scale(1.08);
}
.ms-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 12px;
  border-radius: 12px;
  background: var(--ms-subtle);
  font-size: 13px;
  font-weight: 550;
}
.ms-switch {
  position: relative;
  width: 44px;
  height: 26px;
  border-radius: 99px;
  border: 0;
  background: rgba(128, 120, 150, 0.35);
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.16s ease;
}
.ms-switch::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 99px;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
  transition: transform 0.16s ease;
}
.ms-switch.is-on {
  background: var(--ms-accent);
}
.ms-switch.is-on::after {
  transform: translateX(18px);
}
.ms-full-btn {
  width: 100%;
  height: 40px;
  border-radius: 12px;
  border: 1px solid var(--ms-border);
  background: var(--ms-surface);
  color: var(--ms-text);
  font-family: inherit;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
}
.ms-toast {
  position: fixed;
  left: 50%;
  bottom: calc(82px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%) translateY(12px);
  z-index: 90;
  padding: 8px 14px;
  border-radius: 99px;
  background: var(--ms-surface);
  color: var(--ms-text);
  border: 1px solid var(--ms-border);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.18);
  font-size: 12.5px;
  font-weight: 600;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease, transform 0.18s ease;
  white-space: nowrap;
  max-width: calc(100vw - 32px);
  overflow: hidden;
  text-overflow: ellipsis;
}
.ms-toast.is-show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
.ms-modal {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(12, 10, 20, 0.62);
}
.ms-modal.is-open {
  display: flex;
}
.ms-modal-card {
  width: min(460px, 100%);
  max-height: 88dvh;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  overflow: hidden;
  background: var(--ms-surface);
  color: var(--ms-text);
  border: 1px solid var(--ms-border);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.36);
}
.ms-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 15px;
  border-bottom: 1px solid var(--ms-border);
  font-size: 14px;
  font-weight: 700;
}
.ms-modal-tip {
  padding: 9px 15px;
  font-size: 12px;
  line-height: 1.45;
  background: var(--ms-accent-soft);
  color: var(--ms-text);
}
.ms-modal-body {
  padding: 12px 14px;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  text-align: center;
  background: var(--ms-subtle);
  flex: 1;
}
.ms-modal-body img {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  -webkit-touch-callout: default;
  user-select: auto;
}
.ms-modal-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 11px 14px;
  border-top: 1px solid var(--ms-border);
}
.ms-md-textarea {
  width: 100%;
  min-height: 220px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid var(--ms-border);
  background: var(--ms-surface);
  color: var(--ms-text);
  font-family: ${FONT_STACK_MONO};
  font-size: 12px;
  line-height: 1.5;
  resize: vertical;
}
`
}

function buildMobileStudioClientScript(safeJson) {
  return `
(function () {
  var STUDIO = ${safeJson};
  var zh = isZhLocale(STUDIO.locale);
  function L(z, e) { return zh ? z : e; }

  var allMessages = Array.isArray(STUDIO.messages) ? STUDIO.messages : [];
  var selectedSet = new Set(Array.isArray(STUDIO.defaultSelectedIds) ? STUDIO.defaultSelectedIds : []);
  if (selectedSet.size === 0 && allMessages.length > 0) {
    selectedSet.add(allMessages[allMessages.length - 1].id);
  }

  var state = Object.assign({}, DEFAULT_PREFS, STUDIO.prefs || {});
  if (state.theme === 'follow' && !(STUDIO.hostTheme && STUDIO.hostTheme.tokens)) {
    state.theme = STUDIO.hostMode === 'dark' ? 'wisteria-dark' : 'wisteria-light';
  }
  state.width = Number(state.width) === 640 ? 640 : 440;
  state.tableOverflow = 'auto-card';
  state.codeOverflow = 'wrap';

  var activeSheet = null;
  var searchQuery = '';
  var lastCardResult = null;
  var lastPngBlob = null;
  var lastPngUrl = '';
  var toastTimer = null;

  var countBtn = document.getElementById('msCountBtn');
  var addPrevBtn = document.getElementById('msAddPrevBtn');
  var quickModeBtn = document.getElementById('msQuickModeBtn');
  var stageEl = document.getElementById('msStage');
  var scalerWrap = document.getElementById('msScalerWrap');
  var scalerInner = document.getElementById('msScalerInner');
  var backdropEl = document.getElementById('exportBackdrop');
  var cardEl = document.getElementById('shareCard');
  var chromeEl = document.getElementById('cardChrome');
  var ribbonEl = document.getElementById('cardWorkflowRibbon');
  var messagesEl = document.getElementById('cardMessages');
  var exifEl = document.getElementById('cardExifBar');
  var imprintEl = document.getElementById('cardImprint');
  var exportBtn = document.getElementById('msExportBtn');
  var sheetMask = document.getElementById('msSheetMask');
  var sheetEl = document.getElementById('msSheet');
  var sheetTitle = document.getElementById('msSheetTitle');
  var sheetBody = document.getElementById('msSheetBody');
  var sheetCloseBtn = document.getElementById('msSheetCloseBtn');
  var toastEl = document.getElementById('msToast');

  var pngModal = document.getElementById('msPngModal');
  var pngImg = document.getElementById('msPngImg');
  var pngMeta = document.getElementById('msPngMeta');
  var pngShareBtn = document.getElementById('msPngShareBtn');
  var pngDlLink = document.getElementById('msPngDlLink');
  var pngCloseBtn = document.getElementById('msPngCloseBtn');

  var mdModal = document.getElementById('msMdModal');
  var mdTextarea = document.getElementById('msMdTextarea');
  var mdCopyBtn = document.getElementById('msMdCopyBtn');
  var mdCloseBtn = document.getElementById('msMdCloseBtn');

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, 2200);
  }

  function getSelectedMessages() {
    return allMessages.filter(function (m) { return selectedSet.has(m.id); });
  }

  function getTurnOrder() {
    var order = [];
    for (var i = 0; i < allMessages.length; i++) {
      var tn = allMessages[i].turn;
      if (order.length === 0 || order[order.length - 1] !== tn) order.push(tn);
    }
    return order;
  }

  function findPreviousTurnNumber() {
    var order = getTurnOrder();
    if (order.length <= 1) return null;
    var earliestIdx = -1;
    for (var i = 0; i < allMessages.length; i++) {
      if (selectedSet.has(allMessages[i].id)) {
        earliestIdx = order.indexOf(allMessages[i].turn);
        break;
      }
    }
    if (earliestIdx <= 0) return null;
    return order[earliestIdx - 1];
  }

  function applyQuickPreset(preset) {
    selectedSet.clear();
    if (allMessages.length === 0) return;
    if (preset === 'latest-reply') {
      for (var i = allMessages.length - 1; i >= 0; i--) {
        if (allMessages[i].role === 'assistant') {
          selectedSet.add(allMessages[i].id);
          break;
        }
      }
      if (selectedSet.size === 0) selectedSet.add(allMessages[allMessages.length - 1].id);
    } else if (preset === 'latest-pair') {
      var lastTurn = allMessages[allMessages.length - 1].turn;
      allMessages.forEach(function (m) { if (m.turn === lastTurn) selectedSet.add(m.id); });
    } else if (preset === 'recent3') {
      var order = getTurnOrder();
      var kept = new Set(order.slice(-3));
      allMessages.forEach(function (m) { if (kept.has(m.turn)) selectedSet.add(m.id); });
    } else if (preset === 'wf-outputs') {
      var outs = allMessages.filter(function (m) { return m.isStepOutput; });
      if (outs.length > 0) outs.forEach(function (m) { selectedSet.add(m.id); });
      else allMessages.forEach(function (m) { selectedSet.add(m.id); });
    } else if (preset === 'all') {
      allMessages.forEach(function (m) { selectedSet.add(m.id); });
    }
    renderAll();
  }

  function updateQuickModeButton() {
    var chosen = getSelectedMessages();
    var isWf = STUDIO.context && STUDIO.context.scenario === 'workflow';
    if (isWf) {
      var allSelected = chosen.length === allMessages.length && allMessages.length > 0;
      quickModeBtn.textContent = allSelected ? L('战报', 'Report') : L('全部', 'All');
      quickModeBtn.dataset.nextMode = allSelected ? 'wf-outputs' : 'all';
      return;
    }
    var hasUser = chosen.some(function (m) { return m.role === 'user'; });
    quickModeBtn.textContent = hasUser ? L('仅回复', 'Replies') : L('含提问', 'With Q');
    quickModeBtn.dataset.nextMode = hasUser ? 'reply-only' : 'with-user';
  }

  function fitCardToViewport() {
    scalerInner.style.transform = 'none';
    scalerWrap.style.height = 'auto';
    var availW = Math.max(240, stageEl.clientWidth - 20);
    var naturalW = backdropEl.offsetWidth || state.width;
    var naturalH = backdropEl.offsetHeight || cardEl.offsetHeight || 300;
    var ratio = naturalW > availW ? availW / naturalW : 1;
    if (ratio < 0.999) {
      scalerInner.style.transform = 'scale(' + ratio.toFixed(4) + ')';
      scalerWrap.style.height = Math.ceil(naturalH * ratio) + 'px';
    } else {
      scalerInner.style.transform = 'none';
      scalerWrap.style.height = naturalH + 'px';
    }
  }

  function renderCard() {
    var chosen = getSelectedMessages();
    var payload = {
      locale: STUDIO.locale,
      title: STUDIO.title,
      context: STUDIO.context,
      messages: chosen,
      prefs: state,
      hostMode: STUDIO.hostMode,
      hostTheme: STUDIO.hostTheme || null,
      staticExport: true,
      dateStamp: STUDIO.dateStamp,
      uid: 'ms-' + Date.now().toString(36),
    };
    var card = buildCardInnerHtml(payload);
    lastCardResult = card;

    var tokens = (card.themeBundle && card.themeBundle.tokens) || THEME_TOKENS[card.effectiveTheme] || THEME_TOKENS.light;
    document.body.dataset.pageDark = tokens.isDark ? '1' : '0';
    document.documentElement.style.setProperty('--page-bg', tokens.canvasMatte);
    document.documentElement.style.setProperty('--page-fg', tokens.text);

    backdropEl.dataset.backdrop = state.backdrop || 'matte';
    backdropEl.dataset.cardTheme = card.effectiveTheme;
    backdropEl.dataset.cardDark = tokens.isDark ? 'true' : 'false';

    var cssVars = buildThemeCssVarsRecord(tokens);
    Object.keys(cssVars).forEach(function (k) {
      backdropEl.style.setProperty(k, cssVars[k]);
    });

    cardEl.style.width = card.width + 'px';
    cardEl.dataset.width = String(card.width);
    cardEl.dataset.layout = state.layout || 'kettu';
    cardEl.dataset.font = state.font || 'sans';

    chromeEl.innerHTML = card.chromeHtml;
    ribbonEl.innerHTML = card.ribbonHtml;
    messagesEl.innerHTML = card.messagesHtml;
    exifEl.innerHTML = card.exifHtml;
    imprintEl.innerHTML = card.imprint.html;

    // Attach lightweight quick-remove buttons when multiple messages are selected
    if (chosen.length > 1) {
      var msgNodes = messagesEl.querySelectorAll('.c-msg-kettu, .c-msg-qq');
      msgNodes.forEach(function (node, idx) {
        var m = chosen[idx];
        if (!m) return;
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'ms-msg-remove';
        rm.setAttribute('data-kettu-no-export', '1');
        rm.setAttribute('aria-label', L('移除此条', 'Remove'));
        rm.textContent = '×';
        rm.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (selectedSet.size <= 1) return;
          selectedSet.delete(m.id);
          renderAll();
        });
        node.appendChild(rm);
      });
    }

    countBtn.textContent = L('已选 ' + chosen.length + ' 条', chosen.length + ' msgs');
    var prevTurn = findPreviousTurnNumber();
    addPrevBtn.disabled = prevTurn == null;
    updateQuickModeButton();
    requestAnimationFrame(fitCardToViewport);
  }

  function getPreviewSnippet(md) {
    var clean = String(md || '')
      .replace(/\`\`\`[\\s\\S]*?\`\`\`/g, L(' [代码] ', ' [code] '))
      .replace(/[#>*\`_\\[\\]]/g, '')
      .replace(/\\s+/g, ' ')
      .trim();
    return clean.length > 80 ? clean.slice(0, 80) + '…' : (clean || L('（空消息）', '(Empty)'));
  }

  function renderSheetContent() {
    if (!activeSheet) return;
    sheetBody.innerHTML = '';

    if (activeSheet === 'messages') {
      sheetTitle.textContent = L('选择消息（' + selectedSet.size + '/' + allMessages.length + '）', 'Select Messages (' + selectedSet.size + '/' + allMessages.length + ')');
      var searchInput = document.createElement('input');
      searchInput.className = 'ms-search';
      searchInput.type = 'search';
      searchInput.placeholder = L('搜索消息关键词…', 'Filter messages…');
      searchInput.value = searchQuery;
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value;
        renderMessagePickerList(listBox);
      });
      sheetBody.appendChild(searchInput);

      var isWf = STUDIO.context && STUDIO.context.scenario === 'workflow';
      var presets = [
        { id: 'latest-reply', label: L('仅最新回复', 'Latest Reply') },
        { id: 'latest-pair', label: L('最新问答', 'Latest Q&A') },
        { id: 'recent3', label: L('最近 3 轮', 'Last 3 Turns') },
        isWf ? { id: 'wf-outputs', label: L('工作流战报', 'Stage Report') } : { id: 'all', label: L('全选', 'All') },
      ];
      var chipRow = document.createElement('div');
      chipRow.className = 'ms-chip-row';
      presets.forEach(function (pr) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ms-chip';
        b.textContent = pr.label;
        b.addEventListener('click', function () {
          applyQuickPreset(pr.id);
        });
        chipRow.appendChild(b);
      });
      sheetBody.appendChild(chipRow);

      var listBox = document.createElement('div');
      listBox.className = 'ms-msg-list';
      renderMessagePickerList(listBox);
      sheetBody.appendChild(listBox);
      return;
    }

    if (activeSheet === 'theme') {
      sheetTitle.textContent = L('主题与版面', 'Theme & Layout');
      var tLabel = document.createElement('div');
      tLabel.className = 'ms-sec-label';
      tLabel.textContent = L('纸色主题', 'Paper Theme');
      sheetBody.appendChild(tLabel);

      var grid = document.createElement('div');
      grid.className = 'ms-theme-grid';
      var themeItems = THEMES.filter(function (th) { return th.id !== 'follow'; });
      if (STUDIO.hostTheme && STUDIO.hostTheme.tokens) {
        var hostBundle = buildHostCardTheme(STUDIO.hostMode, STUDIO.hostTheme.tokens);
        themeItems = [{ id: 'follow', name: '套用当前 Kettu', enName: 'Follow Kettu', dots: [hostBundle.tokens.bg, hostBundle.tokens.accent] }].concat(themeItems);
      }
      themeItems.forEach(function (th) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ms-theme-card' + (state.theme === th.id ? ' is-active' : '');
        btn.dataset.themeId = th.id;
        btn.innerHTML = '<span class="ms-swatch" style="background:' + th.dots[0] + '"><span class="ms-swatch-dot" style="background:' + th.dots[1] + '"></span></span><span>' + escapeHtml(zh ? th.name : th.enName) + '</span>';
        btn.addEventListener('click', function () {
          state.theme = th.id;
          renderAll();
        });
        grid.appendChild(btn);
      });
      sheetBody.appendChild(grid);

      appendChipGroup(sheetBody, L('画布底衬', 'Backdrop'), [
        { val: 'none', label: L('无底衬', 'None') },
        { val: 'matte', label: L('素纸', 'Matte') },
        { val: 'ambient', label: L('氛围渐变', 'Ambient') },
      ], state.backdrop, function (v) { state.backdrop = v; renderAll(); });

      appendChipGroup(sheetBody, L('导出宽度', 'Card Width'), [
        { val: 440, label: L('440px 手机', '440px Mobile') },
        { val: 640, label: L('640px 标准', '640px Standard') },
      ], state.width, function (v) { state.width = Number(v); renderAll(); });
      return;
    }

    if (activeSheet === 'imprint') {
      sheetTitle.textContent = L('印记与窗口', 'Imprint & Chrome');
      appendToggle(sheetBody, L('显示底部印记', 'Show Bottom Imprint'), state.showImprint !== false, function (v) {
        state.showImprint = v;
        renderAll();
      });

      appendChipGroup(sheetBody, L('印记工艺', 'Imprint Craft'), [
        { val: 'deboss', label: L('盲压钢印', 'Blind Deboss') },
        { val: 'engraved', label: L('精细蚀刻', 'Fine Engraved') },
        { val: 'seal', label: L('居中压印', 'Centered Crest') },
        { val: 'wax', label: L('信封火漆', 'Wax Seal') },
      ], state.stampStyle, function (v) { state.showImprint = true; state.stampStyle = v; renderAll(); });

      if (state.stampStyle === 'wax') {
        var wLabel = document.createElement('div');
        wLabel.className = 'ms-sec-label';
        wLabel.textContent = L('火漆色釉', 'Wax Pigment');
        sheetBody.appendChild(wLabel);
        var wRow = document.createElement('div');
        wRow.className = 'ms-wax-row';
        WAX_PIGMENTS.forEach(function (wp) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'ms-wax-dot' + (state.waxColor === wp.id ? ' is-active' : '');
          dot.style.background = wp.swatch;
          dot.title = zh ? wp.name : wp.enName;
          dot.setAttribute('aria-label', zh ? wp.name : wp.enName);
          dot.addEventListener('click', function () {
            state.waxColor = wp.id;
            renderAll();
          });
          wRow.appendChild(dot);
        });
        sheetBody.appendChild(wRow);
      }

      appendChipGroup(sheetBody, L('压痕力度', 'Deboss Depth'), [
        { val: 'subtle', label: L('轻柔', 'Subtle') },
        { val: 'crisp', label: L('清脆', 'Crisp') },
        { val: 'deep', label: L('深压', 'Deep') },
      ], state.stampDepth, function (v) { state.stampDepth = v; renderAll(); });

      appendChipGroup(sheetBody, L('顶栏样式', 'Window Header'), [
        { val: 'auto', label: L('自动', 'Auto') },
        { val: 'macos', label: 'macOS' },
        { val: 'qq', label: L('QQ 顶栏', 'Chat') },
        { val: 'editorial', label: L('杂志极简', 'Editorial') },
        { val: 'none', label: L('隐藏', 'None') },
      ], state.titleBar, function (v) { state.titleBar = v; renderAll(); });

      appendChipGroup(sheetBody, L('消息排版', 'Message Layout'), [
        { val: 'kettu', label: L('Kettu 流', 'Stream') },
        { val: 'qq', label: L('QQ 气泡', 'Bubbles') },
      ], state.layout, function (v) { state.layout = v; renderAll(); });
      return;
    }

    if (activeSheet === 'more') {
      sheetTitle.textContent = L('更多选项', 'More Options');
      appendToggle(sheetBody, L('显示发送者头像与名称', 'Show Sender Avatar & Name'), state.showIdentity !== false, function (v) {
        state.showIdentity = v;
        renderAll();
      });
      appendToggle(sheetBody, L('显示模型与费用 EXIF', 'Show Model & Cost EXIF'), state.showMeta !== false, function (v) {
        state.showMeta = v;
        renderAll();
      });
      appendToggle(sheetBody, L('附带工具调用摘要', 'Include Tool Trace'), state.showTools === true, function (v) {
        state.showTools = v;
        renderAll();
      });
      appendToggle(sheetBody, L('显示印记日期戳', 'Show Stamp Date'), state.showStampDate !== false, function (v) {
        state.showStampDate = v;
        renderAll();
      });

      appendChipGroup(sheetBody, L('费用货币', 'Currency'), [
        { val: 'USD', label: 'USD $' },
        { val: 'CNY', label: 'CNY ¥' },
        { val: 'JPY', label: 'JPY ¥' },
        { val: 'EUR', label: 'EUR €' },
      ], state.currency, function (v) {
        state.currency = v;
        state.currencyMode = v === 'USD' ? 'usd-only' : 'dual';
        renderAll();
      });

      var copyMdBtn = document.createElement('button');
      copyMdBtn.type = 'button';
      copyMdBtn.className = 'ms-full-btn';
      copyMdBtn.textContent = L('复制 Markdown 文本', 'Copy Markdown Text');
      copyMdBtn.addEventListener('click', handleCopyMarkdown);
      sheetBody.appendChild(copyMdBtn);
    }
  }

  function renderMessagePickerList(container) {
    container.innerHTML = '';
    var q = searchQuery.trim().toLowerCase();
    var isWf = STUDIO.context && STUDIO.context.scenario === 'workflow';
    var isBot = STUDIO.context && STUDIO.context.scenario === 'bot';
    var botName = (STUDIO.context && STUDIO.context.botName) || 'Kettu';
    // Show newest first for effortless thumb selection
    var list = allMessages.slice().reverse().filter(function (m) {
      if (!q) return true;
      return String(m.markdown || '').toLowerCase().indexOf(q) !== -1;
    });
    if (list.length === 0) {
      var empty = document.createElement('div');
      empty.style.cssText = 'padding:20px;text-align:center;font-size:12.5px;opacity:0.65';
      empty.textContent = L('没有匹配的消息', 'No matching messages');
      container.appendChild(empty);
      return;
    }
    list.forEach(function (m) {
      var on = selectedSet.has(m.id);
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'ms-msg-item' + (on ? ' is-selected' : '');
      item.dataset.msgId = m.id;
      var tag = isWf
        ? 'Step ' + String(m.stepNum || m.turn || 1).padStart(2, '0') + (m.stepName ? ' · ' + m.stepName : '')
        : L('第 ' + (m.turn || 1) + ' 轮', 'Turn ' + (m.turn || 1));
      var who = m.role === 'user'
        ? L('提问', 'Prompt')
        : isBot ? '@' + botName : getAgentBadgeMeta(m.agent).label;
      item.innerHTML =
        '<span class="ms-msg-check">' + (on ? '✓' : '') + '</span>' +
        '<div style="min-width:0;flex:1"><div class="ms-msg-meta"><span>' + escapeHtml(tag) + '</span><span>·</span><span>' + escapeHtml(who) + '</span></div>' +
        '<div class="ms-msg-text">' + escapeHtml(getPreviewSnippet(m.markdown)) + '</div></div>';
      item.addEventListener('click', function () {
        if (selectedSet.has(m.id)) {
          if (selectedSet.size <= 1) {
            showToast(L('至少保留 1 条消息', 'Keep at least 1 message'));
            return;
          }
          selectedSet.delete(m.id);
        } else {
          selectedSet.add(m.id);
        }
        renderAll();
      });
      container.appendChild(item);
    });
  }

  function appendChipGroup(parent, label, items, current, onPick) {
    var sec = document.createElement('div');
    var lbl = document.createElement('div');
    lbl.className = 'ms-sec-label';
    lbl.textContent = label;
    var row = document.createElement('div');
    row.className = 'ms-chip-row';
    items.forEach(function (it) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ms-chip' + (String(current) === String(it.val) ? ' is-active' : '');
      btn.dataset.chipVal = String(it.val);
      btn.textContent = it.label;
      btn.addEventListener('click', function () { onPick(it.val); });
      row.appendChild(btn);
    });
    sec.appendChild(lbl);
    sec.appendChild(row);
    parent.appendChild(sec);
  }

  function appendToggle(parent, label, checked, onChange) {
    var row = document.createElement('div');
    row.className = 'ms-toggle-row';
    var span = document.createElement('span');
    span.textContent = label;
    var sw = document.createElement('button');
    sw.type = 'button';
    sw.className = 'ms-switch' + (checked ? ' is-on' : '');
    sw.setAttribute('aria-pressed', checked ? 'true' : 'false');
    sw.addEventListener('click', function () { onChange(!checked); });
    row.appendChild(span);
    row.appendChild(sw);
    parent.appendChild(row);
  }

  function openSheet(name) {
    if (activeSheet === name) {
      closeSheet();
      return;
    }
    activeSheet = name;
    document.querySelectorAll('.ms-dock-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.sheet === name);
    });
    renderSheetContent();
    sheetMask.classList.add('is-open');
    sheetEl.classList.add('is-open');
  }

  function closeSheet() {
    activeSheet = null;
    document.querySelectorAll('.ms-dock-btn').forEach(function (b) { b.classList.remove('is-active'); });
    sheetMask.classList.remove('is-open');
    sheetEl.classList.remove('is-open');
  }

  function renderAll() {
    renderCard();
    if (activeSheet) renderSheetContent();
  }

  async function handleCopyMarkdown() {
    var md = buildMarkdownExport({
      title: STUDIO.title,
      context: STUDIO.context,
      messages: getSelectedMessages(),
      prefs: state,
    });
    var copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(md);
        copied = true;
      }
    } catch (e) {
      copied = false;
    }
    if (copied) {
      showToast(L('已复制 Markdown 到剪贴板', 'Markdown copied to clipboard'));
      closeSheet();
      return;
    }
    closeSheet();
    mdTextarea.value = md;
    mdModal.classList.add('is-open');
    setTimeout(function () {
      mdTextarea.focus();
      mdTextarea.select();
    }, 60);
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function (e) { reject(e); };
      img.src = src;
    });
  }

  function svgToDataUrl(svgStr) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function isCanvasMostlyUniform(ctx, x, y, w, h) {
    try {
      var sw = Math.max(1, Math.min(w, 240));
      var sh = Math.max(1, Math.min(h, 240));
      var data = ctx.getImageData(x, y, sw, sh).data;
      if (!data || data.length < 16) return true;
      var r0 = data[0], g0 = data[1], b0 = data[2], a0 = data[3];
      var diffCount = 0;
      for (var i = 4; i < data.length; i += 16) {
        if (Math.abs(data[i] - r0) + Math.abs(data[i + 1] - g0) + Math.abs(data[i + 2] - b0) + Math.abs(data[i + 3] - a0) > 18) {
          diffCount++;
          if (diffCount > 12) return false;
        }
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function inlineSvgUses(root) {
    var uses = root.querySelectorAll('use');
    uses.forEach(function (useEl) {
      var href = useEl.getAttribute('href') || useEl.getAttribute('xlink:href');
      if (!href || href.charAt(0) !== '#') return;
      var sym = document.getElementById(href.slice(1));
      if (!sym) return;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = sym.innerHTML;
      useEl.parentNode.replaceChild(g, useEl);
    });
  }

  function wrapCanvasText(ctx, text, maxW) {
    var lines = [];
    var paras = String(text || '').split('\\n');
    for (var p = 0; p < paras.length; p++) {
      var line = '';
      var chars = Array.from(paras[p]);
      if (chars.length === 0) { lines.push(''); continue; }
      for (var i = 0; i < chars.length; i++) {
        var test = line + chars[i];
        if (ctx.measureText(test).width > maxW && line.length > 0) {
          lines.push(line);
          line = chars[i];
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }

  async function renderPureCanvasFallback(scale, cardRes, chosen) {
    var t = (cardRes.themeBundle && cardRes.themeBundle.tokens) || THEME_TOKENS[cardRes.effectiveTheme] || THEME_TOKENS['wisteria-light'];
    var pad = state.backdrop === 'none' ? 0 : (cardRes.width <= 440 ? 14 : 24);
    var cardW = cardRes.width;
    var innerPad = cardW <= 440 ? 18 : 26;
    var textW = cardW - innerPad * 2;
    var mctx = document.createElement('canvas').getContext('2d');
    var blocks = [];
    var y = 52;
    for (var i = 0; i < chosen.length; i++) {
      var m = chosen[i];
      y += 24;
      mctx.font = '14px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
      var lines = wrapCanvasText(mctx, m.markdown || '', m.role === 'user' ? textW - 28 : textW);
      var boxH = Math.max(24, lines.length * 22) + (m.role === 'user' ? 22 : 6);
      blocks.push({ msg: m, lines: lines, height: boxH });
      y += boxH + 16;
    }
    var bodyH = Math.max(120, y + 12);
    var impH = (cardRes.imprint && cardRes.imprint.height) || 0;
    var totalW = cardW + pad * 2;
    var totalH = bodyH + impH + pad * 2;
    var canvas = document.createElement('canvas');
    canvas.width = Math.round(totalW * scale);
    canvas.height = Math.round(totalH * scale);
    var ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = state.backdrop === 'none' ? t.bg : t.canvasMatte;
    ctx.fillRect(0, 0, totalW, totalH);
    ctx.save();
    roundRectPath(ctx, pad, pad, cardW, bodyH + impH, 16);
    ctx.fillStyle = t.bg;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = t.bgChrome;
    ctx.fillRect(pad, pad, cardW, 46);
    ctx.fillStyle = t.text;
    ctx.font = '600 13px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
    ctx.fillText(String(STUDIO.title || 'Kettu Share').slice(0, 34), pad + innerPad, pad + 28);
    var cy = pad + 64;
    var isBot = STUDIO.context && STUDIO.context.scenario === 'bot';
    for (var b = 0; b < blocks.length; b++) {
      var blk = blocks[b];
      var isU = blk.msg.role === 'user';
      ctx.fillStyle = t.textMuted;
      ctx.font = '600 12px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
      var who = isU ? (state.userName || 'You') : (isBot ? (state.botName || (STUDIO.context && STUDIO.context.botName) || 'Kettu') : getAgentBadgeMeta(blk.msg.agent).label);
      ctx.fillText(who, pad + innerPad, cy);
      cy += 10;
      if (isU) {
        roundRectPath(ctx, pad + innerPad, cy, textW, blk.height, 12);
        ctx.fillStyle = t.bgUserBubble;
        ctx.fill();
      }
      ctx.fillStyle = t.text;
      ctx.font = '14px -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif';
      var ty = cy + (isU ? 24 : 16);
      var tx = pad + innerPad + (isU ? 14 : 0);
      for (var li = 0; li < blk.lines.length; li++) {
        ctx.fillText(blk.lines[li], tx, ty);
        ty += 22;
      }
      cy += blk.height + 16;
    }
    if (cardRes.imprint && cardRes.imprint.standaloneSvg && impH > 0) {
      try {
        var impImg = await loadImage(svgToDataUrl(cardRes.imprint.standaloneSvg));
        ctx.drawImage(impImg, pad, pad + bodyH, cardW, impH);
      } catch (e) {}
    }
    ctx.restore();
    return canvas;
  }

  async function renderStudioPng() {
    closeSheet();
    var chosen = getSelectedMessages();
    if (!lastCardResult || chosen.length === 0) {
      showToast(L('请先选择至少 1 条消息', 'Select at least 1 message'));
      return;
    }
    exportBtn.disabled = true;
    var prevBtnText = exportBtn.textContent;
    exportBtn.textContent = L('合成中…', 'Rendering…');
    try {
      var scale = 2;
      var cardRes = lastCardResult;
      var tokens = (cardRes.themeBundle && cardRes.themeBundle.tokens) || THEME_TOKENS[cardRes.effectiveTheme] || THEME_TOKENS['wisteria-light'];
      var cardW = cardRes.width;
      var pad = state.backdrop === 'none' ? 0 : (cardW <= 440 ? 14 : 24);

      // Measure unscaled DOM height without imprint and without quick-remove buttons
      var prevTransform = scalerInner.style.transform;
      var prevImpDisp = imprintEl.style.display;
      scalerInner.style.transform = 'none';
      imprintEl.style.display = 'none';
      var bodyH = Math.ceil(cardEl.getBoundingClientRect().height);
      var clone = cardEl.cloneNode(true);
      var cloneImp = clone.querySelector('#cardImprint');
      if (cloneImp) cloneImp.remove();
      clone.querySelectorAll('[data-kettu-no-export="1"]').forEach(function (el) { el.remove(); });
      inlineSvgUses(clone);
      imprintEl.style.display = prevImpDisp;
      scalerInner.style.transform = prevTransform;
      fitCardToViewport();

      var cardCss = document.getElementById('msCardCss') ? document.getElementById('msCardCss').textContent : '';
      var cssVarsRec = buildThemeCssVarsRecord(tokens);
      var varsCss = '.export-backdrop{' + Object.keys(cssVarsRec).map(function (k) { return k + ':' + cssVarsRec[k] + ';'; }).join('') + '}';
      var safeCss = '<![CDATA[\\n' + (cardCss + '\\n' + varsCss).replace(/\\]\\]>/g, ']]]]><![CDATA[>') + '\\n]]>';
      var serialized = new XMLSerializer().serializeToString(clone);
      var foSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + cardW + '" height="' + bodyH + '">' +
        '<foreignObject x="0" y="0" width="100%" height="100%">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" class="export-backdrop" data-card-theme="' + escapeHtml(cardRes.effectiveTheme) + '" data-card-dark="' + (tokens.isDark ? 'true' : 'false') + '" style="padding:0;background:transparent;">' +
        '<style>' + safeCss + '</style>' + serialized + '</div></foreignObject></svg>';

      var impH = (cardRes.imprint && cardRes.imprint.height) || 0;
      var totalW = cardW + pad * 2;
      var totalH = bodyH + impH + pad * 2;
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(totalW * scale);
      canvas.height = Math.round(totalH * scale);
      var ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);

      ctx.fillStyle = state.backdrop === 'none' ? tokens.bg : tokens.canvasMatte;
      ctx.fillRect(0, 0, totalW, totalH);

      var usedFallback = false;
      try {
        var bodyImg = await loadImage(svgToDataUrl(foSvg));
        ctx.save();
        roundRectPath(ctx, pad, pad, cardW, bodyH + impH, 16);
        ctx.fillStyle = tokens.bg;
        ctx.fill();
        ctx.clip();
        ctx.drawImage(bodyImg, pad, pad, cardW, bodyH);
        if (cardRes.imprint && cardRes.imprint.standaloneSvg && impH > 0) {
          var impImg = await loadImage(svgToDataUrl(cardRes.imprint.standaloneSvg));
          ctx.drawImage(impImg, pad, pad + bodyH, cardW, impH);
        }
        ctx.restore();
        if (isCanvasMostlyUniform(ctx, Math.round((pad + 16) * scale), Math.round((pad + 16) * scale), Math.round((cardW - 32) * scale), Math.round(Math.min(bodyH - 24, 200) * scale))) {
          usedFallback = true;
        }
      } catch (err) {
        usedFallback = true;
      }

      if (usedFallback) {
        canvas = await renderPureCanvasFallback(scale, cardRes, chosen);
      }

      lastPngUrl = canvas.toDataURL('image/png');
      lastPngBlob = await new Promise(function (res) { canvas.toBlob(res, 'image/png'); });
      window.__KETTU_MOBILE_STUDIO_LAST_EXPORT__ = {
        usedFallback: usedFallback,
        width: canvas.width,
        height: canvas.height,
        bytes: lastPngBlob ? lastPngBlob.size : 0,
      };
      pngImg.src = lastPngUrl;
      var kb = lastPngBlob ? Math.round(lastPngBlob.size / 1024) : 0;
      pngMeta.textContent = canvas.width + '×' + canvas.height + (kb ? ' · ' + kb + ' KB' : '');
      var safeName = 'kettu-share-' + String(STUDIO.title || 'card').replace(/[^\\w\\u4e00-\\u9fa5-]+/g, '-').slice(0, 28) + '.png';
      pngDlLink.href = lastPngUrl;
      pngDlLink.download = safeName;
      var canShare = Boolean(navigator.share && lastPngBlob && typeof File !== 'undefined');
      pngShareBtn.style.display = canShare ? '' : 'none';
      pngModal.classList.add('is-open');
    } catch (err) {
      showToast(L('出图失败：', 'Export failed: ') + (err && err.message ? err.message : String(err)));
    } finally {
      exportBtn.disabled = false;
      exportBtn.textContent = prevBtnText;
    }
  }

  // Event bindings
  countBtn.addEventListener('click', function () { openSheet('messages'); });
  addPrevBtn.addEventListener('click', function () {
    var prevTurn = findPreviousTurnNumber();
    if (prevTurn == null) return;
    allMessages.forEach(function (m) { if (m.turn === prevTurn) selectedSet.add(m.id); });
    renderAll();
    showToast(L('已带入第 ' + prevTurn + ' 轮', 'Added turn ' + prevTurn));
  });
  quickModeBtn.addEventListener('click', function () {
    var nextMode = quickModeBtn.dataset.nextMode;
    if (nextMode === 'wf-outputs' || nextMode === 'all') {
      applyQuickPreset(nextMode);
      return;
    }
    var chosen = getSelectedMessages();
    var turns = new Set(chosen.map(function (m) { return m.turn; }));
    if (nextMode === 'reply-only') {
      var replies = chosen.filter(function (m) { return m.role !== 'user'; });
      if (replies.length > 0) {
        selectedSet.clear();
        replies.forEach(function (m) { selectedSet.add(m.id); });
        renderAll();
      } else {
        showToast(L('当前已无提问消息', 'No user prompt selected'));
      }
    } else if (nextMode === 'with-user') {
      allMessages.forEach(function (m) { if (turns.has(m.turn)) selectedSet.add(m.id); });
      renderAll();
    }
  });

  document.querySelectorAll('.ms-dock-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { openSheet(btn.dataset.sheet); });
  });
  sheetMask.addEventListener('click', closeSheet);
  sheetCloseBtn.addEventListener('click', closeSheet);
  exportBtn.addEventListener('click', renderStudioPng);

  pngCloseBtn.addEventListener('click', function () { pngModal.classList.remove('is-open'); });
  pngModal.addEventListener('click', function (ev) { if (ev.target === pngModal) pngModal.classList.remove('is-open'); });
  pngShareBtn.addEventListener('click', async function () {
    if (!lastPngBlob || !navigator.share) return;
    try {
      var f = new File([lastPngBlob], pngDlLink.download || 'kettu-share.png', { type: 'image/png' });
      if (navigator.canShare && !navigator.canShare({ files: [f] })) return;
      await navigator.share({ files: [f], title: STUDIO.title || 'Kettu Share' });
    } catch (e) {}
  });

  mdCloseBtn.addEventListener('click', function () { mdModal.classList.remove('is-open'); });
  mdModal.addEventListener('click', function (ev) { if (ev.target === mdModal) mdModal.classList.remove('is-open'); });
  mdCopyBtn.addEventListener('click', async function () {
    mdTextarea.select();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(mdTextarea.value);
      } else {
        document.execCommand('copy');
      }
      showToast(L('已复制 Markdown', 'Copied Markdown'));
    } catch (e) {
      showToast(L('请长按文本框全选复制', 'Long-press text to copy'));
    }
  });

  if (typeof ResizeObserver !== 'undefined') {
    var ro = new ResizeObserver(function () { fitCardToViewport(); });
    ro.observe(stageEl);
  }
  window.addEventListener('resize', fitCardToViewport);

  renderAll();
})();
`
}

function buildMobileStudioHtml(payload) {
  const zh = isZhLocale(payload.locale)
  const ctx = payload.context || {}
  const prefs = Object.assign({}, DEFAULT_PREFS, payload.prefs || {}, {
    width: Number((payload.prefs && payload.prefs.width) || 440) === 640 ? 640 : 440,
    tableOverflow: 'auto-card',
    codeOverflow: 'wrap',
  })
  const hostMode = (payload.hostTheme && payload.hostTheme.mode) || payload.hostMode || 'light'
  const hostTokens = (payload.hostTheme && payload.hostTheme.tokens) || null
  if (prefs.theme === 'follow' && !hostTokens) {
    prefs.theme = hostMode === 'dark' ? 'wisteria-dark' : 'wisteria-light'
  }
  prefs.botAvatarDataUrl = resolveBotAvatarDataUrl(ctx, prefs)

  // Pack up to latest 60 sanitized messages (~30 turns)
  const rawMessages = Array.isArray(payload.messages) ? payload.messages : []
  const packedMessages = rawMessages.slice(-60).map((m) => ({
    id: String(m.id || ''),
    turn: Number(m.turn || 1),
    stepId: m.stepId || null,
    stepNum: m.stepNum || null,
    stepName: m.stepName || null,
    isStepOutput: Boolean(m.isStepOutput),
    role: m.role === 'user' ? 'user' : 'assistant',
    agent: m.agent || '',
    model: m.model || '',
    effort: m.effort || '',
    telemetry: m.telemetry || null,
    toolTrace: Array.isArray(m.toolTrace) ? m.toolTrace.slice(0, 6) : [],
    toolSummary: m.toolSummary || '',
    markdown: String(m.markdown || '').slice(0, 18000),
  }))

  let defaultSelectedIds = Array.isArray(payload.defaultSelectedIds)
    ? payload.defaultSelectedIds.filter((id) => packedMessages.some((m) => m.id === id))
    : []
  if (defaultSelectedIds.length === 0 && packedMessages.length > 0) {
    if (ctx.scenario === 'workflow') {
      const outs = packedMessages.filter((m) => m.isStepOutput).map((m) => m.id)
      defaultSelectedIds = outs.length > 0 ? outs : packedMessages.slice(-2).map((m) => m.id)
    } else {
      const lastTurn = packedMessages[packedMessages.length - 1].turn
      defaultSelectedIds = packedMessages.filter((m) => m.turn === lastTurn).map((m) => m.id)
    }
  }

  const titleRaw = String(payload.title || ctx.title || 'Kettu Share').slice(0, 120)
  const dateStamp = payload.dateStamp || formatDateStamp(payload.timestamp)
  const themeBundle = resolveCardThemeBundle(prefs.theme, hostMode, hostTokens)
  const tokens = themeBundle.tokens
  const extraThemes = themeBundle.id === 'host' ? { host: tokens } : null

  const studioData = {
    locale: zh ? 'zh-CN' : 'en',
    title: titleRaw,
    dateStamp,
    hostMode,
    hostTheme: hostTokens ? { mode: hostMode, tokens: hostTokens } : null,
    context: {
      scenario: ctx.scenario || 'bot',
      title: ctx.title || titleRaw,
      botId: ctx.botId || null,
      botName: ctx.botName || 'Kettu',
      projectName: ctx.projectName || null,
      branch: ctx.branch || null,
      prLabel: ctx.prLabel || '',
      changedFiles: ctx.changedFiles != null ? ctx.changedFiles : null,
      workflowName: ctx.workflowName || null,
      steps: Array.isArray(ctx.steps) ? ctx.steps.slice(0, 16) : [],
      turnCount: ctx.turnCount || packedMessages.length,
    },
    prefs: {
      theme: prefs.theme,
      backdrop: prefs.backdrop || 'matte',
      font: prefs.font || 'sans',
      width: prefs.width,
      titleBar: prefs.titleBar || 'auto',
      layout: prefs.layout || 'kettu',
      showIdentity: prefs.showIdentity !== false,
      showAvatars: prefs.showAvatars !== false,
      botName: prefs.botName || '',
      userName: prefs.userName || 'You',
      botAvatarDataUrl: prefs.botAvatarDataUrl || '',
      userAvatarDataUrl: prefs.userAvatarDataUrl || '',
      showTools: prefs.showTools === true,
      showWorkflowRibbon: prefs.showWorkflowRibbon !== false,
      showMeta: prefs.showMeta !== false,
      metaPlacement: prefs.metaPlacement || 'exif',
      showAgent: prefs.showAgent !== false,
      showModel: prefs.showModel !== false,
      showEffort: prefs.showEffort !== false,
      showDuration: prefs.showDuration !== false,
      showTps: prefs.showTps !== false,
      showTokens: prefs.showTokens !== false,
      tokenFormat: prefs.tokenFormat || 'compact',
      showCost: prefs.showCost !== false,
      currency: prefs.currency || 'USD',
      currencyMode: prefs.currencyMode || 'usd-only',
      fxRates: prefs.fxRates || DEFAULT_PREFS.fxRates,
      showImprint: prefs.showImprint !== false,
      stampStyle: prefs.stampStyle || 'deboss',
      stampDepth: prefs.stampDepth || 'crisp',
      waxColor: prefs.waxColor || 'burgundy',
      imprintTitle: prefs.imprintTitle || 'SHARED VIA KETTU',
      imprintSub: prefs.imprintSub == null ? 'WHERE THOUGHTS BECOME ACTION' : prefs.imprintSub,
      showStampDate: prefs.showStampDate !== false,
      mdStyle: prefs.mdStyle || 'quote',
    },
    messages: packedMessages,
    defaultSelectedIds,
  }

  const safeJson = serializeForInlineScript(studioData)
  const safeCardCoreRuntime = String(MOBILE_STUDIO_CARD_CORE_SRC || '').replace(/<\/script>/gi, '<\\/script>')
  const scenarioBadge =
    ctx.scenario === 'workflow'
      ? zh ? '工作流' : 'Workflow'
      : ctx.scenario === 'project'
        ? zh ? '项目' : 'Project'
        : 'Bot'

  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${escapeHtml(titleRaw)} — Kettu Share</title>
  <style id="msCardCss">${buildStandaloneArtifactCss(extraThemes)}</style>
  <style id="msChromeCss">${buildMobileStudioChromeCss()}</style>
</head>
<body data-page-dark="${tokens.isDark ? '1' : '0'}" style="--page-bg:${tokens.canvasMatte};--page-fg:${tokens.text}">
  <div class="ms-app">
    <header class="ms-topbar" data-kettu-no-export="1">
      <div class="ms-top-left">
        <button type="button" class="ms-pill-btn is-accent" id="msCountBtn">${zh ? '已选 0 条' : '0 msgs'}</button>
        <button type="button" class="ms-pill-btn" id="msAddPrevBtn">${zh ? '+ 上1轮' : '+ Prev'}</button>
      </div>
      <div class="ms-top-right">
        <button type="button" class="ms-pill-btn" id="msQuickModeBtn">${zh ? '仅回复' : 'Replies'}</button>
        <span class="ms-scenario-tag">${escapeHtml(scenarioBadge)}</span>
      </div>
    </header>

    <main class="ms-stage" id="msStage">
      <div class="ms-scaler-wrap" id="msScalerWrap">
        <div class="ms-scaler-inner" id="msScalerInner">
          <div class="export-backdrop" id="exportBackdrop" data-backdrop="${escapeHtml(prefs.backdrop || 'matte')}" data-card-theme="${escapeHtml(themeBundle.id)}" data-card-dark="${tokens.isDark ? 'true' : 'false'}">
            <article class="share-card" id="shareCard" style="width:${prefs.width}px" data-width="${prefs.width}" data-layout="${escapeHtml(prefs.layout || 'kettu')}" data-font="${escapeHtml(prefs.font || 'sans')}">
              <div class="card-chrome" id="cardChrome"></div>
              <div class="card-workflow-ribbon" id="cardWorkflowRibbon"></div>
              <div class="card-messages" id="cardMessages"></div>
              <div class="card-exif-bar" id="cardExifBar"></div>
              <footer class="card-imprint" id="cardImprint"></footer>
            </article>
          </div>
        </div>
      </div>
    </main>

    <nav class="ms-dock" data-kettu-no-export="1" aria-label="${zh ? '卡片配置' : 'Card controls'}">
      <div class="ms-dock-tabs">
        <button type="button" class="ms-dock-btn" data-sheet="messages">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h7A2.5 2.5 0 0 1 16 5.5v5A2.5 2.5 0 0 1 13.5 13H9l-3.5 3v-3H6.5A2.5 2.5 0 0 1 4 10.5v-5Z"/></svg>
          <span>${zh ? '消息' : 'Msgs'}</span>
        </button>
        <button type="button" class="ms-dock-btn" data-sheet="theme">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6.5"/><circle cx="7.6" cy="8.5" r="1" fill="currentColor" stroke="none"/><circle cx="12.2" cy="8.2" r="1" fill="currentColor" stroke="none"/><circle cx="8.6" cy="12.4" r="1" fill="currentColor" stroke="none"/></svg>
          <span>${zh ? '主题' : 'Theme'}</span>
        </button>
        <button type="button" class="ms-dock-btn" data-sheet="imprint">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.5c-1.8 0-3 1.2-3 2.8 0 1.4.8 2.4.8 3.4 0 .8-.5 1.3-1.4 1.3H5a1.5 1.5 0 0 0-1.5 1.5v1.5h13v-1.5A1.5 1.5 0 0 0 15 11h-1.4c-.9 0-1.4-.5-1.4-1.3 0-1 .8-2 .8-3.4 0-1.6-1.2-2.8-3-2.8Z"/><path d="M4.5 16.5h11"/></svg>
          <span>${zh ? '印记' : 'Stamp'}</span>
        </button>
        <button type="button" class="ms-dock-btn" data-sheet="more">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="10" r="1.3" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.3" fill="currentColor" stroke="none"/></svg>
          <span>${zh ? '更多' : 'More'}</span>
        </button>
      </div>
      <button type="button" class="ms-export-btn" id="msExportBtn">${zh ? '生成长图' : 'Export'}</button>
    </nav>
  </div>

  <div class="ms-sheet-mask" id="msSheetMask" data-kettu-no-export="1"></div>
  <section class="ms-sheet" id="msSheet" data-kettu-no-export="1" aria-live="polite">
    <div class="ms-sheet-handle"></div>
    <div class="ms-sheet-head">
      <span class="ms-sheet-title" id="msSheetTitle"></span>
      <button type="button" class="ms-sheet-close" id="msSheetCloseBtn" aria-label="${zh ? '关闭' : 'Close'}">×</button>
    </div>
    <div class="ms-sheet-body" id="msSheetBody"></div>
  </section>

  <div class="ms-modal" id="msPngModal" data-kettu-no-export="1">
    <div class="ms-modal-card">
      <div class="ms-modal-head">
        <span>${zh ? '高清长图已就绪' : 'Retina PNG Ready'}</span>
        <span id="msPngMeta" style="font-size:11.5px;font-weight:500;opacity:0.7"></span>
      </div>
      <div class="ms-modal-tip">${zh ? '<strong>长按下方图片</strong>即可直接存入「照片」/ 转发微信 QQ，或点下方系统分享。' : '<strong>Long-press the image</strong> to Save to Photos or share, or tap Share below.'}</div>
      <div class="ms-modal-body"><img id="msPngImg" alt="Kettu Share PNG" /></div>
      <div class="ms-modal-foot">
        <button type="button" class="ms-pill-btn" id="msPngCloseBtn">${zh ? '关闭' : 'Close'}</button>
        <a id="msPngDlLink" class="ms-pill-btn" download="kettu-share.png" style="text-decoration:none">${zh ? '下载 PNG' : 'Download'}</a>
        <button type="button" class="ms-pill-btn is-accent" id="msPngShareBtn">${zh ? '系统分享 / 存相册' : 'Share / Save'}</button>
      </div>
    </div>
  </div>

  <div class="ms-modal" id="msMdModal" data-kettu-no-export="1">
    <div class="ms-modal-card">
      <div class="ms-modal-head">
        <span>Markdown</span>
        <button type="button" class="ms-pill-btn" id="msMdCloseBtn">${zh ? '关闭' : 'Close'}</button>
      </div>
      <div class="ms-modal-body">
        <textarea class="ms-md-textarea" id="msMdTextarea" readonly></textarea>
      </div>
      <div class="ms-modal-foot">
        <button type="button" class="ms-pill-btn is-accent" id="msMdCopyBtn">${zh ? '全选并复制' : 'Select & Copy'}</button>
      </div>
    </div>
  </div>

  <div class="ms-toast" id="msToast" data-kettu-no-export="1"></div>

  <script>${safeCardCoreRuntime}</script>
  <script>${buildMobileStudioClientScript(safeJson)}</script>
</body>
</html>`
}

export {
  THEMES,
  THEME_TOKENS,
  DEBOSS_PALETTES,
  DEPTH_MULT,
  WAX_PIGMENTS,
  CURRENCIES,
  SLOGAN_PRESETS,
  KETTU_OFFICIAL,
  DEFAULT_PREFS,
  FONT_STACK_UI,
  FONT_STACK_SERIF,
  FONT_STACK_STAMP,
  FONT_STACK_MONO,
  isZhLocale,
  resolveBotAvatarKey,
  resolveBotAvatarDataUrl,
  escapeHtml,
  scaleRgba,
  formatDateStamp,
  formatShortTime,
  formatDuration,
  formatTok,
  getAgentBadgeMeta,
  getCostParts,
  parseCssColor,
  mixCssColors,
  withCssAlpha,
  buildHostCardTheme,
  buildThemeCssVarsRecord,
  resolveCardThemeBundle,
  resolveEffectiveTheme,
  renderInlineMarkdown,
  renderCodeLinesHtml,
  renderMarkdownToHtml,
  buildDebossFilterDef,
  buildOfficialFoxDie,
  buildOfficialFoxEngraved,
  buildFoxAvatarSvg,
  buildEmptyHubFoxEmblemSvg,
  buildWaxSealSvg,
  buildImprintBundle,
  matchTriggerInMessages,
  parseExportConversationMarkdown,
  buildSpecHtml,
  buildPerfMetricsHtml,
  buildInlineCostHtml,
  aggregateTelemetry,
  buildToolTraceHtml,
  buildCardInnerHtml,
  buildMarkdownExport,
  buildStandaloneArtifactHtml,
  buildMobileStudioHtml,
}
