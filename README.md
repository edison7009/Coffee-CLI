<p align="center">
  <img src="icons/icon-rounded.png" width="96" alt="Coffee CLI" />
</p>

<h1 align="center">Coffee CLI</h1>

<p align="center">
  <strong>Coffee CLI 区别其他工具，不魔改、不反代、不收集和卖数据，永远 CLI 优先。</strong><br/>
  <strong>Unlike other tools, Coffee CLI never patches, never proxies, never collects or sells your data. CLI first, always.</strong>
</p>

<p align="center">
  不造轮子，只打磨体验、多智能体编排与视觉。<br/>
  No reinvented wheels. Just better UX, multi-agent orchestration, and design.
</p>

<p align="center">
  <a href="#english">English</a> ·
  <a href="#简体中文">简体中文</a> ·
  <a href="#繁體中文">繁體中文</a> ·
  <a href="#deutsch">Deutsch</a> ·
  <a href="#español">Español</a> ·
  <a href="#français">Français</a> ·
  <a href="#日本語">日本語</a> ·
  <a href="#한국어">한국어</a> ·
  <a href="#português">Português</a> ·
  <a href="#русский">Русский</a>
</p>

<p align="center">
  <strong>Docs:</strong>
  <a href="https://coffeecli.com/docs/">English</a> ·
  <a href="https://coffeecli.com/zh/docs/">简体中文</a> ·
  <a href="https://coffeecli.com/zh-hant/docs/">繁體中文</a><br/>
  How to use every feature lives on the website. / 功能与用法以官网文档为准。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-blue" />
  <img src="https://img.shields.io/badge/languages-10-orange" />
  <img src="https://img.shields.io/badge/built%20with-Tauri%20%2B%20Rust-brown" />
</p>

<p align="center">
  <img src="screenshot/features/en/multi-agent.webp" alt="Coffee CLI — one lead conversation hands work to several helper agents" width="860" />
</p>

---

## English

### What is Coffee CLI?

Coffee CLI is a **native desktop workspace** for AI CLI agents — Claude Code, OpenAI Codex, Qwen Code, OpenCode, and more. Use desktop-style conversations or native terminals, run multiple agents in parallel tabs, and drive them with keyboard shortcuts via Gambit — all with a **fully localized interface in 11 languages**.

This is not a web app. Not an Electron wrapper. A **true native desktop app** built with Tauri (Rust core), engineered for performance and low resource usage.

### Supported AI CLIs

Coffee CLI can launch **any** command-line agent — but the ones below get deeper, purpose-built integration. **T1 supports two modes — a dedicated Desktop conversation and the native Terminal — plus usage statistics.** Lower tiers remain native terminal experiences, with the additional capabilities listed below.

| Tier | What you get | CLIs |
|---|---|---|
| **T1** | **Desktop mode + Terminal mode · Usage statistics** · History · Heatmap · Changes · Brand icon · One-click launch · Custom launch args | **Claude Code** · **DeepSeek Harness** · **Codex CLI** · **OpenCode** · **Pi** · **Antigravity CLI** |
| **T2** | Native terminal · History · Heatmap · Changes · Brand icon · One-click launch · Custom launch args | Kimi Code · mimocode · Grok Build · OpenClaw · Hermes Agent · Qwen Code · Kilo Code · Oh-My-Pi · CodeBuddy |
| **T3** | Brand icon · One-click launch | Crush · Aider · Goose · Copilot CLI · Cursor · Cline · Muse Code |
| **T4** | Open a terminal tab and type the command to launch | any other CLI |

*Desktop mode and usage statistics are currently available for Claude Code, DeepSeek Harness, Codex CLI, OpenCode, Pi, and Antigravity CLI. Other tools stay in their native terminal UI even when Coffee CLI can read their history.*

*T1 and T2 CLIs ship today; T3 integrations are rolling in.*

Muse Code launches `muse` in your selected directory. Its session history and heatmap are not integrated into Coffee CLI yet.

