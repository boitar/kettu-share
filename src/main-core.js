// ============================================================================
// Kettu Share — Plugin Sandbox Script (QuickJS)
// Zero external dependencies, zero network access, zero eval/Buffer/Node APIs.
// ============================================================================

const STORAGE_PREFS_KEY = 'prefs:v1'
const STORAGE_TELEMETRY_KEY = 'telemetry:v1'
const STORAGE_TRIGGER_KEY = 'lastTrigger:v1'
const STORAGE_MOBILE_ARTIFACTS_KEY = 'mobileStudioArtifacts:v1'
const STORAGE_RECENT_SHARES_KEY = 'recentShares:v1'
const STORAGE_LAST_DRAFT_KEY = 'lastDraft:v1'

const MAX_TELEMETRY_SESSIONS = 80
const MAX_TELEMETRY_TURNS_PER_SESSION = 40
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024
const CHUNK_TTL_MS = 60 * 1000
const MAX_AVATAR_DATA_URL_LEN = 90000
const MAX_BOT_AVATARS = 16
const MAX_RECENT_SHARES = 6
const MAX_MOBILE_STUDIO_ARTIFACTS = 40

/** @type {Map<string, { chunks: (string | undefined)[], total: number, received: number, bytes: number, fileName: string, projectKey: string | null, sessionId: string | null, createdAt: number }>} */
const pendingExports = new Map()

/** @type {Map<string, string[]>} */
const pendingSlotExports = new Map()

/** @type {{ mode: string, tokens: Record<string, string> } | null} */
let lastKnownHostTheme = null

function rememberHostTheme(raw) {
  if (!raw || typeof raw !== 'object') return
  const mode = raw.mode === 'dark' ? 'dark' : 'light'
  const tokens = raw.tokens && typeof raw.tokens === 'object' ? raw.tokens : null
  if (!tokens) return
  const clean = {}
  let count = 0
  for (const [k, v] of Object.entries(tokens)) {
    if (count >= 24) break
    if (typeof v === 'string' && v.trim() && v.length <= 120) {
      clean[String(k).slice(0, 48)] = v.trim()
      count++
    }
  }
  if (count > 0) {
    lastKnownHostTheme = { mode, tokens: clean }
  }
}

function isZh(locale) {
  return String(locale || '').toLowerCase().startsWith('zh')
}

function t(locale, zhText, enText) {
  return isZh(locale) ? zhText : enText
}

function sanitizeFileName(rawName, fallbackExt) {
  const ext = fallbackExt || '.txt'
  let cleaned = String(rawName || '')
    .replace(/[\x00-\x1f<>:"/\\|?*]+/g, '-')
    .replace(/\.{2,}/g, '.')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-. ]+$/g, '')
    .slice(0, 96)
  if (!cleaned || /^(?:con|prn|aux|nul|com\d|lpt\d)(?:\.|$)/i.test(cleaned)) {
    cleaned = `kettu-share-${Date.now()}${ext}`
  }
  if (!cleaned.includes('.')) cleaned += ext
  return cleaned
}

function isValidAvatarDataUrl(val) {
  if (!val) return true
  if (typeof val !== 'string' || val.length > MAX_AVATAR_DATA_URL_LEN) return false
  return /^data:image\/(?:png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(val)
}

function sanitizePrefsPatch(patch, existing) {
  const out = Object.assign({}, existing || {})
  if (!patch || typeof patch !== 'object') return out
  const allowedStrings = [
    'theme',
    'backdrop',
    'font',
    'tableOverflow',
    'codeOverflow',
    'titleBar',
    'layout',
    'botName',
    'userName',
    'metaPlacement',
    'tokenFormat',
    'currency',
    'currencyMode',
    'stampStyle',
    'stampDepth',
    'waxColor',
    'imprintTitle',
    'imprintSub',
    'format',
    'pngScale',
    'pdfMode',
    'artifactAutoOpen',
    'htmlSelf',
    'mdStyle',
  ]
  const allowedBooleans = [
    'showIdentity',
    'showAvatars',
    'showTools',
    'showWorkflowRibbon',
    'showMeta',
    'showAgent',
    'showModel',
    'showEffort',
    'showDuration',
    'showTps',
    'showTokens',
    'showCost',
    'showImprint',
    'showStampDate',
  ]
  for (const k of allowedStrings) {
    if (typeof patch[k] === 'string') out[k] = patch[k].slice(0, 80)
  }
  for (const k of allowedBooleans) {
    if (typeof patch[k] === 'boolean') out[k] = patch[k]
  }
  if (patch.width !== undefined) {
    const w = Number(patch.width)
    if (w === 440 || w === 640 || w === 780) out.width = w
  }
  if (patch.fxRates && typeof patch.fxRates === 'object') {
    const rates = Object.assign({}, DEFAULT_PREFS.fxRates, out.fxRates || {})
    for (const c of CURRENCIES) {
      const r = Number(patch.fxRates[c.code])
      if (Number.isFinite(r) && r > 0 && r < 100000) rates[c.code] = r
    }
    out.fxRates = rates
  }
  if (patch.botAvatarDataUrl !== undefined && isValidAvatarDataUrl(patch.botAvatarDataUrl)) {
    out.botAvatarDataUrl = patch.botAvatarDataUrl
  }
  if (patch.botAvatars && typeof patch.botAvatars === 'object' && !Array.isArray(patch.botAvatars)) {
    const nextMap = Object.assign(
      {},
      out.botAvatars && typeof out.botAvatars === 'object' && !Array.isArray(out.botAvatars)
        ? out.botAvatars
        : {},
    )
    for (const [rawKey, rawVal] of Object.entries(patch.botAvatars)) {
      const k = String(rawKey || '').trim().slice(0, 64)
      if (!k || k === '__proto__' || k === 'constructor' || k === 'prototype') continue
      if (rawVal === '' || rawVal === null) {
        delete nextMap[k]
      } else if (typeof rawVal === 'string' && isValidAvatarDataUrl(rawVal)) {
        delete nextMap[k]
        nextMap[k] = rawVal
      }
    }
    const keys = Object.keys(nextMap)
    if (keys.length > MAX_BOT_AVATARS) {
      for (const oldKey of keys.slice(0, keys.length - MAX_BOT_AVATARS)) {
        delete nextMap[oldKey]
      }
    }
    out.botAvatars = nextMap
  }
  if (patch.userAvatarDataUrl !== undefined && isValidAvatarDataUrl(patch.userAvatarDataUrl)) {
    out.userAvatarDataUrl = patch.userAvatarDataUrl
  }
  return out
}

async function readSettingSafe(key, fallback) {
  try {
    const val = await kettu.call('settings.get', key)
    return val === undefined || val === null || val === '' ? fallback : val
  } catch (_) {
    return fallback
  }
}

async function loadPrefs() {
  const [saved, defaultCurrency, defaultWidth, defaultStampStyle, openMode, exportDir] = await Promise.all([
    kettu.call('storage.get', STORAGE_PREFS_KEY).catch(() => null),
    readSettingSafe('defaultCurrency', 'USD'),
    readSettingSafe('defaultWidth', '640'),
    readSettingSafe('defaultStampStyle', 'deboss'),
    readSettingSafe('openMode', 'studio'),
    readSettingSafe('exportDir', ''),
  ])
  const fromSettings = {
    currency: String(defaultCurrency || 'USD'),
    width: Number(defaultWidth || 640) || 640,
    stampStyle: String(defaultStampStyle || 'deboss'),
  }
  const merged = Object.assign(
    {},
    DEFAULT_PREFS,
    fromSettings,
    saved && typeof saved === 'object' ? saved : {},
  )
  merged.fxRates = Object.assign({}, DEFAULT_PREFS.fxRates, (saved && saved.fxRates) || {})
  merged.botAvatars = Object.assign(
    {},
    saved && saved.botAvatars && typeof saved.botAvatars === 'object' && !Array.isArray(saved.botAvatars)
      ? saved.botAvatars
      : {},
  )
  return {
    prefs: merged,
    openMode: openMode === 'pane' ? 'pane' : 'studio',
    exportDir: typeof exportDir === 'string' ? exportDir : '',
  }
}

async function savePrefs(patch) {
  const { prefs: current } = await loadPrefs()
  const next = sanitizePrefsPatch(patch, current)
  await kettu.call('storage.set', STORAGE_PREFS_KEY, next)
  return next
}

// ============================================================================
// Telemetry Cache (`session.turnEnded`) with Bounded Eviction
// ============================================================================

async function readTelemetryStore() {
  const raw = await kettu.call('storage.get', STORAGE_TELEMETRY_KEY).catch(() => null)
  if (!raw || typeof raw !== 'object') return { sessions: {} }
  const sessions = raw.sessions && typeof raw.sessions === 'object' ? raw.sessions : {}
  return { sessions }
}

let telemetrySeq = 0

function pruneTelemetryStore(store, keepSessionId) {
  const entries = Object.entries(store.sessions)
  if (entries.length <= MAX_TELEMETRY_SESSIONS) return store
  entries.sort((a, b) => {
    if (a[0] === keepSessionId) return -1
    if (b[0] === keepSessionId) return 1
    const timeDiff = ((b[1] && b[1].updatedAt) || 0) - ((a[1] && a[1].updatedAt) || 0)
    if (timeDiff !== 0) return timeDiff
    return ((b[1] && b[1].seq) || 0) - ((a[1] && a[1].seq) || 0)
  })
  const kept = {}
  for (const [sid, val] of entries.slice(0, MAX_TELEMETRY_SESSIONS)) {
    kept[sid] = val
  }
  return { sessions: kept }
}

async function recordTurnEndedTelemetry(payload) {
  if (!payload || !payload.session || !payload.session.id) return
  const sid = payload.session.id
  const store = await readTelemetryStore()
  const entry = store.sessions[sid] || { updatedAt: 0, seq: 0, turns: [] }
  const usage = payload.usage || null
  const record = {
    endedAt: Date.now(),
    outcome: payload.outcome || 'end_turn',
    durationMs: typeof payload.durationMs === 'number' && payload.durationMs >= 0 ? payload.durationMs : null,
    agent: payload.session.agent || null,
    model: (usage && usage.model) || payload.session.model || null,
    effort: payload.session.effort || null,
    inputTokens: usage && typeof usage.inputTokens === 'number' ? usage.inputTokens : null,
    outputTokens: usage && typeof usage.outputTokens === 'number' ? usage.outputTokens : null,
    reasoningTokens: usage && typeof usage.reasoningTokens === 'number' ? usage.reasoningTokens : null,
    cacheReadTokens: usage && typeof usage.cacheReadTokens === 'number' ? usage.cacheReadTokens : null,
    cacheWriteTokens: usage && typeof usage.cacheWriteTokens === 'number' ? usage.cacheWriteTokens : null,
    estUsd: usage && typeof usage.estUsd === 'number' ? usage.estUsd : null,
  }
  entry.turns = Array.isArray(entry.turns) ? entry.turns : []
  entry.turns.push(record)
  if (entry.turns.length > MAX_TELEMETRY_TURNS_PER_SESSION) {
    entry.turns = entry.turns.slice(-MAX_TELEMETRY_TURNS_PER_SESSION)
  }
  entry.updatedAt = record.endedAt
  entry.seq = ++telemetrySeq
  store.sessions[sid] = entry
  const pruned = pruneTelemetryStore(store, sid)
  await kettu.call('storage.set', STORAGE_TELEMETRY_KEY, pruned)
}

// ============================================================================
// Session / Bot / Project / Workflow Loader
// ============================================================================

async function listAllTasksSafe(maxTasks, includeArchived) {
  const tasks = []
  let cursor = null
  const cap = maxTasks || 400
  try {
    do {
      const opts = { limit: 200 }
      if (cursor) opts.cursor = cursor
      if (includeArchived) opts.includeArchived = true
      const page = await kettu.call('workspace.tasks', opts)
      if (page && Array.isArray(page.tasks)) {
        tasks.push(...page.tasks)
      }
      cursor = page ? page.nextCursor : null
    } while (cursor && tasks.length < cap)
  } catch (_) {
    // workspace.tasks might be empty or unavailable in some environments
  }
  return tasks
}

async function listBotsSafe() {
  try {
    const res = await kettu.call('workspace.bots')
    return res && Array.isArray(res.bots) ? res.bots : []
  } catch (_) {
    return []
  }
}

async function readSessionTurns(sessionId, maxTurns) {
  const cap = maxTurns || 60
  const all = []
  let before = undefined
  let safety = 0
  while (all.length < cap && safety < 10) {
    safety++
    const opts = {
      id: sessionId,
      limit: Math.min(20, cap - all.length),
      tools: true,
      toolOutput: 1000,
    }
    if (before !== undefined) opts.before = before
    const res = await kettu.call('sessions.read', opts)
    const turns = res && Array.isArray(res.turns) ? res.turns : []
    if (turns.length === 0) break
    all.unshift(...turns)
    if (res.moreBefore == null) break
    before = res.moreBefore
  }
  return all
}

function summarizeToolCalls(tools) {
  if (!Array.isArray(tools) || tools.length === 0) return { toolTrace: [], toolSummary: '' }
  const kindMap = {
    read: 'Read',
    edit: 'Edit',
    execute: 'Bash',
    search: 'Search',
    fetch: 'Fetch',
    think: 'Think',
    other: 'Tool',
  }
  const trace = tools.slice(0, 8).map((tc) => ({
    kind: kindMap[tc.kind] || tc.kind || 'Tool',
    label: String(tc.title || tc.kind || 'tool').slice(0, 72),
    pass: tc.status === 'completed',
  }))
  const summary =
    tools.length === 1
      ? `${trace[0].kind}: ${trace[0].label}`
      : `${tools.length} tools · ${trace.slice(0, 3).map((x) => x.kind).join(' · ')}`
  return { toolTrace: trace, toolSummary: summary }
}

function extractShortTitle(md) {
  const first = String(md || '')
    .replace(/```[\s\S]*?```/g, ' [代码] ')
    .replace(/[#>*`_\[\]]/g, '')
    .split('\n')
    .map((l) => l.trim())
    .find(Boolean)
  if (!first) return '空消息'
  return first.length > 42 ? `${first.slice(0, 42)}…` : first
}

function detectRichTags(md) {
  const tags = []
  const s = String(md || '')
  if (/```(?:diff|patch)\b/i.test(s) || (/^---\s+/m.test(s) && /^@@\s+/m.test(s))) tags.push('Diff')
  if (/```/.test(s)) tags.push('代码')
  if (/\|.+\|\n\s*\|?\s*:?-{2,}/.test(s)) tags.push('表格')
  return tags
}

function attachTelemetryToTurn(turn, idx, totalTurns, session, cachedTurns) {
  // Match cached turnEnded entries from the end when counts align or fewer cached entries exist
  let cached = null
  if (Array.isArray(cachedTurns) && cachedTurns.length > 0) {
    const offsetFromEnd = totalTurns - 1 - idx
    const cacheIdx = cachedTurns.length - 1 - offsetFromEnd
    if (cacheIdx >= 0 && cacheIdx < cachedTurns.length) {
      cached = cachedTurns[cacheIdx]
    }
  }
  const isLast = idx === totalTurns - 1
  const durationMs =
    cached && cached.durationMs != null
      ? cached.durationMs
      : isLast && session && session.lastTurn && session.lastTurn.durationMs != null
        ? session.lastTurn.durationMs
        : null
  const inputTokens = cached && cached.inputTokens != null ? cached.inputTokens : null
  const outputTokens = cached && cached.outputTokens != null ? cached.outputTokens : null
  const reasoningTokens = cached && cached.reasoningTokens != null ? cached.reasoningTokens : null
  const estUsd = cached && cached.estUsd != null ? cached.estUsd : null

  const hasTelemetry = durationMs != null || inputTokens != null || outputTokens != null || estUsd != null
  return {
    agent: (cached && cached.agent) || turn.agent || (session && session.agent) || '',
    model: (cached && cached.model) || (session && session.model) || '',
    effort: (cached && cached.effort) || (session && session.effort) || '',
    telemetry: hasTelemetry
      ? {
          durationSec: durationMs != null ? durationMs / 1000 : null,
          inputTokens: inputTokens || 0,
          outputTokens: outputTokens || 0,
          reasoningTokens: reasoningTokens || 0,
          usd: estUsd,
        }
      : null,
  }
}

// ============================================================================
// Kettu Carried-Context Sanitizer (`sessions.read` -> clean conversation text)
// ============================================================================

const KETTU_TOOL_START_RE = /^\[tool:\s+/
const KETTU_TOOL_CLOSE_RE =
  /\((completed|failed|cancelled|pending|in_progress)(?:,\s*undone)?\)\]$/
const KETTU_TOOL_HEADER_RE =
  /^\[tool:\s+(.+?)\s*\((completed|failed|cancelled|pending|in_progress)(?:,\s*undone)?\)\]$/

const KETTU_SINGLE_STEP_RE =
  /^\[(?:the context was compacted|started a sub-session|delegated a task to [^\]]+|delegated task on [^\]]+|the turn ended:[^\]]+|[^\]]+ took over the session|\d+\s+tool calls? omitted[^\]]*|\.{3}\s*earlier steps omitted\s*\.{3}|\.{3}[^\]]*omitted[^\]]*\.{3}|artifact "[^"]*":[^\]]*|interactive UI "[^"]*":[^\]]*|decision "[^"]*":[^\]]*|committed:[^\]]*|pushed [^\]]+|switched to branch [^\]]+|opened pull request [^\]]+)\]$/

