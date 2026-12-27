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
