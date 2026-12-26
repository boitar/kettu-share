// ============================================================================
// Kettu Share — Offline PNG & PDF 1.4 Export Engine (Pure JS, Zero Dependencies)
// - Retina PNG (@2x / @3x): XHTML foreignObject (CDATA-safe CSS + inlined SVG
//   symbols + data-URI images) + separate crisp pure-SVG imprint compositing
//   + pixel-variance self-check + high-fidelity Canvas 2D fallback.
// - Pure-JS PDF 1.4 writer: embeds high-res JPEG pages (continuous long page
//   or A4 smart break-avoiding multi-page).
// - Base64 chunking aligned to 3-byte boundaries for Kettu's files.write.
// ============================================================================

import {
  THEME_TOKENS,
  FONT_STACK_UI,
  FONT_STACK_MONO,
  getAgentBadgeMeta,
  getCostParts,
  formatDuration,
  formatTok,
  aggregateTelemetry,
  resolveCardThemeBundle,
} from './card-core.js'

const BASE64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

/**
 * Encodes a Uint8Array to standard Base64 without relying on Node Buffer or large String.fromCharCode spreads.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
export function uint8ToBase64(bytes) {
  const len = bytes.length
  const out = []
  let i = 0
  for (; i + 2 < len; i += 3) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2]
    out.push(
      BASE64_ALPHABET[(n >> 18) & 63],
      BASE64_ALPHABET[(n >> 12) & 63],
      BASE64_ALPHABET[(n >> 6) & 63],
      BASE64_ALPHABET[n & 63],
    )
  }
  if (i < len) {
    const b0 = bytes[i]
    const b1 = i + 1 < len ? bytes[i + 1] : 0
    const n = (b0 << 16) | (b1 << 8)
    out.push(
      BASE64_ALPHABET[(n >> 18) & 63],
      BASE64_ALPHABET[(n >> 12) & 63],
      i + 1 < len ? BASE64_ALPHABET[(n >> 6) & 63] : '=',
      '=',
    )
  }
  return out.join('')
}

/**
 * Splits binary bytes into valid standalone Base64 chunks (each <= 512KB JSON safe, aligned to 3-byte boundaries).
 * @param {Uint8Array} bytes
 * @param {number} [maxRawBytesPerChunk]
 * @returns {string[]}
 */
export function bytesToBase64Chunks(bytes, maxRawBytesPerChunk = 360000) {
  const aligned = Math.max(3, Math.floor(maxRawBytesPerChunk / 3) * 3)
  if (bytes.length === 0) return []
  const chunks = []
  for (let offset = 0; offset < bytes.length; offset += aligned) {
    chunks.push(uint8ToBase64(bytes.subarray(offset, Math.min(bytes.length, offset + aligned))))
  }
  return chunks
}

/**
 * Converts a `data:image/...;base64,...` URI into raw Uint8Array bytes.
 * @param {string} dataUrl
 * @returns {Uint8Array}
 */
export function dataUrlToBytes(dataUrl) {
  const idx = String(dataUrl || '').indexOf(',')
  const b64 = idx >= 0 ? dataUrl.slice(idx + 1) : String(dataUrl || '')
  const bin = atob(b64)
  const arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return arr
}

// ============================================================================
// Pure-JS PDF 1.4 Writer (Zero External Libraries)
// ============================================================================

function asciiBytes(str) {
  const arr = new Uint8Array(str.length)
  for (let i = 0; i < str.length; i++) {
    arr[i] = str.charCodeAt(i) & 0xff
  }
  return arr
}

function concatUint8Arrays(parts) {
  let total = 0
  for (const p of parts) total += p.length
  const out = new Uint8Array(total)
  let pos = 0
  for (const p of parts) {
    out.set(p, pos)
    pos += p.length
  }
  return out
}

/**
 * Builds a valid PDF 1.4 binary document embedding one JPEG image per page.
 * @param {Array<{ jpegBytes: Uint8Array, pixelWidth: number, pixelHeight: number, pageWidthPt: number, pageHeightPt: number }>} pages
 * @returns {Uint8Array}
 */
export function buildPdfFromJpegPages(pages) {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error('PDF requires at least one page')
  }

  /** @type {Uint8Array[]} */
  const objects = []
  const kidsRefs = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')
  objects.push(asciiBytes('<< /Type /Catalog /Pages 2 0 R >>'))
  objects.push(asciiBytes(`<< /Type /Pages /Kids [${kidsRefs}] /Count ${pages.length} >>`))

  for (let i = 0; i < pages.length; i++) {
    const pg = pages[i]
    const imgObjId = 4 + i * 3
    const contObjId = 5 + i * 3
    const wPt = Number(pg.pageWidthPt || 595.28).toFixed(2)
    const hPt = Number(pg.pageHeightPt || 841.89).toFixed(2)
    const pxW = Math.max(1, Math.round(pg.pixelWidth))
    const pxH = Math.max(1, Math.round(pg.pixelHeight))

    objects.push(
      asciiBytes(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPt} ${hPt}] /Resources << /XObject << /Im${i} ${imgObjId} 0 R >> >> /Contents ${contObjId} 0 R >>`,
      ),
    )

    const imgHead = asciiBytes(
      `<< /Type /XObject /Subtype /Image /Width ${pxW} /Height ${pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pg.jpegBytes.length} >>\nstream\n`,
    )
    const imgTail = asciiBytes('\nendstream')
    objects.push(concatUint8Arrays([imgHead, pg.jpegBytes, imgTail]))

    const contentText = `q\n${wPt} 0 0 ${hPt} 0 0 cm\n/Im${i} Do\nQ\n`
    const contentBytes = asciiBytes(contentText)
    const contHead = asciiBytes(`<< /Length ${contentBytes.length} >>\nstream\n`)
    const contTail = asciiBytes('\nendstream')
    objects.push(concatUint8Arrays([contHead, contentBytes, contTail]))
  }

  const header = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a])
  /** @type {Uint8Array[]} */
  const parts = [header]
  const offsets = [0]
  let cursor = header.length

  for (let i = 0; i < objects.length; i++) {
    offsets.push(cursor)
    const prefix = asciiBytes(`${i + 1} 0 obj\n`)
    const suffix = asciiBytes('\nendobj\n')
    parts.push(prefix, objects[i], suffix)
    cursor += prefix.length + objects[i].length + suffix.length
  }

  const xrefOffset = cursor
  const xrefLines = [`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`]
  for (let i = 1; i < offsets.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`)
  }
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  parts.push(asciiBytes(xrefLines.join('') + trailer))
  return concatUint8Arrays(parts)
}

