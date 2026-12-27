<div align="center">

<img src=".kettu/screenshots/01-cover.webp" alt="Kettu Share — Kettu 完全离线钢印分享工作台" width="100%" />

# Kettu Share

**将 Kettu Bot 对话、项目编程会话与多步骤工作流，制作成值得收藏的物理盲压钢印长图、PDF 与离线 HTML 卡片。**

[English](README.md) · **简体中文**

`Kettu 市场：@miyuu/kettu-share` · `v0.1.3` · `100% 离线` · `7 项最小权限` · `MIT`

</div>

---

## 实机画廊

<table>
  <tr>
    <td width="50%">
      <img src=".kettu/screenshots/02-share-hub.webp" alt="侧栏分享中心 Share Hub" width="100%" />
      <br />
      <sub><strong>分享中心（Share Hub）</strong> — 从左侧栏「分享」按 Bot、项目或工作流筛选历史会话，并在右侧抽屉按 Bot 独立记忆本地头像。</sub>
    </td>
    <td width="50%">
      <img src=".kettu/screenshots/03-project-diff.webp" alt="项目会话工作台与 Diff 高亮" width="100%" />
      <br />
      <sub><strong>项目会话工作台</strong> — 自动展示仓库、Git 分支、PR 状态、工程工具轨迹与红绿 <code>diff</code> 语法高亮。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src=".kettu/screenshots/04-workflow-report.webp" alt="工作流全景战报卡片" width="100%" />
      <br />
      <sub><strong>工作流全景战报</strong> — 自动反查所属工作流与各步骤会话，支持顶部阶段进度条与「各阶段结论」一键汇总。</sub>
    </td>
    <td width="50%">
      <img src=".kettu/screenshots/06-blind-deboss.webp" alt="物理盲压钢印细节" width="100%" />
      <br />
      <sub><strong>物理盲压钢印</strong> — 官方无边框小狐狸矢量模具配合 SVG 内凹滤镜算法，自动适配任意浅色与深色棉纸质感。</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src=".kettu/screenshots/07-exif-wax.webp" alt="EXIF 参数与信封火漆蜡封" width="100%" />
      <br />
      <sub><strong>EXIF 参数与信封火漆</strong> — 可选展示模型、推理强度、吞吐速度与多币种估算费用，支持 5 色火漆蜡封与精细蚀刻工艺。</sub>
    </td>
    <td width="50%">
      <img src=".kettu/screenshots/08-mobile-export.webp" alt="离线导出与手机一键存相册" width="100%" />
      <br />
      <sub><strong>离线导出与手机存相册</strong> — 支持 Retina PNG、智能防劈裂 PDF、独立 HTML，以及 iPhone / Android 端 440px 离线出图存相册。</sub>
    </td>
  </tr>
</table>

---

## 安装方式

### 从 Kettu 市场一键安装（推荐）

在 Kettu 应用内打开 **市场（Marketplace）**，搜索 **`Kettu Share`**（`@miyuu/kettu-share`）点击 **安装** 即可。

### 本地克隆与开发测试

```bash
git clone https://github.com/boitar/kettu-share.git
cd kettu-share
npm install
node scripts/build.mjs
node --test
```

之后可在 Kettu 中通过「从本地目录安装插件」加载本仓库进行开发调试。

---

## 核心特性

- **三大 Kettu 场景自适应**
  - **Bot 聊天（`bot_main` / `bot_work`）**：自动识别 Bot 身份（含同空间兄弟会话），支持按 Bot 独立上传并本地缓存头像（自动压缩 ≤ 64 KB，未上传回退官方小狐狸），提供 macOS 窗口、QQ 顶栏与富文本流 / 类 QQ 气泡布局。
  - **项目会话（`user` + 项目上下文）**：自动启用项目上下文顶栏（仓库名、Git 分支、PR 标签、改动文件数）、Agent 品牌徽标（Claude Code / Antigravity / Codex）、工具调用轨迹与红绿 `diff` 语法高亮。
  - **工作流窗口（`task`）**：通过 `workspace.tasks` 自动反查所属工作流任务与各步骤对话，卡片顶部展示工作流阶段进度条，正文跨步骤插入 `STEP 0N` 横幅，内置「各阶段结论（工作流战报）」与「整条工作流全部」预设。
- **侧栏「分享中心（Share Hub）」主入口**
  - 点击左侧栏 **分享** 进入独立的 Share Hub，支持按 **全部 / Bot 对话 / 项目会话 / 工作流** 实时搜索筛选、在右侧抽屉预设默认风格与按 Bot 管理头像、继续上次编辑、打开最近分享，以及首次无会话时一键体验示例卡片。
- **真实跟随当前 Kettu 宿主主题 + 7 套内置纸色**
  - 选择 **套用当前 Kettu 主题** 时直接读取 `kettu.theme.tokens`（表面色、浮层色、边框、正文与主强调色），实时推导对应的纸面色板与盲压钢印深度，并在导出离线 HTML / Artifact 时固化此刻色板，脱离 Kettu 打开也不变色。
  - 同步内置 7 套精选纸色主题：纯净浅色、深色曜石、Wisteria 浅/深、Rosé Dawn/Moon、Tokyo Night。
- **匠心底部印记（「印记」标签页）**
  - 基于官方无边框小狐狸矢量几何提供 4 种工艺：**盲压钢印**（默认）、**精细蚀刻**、**居中压印**、**5 色信封火漆蜡封**（酒红 / 紫藤 / 古铜 / 松绿 / 黑曜），支持 3 档压痕力度、自定义铭文与右侧日期戳。