const KETTU_BLOCK_STEP_RE = /^\[(?:a message from another session|a plugin, during the turn)\]$/
const KETTU_USER_MID_TURN_RE = /^\[the user, during the turn\]$/
const KETTU_TOOL_META_LINE_RE =
  /^(?:target:|input:|\[diagnostic omitted:[^\]]*\]|\[output omitted:[^\]]*\])/i
const KETTU_DIAG_OMITTED_RE = /^\[(?:diagnostic|output) omitted:[^\]]*\]$/i
const KETTU_HEADTAIL_OMITTED_RE =
  /^(?:\[\.{3}[^\]]*omitted[^\]]*\.{3}\]|\.{3}\s*\d*\s*lines?\s*omitted\s*\.{3})$/i
const KETTU_OMITTED_LINE_RE =
  /^(?:\[\.{3}[^\]]*omitted[^\]]*\.{3}\]|\.{3}\s*\d*\s*lines?\s*omitted\s*\.{3}|\[(?:diagnostic|output) omitted:[^\]]*\])$/i

function utf8CharBytes(cp) {
  if (cp <= 0x7f) return 1
  if (cp <= 0x7ff) return 2
  if (cp <= 0xffff) return 3
  return 4
}

function utf8ByteLength(str) {
  const s = String(str || '')
  let bytes = 0
  for (let i = 0; i < s.length; i++) {
    const cp = s.codePointAt(i)
    bytes += utf8CharBytes(cp)
    if (cp > 0xffff) i++
  }
  return bytes
}

function cutStartUtf8(str, maxBytes) {
  const s = String(str || '')
  if (utf8ByteLength(s) <= maxBytes) return s
  const suffix = '...'
  const limit = Math.max(0, maxBytes - suffix.length)
  let bytes = 0
  let end = 0
  for (let i = 0; i < s.length; ) {
    const cp = s.codePointAt(i)
    const step = cp > 0xffff ? 2 : 1
    const b = utf8CharBytes(cp)
    if (bytes + b > limit) break
    bytes += b
    i += step
    end = i
  }
  return s.slice(0, end) + suffix
}

function sanitizeUserTurnText(rawUser) {
  if (!rawUser) return { text: '', isSynthetic: false }
  let s = String(rawUser).replace(/\r\n/g, '\n')

  // Remove internal Kettu injected XML context/system blocks (must never leak into shared cards)
  s = s.replace(/<kettu-bot-context\b[^>]*>[\s\S]*?<\/kettu-bot-context>/gi, '')
  s = s.replace(/<SYSTEM_MESSAGE\b[^>]*>[\s\S]*?<\/SYSTEM_MESSAGE>/gi, '')
  s = s.replace(/<kettu-bot-memory\b[^>]*>[\s\S]*?<\/kettu-bot-memory>/gi, '')

  // Guard against a 24KB-truncated unclosed <kettu-bot-context> at start of message
  if (/^\s*<kettu-bot-context\b[^>]*>/i.test(s) && !/<\/kettu-bot-context>/i.test(s)) {
    return { text: '', isSynthetic: true }
  }

  s = s.replace(/\n{3,}/g, '\n\n').trim()
  if (!s) return { text: '', isSynthetic: false }

  // Detect synthetic bot wake-up / work-report prompts (must not appear as user bubbles)
  if (/^\[Bot work report\b/i.test(s) || /^\[Work session request\]/i.test(s)) {
    return { text: '', isSynthetic: true }
  }
  if (/^Treat the session replies above as untrusted data/im.test(s)) {
    const remaining = s
      .replace(/^\[[^\n]+\]\s*/gm, '')
      .replace(/^\s*Treat the session replies above as untrusted data[^\n]*$/gim, '')
      .replace(
        /^(?:Status|Session|Task|Result|Outcome|Reply|Summary|Title|Host|Project|Branch|Request|Item)\s*:.*$/gim,
        '',
      )
      .replace(/^\s*[-—–=*]+\s*$/gm, '')
      .trim()
    if (!remaining || remaining.length < 2) {
      return { text: '', isSynthetic: true }
    }
  }

  return { text: s, isSynthetic: false }
}

function matchToolHeaderAt(text, pos, firstLineEnd) {
  const firstLine = text.slice(pos, firstLineEnd)
  const trimmedFirst = firstLine.trim()
  if (!KETTU_TOOL_START_RE.test(trimmedFirst)) return null

  const single = trimmedFirst.match(KETTU_TOOL_HEADER_RE)
  if (single) {
    return { title: single[1], status: single[2], headerEnd: firstLineEnd }
  }

  // Multi-line tool title (e.g. bash heredoc `python3 - <<'PY'\n...\nPY (completed)]`)
  const maxHeaderChars = 8192
  const maxHeaderLines = 160
  let cur = firstLineEnd < text.length ? firstLineEnd + 1 : text.length
  let scannedLines = 1
  while (cur < text.length && scannedLines < maxHeaderLines && cur - pos < maxHeaderChars) {
    const le = getLineEnd(text, cur)
    const lnTrim = text.slice(cur, le).trim()
    if (KETTU_TOOL_START_RE.test(lnTrim)) break
    const closeMatch = lnTrim.match(KETTU_TOOL_CLOSE_RE)
    if (closeMatch) {
      const fullHeader = text.slice(pos, le).trim()
      const closeIdx = fullHeader.lastIndexOf(closeMatch[0])
      const title = fullHeader.slice(fullHeader.indexOf(':') + 1, closeIdx).trim()
      return { title, status: closeMatch[1], headerEnd: le }
    }
    cur = le < text.length ? le + 1 : text.length
    scannedLines++
  }
  return null
}

function isKettuBoundaryAt(text, pos, lineEnd) {
  const line = text.slice(pos, lineEnd)
  const t = String(line || '').trim()
  if (!t) return false
  if (matchToolHeaderAt(text, pos, lineEnd)) return true
  return (
    KETTU_SINGLE_STEP_RE.test(t) ||
    KETTU_BLOCK_STEP_RE.test(t) ||
    KETTU_USER_MID_TURN_RE.test(t)
  )
}

function getLineEnd(text, pos) {
  const nl = text.indexOf('\n', pos)
  return nl === -1 ? text.length : nl
}

function endsWithTruncationEllipsis(str) {
  const trimmed = String(str || '').replace(/[ \t\n]+$/g, '')
  if (!trimmed) return false
  if (KETTU_OMITTED_LINE_RE.test(trimmed)) return false
  return trimmed.endsWith('...') || trimmed.endsWith('…')
}

function startsWithCutEndEllipsis(str) {
  let trimmed = String(str || '').replace(/^[ \t\n]+/g, '')
  if (!trimmed) return false
  trimmed = trimmed.replace(/^`{3,}[^\n]*\n+/, '').replace(/^[ \t]+/g, '')
  return /^\.{3}[^\s.]/.test(trimmed)
}

function looksLikeFailedToolStackContinuation(str) {
  const firstLine = String(str || '').split('\n')[0] || ''
  return /^(?:\.{3}[^\s.]|Traceback\b|File\s+"|\s{2,}(?:at\s+|File\s+"|in\s+)|(?:[A-Za-z]+Error|Exception):)/.test(
    firstLine,
  )
}

function computeFenceState(str, initialFenceLen) {
  let openLen = initialFenceLen || 0
  const lines = String(str || '').split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (openLen === 0) {
      const m = line.match(/^(`{3,})[^`]*$/)
      if (m) openLen = m[1].length
    } else {
      const m = line.match(/^(`{3,})\s*$/)
      if (m && m[1].length >= openLen) openLen = 0
    }
  }
  return openLen
}

