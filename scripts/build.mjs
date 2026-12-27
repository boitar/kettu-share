import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const sharedPath = path.join(ROOT, 'src', 'shared', 'card-core.js')
const mobileStudioPath = path.join(ROOT, 'src', 'shared', 'mobile-studio.js')
const mainCorePath = path.join(ROOT, 'src', 'main-core.js')
const outMainPath = path.join(ROOT, 'sh.kettu', 'main.js')
const outUiSharedPath = path.join(ROOT, 'sh.kettu', 'ui', 'card-core.js')

const sharedCode = fs.readFileSync(sharedPath, 'utf8')
const mobileStudioCode = fs.readFileSync(mobileStudioPath, 'utf8')
const mainCoreCode = fs.readFileSync(mainCorePath, 'utf8')

// Extract pure card-core rendering subset (up to standalone HTML wrapper) for embedding in Mobile Share Studio HTML
const runtimeMarker = '// ============================================================================\n// Standalone Offline HTML Artifact Generator'
const markerIdx = sharedCode.indexOf(runtimeMarker)
if (markerIdx === -1) {
  throw new Error('Could not find Standalone Offline HTML Artifact Generator marker in src/shared/card-core.js')
}
const mobileStudioRuntimeSrc = sharedCode.slice(0, markerIdx).trimEnd()
const mobileStudioRuntimeConst = `const MOBILE_STUDIO_CARD_CORE_SRC = ${JSON.stringify(mobileStudioRuntimeSrc)}`

const EXPORTS_LIST = [
  'THEMES',
  'THEME_TOKENS',
  'DEBOSS_PALETTES',
  'DEPTH_MULT',
  'WAX_PIGMENTS',
  'CURRENCIES',
  'SLOGAN_PRESETS',
  'KETTU_OFFICIAL',
  'DEFAULT_PREFS',
  'FONT_STACK_UI',
  'FONT_STACK_SERIF',
  'FONT_STACK_STAMP',
  'FONT_STACK_MONO',
  'isZhLocale',
  'resolveBotAvatarKey',
  'resolveBotAvatarDataUrl',
  'escapeHtml',
  'scaleRgba',
  'formatDateStamp',
  'formatShortTime',
  'formatDuration',
  'formatTok',
  'getAgentBadgeMeta',
  'getCostParts',
  'parseCssColor',
  'mixCssColors',
  'withCssAlpha',
  'buildHostCardTheme',
  'buildThemeCssVarsRecord',
  'resolveCardThemeBundle',
  'resolveEffectiveTheme',
  'renderInlineMarkdown',
  'renderCodeLinesHtml',
  'renderMarkdownToHtml',
  'buildDebossFilterDef',
  'buildOfficialFoxDie',
  'buildOfficialFoxEngraved',
  'buildFoxAvatarSvg',
  'buildEmptyHubFoxEmblemSvg',
  'buildWaxSealSvg',
  'buildImprintBundle',
  'matchTriggerInMessages',
  'parseExportConversationMarkdown',
  'buildSpecHtml',
  'buildPerfMetricsHtml',
  'buildInlineCostHtml',
  'aggregateTelemetry',
  'buildToolTraceHtml',
  'buildCardInnerHtml',
  'buildMarkdownExport',
  'buildStandaloneArtifactHtml',
  'buildMobileStudioHtml',
]

// 1. Readable single-file QuickJS script (sh.kettu/main.js)
const mainOutput = [
  '// @ts-check',
  '/// <reference types="@kettuai/plugin-api" />',
  '// Generated cleanly (unminified, readable) by scripts/build.mjs from src/shared/card-core.js + src/shared/mobile-studio.js + src/main-core.js',
  '',
  sharedCode.trimEnd(),
  '',
  mobileStudioRuntimeConst,
  '',
  mobileStudioCode.trimEnd(),
  '',
  mainCoreCode.trimEnd(),
  '',
].join('\n')

// 2. Readable ES Module for Custom View UI & Node unit tests (sh.kettu/ui/card-core.js)
const uiOutput = [
  '// Generated cleanly (unminified, readable) by scripts/build.mjs from src/shared/card-core.js + src/shared/mobile-studio.js',
  '',
  sharedCode.trimEnd(),
  '',
  mobileStudioRuntimeConst,
  '',
  mobileStudioCode.trimEnd(),
  '',
  `export {\n  ${EXPORTS_LIST.join(',\n  ')},\n}`,
  '',
].join('\n')

fs.mkdirSync(path.dirname(outMainPath), { recursive: true })
fs.mkdirSync(path.dirname(outUiSharedPath), { recursive: true })
fs.writeFileSync(outMainPath, mainOutput, 'utf8')
fs.writeFileSync(outUiSharedPath, uiOutput, 'utf8')

console.log(`Built ${path.relative(ROOT, outMainPath)} (${mainOutput.length} bytes)`)
console.log(`Built ${path.relative(ROOT, outUiSharedPath)} (${uiOutput.length} bytes)`)
