import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import os from 'node:os'
import { KETTU_OFFICIAL } from '../sh.kettu/ui/card-core.js'

const ROOT = path.resolve(import.meta.dirname, '..')
const outPng = path.join(ROOT, 'assets', 'icon.png')

// Scheme A — Tactile Wisteria Cotton Blind-Deboss Card + Sculpted Wisteria Share Medallion (512x512)
// - Soft wisteria-mist cotton paper squircle tile
// - Elevated editorial card with muted lavender-gray chrome dots (#c9bede)
// - Tall cotton-paper blind-deboss band featuring the hero official borderless Kettu Fox
// - Restrained, tonal wisteria-purple round share medallion (#836bb0 -> #6b5594 -> #4e3b73)
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f4effc" />
      <stop offset="52%" stop-color="#e5ddf4" />
      <stop offset="100%" stop-color="#d1c4ea" />
    </linearGradient>
    <radialGradient id="glow" cx="24%" cy="18%" r="74%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.74" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="cardBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="62%" stop-color="#fcfbfe" />
      <stop offset="100%" stop-color="#f4f0fa" />
    </linearGradient>
    <linearGradient id="cottonBand" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#efeaf8" />
      <stop offset="100%" stop-color="#e5ddf2" />
    </linearGradient>
    <radialGradient id="badgeGrad" cx="32%" cy="26%" r="74%">
      <stop offset="0%" stop-color="#836bb0" />
      <stop offset="52%" stop-color="#6b5594" />
      <stop offset="100%" stop-color="#4e3b73" />
    </radialGradient>
    <linearGradient id="badgeRimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.46" />
      <stop offset="48%" stop-color="#ffffff" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.08" />
    </linearGradient>
    <filter id="cardShadow" x="-16%" y="-12%" width="132%" height="136%">
      <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#2b2042" flood-opacity="0.20" />
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#2b2042" flood-opacity="0.10" />
    </filter>
    <filter id="badgeShadow" x="-26%" y="-26%" width="156%" height="160%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#2b1e46" flood-opacity="0.30" />
      <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#2b1e46" flood-opacity="0.18" />
    </filter>
    <filter id="debossHero" x="-8%" y="-16%" width="116%" height="142%" color-interpolation-filters="sRGB">
      <feOffset in="SourceAlpha" dy="3.2" result="dn" />
      <feGaussianBlur in="dn" stdDeviation="2.1" result="dnb" />
      <feComposite in="SourceAlpha" in2="dnb" operator="out" result="im" />
      <feFlood flood-color="rgba(36,24,62,0.36)" result="shColor" />
      <feComposite in="shColor" in2="im" operator="in" result="inner" />
      <feComposite in="dn" in2="SourceAlpha" operator="out" result="hm" />
      <feFlood flood-color="rgba(255,255,255,0.96)" result="hiColor" />
      <feComposite in="hiColor" in2="hm" operator="in" result="hi" />
      <feMerge>
        <feMergeNode in="hi" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="inner" />
      </feMerge>
    </filter>
    <filter id="debossBars" x="-8%" y="-24%" width="116%" height="160%" color-interpolation-filters="sRGB">
      <feOffset in="SourceAlpha" dy="2.1" result="dn" />
      <feGaussianBlur in="dn" stdDeviation="1.35" result="dnb" />
      <feComposite in="SourceAlpha" in2="dnb" operator="out" result="im" />
      <feFlood flood-color="rgba(38,26,64,0.30)" result="shColor" />
      <feComposite in="shColor" in2="im" operator="in" result="inner" />
      <feComposite in="dn" in2="SourceAlpha" operator="out" result="hm" />
      <feFlood flood-color="rgba(255,255,255,0.94)" result="hiColor" />
      <feComposite in="hiColor" in2="hm" operator="in" result="hi" />
      <feMerge>
        <feMergeNode in="hi" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="inner" />
      </feMerge>
    </filter>
    <mask id="foxMask" maskUnits="userSpaceOnUse" x="280" y="300" width="680" height="650">
      <rect x="280" y="300" width="680" height="650" fill="black" />
      <g fill="white" fill-rule="nonzero">
        <path d="${KETTU_OFFICIAL.earLeft}" />
        <path d="${KETTU_OFFICIAL.earRight}" />
        <path d="${KETTU_OFFICIAL.forehead}" />
        <path d="${KETTU_OFFICIAL.cheekLeft}" />
        <path d="${KETTU_OFFICIAL.cheekRight}" />
      </g>
      <g fill="none" stroke="black" stroke-width="28" stroke-linecap="round" stroke-linejoin="round">
        <path d="${KETTU_OFFICIAL.domeSeam}" />
        <path d="${KETTU_OFFICIAL.cheekSeamL}" />
        <path d="${KETTU_OFFICIAL.cheekSeamR}" />
      </g>
    </mask>
    <clipPath id="cardClip">
      <rect x="68" y="58" width="376" height="394" rx="44" />
    </clipPath>
  </defs>

  <!-- Rounded Wisteria Cotton Paper Tile -->
  <rect width="512" height="512" rx="112" fill="url(#bgGrad)" />
  <rect width="512" height="512" rx="112" fill="url(#glow)" />
  <rect x="3" y="3" width="506" height="506" rx="109" fill="none" stroke="#ffffff" stroke-opacity="0.60" stroke-width="4" />

  <!-- Elevated Editorial Share Card -->
  <g filter="url(#cardShadow)">
    <rect x="68" y="58" width="376" height="394" rx="44" fill="url(#cardBg)" />
    <g clip-path="url(#cardClip)">
      <!-- Quiet Matte Top Chrome Bar -->
      <rect x="68" y="58" width="376" height="58" fill="#f8f6fc" />
      <line x1="68" y1="116" x2="444" y2="116" stroke="#6b5594" stroke-opacity="0.10" stroke-width="2" />
      <circle cx="106" cy="87" r="8.2" fill="#c9bede" />
      <circle cx="132" cy="87" r="8.2" fill="#c9bede" />
      <circle cx="158" cy="87" r="8.2" fill="#c9bede" />
      <rect x="304" y="78" width="106" height="18" rx="9" fill="#6b5594" fill-opacity="0.11" />

      <!-- Minimal Airy Prose Skeleton -->
      <rect x="104" y="142" width="218" height="16" rx="8" fill="#6b5594" fill-opacity="0.20" />
      <rect x="104" y="172" width="292" height="12.5" rx="6.25" fill="#6b5594" fill-opacity="0.11" />
      <rect x="104" y="196" width="234" height="12.5" rx="6.25" fill="#6b5594" fill-opacity="0.10" />

      <!-- Tall Cotton-Paper Blind-Deboss Hero Band -->
      <rect x="68" y="238" width="376" height="214" fill="url(#cottonBand)" />
      <line x1="68" y1="238" x2="444" y2="238" stroke="#4c3d6e" stroke-opacity="0.11" stroke-width="2" />

      <!-- Hero Official Borderless Kettu Fox Blind Deboss -->
      <g filter="url(#debossHero)" transform="translate(102 276) scale(0.214) translate(-297 -324)">
        <g mask="url(#foxMask)" fill="#d6cce7" fill-rule="nonzero">
          <path d="${KETTU_OFFICIAL.earLeft}" />
          <path d="${KETTU_OFFICIAL.earRight}" />
          <path d="${KETTU_OFFICIAL.forehead}" />
          <path d="${KETTU_OFFICIAL.cheekLeft}" />
          <path d="${KETTU_OFFICIAL.cheekRight}" />
        </g>
      </g>

      <!-- Refined Blind-Debossed Inscription Lines -->
      <g filter="url(#debossBars)" fill="#d5cbe6">
        <rect x="262" y="310" width="144" height="14" rx="7" />
        <rect x="262" y="338" width="104" height="10" rx="5" />
        <rect x="262" y="362" width="66" height="7.5" rx="3.75" />
      </g>
    </g>
    <rect x="68" y="58" width="376" height="394" rx="44" fill="none" stroke="#4a3a6c" stroke-opacity="0.14" stroke-width="2.5" />
  </g>

  <!-- Restrained Tonal Wisteria Sculpted Share Medallion -->
  <g filter="url(#badgeShadow)" transform="translate(358 356)">
    <circle cx="56" cy="56" r="54" fill="url(#badgeGrad)" />
    <circle cx="56" cy="56" r="52.6" fill="none" stroke="url(#badgeRimGrad)" stroke-width="1.6" />
    <!-- Pure White Thin-Line Share Arrow -->
    <g fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M56 34 L56 62" />
      <path d="M43 46 L56 33 L69 46" />
      <path d="M36 59 L36 70.5 C36 74.5 39.2 77.5 43.2 77.5 L68.8 77.5 C72.8 77.5 76 74.5 76 70.5 L76 59" />
    </g>
  </g>