/**
 * Smart A4 page slicer: avoids splitting indivisible DOM blocks across page boundaries.
 * @param {number} totalHeight
 * @param {number} maxSliceHeight
 * @param {Array<{ top: number, bottom: number }>} blocks
 * @returns {Array<{ y: number, height: number }>}
 */
export function computeSmartPageSlices(totalHeight, maxSliceHeight, blocks) {
  const total = Math.max(1, Math.ceil(totalHeight))
  const maxH = Math.max(120, Math.floor(maxSliceHeight))
  if (total <= maxH) {
    return [{ y: 0, height: total }]
  }

  const sortedBlocks = (Array.isArray(blocks) ? blocks : [])
    .filter((b) => b && Number.isFinite(b.top) && Number.isFinite(b.bottom) && b.bottom > b.top)
    .sort((a, b) => a.top - b.top)

  const slices = []
  let curY = 0
  const minSliceH = Math.floor(maxH * 0.42)

  while (curY < total) {
    let targetEnd = Math.min(total, curY + maxH)
    if (targetEnd < total) {
      let adjustedEnd = targetEnd
      for (const b of sortedBlocks) {
        if (b.top < targetEnd && b.bottom > targetEnd) {
          const blockH = b.bottom - b.top
          if (blockH <= maxH * 0.85 && b.top - curY >= minSliceH) {
            adjustedEnd = Math.min(adjustedEnd, Math.floor(b.top))
          }
        }
      }
      if (adjustedEnd > curY + 40) {
        targetEnd = adjustedEnd
      }
    }
    const h = Math.max(1, targetEnd - curY)
    slices.push({ y: curY, height: h })
    curY = targetEnd
  }
  return slices
}

// ============================================================================
// XML / foreignObject Sanitization & Word-Boundary Wrapping Utilities
// ============================================================================

/**
 * Wraps raw CSS safely for XML `<style>` inside SVG `<foreignObject>`,
 * preventing `>` / `<` / `&` combinators from causing XML parse errors.
 * @param {string} cssText
 * @returns {string}
 */
export function wrapCssForXmlStyle(cssText) {
  return `<![CDATA[\n${String(cssText || '').replace(/\]\]>/g, ']]]]><![CDATA[>')}\n]]>`
}

/**
 * Builds the standalone XHTML-in-SVG `<foreignObject>` markup with CDATA-wrapped CSS.
 * @param {{ width: number, height: number, effectiveTheme: string, isDark?: boolean, cssVars: string, styles: string, bodyXhtml: string }} opts
 * @returns {string}
 */