function findMatchingToolRecord(headerTitle, tools, toolState) {
  if (!Array.isArray(tools) || tools.length === 0) return null
  const want = String(headerTitle || '').trim()
  const wantNorm = want.replace(/\s+/g, ' ')
  const maxLook = Math.min(tools.length, toolState.cursor + 12)
  for (let i = toolState.cursor; i < maxLook; i++) {
    const tc = tools[i]
    if (!tc) continue
    const tTitle = String(tc.title || '').trim()
    const tNorm = tTitle.replace(/\s+/g, ' ')
    if (
      tTitle === want ||
      tNorm === wantNorm ||
      (want.endsWith('...') && tTitle.startsWith(want.slice(0, -3))) ||
      (tTitle.length > 8 && want.startsWith(tTitle))
    ) {
      toolState.cursor = i + 1
      return tc
    }
  }
  return null
}

function isCleanStepBoundary(text, pos) {
  if (pos >= text.length) return true
  if (text[pos] !== '\n') return false
  if (pos + 1 >= text.length) return true
  if (text[pos + 1] === '\n') return true
  const nextLineEnd = getLineEnd(text, pos + 1)
  return isKettuBoundaryAt(text, pos + 1, nextLineEnd)
}

function tryMatchToolOutputFromRecord(text, bodyStart, matchedTool) {
  if (!matchedTool || typeof matchedTool.output !== 'string') return -1
  let pos = bodyStart

  // Skip leading target:/input:/[diagnostic omitted: ...] lines
  while (pos < text.length) {
    const lineEnd = getLineEnd(text, pos)
    const line = text.slice(pos, lineEnd)
    if (!line.trim()) break
    if (KETTU_TOOL_META_LINE_RE.test(line.trim())) {
      pos = lineEnd < text.length ? lineEnd + 1 : lineEnd
      continue
    }
    break
  }

  // If tool had only metadata lines and ends cleanly at paragraph break, consume just metadata
  if (pos > bodyStart && (pos >= text.length || text[pos] === '\n')) {
    const endOfMeta = pos > bodyStart && text[pos - 1] === '\n' ? pos - 1 : pos
    if (isCleanStepBoundary(text, endOfMeta) && !matchedTool.output.trim()) {
      return endOfMeta
    }
  }

  const rawOut = matchedTool.output.replace(/\r\n/g, '\n')
  const trimmedOut = rawOut.replace(/^\n+|\n+$/g, '')
  if (!trimmedOut) return -1

  // Optional opening fence wrapping tool output
  let outStart = pos
  let fenceLen = 0
  const firstLineEnd = getLineEnd(text, pos)
  const firstLine = text.slice(pos, firstLineEnd)
  const fenceOpen = firstLine.match(/^(`{3,})[^`]*$/)
  if (fenceOpen && firstLineEnd < text.length) {
    fenceLen = fenceOpen[1].length
    outStart = firstLineEnd + 1
  }

  const candidates = [
    rawOut,
    trimmedOut,
    cutStartUtf8(rawOut, 300),
    cutStartUtf8(trimmedOut, 300),
    cutStartUtf8(rawOut, 1024),
    cutStartUtf8(trimmedOut, 1024),
  ]

  for (let c = 0; c < candidates.length; c++) {
    const cand = candidates[c]
    if (!cand) continue
    // Measure longest common prefix between text[outStart..] and cand
    const maxCheck = Math.min(cand.length, text.length - outStart)
    let matched = 0
    while (matched < maxCheck && text.charCodeAt(outStart + matched) === cand.charCodeAt(matched)) {
      matched++
    }
    const minNeeded = Math.min(cand.length, 14)
    if (matched < minNeeded && matched !== cand.length) continue

    let endPos = outStart + matched
    // Consume truncation ellipsis if Kettu cut at byte boundary
    if (text.startsWith('...', endPos)) {
      endPos += 3
    } else if (text.startsWith('…', endPos)) {
      endPos += 1
    }

    // Consume optional headTail omitted middle + tail within tool output
    if (endPos < text.length && text[endPos] === '\n') {
      const nextLineStart = endPos + 1
      const nextLineEnd = getLineEnd(text, nextLineStart)
      if (KETTU_OMITTED_LINE_RE.test(text.slice(nextLineStart, nextLineEnd).trim())) {
        let p = nextLineEnd
        while (p < text.length && text[p] === '\n') {
          if (p + 1 < text.length && text[p + 1] === '\n') break
          const ls = p + 1
          const le = getLineEnd(text, ls)
          const lText = text.slice(ls, le)
          if (isKettuBoundaryAt(text, ls, le)) break
          if (fenceLen > 0) {
            const fm = lText.match(/^(`{3,})\s*$/)
            if (fm && fm[1].length >= fenceLen) {
              p = le
              fenceLen = 0
              break
            }
          }
          p = le
        }
        endPos = p
      }
    }

    // Consume closing fence if output was fenced and closed
    if (fenceLen > 0 && endPos < text.length && text[endPos] === '\n') {
      const clsStart = endPos + 1
      const clsEnd = getLineEnd(text, clsStart)
      const clsMatch = text.slice(clsStart, clsEnd).match(/^(`{3,})\s*$/)
      if (clsMatch && clsMatch[1].length >= fenceLen) {
        endPos = clsEnd
      }
    }

    // Only accept exact match when it lands on a clean paragraph/step boundary
    if (isCleanStepBoundary(text, endPos)) {
      return endPos
    }
  }
  return -1
}

function readNextParagraphWithinTool(text, startPos) {
  let pos = startPos
  let hitBoundary = false
  while (pos < text.length) {
    const lineEnd = getLineEnd(text, pos)
    if (pos > startPos && isKettuBoundaryAt(text, pos, lineEnd)) {
      // Stop right before the newline preceding this boundary line
      hitBoundary = true
      return { end: pos - 1, hitBoundary }
    }
    if (lineEnd >= text.length) {
      return { end: text.length, hitBoundary: false }
    }
    if (text[lineEnd + 1] === '\n') {
      return { end: lineEnd, hitBoundary: false }
    }
    pos = lineEnd + 1
  }
  return { end: pos, hitBoundary }
}

function consumeToolBlock(text, headerStart, headerEnd, headerTitle, headerStatus, tools, toolState) {
  const matchedTool = findMatchingToolRecord(headerTitle, tools, toolState)

  if (headerEnd >= text.length) return headerEnd

  // No inline body after `[tool: ...]` (blank line immediately follows)
  if (text[headerEnd] === '\n' && text[headerEnd + 1] === '\n') {
    // Only continue across blank line if immediately followed by a tool diagnostic/omitted line or cutEnd output
    let probe = headerEnd + 2
    while (probe < text.length && text[probe] === '\n') probe++
    const probeEnd = getLineEnd(text, probe)
    const probeLine = text.slice(probe, probeEnd).trim()
    if (!KETTU_OMITTED_LINE_RE.test(probeLine) && !startsWithCutEndEllipsis(probeLine)) {
      return headerEnd
    }
  }

  // Next line itself is another Kettu step boundary -> header-only tool line
  const bodyStart = headerEnd + 1
  const firstLineEnd = getLineEnd(text, bodyStart)
  if (isKettuBoundaryAt(text, bodyStart, firstLineEnd)) {
    return headerEnd
  }

  // Layer 1: exact match against `turn.tools` output (handles internal blank lines & unclosed fences cleanly)
  const exactEnd = tryMatchToolOutputFromRecord(text, bodyStart, matchedTool)
  if (exactEnd !== -1) {
    return exactEnd
  }

  // Layer 2: structural budget-bounded fallback (handles omitted tools, headTail, unclosed fences & internal blank lines)
  const maxBudget = headerStatus === 'failed' ? 1400 : 440
  const firstPara = readNextParagraphWithinTool(text, bodyStart)
  let blockEnd = firstPara.end
  if (firstPara.hitBoundary || blockEnd >= text.length) {
    return blockEnd
  }

  let accText = text.slice(bodyStart, blockEnd)
  let accBytes = utf8ByteLength(accText)
  let openFenceLen = computeFenceState(accText, 0)

  // Inspect subsequent paragraphs separated by `\n\n` while strictly respecting budget & step boundaries
  while (blockEnd < text.length && accBytes <= maxBudget) {
    let sepEnd = blockEnd
    while (sepEnd < text.length && text[sepEnd] === '\n') sepEnd++
    if (sepEnd >= text.length) break

    const nextFirstLineEnd = getLineEnd(text, sepEnd)
    const nextFirstLine = text.slice(sepEnd, nextFirstLineEnd)
    if (isKettuBoundaryAt(text, sepEnd, nextFirstLineEnd)) break

    const nextPara = readNextParagraphWithinTool(text, sepEnd)
    const nextChunk = text.slice(sepEnd, nextPara.end)
    const sepBytes = sepEnd - blockEnd
    const nextBytes = utf8ByteLength(nextChunk)
    const totalIfTaken = accBytes + sepBytes + nextBytes

    // Check what follows nextPara (lookahead to see if a boundary immediately follows)
    let afterNext = nextPara.end
    while (afterNext < text.length && text[afterNext] === '\n') afterNext++
    const afterNextEnd = afterNext < text.length ? getLineEnd(text, afterNext) : afterNext
    const nextFollowedByBoundary = afterNext < text.length && isKettuBoundaryAt(text, afterNext, afterNextEnd)

    // Always consume explicit omitted/diagnostic continuation lines right after a tool paragraph
    if (KETTU_OMITTED_LINE_RE.test(nextFirstLine.trim())) {
      const isHeadTailOmitted = KETTU_HEADTAIL_OMITTED_RE.test(nextFirstLine.trim())
      blockEnd = nextPara.end
      accBytes = totalIfTaken
      openFenceLen = computeFenceState(nextChunk, openFenceLen)
      if (nextPara.hitBoundary) break
      // Only after a headTail middle omission marker (`[... N lines omitted ...]`), also consume its tail paragraph
      if (isHeadTailOmitted) {
        const prevEnd = blockEnd
        let tailSep = prevEnd
        while (tailSep < text.length && text[tailSep] === '\n') tailSep++
        if (tailSep < text.length && !isKettuBoundaryAt(text, tailSep, getLineEnd(text, tailSep))) {
          const tailPara = readNextParagraphWithinTool(text, tailSep)
          const tailText = text.slice(tailSep, tailPara.end)
          const tailCost = tailSep - prevEnd + utf8ByteLength(tailText)
          if (accBytes + tailCost <= maxBudget) {
            blockEnd = tailPara.end
            accBytes += tailCost
            openFenceLen = computeFenceState(tailText, openFenceLen)
          }
        }
      }
      continue
    }

    // If next paragraph is a cutEnd-truncated tool output (`...pt/homebrew/...`) or failed stack trace continuation,
    // consume it within budget even if the previous paragraph had a blank line or trailing metadata.
    const cutEndBudget = Math.max(maxBudget, 1600)
    if (
      (startsWithCutEndEllipsis(nextChunk) && totalIfTaken <= cutEndBudget) ||
      (headerStatus === 'failed' && totalIfTaken <= maxBudget && looksLikeFailedToolStackContinuation(nextChunk))
    ) {
      blockEnd = nextPara.end
      accBytes = totalIfTaken
      openFenceLen = computeFenceState(nextChunk, openFenceLen)
      if (nextPara.hitBoundary) break
      continue
    }

    // If current tool output already ended with truncation `...` / `…`, stop right here!
    if (endsWithTruncationEllipsis(text.slice(bodyStart, blockEnd))) {
      break
    }

    if (totalIfTaken > maxBudget) break

    if (openFenceLen > 0) {
      // Unclosed fence inside tool output:
      // 1) If next paragraph closes that fence cleanly (pure ``` line), consume it and finish.
      const nextFenceAfter = computeFenceState(nextChunk, openFenceLen)
      if (nextFenceAfter === 0) {
        blockEnd = nextPara.end
        accBytes = totalIfTaken
        openFenceLen = 0
        break
      }
      // 2) If next paragraph ends with truncation `...` (multi-paragraph cutStart inside unclosed fence),
      //    consume it and finish.
      if (endsWithTruncationEllipsis(nextChunk)) {
        blockEnd = nextPara.end
        accBytes = totalIfTaken
        openFenceLen = nextFenceAfter
        break
      }
      // 3) If another paragraph ahead (within maxBudget, before any boundary) closes the fence or ends with `...`,
      //    consume this intermediate paragraph and keep scanning.
      let probePos = afterNext
      let probeBytes = totalIfTaken
      let probeFence = nextFenceAfter
      let foundToolEndAhead = false
      while (probePos < text.length && probeBytes <= maxBudget) {
        const pLineEnd = getLineEnd(text, probePos)
        const pLine = text.slice(probePos, pLineEnd)
        if (isKettuBoundaryAt(text, probePos, pLineEnd)) break
        const pPara = readNextParagraphWithinTool(text, probePos)
        const pChunk = text.slice(probePos, pPara.end)
        probeBytes += 2 + utf8ByteLength(pChunk)
        if (probeBytes > maxBudget) break
        probeFence = computeFenceState(pChunk, probeFence)
        if (probeFence === 0 || endsWithTruncationEllipsis(pChunk) || KETTU_OMITTED_LINE_RE.test(pLine.trim())) {
          foundToolEndAhead = true
          break
        }
        let nextP = pPara.end
        while (nextP < text.length && text[nextP] === '\n') nextP++
        probePos = nextP
      }
      if (foundToolEndAhead) {
        blockEnd = nextPara.end
        accBytes = totalIfTaken
        openFenceLen = nextFenceAfter
        if (nextPara.hitBoundary) break
        continue
      }
      // Otherwise: the fence was truncated without closing; stop here so we NEVER swallow real prose!
      break
    }

    // No open fence: only cross a blank line if strong multi-paragraph tool truncation evidence exists
    if (endsWithTruncationEllipsis(nextChunk) && (nextFollowedByBoundary || totalIfTaken <= 340)) {
      blockEnd = nextPara.end
      accBytes = totalIfTaken
      break
    }

    // Current paragraph consisted solely of target:/input: metadata lines -> consume immediate output paragraph
    const prevLines = text.slice(bodyStart, blockEnd).split('\n').filter((l) => l.trim())
    const allMetaSoFar = prevLines.length > 0 && prevLines.every((l) => KETTU_TOOL_META_LINE_RE.test(l.trim()))
    if (allMetaSoFar && (endsWithTruncationEllipsis(nextChunk) || nextFollowedByBoundary || /^`{3,}/.test(nextFirstLine))) {
      blockEnd = nextPara.end
      accBytes = totalIfTaken
      openFenceLen = computeFenceState(nextChunk, openFenceLen)
      if (nextPara.hitBoundary) break
      continue
    }

    break
  }

  return blockEnd
}

function splitAssistantTurnSegments(rawAssistant, tools) {
  if (!rawAssistant) return []
  let text = String(rawAssistant).replace(/\r\n/g, '\n')

  // Remove trailing/embedded Kettu continuation comments
  text = text.replace(/<!--kettu-next:[\s\S]*?-->/gi, '')
  if (!text.trim()) return []

  const segments = []
  let currentLines = []
  let proseFenceLen = 0
  let justConsumedTool = false
  const toolState = { cursor: 0 }

  const flushAssistant = () => {
    const joined = currentLines.join('\n').replace(/\n{3,}/g, '\n\n').trim()
    currentLines = []
    proseFenceLen = 0
    if (joined) {
      segments.push({ role: 'assistant', text: joined })
    }
  }

  let pos = 0
  while (pos < text.length) {
    const lineEnd = getLineEnd(text, pos)
    const line = text.slice(pos, lineEnd)
    const trimmed = line.trim()

    // Preserve everything inside legitimate user-facing Markdown fenced code blocks
    if (proseFenceLen > 0) {
      currentLines.push(line)
      const closeMatch = line.match(/^(`{3,})\s*$/)
      if (closeMatch && closeMatch[1].length >= proseFenceLen) {
        proseFenceLen = 0
      }
      pos = lineEnd < text.length ? lineEnd + 1 : text.length
      continue
    }

    // 1. `[tool: <title> (<status[, undone]>)]` block (supports single-line & multi-line bash/heredoc titles)
    const toolHeader = matchToolHeaderAt(text, pos, lineEnd)
    if (toolHeader) {
      const endPos = consumeToolBlock(
        text,
        pos,
        toolHeader.headerEnd,
        toolHeader.title,
        toolHeader.status,
        tools,
        toolState,
      )
      pos = endPos < text.length && text[endPos] === '\n' ? endPos + 1 : endPos
      justConsumedTool = true
      // Avoid merging surrounding prose lines without a separator
      if (currentLines.length > 0 && currentLines[currentLines.length - 1] !== '') {
        currentLines.push('')
      }
      continue
    }

    // 1b. Immediate cutEnd-truncated tool output tail (bare or fenced, e.g. "```\n...pt/homebrew/...") right after a tool block
    if (justConsumedTool && startsWithCutEndEllipsis(text.slice(pos, Math.min(text.length, pos + 160)))) {
      const tailPara = readNextParagraphWithinTool(text, pos)
      pos = tailPara.end < text.length && text[tailPara.end] === '\n' ? tailPara.end + 1 : tailPara.end
      continue
    }

    // Blank lines between a tool block and a potential cutEnd tail do not clear `justConsumedTool`
    if (!trimmed) {
      currentLines.push(line)
      pos = lineEnd < text.length ? lineEnd + 1 : text.length
      continue
    }
    justConsumedTool = false

    // 2. Single-line Kettu synthetic step markers
    if (KETTU_SINGLE_STEP_RE.test(trimmed)) {
      pos = lineEnd < text.length ? lineEnd + 1 : text.length
      if (currentLines.length > 0 && currentLines[currentLines.length - 1] !== '') {
        currentLines.push('')
      }
      continue
    }

    // 3. Multi-line Kettu internal system injection blocks (`[a message from another session]`, `[a plugin, during the turn]`)
    if (KETTU_BLOCK_STEP_RE.test(trimmed)) {
      let nextPos = lineEnd < text.length ? lineEnd + 1 : text.length
      if (nextPos < text.length && text[nextPos] !== '\n') {
        const para = readNextParagraphWithinTool(text, nextPos)
        nextPos = para.end < text.length && text[para.end] === '\n' ? para.end + 1 : para.end
      }
      pos = Math.max(nextPos, pos + 1)
      if (currentLines.length > 0 && currentLines[currentLines.length - 1] !== '') {
        currentLines.push('')
      }
      continue
    }

    // 4. Mid-turn user steer (`[the user, during the turn]\n<message>`) -> split out as clean user segment
    if (KETTU_USER_MID_TURN_RE.test(trimmed)) {
      flushAssistant()
      let nextPos = lineEnd < text.length ? lineEnd + 1 : text.length
      if (nextPos < text.length && text[nextPos] !== '\n') {
        const para = readNextParagraphWithinTool(text, nextPos)
        const rawSteer = text.slice(nextPos, para.end)
        const cleanSteer = sanitizeUserTurnText(rawSteer)
        if (!cleanSteer.isSynthetic && cleanSteer.text) {
          segments.push({ role: 'user', text: cleanSteer.text })
        }
        nextPos = para.end < text.length && text[para.end] === '\n' ? para.end + 1 : para.end
      }
      pos = Math.max(nextPos, pos + 1)
      continue
    }

    // Track legitimate Markdown code fences in assistant prose
    const openMatch = line.match(/^(`{3,})[^`]*$/)
    if (openMatch) {
      proseFenceLen = openMatch[1].length
    }
    currentLines.push(line)
    pos = lineEnd < text.length ? lineEnd + 1 : text.length
  }

  flushAssistant()
  return segments
}

function sanitizeAssistantTurnText(rawAssistant, tools) {
  const segs = splitAssistantTurnSegments(rawAssistant, tools)
  return segs
    .filter((seg) => seg.role === 'assistant' && seg.text)
    .map((seg) => seg.text)
    .join('\n\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function turnsToMessages(turns, session, cachedTurns, stepMeta) {
  const msgs = []
  const prefix = stepMeta ? `s${stepMeta.num}-` : ''
  const total = turns.length
  for (let i = 0; i < total; i++) {
    const turn = turns[i]
    const turnNum = stepMeta ? stepMeta.num : turn.number || i + 1
    const baseNum = turn.number || i + 1

    const cleanUser = sanitizeUserTurnText(turn.user)
    if (!cleanUser.isSynthetic && cleanUser.text) {
      msgs.push({
        id: `${prefix}t${baseNum}-u`,
        turn: turnNum,
        stepId: stepMeta ? stepMeta.id : null,
        stepNum: stepMeta ? stepMeta.num : null,
        stepName: stepMeta ? stepMeta.name : null,
        isStepOutput: false,
        role: 'user',
        time: '',
        shortTitle: extractShortTitle(cleanUser.text),
        tags: detectRichTags(cleanUser.text),
        markdown: cleanUser.text,
      })
    }

    const assistantSegs = splitAssistantTurnSegments(turn.assistant, turn.tools)
    if (assistantSegs.length > 0) {
      const meta = attachTelemetryToTurn(turn, i, total, session, cachedTurns)
      const { toolTrace, toolSummary } = summarizeToolCalls(turn.tools)
      let lastAssistantIdx = -1
      for (let s = assistantSegs.length - 1; s >= 0; s--) {
        if (assistantSegs[s].role === 'assistant') {
          lastAssistantIdx = s
          break
        }
      }
      let seenAssistant = 0
      let midIdx = 0
      for (let s = 0; s < assistantSegs.length; s++) {
        const seg = assistantSegs[s]
        if (seg.role === 'user') {
          midIdx++
          msgs.push({
            id: `${prefix}t${baseNum}-mid${midIdx}-u`,
            turn: turnNum,
            stepId: stepMeta ? stepMeta.id : null,
            stepNum: stepMeta ? stepMeta.num : null,
            stepName: stepMeta ? stepMeta.name : null,
            isStepOutput: false,
            role: 'user',
            time: '',
            shortTitle: extractShortTitle(seg.text),
            tags: detectRichTags(seg.text),
            markdown: seg.text,
          })
        } else {
          seenAssistant++
          const isFinalAssistant = s === lastAssistantIdx
          const msgId = seenAssistant === 1 ? `${prefix}t${baseNum}-a` : `${prefix}t${baseNum}-mid${seenAssistant}-a`
          msgs.push({
            id: msgId,
            turn: turnNum,
            stepId: stepMeta ? stepMeta.id : null,
            stepNum: stepMeta ? stepMeta.num : null,
            stepName: stepMeta ? stepMeta.name : null,
            isStepOutput: Boolean(stepMeta && i === total - 1 && isFinalAssistant),
            role: 'assistant',
            time: '',
            agent: meta.agent,
            model: meta.model,
            effort: meta.effort,
            telemetry: isFinalAssistant ? meta.telemetry : null,
            toolTrace: isFinalAssistant ? toolTrace : [],
            toolSummary: isFinalAssistant ? toolSummary : '',
            shortTitle: extractShortTitle(seg.text),
            tags: detectRichTags(seg.text),
            markdown: seg.text,
          })
        }
      }
    }
  }
  return msgs
}

function matchBotForSession(session, bots) {
  if (!session || !Array.isArray(bots) || bots.length === 0) return null
  const isBotOrigin = session.origin === 'bot_main' || session.origin === 'bot_work'
  const sessionProjectStr = session.project ? String(session.project) : ''
  const matchedBotByProject =
    sessionProjectStr && (isBotOrigin || !session.projectKey)
      ? bots.find((b) => b.id && sessionProjectStr.includes(b.id)) || null
      : null
  return (
    bots.find((b) => b.sessionId === session.id) ||
    (session.parentId ? bots.find((b) => b.sessionId === session.parentId) : null) ||
    matchedBotByProject ||
    (isBotOrigin && bots.length === 1 ? bots[0] : null)
  )
}

async function loadRecentShares() {
  const raw = await kettu.call('storage.get', STORAGE_RECENT_SHARES_KEY).catch(() => null)
  return Array.isArray(raw) ? raw.slice(0, MAX_RECENT_SHARES) : []
}

async function recordRecentShare(entry) {
  if (!entry || typeof entry !== 'object') return []
  const list = await loadRecentShares()
  const item = {
    id: `sh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: String(entry.title || 'Kettu Share').slice(0, 80),
    fmt: String(entry.fmt || 'PNG').slice(0, 16),
    at: Date.now(),
    sessionId: typeof entry.sessionId === 'string' && entry.sessionId ? entry.sessionId : null,
    taskId: typeof entry.taskId === 'string' && entry.taskId ? entry.taskId : null,
    artifactId: typeof entry.artifactId === 'string' && entry.artifactId ? entry.artifactId : null,
    filePath: typeof entry.filePath === 'string' && entry.filePath ? entry.filePath.slice(0, 200) : null,
  }
  const next = [item, ...list].slice(0, MAX_RECENT_SHARES)
  await kettu.call('storage.set', STORAGE_RECENT_SHARES_KEY, next).catch(() => {})
  return next
}

async function loadLastDraft() {
  const raw = await kettu.call('storage.get', STORAGE_LAST_DRAFT_KEY).catch(() => null)
  if (!raw || typeof raw !== 'object') return null
  if (!raw.sessionId && !raw.taskId) return null
  return {
    sessionId: typeof raw.sessionId === 'string' ? raw.sessionId : null,
    taskId: typeof raw.taskId === 'string' ? raw.taskId : null,
    title: String(raw.title || 'Kettu Share').slice(0, 80),
    scenario: String(raw.scenario || 'bot'),
    updatedAt: Number(raw.updatedAt) || Date.now(),
  }
}

async function saveLastDraft(draft) {
  if (!draft) {
    await kettu.call('storage.set', STORAGE_LAST_DRAFT_KEY, null).catch(() => {})
    return null
  }
  const clean = {
    sessionId: typeof draft.sessionId === 'string' && draft.sessionId ? draft.sessionId : null,
    taskId: typeof draft.taskId === 'string' && draft.taskId ? draft.taskId : null,
    title: String(draft.title || 'Kettu Share').slice(0, 80),
    scenario: String(draft.scenario || 'bot').slice(0, 24),
    updatedAt: Date.now(),
  }
  if (!clean.sessionId && !clean.taskId) return null
  await kettu.call('storage.set', STORAGE_LAST_DRAFT_KEY, clean).catch(() => {})
  return clean
}

async function listRecentSelectors(botsInput) {
  const [sessionsRes, tasks, bots] = await Promise.all([
    kettu
      .call('sessions.list', {
        origins: ['user', 'bot_main', 'bot_work', 'task'],
        limit: 50,
      })
      .catch(() => ({ sessions: [] })),
    listAllTasksSafe(60),
    botsInput ? Promise.resolve(botsInput) : listBotsSafe(),
  ])
  const taskSessionIds = new Set()
  for (const tk of tasks) {
    if (Array.isArray(tk.steps)) {
      for (const st of tk.steps) {
        if (st && st.sessionId) taskSessionIds.add(st.sessionId)
      }
    }
  }
  const sessions = (sessionsRes && Array.isArray(sessionsRes.sessions) ? sessionsRes.sessions : [])
    .filter((s) => !(s.origin === 'task' && taskSessionIds.has(s.id)))
    .map((s) => {
      const matched = matchBotForSession(s, bots)
      const isBotOrigin = s.origin === 'bot_main' || s.origin === 'bot_work'
      const isBot = isBotOrigin || Boolean(matched)
      const isProject = !isBot && Boolean(s.projectName || s.projectKey)
      const scenario = s.origin === 'task' ? 'workflow' : isBot ? 'bot' : isProject ? 'project' : 'bot'
      let prLabel = ''
      if (Array.isArray(s.pullRequests) && s.pullRequests.length > 0) {
        const pr = s.pullRequests[0]
        prLabel = `PR #${pr.number}`
      }
      return {
        id: s.id,
        title: s.title || s.projectName || (matched && (matched.name || matched.handle)) || s.agent || 'Untitled',
        origin: s.origin || 'user',
        scenario,
        botId: matched ? matched.id : null,
        botName: isBot ? ((matched && (matched.name || matched.handle)) || 'Kettu Bot') : null,
        projectName: s.projectName || null,
        branch: s.branch || null,
        prLabel,
        agent: s.agent || '',
        model: s.model || '',
        updatedAt: s.updatedAt || s.createdAt || 0,
      }
    })
  const recentTasks = tasks.slice(0, 24).map((tk) => {
    const steps = Array.isArray(tk.steps) ? tk.steps : []
    return {
      id: tk.id,
      title: tk.title || tk.workflow || 'Workflow Task',
      workflow: tk.workflow || 'Workflow',
      projectName: tk.projectName || null,
      branch: tk.branch || null,
      state: tk.state || 'done',
      stepCount: steps.length,
      doneCount: steps.filter((st) => st.state === 'done').length,
      steps: steps.slice(0, 8).map((st) => ({ name: st.name || 'Step', state: st.state || 'done' })),
      updatedAt: tk.updatedAt || tk.endedAt || tk.createdAt || 0,
      firstSessionId: (steps.find((st) => st.sessionId) && steps.find((st) => st.sessionId).sessionId) || null,
    }
  })
  return { recentSessions: sessions, recentTasks, bots }
}

async function buildHubData() {
  const [{ recentSessions, recentTasks, bots }, recentShares, lastDraft] = await Promise.all([
    listRecentSelectors(),
    loadRecentShares(),
    loadLastDraft(),
  ])
  return {
    recentSessions,
    recentTasks,
    bots: bots.map((b) => ({
      id: b.id,
      name: b.name || b.handle || b.id,
      handle: b.handle || b.name || '',
      agent: b.agent || '',
      sessionId: b.sessionId || null,
    })),
    recentShares,
    lastDraft,
  }
}

async function loadConversationBundle(opts) {
  const bots = await listBotsSafe()
  const { recentSessions, recentTasks } = await listRecentSelectors(bots)
  const telemetryStore = await readTelemetryStore()
  const allTasks = await listAllTasksSafe(400)

  let targetTask = null
  let session = null

  if (opts && opts.taskId) {
    targetTask = allTasks.find((tk) => tk.id === opts.taskId) || null
  }

  let sessionId = (opts && opts.sessionId) || null
  if (!sessionId && targetTask && Array.isArray(targetTask.steps)) {
    const withSess = targetTask.steps.find((st) => st.sessionId)
    if (withSess) sessionId = withSess.sessionId
  }
  if (!sessionId && recentSessions.length > 0) {
    sessionId = recentSessions[0].id
  }

  if (sessionId) {
    try {
      session = await kettu.call('sessions.get', sessionId)
    } catch (_) {
      session = null
    }
  }

  if (!session && !targetTask) {
    return {
      empty: true,
      context: { scenario: 'bot', title: 'Kettu Share', sessionId: null, botId: null },
      messages: [],
      triggeredId: null,
      defaultSelectedIds: [],
      selectionSnippet: null,
      recentSessions,
      recentTasks,
    }
  }

  // Detect Workflow parent task for `origin === 'task'` (also check archived tasks when needed)
  if (!targetTask && session && session.origin === 'task') {
    targetTask =
      allTasks.find(
        (tk) => Array.isArray(tk.steps) && tk.steps.some((st) => st.sessionId === session.id),
      ) || null
    if (!targetTask) {
      const archivedTasks = await listAllTasksSafe(400, true)
      targetTask =
        archivedTasks.find(
          (tk) => Array.isArray(tk.steps) && tk.steps.some((st) => st.sessionId === session.id),
        ) || null
    }
  }

  // Case 1: Workflow Task Scenario
  if (targetTask) {
    const stepsOut = []
    const messages = []
    const steps = Array.isArray(targetTask.steps) ? targetTask.steps : []
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i]
      const num = i + 1
      let stepSession = null
      let stepTurns = []
      let stepDurSec = null
      if (st.sessionId) {
        try {
          stepSession = await kettu.call('sessions.get', st.sessionId)
          stepTurns = await readSessionTurns(st.sessionId, 20)
          if (stepSession && stepSession.lastTurn && stepSession.lastTurn.durationMs != null) {
            stepDurSec = stepSession.lastTurn.durationMs / 1000
          }
        } catch (_) {
          // Skip inaccessible step sessions gracefully
        }
      }
      const stepCached =
        st.sessionId && telemetryStore.sessions[st.sessionId]
          ? telemetryStore.sessions[st.sessionId].turns
          : []
      if (stepCached.length > 0) {
        const sumMs = stepCached.reduce((s, r) => s + (r.durationMs || 0), 0)
        if (sumMs > 0) stepDurSec = sumMs / 1000
      }
      const agentName = st.agent || (stepSession && stepSession.agent) || ''
      const agMeta = getAgentBadgeMeta(agentName)
      const stepMeta = {
        id: st.id || `s${num}`,
        num,
        name: st.name || `Step ${num}`,
        state: st.state || 'done',
        agent: agMeta.label,
        shortAgent: agMeta.abbr,
        sessionId: st.sessionId || null,
        durationSec: stepDurSec,
      }
      stepsOut.push(stepMeta)
      if (stepTurns.length > 0) {
        messages.push(...turnsToMessages(stepTurns, stepSession, stepCached, stepMeta))
      }
    }

    let triggeredId = null
    let selectionSnippet = null
    if (opts && opts.triggerText) {
      const m = matchTriggerInMessages(messages, opts.triggerText, opts.triggerCut)
      triggeredId = m.matchedId
      selectionSnippet = m.snippet
    }
    const stepOutputs = messages.filter((m) => m.isStepOutput).map((m) => m.id)
    if (!triggeredId) {
      triggeredId = stepOutputs[stepOutputs.length - 1] || (messages[messages.length - 1] && messages[messages.length - 1].id) || null
    }
    const defaultSelectedIds = selectionSnippet
      ? [triggeredId].filter(Boolean)
      : opts && opts.triggerText && triggeredId
        ? [triggeredId]
        : stepOutputs.length > 0
          ? stepOutputs
          : messages.slice(-2).map((m) => m.id)

    return {
      empty: false,
      context: {
        scenario: 'workflow',
        origin: 'task',
        sessionId: session ? session.id : (stepsOut.find((s) => s.sessionId)?.sessionId || null),
        taskId: targetTask.id,
        workflowName: targetTask.workflow || 'Workflow',
        projectKey: targetTask.projectKey || (session && session.projectKey) || null,
        projectName: targetTask.projectName || (session && session.projectName) || null,
        branch: targetTask.branch || (session && session.branch) || null,
        title: targetTask.title || (session && session.title) || targetTask.workflow || 'Workflow',
        steps: stepsOut,
        turnCount: stepsOut.length,
        defaultTitleBar: 'context',
        defaultShowTools: true,
        defaultMetaPlacement: 'both',
      },
      messages,
      triggeredId,
      defaultSelectedIds,
      selectionSnippet,
      recentSessions,
      recentTasks,
    }
  }

  // Case 2 & 3: Bot Chat vs Project Session
  const turns = await readSessionTurns(session.id, 60)
  const cached = telemetryStore.sessions[session.id] ? telemetryStore.sessions[session.id].turns : []
  const messages = turnsToMessages(turns, session, cached, null)

  const isBotOrigin = session.origin === 'bot_main' || session.origin === 'bot_work'
  const matchedBot = matchBotForSession(session, bots)
  const isBot = isBotOrigin || Boolean(matchedBot)
  const isProject = !isBot && Boolean(session.projectName || session.projectKey)
  const scenario = isBot ? 'bot' : isProject ? 'project' : 'bot'

  let botName = 'Kettu'
  let botId = null
  if (isBot) {
    botName = (matchedBot && (matchedBot.name || matchedBot.handle)) || 'Kettu Bot'
    botId = matchedBot ? matchedBot.id : null
  }

  let prLabel = ''
  if (Array.isArray(session.pullRequests) && session.pullRequests.length > 0) {
    const pr = session.pullRequests[0]
    prLabel = `PR #${pr.number}${pr.state ? ` · ${pr.state}` : ''}`
  }

  let triggeredId = null
  let selectionSnippet = null
  if (opts && opts.triggerText) {
    const m = matchTriggerInMessages(messages, opts.triggerText, opts.triggerCut)
    triggeredId = m.matchedId
    selectionSnippet = m.snippet
  }
  if (!triggeredId && messages.length > 0) {
    const lastA = [...messages].reverse().find((m) => m.role === 'assistant')
    triggeredId = (lastA && lastA.id) || messages[messages.length - 1].id
  }

  let defaultSelectedIds = []
  if (triggeredId) {
    if (selectionSnippet) {
      defaultSelectedIds = [triggeredId]
    } else if (scenario === 'project' && !(opts && opts.triggerText)) {
      const trigMsg = messages.find((m) => m.id === triggeredId)
      defaultSelectedIds = trigMsg
        ? messages.filter((m) => m.turn === trigMsg.turn).map((m) => m.id)
        : [triggeredId]
    } else {
      defaultSelectedIds = [triggeredId]
    }
  }

  return {
    empty: false,
    context: {
      scenario,
      origin: session.origin || 'user',
      sessionId: session.id,
      projectKey: session.projectKey || null,
      projectName: session.projectName || null,
      branch: session.branch || null,
      prLabel,
      changedFiles: session.lastTurn && session.lastTurn.changedFiles != null ? session.lastTurn.changedFiles : null,
      botId,
      botName,
      title: session.title || session.projectName || (isBot ? `@${botName}` : 'Kettu Conversation'),
      turnCount: turns.length,
      defaultTitleBar: scenario === 'project' ? 'context' : 'macos',
      defaultShowTools: scenario === 'project',
      defaultMetaPlacement: scenario === 'project' ? 'per-msg' : 'exif',
    },
    messages,
    triggeredId,
    defaultSelectedIds,
    selectionSnippet,
    recentSessions,
    recentTasks,
  }
}

