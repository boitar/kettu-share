<div align="center">

<img src=".kettu/screenshots/01-cover.webp" alt="Kettu Share — Offline share studio plugin for Kettu" width="100%" />

# Kettu Share

**Turn Kettu Bot chats, coding sessions, and multi-agent workflows into collectible blind-debossed share cards, Retina PNGs, PDFs, and offline HTML Artifacts.**

**English** · [简体中文](README.zh-CN.md)

`Kettu Marketplace: @miyuu/kettu-share` · `v0.1.3` · `100% Offline` · `7 Minimal Permissions` · `MIT`

</div>

---

## Gallery

<table>
  <tr>
    <td width="50%">
      <img src=".kettu/screenshots/02-share-hub.webp" alt="Share Hub sidebar workspace" width="100%" />
      <br />
      <sub><strong>Share Hub</strong> — Browse and filter Bot chats, project sessions, and workflows from the sidebar, with per-Bot local avatar memory.</sub>
    </td>
    <td width="50%">
      <img src=".kettu/screenshots/03-project-diff.webp" alt="Project session share studio with diff highlighting" width="100%" />
      <br />
      <sub><strong>Project Sessions</strong> — Context header with repository, Git branch, PR status, tool call trace, and red/green <code>diff</code> syntax tinting.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src=".kettu/screenshots/04-workflow-report.webp" alt="Workflow executive report card" width="100%" />
      <br />
      <sub><strong>Workflow Reports</strong> — Automatic parent workflow resolution, pipeline progress ribbon, and one-click Stage Conclusions compilation.</sub>
    </td>
    <td width="50%">
      <img src=".kettu/screenshots/06-blind-deboss.webp" alt="Blind-deboss stamp closeup" width="100%" />
      <br />
      <sub><strong>Physical Blind Deboss</strong> — Borderless Kettu fox vector die with recessed paper-cavity SVG filter physics that adapts to any light or dark paper tone.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src=".kettu/screenshots/07-exif-wax.webp" alt="EXIF telemetry and envelope wax seal" width="100%" />
      <br />
      <sub><strong>EXIF &amp; Envelope Wax Seal</strong> — Optional model, effort, throughput, and multi-currency cost strip paired with 5-color wax seals or fine engraving.</sub>
    </td>
    <td width="50%">
      <img src=".kettu/screenshots/08-mobile-export.webp" alt="Offline export and mobile save to Photos" width="100%" />
      <br />
      <sub><strong>Offline Export &amp; Mobile Save</strong> — Export Retina PNG, anti-split PDF, standalone HTML, or open a 440 px mobile Artifact to save straight to Photos.</sub>
    </td>
  </tr>
</table>

---

## Install

### One-Click from Kettu Marketplace (Recommended)

Open **Marketplace** inside Kettu, search for **`Kettu Share`** (`@miyuu/kettu-share`), and click **Install**.

### Local Clone & Development

```bash
git clone https://github.com/boitar/kettu-share.git
cd kettu-share
npm install
node scripts/build.mjs
node --test
```

Then install the local folder into Kettu via `install_extension` (or **Marketplace › Install from folder**).

---

## Highlights

- **Three Kettu Contexts, Automatically Adapted**
  - **Bot Chats (`bot_main` / `bot_work`)**: Detects Bot identity (including sibling workspace threads), supports per-Bot local avatars (compressed ≤ 64 KB in plugin storage, falling back to the official fox emblem), macOS/IM headers, and stream or chat-bubble layouts.
  - **Project Sessions (`user` with project)**: Automatically switches to a repository context header (project name, Git branch, Pull Request badge, changed file count), Agent brand badges (Claude Code / Antigravity / Codex), tool call summaries, and `diff` highlighting.
  - **Workflow Runs (`task`)**: Resolves parent workflow tasks via `workspace.tasks`, renders a top pipeline progress ribbon, inserts `STEP 0N` banners across steps, and provides **Stage Conclusions** and **Entire Workflow** presets.
- **Dedicated Sidebar Share Hub**
  - Clicking **Share** in the sidebar opens Share Hub — search and filter all Bot chats, project sessions, and workflows, manage global defaults and per-Bot avatars in a slide-over drawer, resume your last draft, reopen recent shares, or try an interactive sample card on first run.
- **Live Host Theme Following + 7 Built-in Paper Palettes**
  - **Follow Kettu Theme** reads `kettu.theme.tokens` directly (surface, raised, subtle, border, typography, accent, and code colors), mathematically deriving matching cotton-paper blind-deboss depth for any light or dark host theme and freezing that exact palette into offline HTML/Artifact exports.
  - Also includes 7 curated palettes: Pure Light, Obsidian Dark, Wisteria Light/Dark, Rosé Dawn/Moon, and Tokyo Night.
- **Artisanal Bottom Imprints (`Imprint` Tab)**
  - Four crafts built from the official borderless Kettu fox vector geometry: **Blind Deboss Stamp** (default), **Fine Engraved**, **Centered Crest**, and **5-Color Envelope Wax Seal** (Burgundy, Wisteria, Bronze, Pine, Obsidian), plus 3 press depth levels and editable inscriptions.