export function buildForeignObjectSvg(opts) {
  const { width, height, effectiveTheme, isDark, cssVars, styles, bodyXhtml } = opts
  const safeTheme = String(effectiveTheme || 'light').replace(/[^a-z0-9-]/gi, '')
  const resolvedDark =
    typeof isDark === 'boolean'
      ? isDark
      : Boolean(THEME_TOKENS[safeTheme] && THEME_TOKENS[safeTheme].isDark)
  const varRule = cssVars ? `:root, .export-backdrop { ${cssVars} }\n` : ''
  const safeCss = wrapCssForXmlStyle(
    `${varRule}${styles || ''}\n.card-msg-rm-btn{display:none!important;}.share-card{box-shadow:none!important;border-radius:0!important;}`,
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="export-backdrop" data-card-theme="${safeTheme}" data-card-dark="${resolvedDark ? 'true' : 'false'}" style="padding:0;background:transparent;"><style>${safeCss}</style>${bodyXhtml || ''}</div></foreignObject></svg>`
}

/**
 * Replaces `<use href="#id"/>` inside a cloned DOM subtree with the actual inline
 * SVG child nodes from the host document so standalone `data:image/svg+xml` renders them.
 * @param {Element} cloneRoot
 * @param {Document} hostDoc
 */
export function inlineSvgUsesInClone(cloneRoot, hostDoc) {
  if (!cloneRoot || !hostDoc || typeof cloneRoot.querySelectorAll !== 'function') return
  const uses = Array.from(cloneRoot.querySelectorAll('use'))
  for (const useEl of uses) {
    const href =
      useEl.getAttribute('href') ||
      useEl.getAttribute('xlink:href') ||
      useEl.getAttributeNS('http://www.w3.org/1999/xlink', 'href') ||
      ''
    if (!href.startsWith('#')) continue
    const symbolId = href.slice(1)
    const sym = hostDoc.getElementById(symbolId)
    if (!sym) {
      useEl.remove()
      continue
    }
    const parentSvg = useEl.closest('svg')
    if (parentSvg && !parentSvg.getAttribute('viewBox') && sym.getAttribute('viewBox')) {
      parentSvg.setAttribute('viewBox', sym.getAttribute('viewBox'))
    }
    const g = hostDoc.createElementNS('http://www.w3.org/2000/svg', 'g')
    for (const child of Array.from(sym.childNodes)) {
      g.appendChild(child.cloneNode(true))
    }
    if (useEl.parentNode) {
      useEl.parentNode.replaceChild(g, useEl)
    }
  }
}

/**
 * Ensures all `<img>` tags in the cloned subtree use inline `data:` URIs.
 * @param {Element} cloneRoot
 */
function ensureInlineImagesInClone(cloneRoot) {
  if (!cloneRoot || typeof cloneRoot.querySelectorAll !== 'function') return
  const imgs = Array.from(cloneRoot.querySelectorAll('img'))
  for (const img of imgs) {
    const src = img.getAttribute('src') || ''
    if (!src || src.startsWith('data:')) continue
    try {
      if (img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
        const c = document.createElement('canvas')
        c.width = img.naturalWidth
        c.height = img.naturalHeight
        c.getContext('2d').drawImage(img, 0, 0)
        img.setAttribute('src', c.toDataURL('image/png'))
      } else {
        img.remove()
      }
    } catch (_) {
      img.remove()
    }
  }
}

/**
 * Word-boundary-aware text wrapper for Canvas 2D:
 * Keeps ASCII words/identifiers (e.g. `gemini-4-neon-control`) intact when they fit on a line,
 * breaking mid-token only if a single token itself exceeds `maxWidth`.
 * @param {(s: string) => number} measureWidth
 * @param {string} text
 * @param {number} maxWidth
 * @returns {string[]}
 */
export function wrapTextByWordBoundary(measureWidth, text, maxWidth) {
  const lines = []
  const paras = String(text || '').split('\n')
  const tokenRe = /([A-Za-z0-9._:@/#+-]+|\s+|[^\sA-Za-z0-9._:@/#+-])/g

  for (const para of paras) {
    if (!para) {
      lines.push('')
      continue
    }
    const tokens = para.match(tokenRe) || [para]
    let line = ''

    const flushLine = () => {
      if (line) {
        lines.push(line.replace(/\s+$/, ''))
        line = ''
      }
    }

    for (const tok of tokens) {
      if (!line && /^\s+$/.test(tok)) continue
      const candidate = line + tok
      if (measureWidth(candidate) <= maxWidth) {
        line = candidate
        continue
      }
      // If current line already has content, move this whole token to the next line first!
      if (line.trim().length > 0) {
        flushLine()
        if (/^\s+$/.test(tok)) continue
        if (measureWidth(tok) <= maxWidth) {
          line = tok
          continue
        }
      }
      // Single token wider than maxWidth: break cleanly by sub-delimiters (`-`, `/`, `_`) or chars
      const subParts = tok.split(/(?<=[-/_.])/)
      if (subParts.length > 1) {
        for (const sub of subParts) {
          if (measureWidth(line + sub) <= maxWidth) {
            line += sub
          } else {
            flushLine()
            if (measureWidth(sub) <= maxWidth) {
              line = sub
            } else {
              for (const ch of Array.from(sub)) {
                if (measureWidth(line + ch) > maxWidth && line.length > 0) flushLine()
                line += ch
              }
            }
          }
        }
      } else {
        for (const ch of Array.from(tok)) {
          if (measureWidth(line + ch) > maxWidth && line.length > 0) flushLine()
          line += ch
        }
      }
    }
    if (line) lines.push(line.replace(/\s+$/, ''))
  }
  return lines
}

// ============================================================================
// Offline Retina Canvas Renderer (foreignObject + Pure SVG Imprint + High-Fi Fallback)
// ============================================================================

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = (err) => reject(err)
    img.src = src
  })
}

function svgToDataUrl(svgStr) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function isRegionMostlyUniform(ctx, x, y, w, h) {
  try {
    const sw = Math.max(1, Math.min(Math.round(w), 280))
    const sh = Math.max(1, Math.min(Math.round(h), 280))
    const data = ctx.getImageData(Math.max(0, Math.round(x)), Math.max(0, Math.round(y)), sw, sh).data
    if (!data || data.length < 16) return true
    const r0 = data[0]
    const g0 = data[1]
    const b0 = data[2]
    const a0 = data[3]
    let diff = 0
    for (let i = 4; i < data.length; i += 16) {
      if (
        Math.abs(data[i] - r0) +
          Math.abs(data[i + 1] - g0) +
          Math.abs(data[i + 2] - b0) +
          Math.abs(data[i + 3] - a0) >
        16
      ) {
        diff++
        if (diff > 14) return false
      }
    }
    return true
  } catch (_) {
    return false
  }
}

function collectInlineStylesText() {
  const chunks = []
  for (const sheet of Array.from(document.styleSheets || [])) {
    try {
      const rules = sheet.cssRules
      if (!rules) continue
      for (const rule of Array.from(rules)) {
        chunks.push(rule.cssText)
      }
    } catch (_) {
      // Ignore inaccessible sheets
    }
  }
  if (chunks.length === 0) {
    for (const tag of Array.from(document.querySelectorAll('style'))) {
      if (tag.textContent) chunks.push(tag.textContent)
    }
  }
  return chunks.join('\n')
}

function buildResolvedCssVarsStyle(backdropEl, effectiveTheme, themeTokens) {
  const t = themeTokens || THEME_TOKENS[effectiveTheme] || THEME_TOKENS.light
  const cs = getComputedStyle(backdropEl)
  const varNames = [
    '--c-canvas-matte',
    '--c-canvas-grad',
    '--c-bg',
    '--c-bg-chrome',
    '--c-bg-subtle',
    '--c-bg-code',
    '--c-bg-user-bubble',
    '--c-bg-qq-user',
    '--c-fg-qq-user',
    '--c-bg-qq-bot',
    '--c-border',
    '--c-border-subtle',
    '--c-text',
    '--c-text-sec',
    '--c-text-muted',
    '--c-accent',
    '--c-accent-soft',
    '--c-shadow',
    '--c-stamp-band',
    '--c-stamp-rule',
    '--c-wax-seam',
    '--font-ui',
    '--font-serif',
    '--font-stamp',
    '--font-mono',
  ]
  const fallbackMap = {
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
  return varNames
    .map((name) => {
      const v = (cs.getPropertyValue(name) || '').trim() || fallbackMap[name] || ''
      return v ? `${name}:${v};` : ''
    })
    .join('')
}

function paintBackdropFill(ctx, totalW, totalH, backdropMode, tokens) {
  if (backdropMode === 'none') {
    ctx.fillStyle = tokens.bg
    ctx.fillRect(0, 0, totalW, totalH)
    return
  }
  if (backdropMode === 'ambient') {
    const grad = ctx.createLinearGradient(0, 0, totalW, totalH)
    grad.addColorStop(0, tokens.canvasMatte)
    grad.addColorStop(0.52, tokens.bgChrome)
    grad.addColorStop(1, tokens.canvasMatte)
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, totalW, totalH)
    return
  }
  ctx.fillStyle = tokens.canvasMatte
  ctx.fillRect(0, 0, totalW, totalH)
}

function splitMarkdownForFallback(md) {
  const src = String(md || '').replace(/\r\n/g, '\n')
  const segments = []
  const fenceRe = /```([^\n]*)\n([\s\S]*?)```/g
  let lastIdx = 0
  let m
  while ((m = fenceRe.exec(src)) !== null) {
    if (m.index > lastIdx) {
      const txt = src.slice(lastIdx, m.index).trim()
      if (txt) segments.push({ type: 'text', text: txt })
    }
    segments.push({ type: 'code', lang: (m[1] || 'code').trim(), text: m[2].replace(/\n$/, '') })
    lastIdx = fenceRe.lastIndex
  }
  if (lastIdx < src.length) {
    const tail = src.slice(lastIdx).trim()
    if (tail) segments.push({ type: 'text', text: tail })
  }
  return segments.length ? segments : [{ type: 'text', text: src }]
}

/**
 * Resolves the display sender name for high-fidelity Canvas fallback:
 * Bot chats MUST show `botName` (never leak `msg.agent` like `antigravity`).
 */
export function resolveFallbackSenderName(msg, fallbackData) {
  const fb = fallbackData || {}
  if (msg.role === 'user') return fb.userName || 'You'
  const scenario = fb.scenario || 'bot'
  if (scenario === 'bot') {
    return fb.botName || 'Kettu'
  }
  return getAgentBadgeMeta(msg.agent).label
}

async function drawCircularAvatar(ctx, img, x, y, size, fallbackBg, fallbackFg, fallbackText) {
  ctx.save()
  ctx.beginPath()
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2)
  ctx.closePath()
  ctx.clip()
  if (img) {
    ctx.drawImage(img, x, y, size, size)
  } else {
    ctx.fillStyle = fallbackBg
    ctx.fillRect(x, y, size, size)
    ctx.fillStyle = fallbackFg
    ctx.font = `700 ${Math.round(size * 0.44)}px ${FONT_STACK_UI}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(fallbackText || 'K').slice(0, 2).toUpperCase(), x + size / 2, y + size / 2 + 0.5)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
  }
  ctx.restore()
}