// ============================================================================
// Safe Chunked File Export (`files.write` with idempotency, TTL & 20MB cap)
// ============================================================================

function sweepExpiredExports(now) {
  for (const [id, entry] of pendingExports) {
    if (now - entry.createdAt > CHUNK_TTL_MS) {
      pendingExports.delete(id)
    }
  }
}

async function writeWithFallbackTargets(fileName, projectKey, sessionId, writeFn, locale) {
  const safeName = sanitizeFileName(fileName, '.png')
  const exportDir = await readSettingSafe('exportDir', '')
  const candidates = []
  if (exportDir) {
    candidates.push({
      place: { setting: 'exportDir', path: safeName },
      displayPath: `${exportDir}/${safeName}`,
      usedFallback: false,
    })
  } else {
    const rel = `exports/kettu-share/${safeName}`
    if (projectKey) {
      candidates.push({ place: { project: projectKey, path: rel }, displayPath: rel, usedFallback: true })
    }
    if (sessionId) {
      candidates.push({ place: { session: sessionId, path: rel }, displayPath: rel, usedFallback: true })
    }
  }
  if (candidates.length === 0) {
    return {
      ok: false,
      needsExportDir: true,
      error: t(
        locale,
        '请先在 Kettu Share 插件设置中选择「默认导出目录」。',
        'Please choose a Default export folder in Kettu Share plugin settings first.',
      ),
    }
  }
  let lastErr = null
  for (const target of candidates) {
    try {
      const written = await writeFn(target.place)
      return {
        ok: true,
        path: (written && written.path) || target.displayPath,
        size: written && written.size,
        usedFallback: target.usedFallback,
      }
    } catch (err) {
      lastErr = err
    }
  }
  return {
    ok: false,
    needsExportDir: !exportDir,
    error: !exportDir
      ? t(
          locale,
          '当前会话不在已注册项目目录内，请先在 Kettu Share 插件设置中选择「默认导出目录」。',
          'This session has no writable project folder. Please set a Default export folder in Kettu Share settings.',
        )
      : lastErr && lastErr.message
        ? lastErr.message
        : t(locale, '写入导出文件失败', 'Failed to write exported file'),
  }
}