- **宽幅可视化选消息 & WYSIWYG 静态防截断引擎**
  - 支持全文 Markdown 画布点选、关键词高亮搜索、Shift+点击连选、按轮/阶段全选与预览上下「+ 向上/向下带入」。
  - PNG / PDF 导出严格消除内部横向滚动：宽表支持 **卡片重排（默认）/ 自动拓宽（上限 1080px 并同步重算钢印宽度）/ 等比缩放**；长代码支持 **带行号折行（默认）/ 自动拓宽 / 缩字防裁**；HTML / Artifact 则保留原生横向滚动与复制体验。
- **5 种离线导出 & 手机端刚需出图**
  - **Retina PNG（`@2x` / `@3x`）**：底部纯 SVG 钢印与火漆单独叠画至画布保证滤镜 100% 锐利，附带像素自检与高保真 Canvas 2D 兜底。
  - **PDF 1.4 文档**：纯 JS 离线写入器，支持 **连续长页（默认）** 与 **A4 智能防劈裂分页**。
  - **HTML Artifact**：内置零外链离线出图引擎，桌面端与手机端均可随时在页面内一键合成高清 PNG。
  - **独立单文件 HTML** 与 **富文本 Markdown**。
  - **手机端（iOS / Android）一屏列表 + 可视化手机版 Share Studio 产物**：原生界面极简瘦身为 1 屏会话列表——点击任意 Bot 对话、项目会话或工作流，立即生成或原地刷新（通过 `update_artifact` 升级同一份产物，绝不堆积垃圾）交互式离线 **手机版 Share Studio** HTML Artifact；在 iPhone `WKWebView` 内所见即所得实时渲染卡片与物理盲压钢印，支持顶栏一键 `+ 上1轮`、底部 4 抽屉可视化勾选消息 / 切换 7 套纸色主题 / 调节印记与火漆 / 复制 Markdown，并一键合成 `@2x` Retina PNG 存相册。

> **关于「复制图片」与沙箱边界说明**：为严守 7 项最小权限（绝不申请 `process.run`），复制图片优先尝试浏览器 `ClipboardItem` 接口；当 Kettu 插件沙箱拦截页面直接写入图片剪贴板时，会弹出清晰的高清 PNG 预览对话框，提供一键 **「保存到导出目录」** 与 **「生成分享 Artifact」** 两个稳定可用的交付通道。我们正在 Kettu 上游持续跟进两项原生能力增强：系统图片剪贴板接口（`KettuAI/Kettu#12260`）与 Bot 头像读取接口（`KettuAI/Kettu#12259`）。

---

## 隐私声明与最小化 7 项权限

- **100% 完全离线**：不申请任何 `network:*` 权限，不加载任何外部 CDN 字体、脚本或图片。
- **无高危命令与全盘读写**：严格不申请 `process.run` 与 `files.anywhere`，全部运行在 Kettu 标准沙箱与视图框架内。
- **全量可读源码**：清晰未混淆的原生 ES/JS 代码，不使用 `eval`、`new Function` 或内嵌帧。
- **上下文隐私净化**：自动清洗 Kettu 内部工具日志、截断未闭合围栏、`<kettu-bot-context>` 与系统唤醒消息，避免内部信息混入分享卡片。

| 权限 | 用途说明 |
| --- | --- |
| `sessions.summary` | 读取会话标题、来源类型、项目名、Git 分支、PR、智能体/模型/强度及耗时，并列出最近会话。 |
| `sessions.content` | 读取选中会话的对话轮次与结构化工具摘要，用于渲染分享卡片。 |
| `usage.read` | 监听 `session.turnEnded` 在本机插件 `storage` 中缓存每轮耗时、Token 与估算费用（可选展示于 EXIF）。 |
| `workspace.read` | 读取工作流任务（`workspace.tasks`）、Bot 列表（`workspace.bots`）与项目列表，实现三场景自适应。 |
| `artifacts` | 调用 Kettu 内置 `create_artifact` 生成交互式分享页与手机端离线出图 Artifact。 |
| `files.write` | 将导出的 PNG / PDF / HTML / Markdown 文件写入你在插件设置中指定的「默认导出目录」。 |
| `system.clipboard` | 一键将整理好的 Markdown 复制到系统剪贴板。 |

---

## 首次配置与多入口使用

1. **首次配置默认导出目录**：安装插件后，Kettu 会自动引导你前往 **「市场 › 已安装 › Kettu Share」** 选择一次 **「默认导出目录」**（建议选择系统 **下载 / Downloads** 目录）。选完后实时生效无需刷新；在未设置前，**生成 HTML Artifact** 与 **复制 Markdown** 仍可直接使用。
2. **消息底栏与划词浮条**：悬停任意消息点击左下角 **分享** 图标，或划选任意一段正文在划词浮条点击 **分享**，零延迟直达工作台并默认勾选该消息或摘录片段。
3. **会话菜单**：点击会话菜单中的 **分享对话**。
4. **侧边栏主入口（Share Hub）**：点击左侧栏 **分享** 进入分享中心，按 Bot、项目或工作流集中筛选会话。
5. **对话导出菜单**：在对话导出格式中选择 **Kettu Share 精美卡片 (.html)** 直接生成离线卡片。
6. **iOS App 使用方式**：打开任意项目会话 → 点击顶栏 **面板 / 工具抽屉** → 选择 **Kettu Share** → 在极简一屏列表中点击任意 Bot 对话、项目会话或工作流（同一会话再次点击自动原地刷新产物不堆垃圾；长按可新建独立副本）→ 前往提示项目的 **「产物（Artifacts）」** 页打开即可进入所见即所得的手机版可视化工作台，调好样式一键生成高清长图存相册。

---

## 开源协议

[MIT](LICENSE) © 2026 miyuu