- **WYSIWYG Static Anti-Clipping Engine**
  - Measures wide Markdown tables and long code lines automatically for PNG/PDF: card-reflows wide tables (default), auto-widens canvas up to 1080 px (re-syncing stamp width), or scales cleanly; wraps long code with line numbers so nothing is clipped. Native horizontal scrolling is preserved for interactive HTML and Artifacts.
- **Five Real Offline Exports & Mobile Save-to-Photos**
  - **Retina PNG (`@2x` / `@3x`)**: Composites the pure-SVG stamp separately onto the canvas for razor-sharp filters, with pixel self-checking and a high-fidelity Canvas 2D fallback.
  - **PDF 1.4**: Pure-JS offline writer supporting **Continuous Long Page** (default) and **A4 Smart Multi-Page** pagination that avoids splitting lines, table rows, or short code blocks.
  - **HTML Artifact**: Includes an embedded offline PNG exporter so desktop and mobile users can inspect interactively or generate and save a Retina PNG anytime.
  - **Standalone HTML** & **Rich Markdown**.
  - **iOS / Android Visual Mobile Share Studio (`share-mobile` + In-Place Artifact Refresh)**: A minimal one-screen native session list — tap any Bot chat, project session, or workflow to create or refresh (in-place via `update_artifact`, zero duplicate clutter) an interactive 100% offline **Mobile Share Studio** HTML Artifact with WYSIWYG card preview, `+ Prev` turn expansion, touch drawers for messages, 7 paper themes, imprints/wax seals, EXIF/Markdown copy, and Retina PNG export ready to save straight to Photos.

> **About "Copy Image" & Sandbox Boundaries**: To keep Kettu Share strictly within 7 minimal permissions (zero `process.run`), image clipboard writing uses the browser `ClipboardItem` API when allowed. When Kettu's sandbox blocks direct image clipboard access, Kettu Share opens a crisp Retina PNG preview dialog with one-click **Save to Export Folder** and **Create Share Artifact** actions. We are tracking two upstream enhancements in Kettu — native image clipboard API (`KettuAI/Kettu#12260`) and Bot avatar exposure (`KettuAI/Kettu#12259`).

---

## Privacy & Minimal Permissions

- **100% offline**: Declares **zero `network:*` permissions** and loads **no external CDNs, fonts, or scripts**.
- **No `process.run` and no `files.anywhere`**: Runs entirely inside Kettu's standard plugin sandbox and custom view frame.
- **Readable source**: Plain, unminified ES/JS code with no `eval`, `new Function`, or embedded frames.
- **Carried-context hygiene**: Automatically strips internal Kettu tool transcripts, truncated unclosed fences, `<kettu-bot-context>`, and synthetic wake-up messages before rendering cards.

| Permission | Purpose |
| --- | --- |
| `sessions.summary` | Read session metadata (title, origin, project, branch, PRs, agent, model, effort, duration) and list recent sessions. |
| `sessions.content` | Read conversation turns and structured tool summaries when building a share card. |
| `usage.read` | Cache per-turn duration, token counts, and estimated USD cost locally on `session.turnEnded` for optional EXIF telemetry. |
| `workspace.read` | Discover parent Workflow tasks (`workspace.tasks`), Bots (`workspace.bots`), and projects (`workspace.projects`) to adapt headers. |
| `artifacts` | Create HTML Artifacts via Kettu's built-in `create_artifact` tool for interactive sharing and mobile PNG export. |
| `files.write` | Save exported PNG, PDF, HTML, and Markdown files into your chosen **Default export folder** setting. |
| `system.clipboard` | Copy formatted Markdown directly to your system clipboard. |

---

## First-Time Setup & Entry Points

1. **Choose a default export folder**: After installation, Kettu guides you to set **Default export folder** (`exportDir`) under **Marketplace › Installed › Kettu Share** — selecting your system **Downloads** folder is recommended. Changes take effect live without reloading. (HTML Artifacts and Markdown copy work immediately even before a folder is set.)
2. **Message bar & text selection**: Hover any message and click **Share**, or select a passage and click **Share** in the selection popover to jump straight into Studio with that message or excerpt pre-selected.
3. **Session menu**: Choose **Share conversation** from any session's menu.
4. **Sidebar Share Hub**: Click **Share** in Kettu's left sidebar to browse history across Bots, projects, and workflows.
5. **Conversation export menu**: Choose **Kettu Share HTML Card (.html)** under Kettu's export formats.
6. **iOS App**: Open any project session → tap the top bar **Panels / Tools drawer** → choose **Kettu Share** → tap any Bot chat, project session, or workflow once (re-tapping the same conversation refreshes its existing Artifact in place instead of creating duplicates) → open the **Artifacts** tab in the shown project to use the full visual **Mobile Share Studio** and save Retina PNGs directly to Photos.

---

## License

[MIT](LICENSE) © 2026 miyuu