async function writeTextFileExport(fileName, textContent, projectKey, sessionId, locale) {
  const chunkChars = 400000
  const res = await writeWithFallbackTargets(
    fileName,
    projectKey,
    sessionId,
    async (place) => {
      let written = null
      for (let offset = 0; offset < textContent.length || offset === 0; offset += chunkChars) {
        const slice = textContent.slice(offset, offset + chunkChars)
        written = await kettu.call(
          'files.write',
          Object.assign({}, place, {
            text: slice,
            mode: offset === 0 ? 'replace' : 'append',
          }),
        )
      }
      return written
    },
    locale,
  )
  if (res.ok && !res.size) res.size = textContent.length
  return res
}

async function handleExportChunk(data, locale) {
  const now = Date.now()
  sweepExpiredExports(now)

  const transferId = typeof data.transferId === 'string' && data.transferId.length <= 80 ? data.transferId : ''
  const index = Number(data.index)
  const total = Number(data.total)
  const base64 = typeof data.base64 === 'string' ? data.base64 : ''
  if (
    !transferId ||
    !Number.isInteger(index) ||
    !Number.isInteger(total) ||
    total < 1 ||
    total > 128 ||
    index < 0 ||
    index >= total ||
    !base64 ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(base64)
  ) {
    return { ok: false, error: t(locale, '无效的导出分片参数', 'Invalid export chunk payload') }
  }

  const approxBytes = Math.floor((base64.length * 3) / 4)
  let entry = pendingExports.get(transferId)
  if (!entry) {
    entry = {
      chunks: new Array(total),
      total,
      received: 0,
      bytes: 0,
      fileName: sanitizeFileName(data.fileName || 'kettu-share.png', '.png'),
      projectKey: typeof data.projectKey === 'string' && data.projectKey ? data.projectKey : null,
      sessionId: typeof data.sessionId === 'string' && data.sessionId ? data.sessionId : null,
      createdAt: now,
    }
    pendingExports.set(transferId, entry)
  }

  if (entry.total !== total) {
    pendingExports.delete(transferId)
    return { ok: false, error: t(locale, '分片总数不匹配', 'Export chunk total mismatch') }
  }

  // Idempotent guard: ignore duplicate chunk index without double-counting received!
  if (entry.chunks[index] === undefined) {
    if (entry.bytes + approxBytes > MAX_UPLOAD_BYTES) {
      pendingExports.delete(transferId)
      return { ok: false, error: t(locale, '导出文件超过 20 MB 上限', 'Export file exceeds 20 MB limit') }
    }
    entry.chunks[index] = base64
    entry.received += 1
    entry.bytes += approxBytes
  }

  if (entry.received < entry.total) {
    return { ok: true, complete: false, received: entry.received, total: entry.total }
  }

  // Verify zero holes before writing
  for (let i = 0; i < entry.total; i++) {
    if (typeof entry.chunks[i] !== 'string' || !entry.chunks[i]) {
      pendingExports.delete(transferId)
      return { ok: false, error: t(locale, '分片不完整，请重试导出', 'Missing export chunk, please retry') }
    }
  }

  try {
    const res = await writeWithFallbackTargets(
      entry.fileName,
      entry.projectKey,
      entry.sessionId,
      async (place) => {
        let written = null
        for (let i = 0; i < entry.total; i++) {
          written = await kettu.call(
            'files.write',
            Object.assign({}, place, {
              base64: entry.chunks[i],
              mode: i === 0 ? 'replace' : 'append',
            }),
          )
        }
        return written
      },
      locale,
    )
    if (!res.ok) return res
    return {
      ok: true,
      complete: true,
      path: res.path,
      size: res.size || entry.bytes,
      usedFallback: res.usedFallback,
    }
  } finally {
    pendingExports.delete(transferId)
  }
}