async function renderPureCanvasFallback(opts) {
  const { effectiveTheme, themeBundle, hostMode, hostTokens, backdropMode, scale, imprintBundle, fallbackData, cardW } = opts
  const fb = fallbackData || {}
  const prefs = fb.prefs || {}
  const scenario = fb.scenario || 'bot'
  const isBot = scenario === 'bot'
  const titleBar = fb.titleBar || (isBot ? 'macos' : 'context')
  const layout = prefs.layout === 'qq' && prefs.showIdentity !== false ? 'qq' : 'kettu'
  const resolvedBundle =
    themeBundle && themeBundle.tokens ? themeBundle : resolveCardThemeBundle(effectiveTheme, hostMode, hostTokens)
  const tokens = resolvedBundle.tokens
  const pad = backdropMode === 'none' ? 0 : backdropMode === 'ambient' ? 32 : 28
  const innerPad = cardW <= 440 ? 18 : 28
  const textW = cardW - innerPad * 2

  let botImg = null
  let userImg = null
  if (fb.botAvatarDataUrl) {
    try {
      botImg = await loadImage(fb.botAvatarDataUrl)
    } catch (_) {}
  }
  if (fb.userAvatarDataUrl) {
    try {
      userImg = await loadImage(fb.userAvatarDataUrl)
    } catch (_) {}
  }

  const mCanvas = document.createElement('canvas')
  const mctx = mCanvas.getContext('2d')
  const msgs = Array.isArray(fb.messages) ? fb.messages : []

  const headerH =
    titleBar === 'none' ? 0 : titleBar === 'context' ? 68 : titleBar === 'qq' ? 56 : titleBar === 'editorial' ? 54 : 46

  const blocks = []
  let y = headerH + 20

  for (const m of msgs) {
    const isU = m.role === 'user'
    const isQQ = layout === 'qq'
    const contentW = isQQ ? Math.floor((textW - 44) * 0.86 - 28) : isU ? textW - 28 : textW
    const segs = splitMarkdownForFallback(m.markdown || '')
    const renderedSegs = []
    let segsH = 0
    for (const seg of segs) {
      if (seg.type === 'code') {
        mctx.font = `12px ${FONT_STACK_MONO}`
        const cLines = wrapTextByWordBoundary((s) => mctx.measureText(s).width, seg.text, Math.max(80, contentW - 24))
        const h = 24 + Math.max(1, cLines.length) * 18 + 12
        renderedSegs.push({ type: 'code', lang: seg.lang, lines: cLines, height: h })
        segsH += h + 10
      } else {
        mctx.font = `14px ${FONT_STACK_UI}`
        const cleanTxt = seg.text.replace(/^#{1,4}\s+/gm, '').replace(/\*\*([^*]+)\*\*/g, '$1')
        const tLines = wrapTextByWordBoundary((s) => mctx.measureText(s).width, cleanTxt, Math.max(80, contentW))
        const h = Math.max(22, tLines.length * 22)
        renderedSegs.push({ type: 'text', lines: tLines, height: h })
        segsH += h + 8
      }
    }
    const senderH = prefs.showIdentity !== false ? 26 : 0
    const bubblePad = isU || isQQ ? 24 : 4
    const boxH = Math.max(28, segsH + bubblePad - 8)
    blocks.push({ msg: m, segs: renderedSegs, height: boxH, senderH, contentW })
    y += senderH + boxH + 18
  }

  // Compute EXIF strip if enabled
  const agg = aggregateTelemetry(msgs)
  const hasExif =
    prefs.showMeta !== false &&
    (agg.agents.length > 0 || agg.models.length > 0 || agg.telemetry != null)
  const exifH = hasExif ? 54 : 0

  const bodyH = Math.max(140, y + 6)
  const impH = imprintBundle && imprintBundle.height ? imprintBundle.height : 0
  const cardH = bodyH + exifH + impH
  const totalW = cardW + pad * 2
  const totalH = cardH + pad * 2

  const canvas = document.createElement('canvas')
  canvas.width = Math.round(totalW * scale)
  canvas.height = Math.round(totalH * scale)
  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)

  paintBackdropFill(ctx, totalW, totalH, backdropMode, tokens)
  ctx.save()
  roundRectPath(ctx, pad, pad, cardW, cardH, 16)
  ctx.fillStyle = tokens.bg
  ctx.fill()
  ctx.clip()

  // 1. Accurate Title Bar
  if (titleBar === 'macos') {
    ctx.fillStyle = tokens.bgChrome
    ctx.fillRect(pad, pad, cardW, headerH)
    ctx.fillStyle = '#ff5f57'
    ctx.beginPath()
    ctx.arc(pad + 22, pad + 23, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#febc2e'
    ctx.beginPath()
    ctx.arc(pad + 38, pad + 23, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#28c840'
    ctx.beginPath()
    ctx.arc(pad + 54, pad + 23, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = tokens.textSec
    ctx.font = `600 13px ${FONT_STACK_UI}`
    ctx.textAlign = 'center'
    ctx.fillText(String(fb.title || 'Kettu Share').slice(0, 42), pad + cardW / 2, pad + 27)
    ctx.textAlign = 'left'
  } else if (titleBar === 'qq') {
    ctx.fillStyle = tokens.bgChrome
    ctx.fillRect(pad, pad, cardW, headerH)
    ctx.fillStyle = tokens.textMuted
    ctx.font = `400 20px ${FONT_STACK_UI}`
    ctx.fillText('‹', pad + 16, pad + 34)
    let nx = pad + 36
    if (prefs.showAvatars !== false && isBot) {
      await drawCircularAvatar(ctx, botImg, nx, pad + 13, 30, tokens.accent, '#ffffff', fb.botName || 'K')
      nx += 40
    }
    ctx.fillStyle = tokens.text
    ctx.font = `650 13.5px ${FONT_STACK_UI}`
    const topName = isBot ? fb.botName || 'Kettu' : fb.projectName || fb.workflowName || 'Kettu'
    ctx.fillText(String(topName).slice(0, 26), nx, pad + 25)
    ctx.fillStyle = '#28b86a'
    ctx.beginPath()
    ctx.arc(nx + 4, pad + 39, 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = tokens.textMuted
    ctx.font = `400 11px ${FONT_STACK_UI}`
    ctx.fillText(String(fb.title || 'Kettu Share').slice(0, 38), nx + 12, pad + 43)
    ctx.textAlign = 'right'
    ctx.font = `600 16px ${FONT_STACK_UI}`
    ctx.fillText('···', pad + cardW - 16, pad + 33)
    ctx.textAlign = 'left'
  } else if (titleBar === 'context') {
    ctx.fillStyle = tokens.bgChrome
    ctx.fillRect(pad, pad, cardW, headerH)
    const tagStr =
      scenario === 'workflow'
        ? `${fb.workflowName || 'Workflow'}${fb.projectName ? ` · ${fb.projectName}` : ''}`
        : scenario === 'project'
          ? `${fb.projectName || 'Project'}${fb.branch ? `  ⎇ ${fb.branch}` : ''}${fb.prLabel ? `  ${fb.prLabel}` : ''}`
          : `@${fb.botName || 'Kettu'} · Kettu`
    ctx.fillStyle = tokens.accent
    ctx.font = `600 11px ${FONT_STACK_MONO}`
    ctx.fillText(tagStr.slice(0, 64), pad + innerPad, pad + 25)
    ctx.fillStyle = tokens.text
    ctx.font = `650 15px ${FONT_STACK_UI}`
    ctx.fillText(String(fb.title || 'Kettu Share').slice(0, 48), pad + innerPad, pad + 50)
  } else if (titleBar === 'editorial') {
    ctx.fillStyle = tokens.text
    ctx.font = `650 16.5px ${FONT_STACK_UI}`
    ctx.fillText(String(fb.title || 'Kettu Share').slice(0, 44), pad + innerPad, pad + 35)
  }
  if (headerH > 0) {
    ctx.fillStyle = tokens.borderSubtle
    ctx.fillRect(pad, pad + headerH - 1, cardW, 1)
  }

  // 2. Messages with Accurate Bot/Agent Identity, Bubbles, and Code Blocks
  let cy = pad + headerH + 20
  for (const blk of blocks) {
    const isU = blk.msg.role === 'user'
    const isQQ = layout === 'qq'
    const who = resolveFallbackSenderName(blk.msg, fb)

    if (isQQ) {
      const avSize = 32
      const avX = isU ? pad + cardW - innerPad - avSize : pad + innerPad
      if (prefs.showAvatars !== false) {
        await drawCircularAvatar(
          ctx,
          isU ? userImg : isBot ? botImg : null,
          avX,
          cy,
          avSize,
          isU ? tokens.accentSoft : tokens.accent,
          isU ? tokens.accent : '#ffffff',
          who,
        )
      }
      const bubbleW = blk.contentW + 28
      const bx = isU ? avX - 10 - bubbleW : avX + avSize + 10
      ctx.fillStyle = tokens.textMuted
      ctx.font = `600 11.5px ${FONT_STACK_UI}`
      if (isU) {
        ctx.textAlign = 'right'
        ctx.fillText(who, bx + bubbleW - 2, cy + 12)
        ctx.textAlign = 'left'
      } else {
        ctx.fillText(who, bx + 2, cy + 12)
      }
      const by = cy + 18
      roundRectPath(ctx, bx, by, bubbleW, blk.height, 12)
      ctx.fillStyle = isU ? tokens.bgQqUser : tokens.bgQqBot
      ctx.fill()

      let ty = by + 22
      for (const seg of blk.segs) {
        if (seg.type === 'code') {
          roundRectPath(ctx, bx + 12, ty - 12, bubbleW - 24, seg.height, 8)
          ctx.fillStyle = tokens.bgCode
          ctx.fill()
          ctx.fillStyle = tokens.textMuted
          ctx.font = `600 10px ${FONT_STACK_MONO}`
          ctx.fillText(seg.lang || 'code', bx + 22, ty + 3)
          ctx.fillStyle = tokens.text
          ctx.font = `12px ${FONT_STACK_MONO}`
          let cty = ty + 22
          for (const cl of seg.lines) {
            ctx.fillText(cl, bx + 22, cty)
            cty += 18
          }
          ty += seg.height + 10
        } else {
          ctx.fillStyle = isU ? tokens.fgQqUser : tokens.text
          ctx.font = `14px ${FONT_STACK_UI}`
          for (const ln of seg.lines) {
            ctx.fillText(ln, bx + 14, ty)
            ty += 22
          }
          ty += 8
        }
      }
      cy += blk.senderH + blk.height + 18
    } else {
      if (prefs.showIdentity !== false) {
        let sx = pad + innerPad
        if (prefs.showAvatars !== false) {
          await drawCircularAvatar(
            ctx,
            isU ? userImg : isBot ? botImg : null,
            sx,
            cy - 2,
            22,
            isU ? tokens.accentSoft : tokens.accent,
            isU ? tokens.accent : '#ffffff',
            who,
          )
          sx += 30
        }
        ctx.fillStyle = tokens.text
        ctx.font = `650 12.5px ${FONT_STACK_UI}`
        ctx.fillText(who, sx, cy + 13)
        cy += blk.senderH
      }
      if (isU) {
        roundRectPath(ctx, pad + innerPad, cy, textW, blk.height, 12)
        ctx.fillStyle = tokens.bgUserBubble
        ctx.fill()
      }
      let ty = cy + (isU ? 24 : 16)
      const tx = pad + innerPad + (isU ? 14 : 0)
      for (const seg of blk.segs) {
        if (seg.type === 'code') {
          roundRectPath(ctx, tx, ty - 14, blk.contentW, seg.height, 9)
          ctx.fillStyle = tokens.bgCode
          ctx.fill()
          ctx.strokeStyle = tokens.borderSubtle
          ctx.lineWidth = 1
          ctx.stroke()
          ctx.fillStyle = tokens.textMuted
          ctx.font = `600 10.5px ${FONT_STACK_MONO}`
          ctx.fillText(seg.lang || 'code', tx + 12, ty + 2)
          ctx.fillStyle = tokens.text
          ctx.font = `12px ${FONT_STACK_MONO}`
          let cty = ty + 22
          for (const cl of seg.lines) {
            ctx.fillText(cl, tx + 12, cty)
            cty += 18
          }
          ty += seg.height + 10
        } else {
          ctx.fillStyle = tokens.text
          ctx.font = `14px ${FONT_STACK_UI}`
          for (const ln of seg.lines) {
            ctx.fillText(ln, tx, ty)
            ty += 22
          }
          ty += 8
        }
      }
      cy += blk.height + 18
    }
  }

  // 3. Double-Column EXIF Plate
  if (hasExif) {
    const ey = pad + bodyH
    ctx.fillStyle = tokens.borderSubtle
    ctx.fillRect(pad, ey, cardW, 1)
    const specLine = [
      prefs.showAgent !== false ? agg.agents.map((a) => getAgentBadgeMeta(a).label).join(' / ') : '',
      prefs.showModel !== false ? agg.models.join(' / ') : '',
      prefs.showEffort !== false && agg.efforts.length ? agg.efforts.join(' · ') : '',
    ]
      .filter(Boolean)
      .join(' · ')
    const t = agg.telemetry
    const perfLine = t
      ? [
          prefs.showDuration !== false && t.durationSec ? formatDuration(t.durationSec) : '',
          prefs.showTokens !== false && (t.inputTokens || t.outputTokens)
            ? `${formatTok((t.inputTokens || 0) + (t.outputTokens || 0) + (t.reasoningTokens || 0))} tok`
            : '',
        ]
          .filter(Boolean)
          .join(' · ')
      : ''
    ctx.fillStyle = tokens.textSec
    ctx.font = `600 11.5px ${FONT_STACK_UI}`
    ctx.fillText(specLine.slice(0, 52), pad + innerPad, ey + 22)
    if (perfLine) {
      ctx.fillStyle = tokens.textMuted
      ctx.font = `500 10.5px ${FONT_STACK_MONO}`
      ctx.fillText(perfLine, pad + innerPad, ey + 40)
    }
    const cost = t && t.usd != null ? getCostParts(t.usd, prefs) : null
    if (cost) {
      ctx.textAlign = 'right'
      ctx.fillStyle = tokens.text
      ctx.font = `650 13px ${FONT_STACK_MONO}`
      ctx.fillText(cost.primary, pad + cardW - innerPad, ey + 24)
      if (cost.secondary) {
        ctx.fillStyle = tokens.textMuted
        ctx.font = `500 10px ${FONT_STACK_MONO}`
        ctx.fillText(cost.secondary, pad + cardW - innerPad, ey + 40)
      }
      ctx.textAlign = 'left'
    }
  }

  // 4. Crisp Pure-SVG Bottom Imprint
  if (imprintBundle && imprintBundle.standaloneSvg && impH > 0) {
    try {
      const impImg = await loadImage(svgToDataUrl(imprintBundle.standaloneSvg))
      ctx.drawImage(impImg, pad, pad + bodyH + exifH, cardW, impH)
    } catch (_) {
      ctx.fillStyle = tokens.stampBand
      ctx.fillRect(pad, pad + bodyH + exifH, cardW, impH)
      ctx.fillStyle = tokens.textMuted
      ctx.font = '700 13px Georgia, serif'
      ctx.fillText(fb.imprintTitle || 'SHARED VIA KETTU', pad + innerPad, pad + bodyH + exifH + 38)
    }
  }

  ctx.restore()
  return { canvas, logicalWidth: totalW, logicalHeight: totalH, usedFallback: true }
}

/**
 * Renders the live Share Card to a Retina HTMLCanvasElement:
 * 1) Captures card body via XHTML foreignObject with CDATA-wrapped CSS, inlined SVG <use>,
 *    and inline data-URI images
 * 2) Composites bottom Eros-FE SVG blind-deboss / wax seal separately as pure SVG
 * 3) Self-checks pixels and falls back to high-fidelity Canvas 2D only if WebKit blanks foreignObject
 */
export async function renderCardToCanvas(opts) {
  const { backdropEl, cardEl, imprintEl, effectiveTheme, themeBundle, hostMode, hostTokens, backdropMode, scale, imprintBundle, fallbackData } = opts
  const resolvedBundle =
    themeBundle && themeBundle.tokens ? themeBundle : resolveCardThemeBundle(effectiveTheme, hostMode, hostTokens)
  const tokens = resolvedBundle.tokens
  const cardW = Math.round(cardEl.offsetWidth) || 640
  const pad = backdropMode === 'none' ? 0 : backdropMode === 'ambient' ? 32 : 28

  const prevImprintDisplay = imprintEl ? imprintEl.style.display : ''
  if (imprintEl) imprintEl.style.display = 'none'
  const bodyH = Math.max(80, Math.ceil(cardEl.offsetHeight))
  const clone = cardEl.cloneNode(true)
  clone.querySelectorAll('#cardImprint, .card-msg-rm-btn').forEach((el) => el.remove())
  inlineSvgUsesInClone(clone, document)
  ensureInlineImagesInClone(clone)
  if (imprintEl) imprintEl.style.display = prevImprintDisplay

  const impH = imprintBundle && imprintBundle.height ? imprintBundle.height : 0
  const cardTotalH = bodyH + impH
  const totalW = cardW + pad * 2
  const totalH = cardTotalH + pad * 2

  const cssVars = buildResolvedCssVarsStyle(backdropEl, resolvedBundle.id, tokens)
  const allStyles = collectInlineStylesText()
  const serialized = new XMLSerializer().serializeToString(clone)
  const foSvg = buildForeignObjectSvg({
    width: cardW,
    height: bodyH,
    effectiveTheme: resolvedBundle.id,
    isDark: Boolean(tokens.isDark),
    cssVars,
    styles: allStyles,
    bodyXhtml: serialized,
  })

  const canvas = document.createElement('canvas')
  canvas.width = Math.round(totalW * scale)
  canvas.height = Math.round(totalH * scale)
  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)

  paintBackdropFill(ctx, totalW, totalH, backdropMode, tokens)

  try {
    const bodyImg = await loadImage(svgToDataUrl(foSvg))
    ctx.save()
    if (backdropMode !== 'none') {
      ctx.shadowColor = tokens.isDark ? 'rgba(0, 0, 0, 0.45)' : 'rgba(28, 25, 38, 0.14)'
      ctx.shadowBlur = 24
      ctx.shadowOffsetY = 10
    }
    roundRectPath(ctx, pad, pad, cardW, cardTotalH, 16)
    ctx.fillStyle = tokens.bg
    ctx.fill()
    ctx.restore()

    ctx.save()
    roundRectPath(ctx, pad, pad, cardW, cardTotalH, 16)
    ctx.clip()
    ctx.drawImage(bodyImg, pad, pad, cardW, bodyH)

    if (imprintBundle && imprintBundle.standaloneSvg && impH > 0) {
      const impImg = await loadImage(svgToDataUrl(imprintBundle.standaloneSvg))
      ctx.drawImage(impImg, pad, pad + bodyH, cardW, impH)
    }
    ctx.restore()

    const isBlank = isRegionMostlyUniform(
      ctx,
      (pad + 16) * scale,
      (pad + 16) * scale,
      Math.max(40, (cardW - 32) * scale),
      Math.max(40, Math.min(bodyH - 24, 200) * scale),
    )
    if (!isBlank) {
      return { canvas, logicalWidth: totalW, logicalHeight: totalH, usedFallback: false }
    }
  } catch (_) {
    // Fall through to high-fidelity Canvas 2D renderer
  }

  return renderPureCanvasFallback({
    effectiveTheme: resolvedBundle.id,
    themeBundle: resolvedBundle,
    hostMode,
    hostTokens,
    backdropMode,
    scale,
    imprintBundle,
    fallbackData,
    cardW,
  })
}

/**
 * Renders the Share Card into a binary PDF 1.4 Uint8Array (continuous long page OR A4 smart multi-page).
 */
export async function renderCardToPdfBytes(opts) {
  const { cardEl, effectiveTheme, themeBundle, hostMode, hostTokens, pdfMode } = opts
  const scale = 2
  const resolvedBundle =
    themeBundle && themeBundle.tokens ? themeBundle : resolveCardThemeBundle(effectiveTheme, hostMode, hostTokens)
  const tokens = resolvedBundle.tokens
  const rendered = await renderCardToCanvas(Object.assign({}, opts, { themeBundle: resolvedBundle, scale }))
  const { canvas, logicalWidth, logicalHeight } = rendered

  if (pdfMode !== 'a4') {
    const jpegUrl = canvas.toDataURL('image/jpeg', 0.94)
    const jpegBytes = dataUrlToBytes(jpegUrl)
    const pdfBytes = buildPdfFromJpegPages([
      {
        jpegBytes,
        pixelWidth: canvas.width,
        pixelHeight: canvas.height,
        pageWidthPt: logicalWidth * 0.75,
        pageHeightPt: logicalHeight * 0.75,
      },
    ])
    return { pdfBytes, pageCount: 1, usedFallback: rendered.usedFallback }
  }

  const A4_W_PT = 595.28
  const A4_H_PT = 841.89
  const marginPt = 24
  const contentW_Pt = A4_W_PT - marginPt * 2
  const contentH_Pt = A4_H_PT - marginPt * 2
  const pxPerPt = logicalWidth / contentW_Pt
  const maxSliceLogicalH = Math.floor(contentH_Pt * pxPerPt)

  const padTop = opts.backdropMode === 'none' ? 0 : opts.backdropMode === 'ambient' ? 32 : 28
  const cardTop = cardEl.getBoundingClientRect().top
  const blockNodes = cardEl.querySelectorAll(
    '.card-chrome, .card-workflow-ribbon, .c-step-banner, .c-prose > p, .c-code-wrap, .c-tcard, .c-table tr, .card-exif-bar, .card-imprint',
  )
  const blockRects = Array.from(blockNodes).map((el) => {
    const r = el.getBoundingClientRect()
    return {
      top: padTop + (r.top - cardTop),
      bottom: padTop + (r.bottom - cardTop),
    }
  })

  const slices = computeSmartPageSlices(logicalHeight, maxSliceLogicalH, blockRects)
  const pagePixelW = Math.round(A4_W_PT * 2)
  const pagePixelH = Math.round(A4_H_PT * 2)
  const marginPx = Math.round(marginPt * 2)
  const drawW = pagePixelW - marginPx * 2

  const pdfPages = []
  for (const slice of slices) {
    const pCanvas = document.createElement('canvas')
    pCanvas.width = pagePixelW
    pCanvas.height = pagePixelH
    const pctx = pCanvas.getContext('2d')
    pctx.fillStyle = tokens.isDark ? tokens.canvasMatte : '#ffffff'
    pctx.fillRect(0, 0, pagePixelW, pagePixelH)

    const srcY = Math.round(slice.y * scale)
    const srcH = Math.max(1, Math.min(canvas.height - srcY, Math.round(slice.height * scale)))
    const drawH = Math.round((srcH / canvas.width) * drawW)
    pctx.drawImage(canvas, 0, srcY, canvas.width, srcH, marginPx, marginPx, drawW, drawH)

    const jpegBytes = dataUrlToBytes(pCanvas.toDataURL('image/jpeg', 0.93))
    pdfPages.push({
      jpegBytes,
      pixelWidth: pagePixelW,
      pixelHeight: pagePixelH,
      pageWidthPt: A4_W_PT,
      pageHeightPt: A4_H_PT,
    })
  }

  return {
    pdfBytes: buildPdfFromJpegPages(pdfPages),
    pageCount: pdfPages.length,
    usedFallback: rendered.usedFallback,
  }
}

/**
 * Compresses an uploaded avatar File into a square <= 64 KB DataURL for safe storage persistence.
 * @param {File} file
 * @param {number} [maxBytes]
 * @returns {Promise<string>}
 */
export async function compressAvatarFile(file, maxBytes = 64 * 1024) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
  const img = await loadImage(dataUrl)
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const side = Math.min(img.width, img.height)
  const sx = Math.floor((img.width - side) / 2)
  const sy = Math.floor((img.height - side) / 2)
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)

  const candidates = [
    ['image/webp', 0.85],
    ['image/webp', 0.7],
    ['image/jpeg', 0.82],
    ['image/jpeg', 0.65],
    ['image/jpeg', 0.5],
  ]
  for (const [mime, q] of candidates) {
    const out = canvas.toDataURL(mime, q)
    if (out.startsWith(`data:${mime};base64,`) && Math.floor((out.length * 3) / 4) <= maxBytes) {
      return out
    }
  }
  return canvas.toDataURL('image/jpeg', 0.45)
}