</svg>`

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kettu-share-icon-'))
const svgPath = path.join(tmpDir, 'icon.svg')
const swiftPath = path.join(tmpDir, 'render.swift')
fs.writeFileSync(svgPath, iconSvg, 'utf8')

// Render SVG at exact 512x512 via macOS WebKit WKWebView snapshot (supports full SVG filters/masks/gradients!)
const swiftSrc = `
import Cocoa
import WebKit

let svgPath = CommandLine.arguments[1]
let outPath = CommandLine.arguments[2]
let svgContent = try String(contentsOfFile: svgPath, encoding: .utf8)
let html = "<!doctype html><html><head><style>html,body{margin:0;padding:0;width:512px;height:512px;overflow:hidden;background:transparent;}svg{display:block;width:512px;height:512px;}</style></head><body>" + svgContent + "</body></html>"

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)

class Renderer: NSObject, WKNavigationDelegate {
  let webView: WKWebView
  let outPath: String
  init(outPath: String) {
    self.outPath = outPath
    let cfg = WKWebViewConfiguration()
    self.webView = WKWebView(frame: NSRect(x: 0, y: 0, width: 512, height: 512), configuration: cfg)
    self.webView.setValue(false, forKey: "drawsBackground")
    super.init()
    self.webView.navigationDelegate = self
  }
  func start(html: String) {
    webView.loadHTMLString(html, baseURL: nil)
  }
  func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) {
      let snapCfg = WKSnapshotConfiguration()
      snapCfg.rect = CGRect(x: 0, y: 0, width: 512, height: 512)
      snapCfg.snapshotWidth = NSNumber(value: 512)
      webView.takeSnapshot(with: snapCfg) { image, error in
        if let err = error {
          fputs("Snapshot error: \\(err)\\n", stderr)
          exit(1)
        }
        guard let img = image else {
          fputs("Failed to capture image\\n", stderr)
          exit(1)
        }
        guard let ctx = NSBitmapImageRep(
          bitmapDataPlanes: nil,
          pixelsWide: 512,
          pixelsHigh: 512,
          bitsPerSample: 8,
          samplesPerPixel: 4,
          hasAlpha: true,
          isPlanar: false,
          colorSpaceName: .deviceRGB,
          bytesPerRow: 0,
          bitsPerPixel: 0
        ) else { exit(1) }
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: ctx)
        NSGraphicsContext.current?.imageInterpolation = .high
        img.draw(in: NSRect(x: 0, y: 0, width: 512, height: 512))
        NSGraphicsContext.restoreGraphicsState()
        guard let pngData = ctx.representation(using: .png, properties: [:]) else { exit(1) }
        do {
          try pngData.write(to: URL(fileURLWithPath: self.outPath))
          exit(0)
        } catch {
          fputs("Write failed: \\(error)\\n", stderr)
          exit(1)
        }
      }
    }
  }
}

let r = Renderer(outPath: outPath)
r.start(html: html)
RunLoop.main.run(until: Date(timeIntervalSinceNow: 12))
fputs("Timed out rendering icon\\n", stderr)
exit(1)
`

fs.writeFileSync(swiftPath, swiftSrc, 'utf8')
fs.mkdirSync(path.dirname(outPng), { recursive: true })
execFileSync('swift', [swiftPath, svgPath, outPng], { stdio: 'inherit' })
fs.rmSync(tmpDir, { recursive: true, force: true })

const stat = fs.statSync(outPng)
console.log(`Generated ${path.relative(ROOT, outPng)} (${stat.size} bytes)`)