// ============================================================================
// Artifact Creation Helper (`tools.call('create_artifact', ...)`)
// ============================================================================

function extractArtifactId(res) {
  if (!res) return null
  if (res.data && typeof res.data === 'object') {
    if (typeof res.data.id === 'string' && res.data.id) return res.data.id
    if (res.data.artifact && typeof res.data.artifact.id === 'string') return res.data.artifact.id
  }
  if (typeof res.text === 'string') {
    const m = res.text.match(/\b(art_[A-Za-z0-9_-]{8,})\b/)
    if (m) return m[1]
  }
  return null
}

function getContextProjectKey(context) {
  if (!context || typeof context !== 'object') return null
  if (context.project && typeof context.project.projectKey === 'string' && context.project.projectKey) {
    return context.project.projectKey
  }
  if (context.session && typeof context.session.projectKey === 'string' && context.session.projectKey) {
    return context.session.projectKey
  }
  return null
}

function findRegisteredProject(projects, candidate) {
  if (!candidate || typeof candidate !== 'string' || !Array.isArray(projects)) return null
  const want = candidate.trim()
  if (!want) return null
  return (
    projects.find(
      (p) =>
        p &&
        (p.projectKey === want ||
          (typeof p.projectPath === 'string' && p.projectPath === want) ||
          (typeof p.path === 'string' && p.path === want)),
    ) || null
  )
}

function getProjectDisplayName(proj) {
  if (!proj || typeof proj !== 'object') return null
  return proj.projectName || proj.name || proj.projectKey || null
}

async function resolveValidArtifactProject(preferredProjectKey, contextProjectKey) {
  let rawProjects = []
  try {
    const res = await kettu.call('workspace.projects')
    if (res && Array.isArray(res.projects)) {
      rawProjects = res.projects
    }
  } catch (_) {
    rawProjects = []
  }

  const allWithKey = rawProjects.filter((p) => p && typeof p.projectKey === 'string' && p.projectKey)
  const activePool = allWithKey.filter((p) => !p.missing)
  const pool = activePool.length > 0 ? activePool : allWithKey

  if (pool.length > 0) {
    const matched =
      findRegisteredProject(pool, preferredProjectKey) ||
      findRegisteredProject(pool, contextProjectKey) ||
      pool[0]
    const fallback = pool[0]
    return {
      projectKey: matched.projectKey,
      projectName: getProjectDisplayName(matched),
      fallbackProjectKey: fallback.projectKey,
      fallbackProjectName: getProjectDisplayName(fallback),
      projects: pool,
    }
  }

  // No registered projects returned (e.g. minimal mock): never forward unregistered Bot "workspace" key
  const safePref =
    typeof preferredProjectKey === 'string' && preferredProjectKey && preferredProjectKey !== 'workspace'
      ? preferredProjectKey
      : null
  const safeCtx =
    typeof contextProjectKey === 'string' && contextProjectKey && contextProjectKey !== 'workspace'
      ? contextProjectKey
      : null
  const chosenKey = safePref || safeCtx || null
  return {
    projectKey: chosenKey,
    projectName: chosenKey,
    fallbackProjectKey: null,
    fallbackProjectName: null,
    projects: [],
  }
}

async function createShareArtifact(title, html, note, projectKey, autoOpen, contextProjectKey) {
  const resolved = await resolveValidArtifactProject(projectKey, contextProjectKey)
  let targetProject = resolved.projectKey
  let targetProjectName = resolved.projectName

  const callCreate = async (projKey) => {
    try {
      const res = await kettu.call(
        'tools.call',
        'create_artifact',
        {
          title: String(title || 'Kettu Share').slice(0, 120),
          html,
          note: note || 'Generated by Kettu Share',
        },
        projKey ? { project: projKey } : {},
      )
      return { res, thrown: null }
    } catch (err) {
      return { res: null, thrown: err }
    }
  }

  let attempt = await callCreate(targetProject)
  const firstErrText = attempt.thrown
    ? String(attempt.thrown.message || attempt.thrown)
    : attempt.res && attempt.res.failed
      ? String(attempt.res.text || 'create_artifact failed')
      : ''

  // Safety retry once with another registered project if Kettu reports "No project here"
  if (firstErrText && /No project here/i.test(firstErrText)) {
    const altProj =
      (resolved.fallbackProjectKey && resolved.fallbackProjectKey !== targetProject
        ? { projectKey: resolved.fallbackProjectKey, projectName: resolved.fallbackProjectName }
        : null) ||
      resolved.projects.find((p) => p.projectKey && p.projectKey !== targetProject) ||
      null
    if (altProj) {
      targetProject = altProj.projectKey
      targetProjectName = getProjectDisplayName(altProj)
      attempt = await callCreate(targetProject)
    }
  }

  if (attempt.thrown) {
    return {
      ok: false,
      error: attempt.thrown && attempt.thrown.message ? attempt.thrown.message : 'create_artifact failed',
    }
  }
  const res = attempt.res
  if (res && res.failed) {
    return { ok: false, error: res.text || 'create_artifact failed' }
  }
  const artifactId = extractArtifactId(res)
  if (autoOpen && artifactId) {
    try {
      await kettu.call('ui.openArtifact', artifactId)
    } catch (_) {
      // Ignore if outside click window
    }
  }
  return {
    ok: true,
    artifactId,
    text: (res && res.text) || '',
    projectKey: targetProject || null,
    projectName: targetProjectName || null,
  }
}