Antigravity IDE mode uses the official `agy acp` interface for model, thinking-level and permission controls, streamed tool calls, cancellation and history restoration. See [Google's ACP documentation](https://antigravity.google/docs/ide/extensions/acp/).

### Desktop & Terminal Modes

**Claude Code, Codex CLI, OpenCode and Pi** offer an `IDE / CLI` switch on their launch cards: IDE is the desktop conversation, CLI the native terminal. Desktop is the default for new installations; saved preferences are preserved. Desktop mode displays conversations, tool activity, permission/input cards, and conversation navigation while staying connected to the native background session.

---

### Who is it for?

AI coding agents are transforming how work gets done — but they speak English, output dense terminal text, and assume you're comfortable with a command line. That leaves out a massive group of capable, intelligent professionals:

- **Business executives** who want AI to accelerate decisions and automate operations
- **Designers and creatives** who want to build and automate without learning bash
- **Product managers** who want to run agents against their own products
- **Researchers, analysts, consultants** — any domain expert who isn't a developer

Coffee CLI removes both barriers at once: **no terminal expertise required, no English required**.

---

### See It In Action

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/split-drag.webp" alt="Split view, up to four sessions" width="100%" /><br/>
      <strong>Split view, up to four sessions</strong><br/>
      Drag a chat from the sidebar into the middle to watch two, three or four sessions at once.
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/multi-agent.webp" alt="One lead, many helpers" width="100%" /><br/>
      <strong>One lead, many helpers</strong><br/>
      Claude Code splits a big job and hands parts to helpers like DeepSeek Harness, with progress in the sidebar.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/keeper.webp" alt="Memory Keeper" width="100%" /><br/>
      <strong>Memory Keeper, one chat for good</strong><br/>
      No switching windows: talk to your Keeper, which remembers the project, hands work to the right conversation and brings the results back.
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/work-code-switch.webp" alt="Work mode or Code mode" width="100%" /><br/>
      <strong>Work mode or Code mode</strong><br/>
      Work mode keeps just the conversation; Code mode brings back tabs, sidebars and terminals.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/desktop-terminal.webp" alt="IDE or CLI, per tool" width="100%" /><br/>
      <strong>IDE or CLI, per tool</strong><br/>
      Claude Code, Codex, OpenCode and Pi switch on their launch card between a desktop chat and the native terminal.
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/work-steps.webp" alt="See the work move" width="100%" /><br/>
      <strong>See the work move</strong><br/>
      The conversation and the session list show which step the AI is on; file edits and failures stand out when done.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/usage-meter.webp" alt="Usage and balance at a glance" width="100%" /><br/>
      <strong>Usage and balance at a glance</strong><br/>
      5-hour and weekly limits, or your provider balance, right next to the message box.
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/git-diff-pr.webp" alt="See every change" width="100%" /><br/>
      <strong>See every change</strong><br/>
      Every file the AI changed, with a line-by-line diff, and each session's pull request color-coded.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/task-list-send.webp" alt="To-do style prompts" width="100%" /><br/>
      <strong>To-do style prompts</strong><br/>
      Jot the next step into the task list while the AI is busy, then send it with one click.
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/composer-send.webp" alt="A cleaner message box" width="100%" /><br/>
      <strong>A cleaner message box</strong><br/>
      Only the mic when empty, a return icon once you type, a stop button while the AI works.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/model-menu.webp" alt="Switch models from the message box" width="100%" /><br/>
      <strong>Switch models from the message box</strong><br/>
      Click the model name under the message box to pick another without leaving the conversation.
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/code-copy.webp" alt="Copy code in one click" width="100%" /><br/>
      <strong>Copy code in one click</strong><br/>
      Hover a code block in a reply and a copy button appears in its corner.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/en/themes-shapes.webp" alt="Themes × styles" width="100%" /><br/>
      <strong>Themes × styles</strong><br/>
      12 color themes in light, night or follow-system mode, combined with several interface styles.
    </td>
  </tr>
</table>

The same clips play on [coffeecli.com](https://coffeecli.com/#features) too.

---

### Key Features

| Feature | Description |
|---|---|
| **Desktop Conversations** | Claude Code, Codex CLI, OpenCode and Pi switch between IDE (desktop conversation) and CLI (native terminal), with native background sessions |
| **Work & Code Modes** | Work mode keeps just the conversation; Code mode adds tabs, sidebars and terminals |
| **Multi-Tab Sessions** | Run multiple agents side by side, each with its own independent process and context |
| **Session History** | Every session auto-saved and searchable; resume any conversation from where you left off |
| **Built-In File Explorer** | Browse your workspace, copy paths, drag references directly into your prompt |
| **Task Board** | Organize what you've asked the agent to do across To-Do / In Progress / Done |
| **Agent Installer** | One-click install of Claude Code, Codex, and more — no terminal required |
| **Multi-Agent Team & Remote Computers** | One conversation leads Claude Code, Codex, OpenCode and more — on this computer or a paired one — each in a tab you can see and take over. [How it works](https://coffeecli.com/docs/#orchestration) |
| **Remote Terminal** | SSH into remote machines and run agents on servers without leaving the app |
| **External Launch** | Open the app straight into a fresh agent tab at a chosen folder from scripts, launchers, and file-manager context menus |
| **Hook Compatibility** | Hook-free status detection; existing user and third-party status hooks and hook plugins are preserved |

**11 languages supported out of the box:** English · 简体中文 · 繁體中文 · Deutsch · Español · Français · 日本語 · 한국어 · Português · Русский · Tiếng Việt

For every feature, step by step, see the [Coffee CLI docs](https://coffeecli.com/docs/).

---

### Install

**Windows**
```powershell
irm https://raw.githubusercontent.com/edison7009/Coffee-CLI/main/install/install.ps1 | iex
```

**macOS** (Apple Silicon & Intel)
```bash
curl -fsSL https://raw.githubusercontent.com/edison7009/Coffee-CLI/main/install/install.sh | sh
```

**Linux** (Debian / Ubuntu / AppImage)
```bash
curl -fsSL https://raw.githubusercontent.com/edison7009/Coffee-CLI/main/install/install.sh | sh
```

Or download directly from [Releases](https://github.com/edison7009/Coffee-CLI/releases).

| Platform | Installer |
|---|---|
| Windows x64 | `.exe` setup |
| macOS Apple Silicon (M1+) | `.dmg` |
| Linux Debian/Ubuntu | `.deb` |
| Linux universal | `.AppImage` |

---

## 简体中文

### Coffee CLI 是什么？

Coffee CLI 是专为 AI CLI Agent 打造的**原生桌面工作台**，支持 Claude Code、OpenAI Codex、Qwen Code、OpenCode 等主流 Agent。桌面式对话与原生终端、多 Tab 并行运行、Gambit 快捷操控——所有 AI CLI 工具在一个真正的桌面应用里井然有序，**原生支持 11 种界面语言**。

这不是网页应用，不是 Electron 壳，而是基于 Tauri（Rust 内核）构建的**真正原生桌面应用**，性能优异，资源占用极低。

### AI CLI 支持级别

**T1 支持桌面式与终端式两种模式，并提供用量统计**，目前包括 **Claude Code、DeepSeek Harness、Codex CLI、OpenCode、Pi 和 Antigravity CLI** 共 6 个。Kimi Code、mimocode、Grok Build 等其他工具保持原生终端界面；可读取历史记录不代表支持桌面式模式。

Muse Code 目前支持在所选目录启动 `muse`，暂未接入 Coffee CLI 的会话记录和热力图。

### 桌面式与终端式

**Claude Code、Codex CLI、OpenCode 和 Pi** 的启动卡片提供 `IDE / CLI` 切换：IDE 是桌面式对话，CLI 是原生终端。新安装默认使用 Desktop，已有用户的选择会保留。桌面式支持对话、工具执行、权限/输入卡片和对话导航，并持续连接原生后台会话。

### 功能演示

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/split-drag.webp" alt="拖拽分屏，最多四个会话" width="100%" /><br/>
      <strong>拖拽分屏，最多四个会话</strong><br/>
      把侧栏里的会话拖到中间，两个、三个、四个会话一起看。
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/multi-agent.webp" alt="一个主管，带一群帮手" width="100%" /><br/>
      <strong>一个主管，带一群帮手</strong><br/>
      Claude Code 把大任务拆开交给 DeepSeek Harness 等帮手同时做，侧栏实时显示进度。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/keeper.webp" alt="主理人" width="100%" /><br/>
      <strong>主理人，陪你聊到底</strong><br/>
      不用来回切换窗口，只管和主理人说：它记得项目的来龙去脉，把活交给合适的对话去做，再把结果带回来。
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/work-code-switch.webp" alt="工作模式，或者代码模式" width="100%" /><br/>
      <strong>工作模式，或者代码模式</strong><br/>
      工作模式只留对话；代码模式带回标签页、侧栏和终端。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/desktop-terminal.webp" alt="每个工具都能选 IDE 或 CLI" width="100%" /><br/>
      <strong>每个工具都能选 IDE 或 CLI</strong><br/>
      Claude Code、Codex、OpenCode、Pi 在启动卡片上一键切换桌面对话或原生终端。
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/work-steps.webp" alt="工作进度，看得见" width="100%" /><br/>
      <strong>工作进度，看得见</strong><br/>
      对话里和会话列表都显示正在第几步，做完后只突出改文件和失败。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/usage-meter.webp" alt="额度和余额，随时看得到" width="100%" /><br/>
      <strong>额度和余额，随时看得到</strong><br/>
      输入框旁直接显示 5 小时和每周额度，或服务商账户余额。
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/git-diff-pr.webp" alt="改了什么，一目了然" width="100%" /><br/>
      <strong>改了什么，一目了然</strong><br/>
      AI 改过的每个文件都能逐行对比，侧栏用颜色标出每个会话的 PR 状态。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/task-list-send.webp" alt="ToDo 式预输入" width="100%" /><br/>
      <strong>ToDo 式预输入</strong><br/>
      AI 忙的时候先把下一步写进任务列表，空了点一下就发过去。
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/composer-send.webp" alt="输入框更简洁" width="100%" /><br/>
      <strong>输入框更简洁</strong><br/>
      空着时只有话筒，输入文字出现回车图标，工作中变成停止按钮。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/model-menu.webp" alt="输入框下直接换模型" width="100%" /><br/>
      <strong>输入框下直接换模型</strong><br/>
      点输入框下方的模型名就能换模型，不用离开对话。
    </td>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/code-copy.webp" alt="代码一键复制" width="100%" /><br/>
      <strong>代码一键复制</strong><br/>
      鼠标移到回复里的代码块上，右上角就出现复制按钮。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshot/features/zh/themes-shapes.webp" alt="配色 × 风格" width="100%" /><br/>
      <strong>配色 × 风格</strong><br/>
      12 种配色，白天、夜晚或跟随系统，再配多种界面风格。
    </td>
  </tr>
</table>

官网 [coffeecli.com/zh](https://coffeecli.com/zh/#features) 上也能看到这些演示。

### 为谁而生？

AI 编程 Agent 正在改变工作方式——但它们说英语、输出密集的终端文本，默认你熟悉命令行。这将大量有能力、有智识的专业人士拒之门外：

- **企业高管**：想用 AI 加速决策、自动化业务流程
- **设计师与创意人**：想构建和自动化，但不想学 bash
- **产品经理**：想直接对自己的产品跑 Agent
- **研究员、分析师、顾问**：各行各业的领域专家，不是开发者

Coffee CLI 同时消除两道门槛：**不需要终端经验，不需要懂英语**。

### 核心功能

**桌面式对话** · **工作模式 / 代码模式** · **多 Tab 会话** · **Gambit 快捷命令** · **会话历史** · **内置文件浏览器** · **任务板** · **Agent 安装器** · **多智能体协作与远程多端**（[工作原理](https://coffeecli.com/zh/docs/#orchestration)） · **远程终端** · **外部唤起** · **Hook 配置保留**

原生支持 11 种语言，开箱即用。

每个功能的详细用法，请看 [Coffee CLI 使用文档](https://coffeecli.com/zh/docs/)。

### 安装

**Windows**
```powershell
irm https://raw.githubusercontent.com/edison7009/Coffee-CLI/main/install/install.ps1 | iex
```

**macOS / Linux**
```bash
curl -fsSL https://raw.githubusercontent.com/edison7009/Coffee-CLI/main/install/install.sh | sh
```

也可以直接从 [Releases](https://github.com/edison7009/Coffee-CLI/releases) 下载对应平台的安装包。

---

## 繁體中文

### Coffee CLI 是什麼？

Coffee CLI 是專為 AI CLI Agent 打造的**原生桌面伴侶應用**，支援 Claude Code、OpenAI Codex 等主流 Agent。它將終端包裝進完整的圖形介面，並實現了其他任何工具都沒有的功能：**將整個 CLI Agent 介面即時翻譯成你的母語**。

這不是網頁應用，不是 Electron 殼，而是基於 Tauri（Rust 核心）構建的**真正原生桌面應用**，效能優異，資源佔用極低。

Coffee CLI 同時消除兩道門檻：**不需要終端經驗，不需要懂英語**。

Claude Code 與 Codex CLI 支援 `Desktop / Terminal` 兩種啟動方式。既有的使用者、第三方與舊版 Coffee CLI 狀態 Hook 及相關外掛會原樣保留，不會安裝、遷移或清理。

**核心功能：** 即時終端翻譯 · 多 Tab 會話 · 會話歷史 · 內建檔案瀏覽器 · 任務板 · Agent 安裝器 · 遠端終端 · 多智能體協作與遠端多端（[運作原理](https://coffeecli.com/zh-hant/docs/#orchestration)）

每個功能的詳細用法，請看 [Coffee CLI 使用文件](https://coffeecli.com/zh-hant/docs/)。

原生支援 11 種語言，開箱即用。

---

## Deutsch

[Anleitung (Englisch)](https://coffeecli.com/docs/)

### Was ist Coffee CLI?

Coffee CLI ist eine **native Desktop-Begleit-App** für KI-CLI-Agenten — Claude Code, OpenAI Codex und mehr. Es bettet Ihr Terminal in eine vollständige GUI ein und tut etwas, das kein anderes Tool leistet: Es **übersetzt die gesamte CLI-Agent-Oberfläche in Ihre Muttersprache, in Echtzeit**.

Keine Web-App. Kein Electron-Wrapper. Eine **echte native Desktop-Anwendung**, gebaut mit Tauri (Rust-Kern).

Coffee CLI beseitigt beide Hürden gleichzeitig: **Keine Terminal-Kenntnisse erforderlich, kein Englisch erforderlich.**

Claude Code und Codex CLI unterstützen die Startmodi `Desktop / Terminal`. Bestehende Status-Hooks und Hook-Plugins von Nutzern, Drittanbietern und älteren Coffee-CLI-Versionen bleiben erhalten; sie werden weder installiert noch migriert oder entfernt.

**Hauptfunktionen:** Echtzeit-Terminal-Übersetzung · Multi-Tab-Sitzungen · Sitzungsverlauf · Datei-Explorer · Aufgaben-Board · Agent-Installer · Remote-Terminal

11 Sprachen werden nativ unterstützt.

---

## Español

[Guía (en inglés)](https://coffeecli.com/docs/)

### ¿Qué es Coffee CLI?

Coffee CLI es una **aplicación de escritorio nativa** diseñada para agentes de IA en CLI — Claude Code, OpenAI Codex y más. Envuelve tu terminal en una interfaz gráfica completa y hace algo que ninguna otra herramienta hace: **traduce toda la interfaz del agente CLI a tu idioma nativo, en tiempo real**.

No es una aplicación web. No es un envoltorio de Electron. Es una **aplicación de escritorio nativa real**, construida con Tauri (núcleo en Rust).

Coffee CLI elimina ambas barreras a la vez: **sin necesidad de experiencia en terminal, sin necesidad de saber inglés.**

Claude Code y Codex CLI admiten los modos `Desktop / Terminal`. Se conservan los hooks de estado y sus plugins existentes, incluidos los del usuario, de terceros y de versiones anteriores de Coffee CLI; no se instalan, migran ni eliminan.

**Funciones principales:** Traducción de terminal en tiempo real · Sesiones multi-pestaña · Historial de sesiones · Explorador de archivos · Tablero de tareas · Instalador de agentes · Terminal remota

10 idiomas compatibles de serie.

---

## Français

[Guide (en anglais)](https://coffeecli.com/docs/)

### Qu'est-ce que Coffee CLI ?

Coffee CLI est une **application de bureau native** conçue pour les agents IA en ligne de commande — Claude Code, OpenAI Codex et autres. Elle enveloppe votre terminal dans une interface graphique complète et fait quelque chose qu'aucun autre outil ne fait : **elle traduit toute l'interface de l'agent CLI dans votre langue maternelle, en temps réel**.

Ce n'est pas une application web. Pas un wrapper Electron. Une **vraie application de bureau native**, construite avec Tauri (cœur Rust).

Coffee CLI supprime les deux barrières à la fois : **aucune expertise terminal requise, aucune connaissance de l'anglais requise.**

Claude Code et Codex CLI proposent les modes `Desktop / Terminal`. Les hooks de statut et leurs plugins existants, qu’ils proviennent de l’utilisateur, de tiers ou d’anciennes versions de Coffee CLI, sont conservés ; ils ne sont ni installés, ni migrés, ni supprimés.

**Fonctionnalités clés :** Traduction de terminal en temps réel · Sessions multi-onglets · Historique des sessions · Explorateur de fichiers · Tableau de tâches · Installeur d'agents · Terminal distant

10 langues prises en charge nativement.

---

## 日本語

[使い方ガイド（英語）](https://coffeecli.com/docs/)

### Coffee CLI とは？

Coffee CLI は、AI CLI エージェント（Claude Code、OpenAI Codex など）向けに作られた**ネイティブデスクトップコンパニオンアプリ**です。ターミナルを完全な GUI でラップし、他のどのツールも実現していない機能を提供します：**CLI エージェントのインターフェース全体をリアルタイムであなたの母国語に翻訳する**機能です。

ウェブアプリでも Electron ラッパーでもありません。Tauri（Rust コア）で構築された**真のネイティブデスクトップアプリ**です。

Coffee CLI はその2つのハードルを同時に取り除きます：**ターミナルの知識不要、英語不要**。

Claude Code と Codex CLI は `Desktop / Terminal` の両モードに対応しています。ユーザー、サードパーティー、旧バージョンの Coffee CLI による既存のステータス Hook と関連プラグインはそのまま保持し、インストール・移行・削除は行いません。

**主な機能：** リアルタイム翻訳 · マルチタブセッション · セッション履歴 · ファイルエクスプローラー · タスクボード · エージェントインストーラー · リモートターミナル

11言語をネイティブサポート。

---

## 한국어

[사용 가이드(영어)](https://coffeecli.com/docs/)

### Coffee CLI란?

Coffee CLI는 AI CLI 에이전트(Claude Code, OpenAI Codex 등)를 위한 **네이티브 데스크톱 컴패니언 앱**입니다. 터미널을 완전한 GUI로 감싸고, 다른 어떤 도구도 하지 못하는 기능을 제공합니다: **CLI 에이전트 인터페이스 전체를 실시간으로 모국어로 번역**합니다.

웹 앱도 아니고 Electron 래퍼도 아닙니다. Tauri(Rust 코어)로 구축된 **진정한 네이티브 데스크톱 앱**입니다.

Coffee CLI는 두 가지 장벽을 동시에 제거합니다: **터미널 지식 불필요, 영어 불필요**.

Claude Code와 Codex CLI는 `Desktop / Terminal` 실행 모드를 지원합니다. 사용자, 타사 도구 및 이전 Coffee CLI 버전의 기존 상태 Hook과 관련 플러그인은 그대로 보존하며 설치, 이전 또는 삭제하지 않습니다.

**주요 기능:** 실시간 번역 · 멀티탭 세션 · 세션 히스토리 · 파일 탐색기 · 작업 보드 · 에이전트 설치 관리자 · 원격 터미널

11개 언어 기본 지원.

---

## Português

[Guia (em inglês)](https://coffeecli.com/docs/)

### O que é o Coffee CLI?

Coffee CLI é um **aplicativo de desktop nativo** projetado para agentes de IA em CLI — Claude Code, OpenAI Codex e outros. Ele envolve seu terminal em uma interface gráfica completa e faz algo que nenhuma outra ferramenta faz: **traduz toda a interface do agente CLI para seu idioma nativo, em tempo real**.

Não é um aplicativo web. Não é um wrapper Electron. É um **verdadeiro aplicativo de desktop nativo**, construído com Tauri (núcleo em Rust).

Coffee CLI elimina as duas barreiras ao mesmo tempo: **sem necessidade de experiência em terminal, sem necessidade de saber inglês.**

Claude Code e Codex CLI oferecem os modos `Desktop / Terminal`. Os hooks de estado e plugins existentes do utilizador, de terceiros e de versões anteriores do Coffee CLI são preservados, sem instalação, migração ou remoção.

**Recursos principais:** Tradução de terminal em tempo real · Sessões multi-aba · Histórico de sessões · Explorador de arquivos · Quadro de tarefas · Instalador de agentes · Terminal remoto

10 idiomas suportados nativamente.

---

## Русский

[Руководство (на английском)](https://coffeecli.com/docs/)

### Что такое Coffee CLI?

Coffee CLI — это **нативное десктопное приложение-компаньон** для ИИ-агентов в CLI — Claude Code, OpenAI Codex и других. Оно оборачивает терминал в полноценный графический интерфейс и делает то, чего не умеет ни один другой инструмент: **переводит весь интерфейс CLI-агента на ваш родной язык в реальном времени**.

Это не веб-приложение. Не обёртка на Electron. Настоящее **нативное десктопное приложение**, построенное на Tauri (ядро на Rust).

Coffee CLI устраняет оба барьера одновременно: **не нужно знать терминал, не нужно знать английский**.

Claude Code и Codex CLI поддерживают режимы `Desktop / Terminal`. Существующие хуки состояния и связанные плагины пользователя, сторонних инструментов и прежних версий Coffee CLI сохраняются без установки, переноса или удаления.

**Ключевые функции:** Перевод терминала в реальном времени · Мультивкладочные сессии · История сессий · Файловый проводник · Доска задач · Установщик агентов · Удалённый терминал

11 языков поддерживается нативно.

---

## License & Trademarks

As part of our evolving product strategy and development roadmap, certain non-core features of our existing product will be
gradually separated and developed into independent products.

To protect innovation and maintain the market competitiveness of our new products, we have temporarily restricted
public access to the existing product's source code, while keeping user feedback channels open. Releases up to and including
v4.1.1 remain available under [AGPL-3.0](https://github.com/edison7009/Coffee-CLI/blob/v4.1.1/LICENSE).

*Coffee CLI* and its related product names are trademarks of edison7009 — see [TRADEMARKS.md](TRADEMARKS.md).
The product is provided as is, without warranty. For business and enterprise partnerships, contact
**hi@coffeecli.com**; feedback is always welcome through [Issues](https://github.com/edison7009/Coffee-CLI/issues).

Thank you for your continued support and understanding.

---

## 协议与商标

因产品战略与发展规划调整，现有产品的部分非核心功能将逐步剥离，并作为独立的新产品进行开发与运营。

同时，为保护新产品的创新成果并保持市场竞争力，现有产品将暂时停止公开源代码，仅保留用户反馈渠道。v4.1.1 及之前的版本仍按
[AGPL-3.0](https://github.com/edison7009/Coffee-CLI/blob/v4.1.1/LICENSE) 提供。

*Coffee CLI* 及相关产品名称为 edison7009 的商标，详见 [TRADEMARKS.md](TRADEMARKS.md)。本产品按现状提供，不作任何担保。
商务与企业合作请联系 **hi@coffeecli.com**，问题反馈欢迎提交 [Issue](https://github.com/edison7009/Coffee-CLI/issues)。

感谢大家一直以来的关注与支持。

---

Copyright © 2024-2026 [edison7009](https://github.com/edison7009) and Coffee CLI contributors.