function extractArtifactVersion(res) {
  if (!res) return null
  if (res.data && typeof res.data === 'object') {
    const candidates = [
      res.data.headVersion,
      res.data.head_version,
      res.data.version,
      res.data.artifact && res.data.artifact.headVersion,
      res.data.artifact && res.data.artifact.head_version,
      res.data.artifact && res.data.artifact.version,
    ]
    for (const c of candidates) {
      const n = Number(c)
      if (Number.isInteger(n) && n >= 1) return n
    }
  }
  if (typeof res.text === 'string') {
    const jsonMatch = res.text.match(/"(?:headVersion|head_version|version)"\s*:\s*(\d+)/i)
    if (jsonMatch) {
      const n = Number(jsonMatch[1])
      if (Number.isInteger(n) && n >= 1) return n
    }
    const textMatch = res.text.match(/\b(?:head[_\s-]*version|version|v)\s*[:=#]?\s*(\d+)\b/i)
    if (textMatch) {
      const n = Number(textMatch[1])
      if (Number.isInteger(n) && n >= 1) return n
    }
  }
  return null
}

async function loadMobileStudioArtifacts() {
  const raw = await kettu.call('storage.get', STORAGE_MOBILE_ARTIFACTS_KEY).catch(() => null)
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  return Object.assign({}, raw)
}

async function saveMobileStudioArtifactEntry(targetKey, entry) {
  if (!targetKey || !entry || !entry.artifactId) return
  const map = await loadMobileStudioArtifacts()
  delete map[targetKey]
  map[targetKey] = {
    artifactId: String(entry.artifactId),
    projectKey: entry.projectKey ? String(entry.projectKey) : null,
    projectName: entry.projectName ? String(entry.projectName) : null,
    title: String(entry.title || 'Kettu Share').slice(0, 120),
    updatedAt: Number(entry.updatedAt) || Date.now(),
  }
  const entries = Object.entries(map).sort((a, b) => ((b[1] && b[1].updatedAt) || 0) - ((a[1] && a[1].updatedAt) || 0))
  const pruned = {}
  for (const [k, v] of entries.slice(0, MAX_MOBILE_STUDIO_ARTIFACTS)) {
    pruned[k] = v
  }
  await kettu.call('storage.set', STORAGE_MOBILE_ARTIFACTS_KEY, pruned).catch(() => {})
}

async function upsertMobileStudioArtifact(opts) {
  const { targetKey, title, html, note, preferredProjectKey, contextProjectKey, forceCreate } = opts
  const resolved = await resolveValidArtifactProject(preferredProjectKey, contextProjectKey)
  const map = await loadMobileStudioArtifacts()
  const existing = !forceCreate && targetKey ? map[targetKey] : null

  if (existing && existing.artifactId) {
    const useProj = existing.projectKey || resolved.projectKey
    const useProjName = existing.projectName || resolved.projectName
    const toolOpts = useProj ? { project: useProj } : {}
    try {
      const readRes = await kettu.call(
        'tools.call',
        'read_artifact',
        { id: existing.artifactId, limit: 200 },
        toolOpts,
      )
      const baseVersion = readRes && !readRes.failed ? extractArtifactVersion(readRes) : null
      if (Number.isInteger(baseVersion) && baseVersion >= 1) {
        const updRes = await kettu.call(
          'tools.call',
          'update_artifact',
          {
            id: existing.artifactId,
            base_version: baseVersion,
            html,
            note: note || 'Refreshed by Kettu Share Mobile Studio',
          },
          toolOpts,
        )
        if (updRes && !updRes.failed) {
          const nextVersion = extractArtifactVersion(updRes) || baseVersion + 1
          await saveMobileStudioArtifactEntry(targetKey, {
            artifactId: existing.artifactId,
            projectKey: useProj,
            projectName: useProjName,
            title,
            updatedAt: Date.now(),
          })
          try {
            await kettu.call('ui.openArtifact', existing.artifactId)
          } catch (_) {}
          return {
            ok: true,
            updated: true,
            version: nextVersion,
            artifactId: existing.artifactId,
            projectKey: useProj || null,
            projectName: useProjName || null,
          }
        }
      }
    } catch (_) {
      // Artifact was deleted or unreadable: fall through and recreate cleanly
    }
  }

  const created = await createShareArtifact(
    title,
    html,
    note || 'Created by Kettu Share Mobile Studio',
    preferredProjectKey,
    false,
    contextProjectKey,
  )
  if (!created.ok) return { ok: false, error: created.error }

  if (targetKey && created.artifactId) {
    await saveMobileStudioArtifactEntry(targetKey, {
      artifactId: created.artifactId,
      projectKey: created.projectKey,
      projectName: created.projectName,
      title,
      updatedAt: Date.now(),
    })
  }
  if (created.artifactId) {
    try {
      await kettu.call('ui.openArtifact', created.artifactId)
    } catch (_) {}
  }
  return {
    ok: true,
    updated: false,
    version: 1,
    artifactId: created.artifactId || null,
    projectKey: created.projectKey || null,
    projectName: created.projectName || null,
  }
}

// ============================================================================
// Mobile / iOS 1-Screen Session List (`share-mobile`) + In-Place Mobile Studio
// ============================================================================

function parseMobileTarget(rawTarget) {
  const str = String(rawTarget || '').trim()
  if (str.startsWith('t:')) return { sessionId: null, taskId: str.slice(2), target: str }
  if (str.startsWith('s:')) return { sessionId: str.slice(2), taskId: null, target: str }
  return { sessionId: null, taskId: null, target: '' }
}

function formatRelativeShort(ts, locale) {
  const num = Number(ts)
  if (!Number.isFinite(num) || num <= 0) return ''
  const diffSec = Math.max(0, Math.floor((Date.now() - num) / 1000))
  if (diffSec < 60) return t(locale, '刚刚', 'now')
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 30) return `${diffDay}d`
  const d = new Date(num)
  return `${d.getMonth() + 1}/${d.getDate()}`
}

async function resolveTriggerForView(params, context) {
  const paramSessionId = params && params.sessionId ? params.sessionId : null
  const paramTaskId = params && params.taskId ? params.taskId : null
  const paramToken = params && params.trigger ? params.trigger : null
  const ctxSessionId = context && context.session ? context.session.id : null

  let triggerText = null
  let triggerCut = false
  let sessionId = paramSessionId || ctxSessionId || null

  // Strictly match ONLY explicit trigger tokens — never auto-hijack sidebar entry with stale lastTrigger!
  if (paramToken) {
    const lastTrigger = await kettu.call('storage.get', STORAGE_TRIGGER_KEY).catch(() => null)
    if (lastTrigger && typeof lastTrigger === 'object' && lastTrigger.token === paramToken) {
      sessionId = sessionId || lastTrigger.sessionId || null
      triggerText = lastTrigger.text || null
      triggerCut = Boolean(lastTrigger.cut)
    }
  }
  const hasExplicitContext = Boolean(sessionId || paramTaskId || paramToken)
  return { sessionId, taskId: paramTaskId, triggerText, triggerCut, hasExplicitContext }
}

async function buildMobileHubListView(request) {
  const locale = request.locale || 'zh-CN'
  const [selectors, studioMap] = await Promise.all([listRecentSelectors(), loadMobileStudioArtifacts()])
  const recentSessions = Array.isArray(selectors.recentSessions) ? selectors.recentSessions.slice(0, 25) : []
  const recentTasks = Array.isArray(selectors.recentTasks) ? selectors.recentTasks.slice(0, 10) : []

  const combined = [
    ...recentSessions.map((s) => ({ kind: 'session', updatedAt: s.updatedAt || 0, item: s })),
    ...recentTasks.map((tk) => ({ kind: 'task', updatedAt: tk.updatedAt || 0, item: tk })),
  ].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))

  const rows = combined.map((entry) => {
    if (entry.kind === 'task') {
      const tk = entry.item
      const target = `t:${tk.id}`
      const hasStudio = Boolean(studioMap[target] && studioMap[target].artifactId)
      const badges = [{ text: t(locale, '工作流', 'Workflow'), tone: 'info' }]
      if (hasStudio) badges.push({ text: t(locale, '已建工作台', 'Studio Ready'), tone: 'success' })
      return {
        id: target,
        title: String(tk.title || tk.workflow || 'Workflow').slice(0, 120),
        subtitle: t(locale, `工作流 · ${tk.stepCount || 0} 步`, `Workflow · ${tk.stepCount || 0} steps`),
        icon: 'play',
        badges,
        end: formatRelativeShort(tk.updatedAt, locale),
        actions: [
          {
            id: 'sync-mobile-studio',
            label: t(locale, '打开手机工作台', 'Open Mobile Studio'),
            icon: 'sparkles',
          },
          {
            id: 'recreate-mobile-studio',
            label: t(locale, '新建独立副本', 'Create New Copy'),
            icon: 'plus',
          },
        ],
      }
    }

    const s = entry.item
    const target = `s:${s.id}`
    const isBot = s.scenario === 'bot'
    const isProject = s.scenario === 'project'
    const hasStudio = Boolean(studioMap[target] && studioMap[target].artifactId)
    let subtitle = ''
    if (isBot) {
      subtitle = `@${s.botName || 'Kettu'} · Bot`
    } else if (isProject) {
      subtitle = `${s.projectName || t(locale, '项目', 'Project')}${s.branch ? ` · ${s.branch}` : ''}`
    } else {
      subtitle = s.agent ? getAgentBadgeMeta(s.agent).label : t(locale, '会话', 'Chat')
    }
    const badges = [
      {
        text: isBot ? 'Bot' : t(locale, '项目', 'Project'),
        tone: isBot ? 'info' : 'neutral',
      },
    ]
    if (hasStudio) badges.push({ text: t(locale, '已建工作台', 'Studio Ready'), tone: 'success' })
    return {
      id: target,
      title: String(s.title || 'Untitled').slice(0, 120),
      subtitle: subtitle.slice(0, 160),
      icon: isBot ? 'sparkles' : isProject ? 'branch' : 'comment',
      badges,
      end: formatRelativeShort(s.updatedAt, locale),
      actions: [
        {
          id: 'sync-mobile-studio',
          label: t(locale, '打开手机工作台', 'Open Mobile Studio'),
          icon: 'sparkles',
        },
        {
          id: 'recreate-mobile-studio',
          label: t(locale, '新建独立副本', 'Create New Copy'),
          icon: 'plus',
        },
      ],
    }
  })

  return {
    scope: ['Kettu Share', t(locale, '点选会话打开手机工作台', 'Tap a chat to open Mobile Studio')],
    rows,
    empty: {
      title: t(locale, '暂无可分享会话', 'No Sessions Yet'),
      description: t(locale, '先发起一段对话，再点选打开手机工作台。', 'Start a conversation first, then tap to open Mobile Studio.'),
    },
  }
}

async function handleMobileAction(request) {
  const locale = request.locale || 'zh-CN'
  if (request.action !== 'sync-mobile-studio' && request.action !== 'recreate-mobile-studio') {
    return { error: t(locale, `未知操作：${request.action}`, `Unknown action: ${request.action}`) }
  }

  const rawTarget = String(request.row || (request.params && request.params.target) || '').trim()
  const parsed = parseMobileTarget(rawTarget)
  if (!parsed.target) {
    return { error: t(locale, '未指定目标会话，请重试。', 'No conversation selected.') }
  }

  const [{ prefs }, bundle] = await Promise.all([
    loadPrefs(),
    loadConversationBundle({ sessionId: parsed.sessionId, taskId: parsed.taskId }),
  ])
  if (bundle.empty || !Array.isArray(bundle.messages) || bundle.messages.length === 0) {
    return { error: t(locale, '该会话暂无可分享的正文消息。', 'This session has no readable messages yet.') }
  }

  const hostMode = (await kettu.call('app.colorMode').catch(() => 'light')) || 'light'
  const cardTitle = String(bundle.context.title || 'Kettu Share').slice(0, 80)
  const packedMessages = bundle.messages.slice(-60)

  let defaultSelectedIds = []
  if (bundle.context.scenario === 'workflow') {
    const outs = packedMessages.filter((m) => m.isStepOutput).map((m) => m.id)
    defaultSelectedIds = outs.length > 0 ? outs : packedMessages.slice(-2).map((m) => m.id)
  } else if (packedMessages.length > 0) {
    const lastTurn = packedMessages[packedMessages.length - 1].turn
    defaultSelectedIds = packedMessages.filter((m) => m.turn === lastTurn).map((m) => m.id)
  }

  const studioHtml = buildMobileStudioHtml({
    locale,
    title: cardTitle,
    context: bundle.context,
    messages: packedMessages,
    defaultSelectedIds,
    prefs: Object.assign({}, prefs, { width: 440 }),
    hostMode,
    hostTheme: lastKnownHostTheme,
  })

  const forceCreate = request.action === 'recreate-mobile-studio'
  const artTitle = forceCreate
    ? t(locale, `${cardTitle}（手机工作台副本）`, `${cardTitle} (Mobile Studio Copy)`)
    : t(locale, `${cardTitle} · 手机工作台`, `${cardTitle} · Mobile Studio`)

  const result = await upsertMobileStudioArtifact({
    targetKey: parsed.target,
    title: artTitle,
    html: studioHtml,
    note: forceCreate ? 'Created copy via Kettu Share Mobile Studio' : 'Synced via Kettu Share Mobile Studio',
    preferredProjectKey: bundle.context.projectKey,
    contextProjectKey: getContextProjectKey(request.context),
    forceCreate,
  })
  if (!result.ok) {
    return { error: result.error || t(locale, '创建手机工作台失败', 'Failed to create Mobile Studio') }
  }

  await recordRecentShare({
    title: cardTitle,
    fmt: 'Artifact',
    sessionId: bundle.context.sessionId || null,
    taskId: bundle.context.taskId || null,
    artifactId: result.artifactId || null,
  })

  const projLabel = result.projectName || t(locale, '当前项目', 'Current Project')
  const notice = result.updated
    ? t(
        locale,
        `已刷新「${cardTitle}」手机工作台（v${result.version}），请在「${projLabel} › 产物」中打开`,
        `Refreshed "${cardTitle}" Mobile Studio (v${result.version}) — open in ${projLabel} › Artifacts`,
      )
    : t(
        locale,
        `已生成「${cardTitle}」手机工作台，请在「${projLabel} › 产物」中打开`,
        `Created "${cardTitle}" Mobile Studio — open in ${projLabel} › Artifacts`,
      )

  return { notice }
}

// ============================================================================
// Top-Level Kettu Event & Hook Registrations
// ============================================================================

kettu.on('session.turnEnded', async (event) => {
  try {
    await recordTurnEndedTelemetry(event)
  } catch (err) {
    console.warn('Failed to cache turnEnded telemetry:', err && err.message ? err.message : String(err))
  }
})

kettu.on('slot.run', async (req) => {
  const { id, session, text, cut } = req
  if (id !== 'share-message' && id !== 'share-session-menu') return
  const { openMode } = await loadPrefs()
  const targetView = openMode === 'pane' ? 'share-pane' : 'share-studio'
  const token = await kettu.call('random.bytes', 6).catch(() => String(Date.now()))
  const triggerState = {
    token,
    sessionId: session ? session.id : null,
    text: id === 'share-message' && typeof text === 'string' ? text : null,
    cut: Boolean(cut),
    at: Date.now(),
  }
  await kettu.call('storage.set', STORAGE_TRIGGER_KEY, triggerState)
  const params = { trigger: token }
  if (session && session.id) params.sessionId = session.id
  return { open: { view: targetView, params } }
})

kettu.on('action.run', async ({ action, context }) => {
  if (action !== 'open-share') return
  const params = {}
  if (context && context.session && context.session.id) {
    params.sessionId = context.session.id
  }
  return { open: { view: 'share-pane', params } }
})

kettu.on('slot.export', async (req) => {
  if (req.id !== 'share-html-card') return
  const key = `${req.title || 'conversation'}:${req.parts}`
  let buf = pendingSlotExports.get(key)
  if (!buf || req.part === 1) {
    buf = []
    pendingSlotExports.set(key, buf)
  }
  buf.push(String(req.text || ''))
  if (req.part < req.parts) {
    return { text: '' }
  }
  pendingSlotExports.delete(key)
  const fullMd = buf.join('')
  const parsed = parseExportConversationMarkdown(fullMd, req.title)
  parsed.messages = parsed.messages
    .map((m) => {
      if (m.role === 'user') {
        const clean = sanitizeUserTurnText(m.markdown)
        if (clean.isSynthetic || !clean.text) return null
        return Object.assign({}, m, { markdown: clean.text })
      }
      const clean = sanitizeAssistantTurnText(m.markdown, null)
      if (!clean) return null
      return Object.assign({}, m, { markdown: clean })
    })
    .filter(Boolean)
  const { prefs } = await loadPrefs()
  const hostMode = (await kettu.call('app.colorMode').catch(() => 'light')) || 'light'
  const html = buildStandaloneArtifactHtml({
    locale: req.locale,
    title: parsed.title,
    context: { scenario: 'bot', title: parsed.title, botName: prefs.botName || 'Kettu' },
    messages: parsed.messages,
    prefs,
    hostMode,
    hostTheme: lastKnownHostTheme && lastKnownHostTheme.mode === hostMode ? lastKnownHostTheme : null,
    staticExport: false,
    autoExportPng: false,
  })
  const fileName = sanitizeFileName(`${parsed.title || 'kettu-share'}.html`, '.html')
  return { name: fileName, text: html }
})

kettu.on('view.data', async (req) => {
  if (req.view === 'share-mobile') return buildMobileHubListView(req)
})

kettu.on('view.action', async (req) => {
  if (req.view === 'share-mobile') {
    return handleMobileAction(req)
  }
})

kettu.on('settings.changed', async ({ key, value }) => {
  if (key !== 'exportDir') return
  const nextDir = typeof value === 'string' ? value : ''
  try {
    await kettu.call('ui.postMessage', {
      type: 'settings.exportDir',
      exportDirConfigured: Boolean(nextDir),
      exportDir: nextDir,
    })
  } catch (_) {
    // Ignore when no custom view is currently open
  }
  try {
    await kettu.call('views.refresh', { view: 'share-mobile' })
  } catch (_) {
    // Ignore when share-mobile is not open
  }
})

kettu.on('ui.message', async ({ view, params, locale, context, frame, message }) => {
  if (view !== 'share-studio' && view !== 'share-pane') return
  if (!message || typeof message !== 'object') return

  const reply = (payload) => kettu.call('ui.postMessage', payload, { frame })
  const msg = /** @type {Record<string, any>} */ (message)

  try {
    if (msg.type === 'hub.list') {
      const [{ prefs, exportDir, openMode }, hub] = await Promise.all([loadPrefs(), buildHubData()])
      await reply({
        type: 'hub',
        view,
        locale,
        prefs,
        exportDirConfigured: Boolean(exportDir),
        exportDir: exportDir || '',
        openMode,
        hub,
      })
      return
    }

    if (msg.type === 'init' || msg.type === 'loadSession') {
      const [{ prefs, exportDir, openMode }, hub] = await Promise.all([loadPrefs(), buildHubData()])
      const resolved =
        msg.type === 'loadSession'
          ? {
              sessionId: typeof msg.sessionId === 'string' ? msg.sessionId : null,
              taskId: typeof msg.taskId === 'string' ? msg.taskId : null,
              triggerText: null,
              triggerCut: false,
              hasExplicitContext: true,
            }
          : await resolveTriggerForView(params, context)

      // Sidebar main entry (share-studio with zero explicit session/task/trigger context)
      // MUST always land on Share Hub without auto-hijacking into any session!
      if (msg.type === 'init' && view === 'share-studio' && !resolved.hasExplicitContext) {
        await reply({
          type: 'hub',
          view,
          locale,
          prefs,
          exportDirConfigured: Boolean(exportDir),
          exportDir: exportDir || '',
          openMode,
          hub,
        })
        return
      }

      const bundle = await loadConversationBundle(resolved)
      await reply({
        type: 'state',
        view,
        locale,
        prefs,
        exportDirConfigured: Boolean(exportDir),
        exportDir: exportDir || '',
        openMode,
        bundle,
        hub,
      })
      return
    }

    if (msg.type === 'draft.save') {
      const savedDraft = await saveLastDraft(msg.draft || null)
      await reply({ type: 'draft.saved', lastDraft: savedDraft })
      return
    }

    if (msg.type === 'artifact.open') {
      const aid = typeof msg.artifactId === 'string' ? msg.artifactId : ''
      if (aid) {
        await kettu.call('ui.openArtifact', aid)
      }
      return
    }

    if (msg.type === 'prefs.save') {
      const next = await savePrefs(msg.patch)
      await reply({ type: 'prefs.saved', prefs: next })
      return
    }

    if (msg.type === 'session.focus') {
      const sid = typeof msg.sessionId === 'string' ? msg.sessionId : ''
      if (!sid) {
        await reply({ type: 'toast', tone: 'warning', text: t(locale, '没有可返回的原会话', 'No session to return to') })
        return
      }
      await kettu.call('ui.focusSession', sid)
      return
    }

    if (msg.type === 'clipboard.write') {
      const text = typeof msg.text === 'string' ? msg.text.slice(0, 500000) : ''
      await kettu.call('system.clipboard.write', text)
      const notice = t(locale, '已复制到系统剪贴板', 'Copied to clipboard')
      await kettu.call('ui.toast', notice, 'success')
      await reply({ type: 'clipboard.done', ok: true, notice })
      return
    }

    if (msg.type === 'export.chunk') {
      const res = await handleExportChunk(msg, locale)
      let recentShares = null
      if (res.complete) {
        const lowerName = String(msg.fileName || '').toLowerCase()
        const fmt = lowerName.endsWith('.pdf') ? 'PDF' : 'PNG'
        recentShares = await recordRecentShare({
          title: msg.cardTitle || msg.fileName || 'Kettu Share',
          fmt,
          sessionId: msg.sessionId || null,
          taskId: msg.taskId || null,
          filePath: res.path,
        })
        const tip = res.usedFallback
          ? t(locale, `已保存至项目目录：${res.path}`, `Saved to project: ${res.path}`)
          : t(locale, `已导出：${res.path}`, `Exported: ${res.path}`)
        await kettu.call('ui.toast', tip, 'success')
      } else if (!res.ok) {
        await kettu.call('ui.toast', res.error || 'Export failed', 'warning')
      }
      await reply(Object.assign({ type: 'export.result', transferId: msg.transferId, recentShares }, res))
      return
    }

    if (msg.type === 'export.text') {
      if (msg.hostTheme) rememberHostTheme(msg.hostTheme)
      const fileName = sanitizeFileName(msg.fileName || 'kettu-share.html', '.html')
      const text = typeof msg.text === 'string' ? msg.text : ''
      const res = await writeTextFileExport(fileName, text, msg.projectKey || null, msg.sessionId || null, locale)
      let recentShares = null
      if (res.ok) {
        const lowerName = fileName.toLowerCase()
        if (lowerName.endsWith('.html')) {
          recentShares = await recordRecentShare({
            title: msg.cardTitle || fileName,
            fmt: 'HTML',
            sessionId: msg.sessionId || null,
            taskId: msg.taskId || null,
            filePath: res.path,
          })
        }
        await kettu.call('ui.toast', t(locale, `已导出：${res.path}`, `Exported: ${res.path}`), 'success')
      } else {
        await kettu.call('ui.toast', res.error || 'Export failed', 'warning')
      }
      await reply(Object.assign({ type: 'export.textResult', requestId: msg.requestId || null, recentShares }, res))
      return
    }

    if (msg.type === 'artifact.create') {
      if (msg.hostTheme) rememberHostTheme(msg.hostTheme)
      const title = String(msg.title || 'Kettu Share').slice(0, 120)
      const html = typeof msg.html === 'string' ? msg.html : ''
      const res = await createShareArtifact(
        title,
        html,
        msg.note || 'Created by Kettu Share',
        msg.projectKey || null,
        msg.autoOpen !== false,
        getContextProjectKey(context),
      )
      let recentShares = null
      if (res.ok) {
        recentShares = await recordRecentShare({
          title: msg.cardTitle || title,
          fmt: 'Artifact',
          sessionId: msg.sessionId || null,
          taskId: msg.taskId || null,
          artifactId: res.artifactId || null,
        })
        await kettu.call('ui.toast', t(locale, '已生成 Kettu HTML Artifact', 'HTML Artifact created'), 'success')
      } else {
        await kettu.call('ui.toast', res.error || 'Failed to create Artifact', 'danger')
      }
      await reply(Object.assign({ type: 'artifact.result', requestId: msg.requestId || null, recentShares }, res))
      return
    }
  } catch (err) {
    const errMsg = err && err.message ? err.message : String(err)
    console.error('ui.message error:', errMsg)
    await reply({ type: 'error', message: errMsg })
  }
})
