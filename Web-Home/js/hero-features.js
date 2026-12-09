/**
 * hero-features.js — hero copy (all languages) and the split-view clip on
 * the right of the hero.
 *
 * Loaded right after main.js: it merges the hero copy into I18N_DICT before
 * main.js renders on DOMContentLoaded, and main.js's renderI18N() keeps it in
 * sync on language change via data-i18n. The clip is a real recording of the
 * app (960x540 window, Graphite theme), looped and muted.
 */
(function () {
  "use strict";

  // Hero copy (left column): eyebrow, two-line title, one lead paragraph.
  const L = (a, b) => '<span class="hx-line">' + a + '</span><span class="hx-line">' + b + "</span>";
  const HERO_COPY = {
    en: {
      "hx-eyebrow": "Free · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("Give your terminal AI agents", "a desktop, <em>beautifully</em>."),
      "hx-lead": "Claude Code, Codex, OpenCode, Pi and other agents get more than a terminal in Coffee CLI — a polished desktop too: a fully English interface, drag-to-split, multi-agent orchestration, usage meters, hundreds of looks from themes and styles, changes / diffs / PRs for developers, to-do style queued prompts…"
    },
    zh: {
      "hx-eyebrow": "免费 · Windows / macOS / Linux / 鸿蒙 OS",
      "hx-title": L("让终端里的 AI Agent", "丝滑又<em>美得不可方物</em>"),
      "hx-lead": "Claude Code、Codex、OpenCode、Pi 等这些 Agent，在 Coffee CLI 不仅是终端体验，也可以是完美的桌面端：全中文界面、拖拽分屏、多智能体编排、额度显示、多种配色和风格组合上百种个性界面、开发者改动 / 对比 / PR、ToDo 式预输入…"
    },
    "zh-TW": {
      "hx-eyebrow": "免費 · Windows / macOS / Linux / 鴻蒙 OS",
      "hx-title": L("讓終端機裡的 AI Agent", "絲滑又<em>美得不可方物</em>"),
      "hx-lead": "Claude Code、Codex、OpenCode、Pi 等這些 Agent，在 Coffee CLI 不只是終端機體驗，也可以是完美的桌面端：全繁體中文介面、拖曳分割、多智能體編排、額度顯示、多種配色和風格組合上百種個性介面、開發者改動 / 對比 / PR、ToDo 式預輸入…"
    },
    ja: {
      "hx-eyebrow": "無料 · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("ターミナルの AI エージェントに", "<em>美しい</em>デスクトップを。"),
      "hx-lead": "Claude Code、Codex、OpenCode、Pi などのエージェントは、Coffee CLI ならターミナルだけでなく完璧なデスクトップにも：全日本語の画面、ドラッグで画面分割、マルチエージェント、利用枠表示、配色とスタイルで何百通りもの見た目、開発者向けの変更 / 差分 / PR、ToDo 式の事前入力…"
    },
    ko: {
      "hx-eyebrow": "무료 · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("터미널 속 AI 에이전트에", "<em>아름다운</em> 데스크톱을."),
      "hx-lead": "Claude Code, Codex, OpenCode, Pi 같은 에이전트가 Coffee CLI에서는 터미널을 넘어 완벽한 데스크톱이 됩니다: 전체 한국어 화면, 드래그 화면 분할, 멀티 에이전트, 사용량 표시, 색상과 스타일로 수백 가지 화면, 개발자용 변경 / 비교 / PR, ToDo 식 미리 입력…"
    },
    es: {
      "hx-eyebrow": "Gratis · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("Dale a tus agentes de IA", "un escritorio <em>precioso</em>."),
      "hx-lead": "Claude Code, Codex, OpenCode, Pi y otros agentes son en Coffee CLI algo más que una terminal: un escritorio perfecto, con interfaz totalmente en español, pantalla dividida arrastrando, multiagente, uso y saldo, cientos de estilos combinando temas y formas, cambios / diferencias / PR y prompts en lista de tareas…"
    },
    fr: {
      "hx-eyebrow": "Gratuit · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("Offrez à vos agents IA", "un bureau <em>magnifique</em>."),
      "hx-lead": "Avec Coffee CLI, Claude Code, Codex, OpenCode, Pi et les autres agents ne sont plus seulement un terminal, mais un bureau parfait : interface entièrement en français, écran partagé par glisser, multi-agents, quotas visibles, des centaines de styles entre thèmes et formes, modifications / diffs / PR, prompts façon liste de tâches…"
    },
    de: {
      "hx-eyebrow": "Kostenlos · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("Gib deinen Terminal-KI-Agenten", "einen <em>wunderschönen</em> Desktop."),
      "hx-lead": "Claude Code, Codex, OpenCode, Pi und andere Agenten sind in Coffee CLI nicht nur Terminal, sondern ein perfekter Desktop: komplett deutsche Oberfläche, Split per Drag, Multi-Agent, Kontingentanzeige, hunderte Looks aus Farben und Stilen, Änderungen / Diffs / PRs, Prompts als To-do-Liste…"
    },
    pt: {
      "hx-eyebrow": "Grátis · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("Dê aos seus agentes de IA", "um desktop <em>lindo</em>."),
      "hx-lead": "Claude Code, Codex, OpenCode, Pi e outros agentes são, no Coffee CLI, mais que um terminal: um desktop perfeito, com interface toda em português, tela dividida arrastando, multiagente, uso e saldo, centenas de visuais combinando temas e formas, alterações / diffs / PR e prompts em lista de tarefas…"
    },
    ru: {
      "hx-eyebrow": "Бесплатно · Windows / macOS / Linux / HarmonyOS",
      "hx-title": L("Дайте ИИ-агентам из терминала", "<em>красивый</em> рабочий стол."),
      "hx-lead": "Claude Code, Codex, OpenCode, Pi и другие агенты в Coffee CLI — не только терминал, но и идеальный рабочий стол: полностью русский интерфейс, разделение экрана перетаскиванием, мультиагенты, лимиты, сотни вариантов оформления, изменения / диффы / PR, задачи в виде списка дел…"
    }
  };

  // Bottom install block: heading and the copy button label.
  const INSTALL_COPY = {
    en: { "hx-history": "Since 2026.03\u00a0\u00a0·\u00a0\u00a0Built in Rust from day one\u00a0\u00a0·\u00a0\u00a0Multi-agent orchestration 2026.04\u00a0\u00a0·\u00a0\u00a0Never tampers with your configs, collects no data", "download-intro": "Pick your platform, or install the way you know.", "more-downloads": "More downloads", "install-title": "Or install from the terminal", "copy-label": "Copy", "hx-install-link": "Install via terminal", "hx-more-link": "More versions", "dl-harmonyos": "HarmonyOS" },
    zh: { "hx-history": "始于 2026 年 3 月\u00a0\u00a0·\u00a0\u00a0Rust 原生构建\u00a0\u00a0·\u00a0\u00a0多智能体编排 2026.04\u00a0\u00a0·\u00a0\u00a0不篡改配置，不收集数据", "download-intro": "选择你的平台，或用熟悉的方式安装。", "more-downloads": "更多下载", "install-title": "或者用命令一键安装", "copy-label": "复制", "hx-install-link": "命令安装", "hx-more-link": "更多版本", "dl-harmonyos": "鸿蒙 OS" },
    "zh-TW": { "hx-history": "始於 2026 年 3 月\u00a0\u00a0·\u00a0\u00a0Rust 原生打造\u00a0\u00a0·\u00a0\u00a0多智慧體編排 2026.04\u00a0\u00a0·\u00a0\u00a0不竄改設定，不收集資料", "download-intro": "選擇你的平台，或用熟悉的方式安裝。", "more-downloads": "更多下載", "install-title": "或者用命令一鍵安裝", "copy-label": "複製", "hx-install-link": "命令安裝", "hx-more-link": "更多版本", "dl-harmonyos": "鴻蒙 OS" },
    ja: { "hx-history": "2026.03 開始\u00a0\u00a0·\u00a0\u00a0最初から Rust で構築\u00a0\u00a0·\u00a0\u00a0マルチエージェント編成 2026.04\u00a0\u00a0·\u00a0\u00a0設定を改ざんせず、データも収集しない", "download-intro": "お使いのプラットフォームを選ぶか、慣れた方法でインストールできます。", "more-downloads": "その他のダウンロード", "install-title": "ターミナルからインストール", "copy-label": "コピー", "hx-install-link": "コマンドでインストール", "hx-more-link": "その他のバージョン", "dl-harmonyos": "HarmonyOS" },
    ko: { "hx-history": "2026.03 시작\u00a0\u00a0·\u00a0\u00a0처음부터 Rust로 개발\u00a0\u00a0·\u00a0\u00a0멀티 에이전트 오케스트레이션 2026.04\u00a0\u00a0·\u00a0\u00a0설정을 변조하지 않고, 데이터도 수집하지 않음", "download-intro": "플랫폼을 고르거나 익숙한 방법으로 설치하세요.", "more-downloads": "더 많은 다운로드", "install-title": "터미널로 설치하기", "copy-label": "복사", "hx-install-link": "명령어로 설치", "hx-more-link": "더 많은 버전", "dl-harmonyos": "HarmonyOS" },
    es: { "hx-history": "Desde 2026.03\u00a0\u00a0·\u00a0\u00a0Hecho en Rust desde el inicio\u00a0\u00a0·\u00a0\u00a0Orquestación multiagente 2026.04\u00a0\u00a0·\u00a0\u00a0No manipula tu configuración ni recopila datos", "download-intro": "Elige tu plataforma o instálalo como prefieras.", "more-downloads": "Más descargas", "install-title": "O instálalo desde la terminal", "copy-label": "Copiar", "hx-install-link": "Instalar por terminal", "hx-more-link": "Más versiones", "dl-harmonyos": "HarmonyOS" },
    fr: { "hx-history": "Depuis 2026.03\u00a0\u00a0·\u00a0\u00a0Écrit en Rust dès le départ\u00a0\u00a0·\u00a0\u00a0Orchestration multi-agents 2026.04\u00a0\u00a0·\u00a0\u00a0Ne trafique pas votre configuration, aucune collecte de données", "download-intro": "Choisissez votre plateforme ou installez comme vous en avez l’habitude.", "more-downloads": "Plus de téléchargements", "install-title": "Ou installez depuis le terminal", "copy-label": "Copier", "hx-install-link": "Installer en ligne de commande", "hx-more-link": "Plus de versions", "dl-harmonyos": "HarmonyOS" },
    de: { "hx-history": "Seit 2026.03\u00a0\u00a0·\u00a0\u00a0Von Anfang an in Rust\u00a0\u00a0·\u00a0\u00a0Multi-Agent-Orchestrierung 2026.04\u00a0\u00a0·\u00a0\u00a0Manipuliert keine Konfiguration, sammelt keine Daten", "download-intro": "Wähle deine Plattform oder installiere auf gewohnte Weise.", "more-downloads": "Weitere Downloads", "install-title": "Oder im Terminal installieren", "copy-label": "Kopieren", "hx-install-link": "Per Terminal installieren", "hx-more-link": "Weitere Versionen", "dl-harmonyos": "HarmonyOS" },
    pt: { "hx-history": "Desde 2026.03\u00a0\u00a0·\u00a0\u00a0Feito em Rust desde o início\u00a0\u00a0·\u00a0\u00a0Orquestração multiagente 2026.04\u00a0\u00a0·\u00a0\u00a0Não adultera sua configuração nem coleta dados", "download-intro": "Escolha sua plataforma ou instale do jeito que preferir.", "more-downloads": "Mais downloads", "install-title": "Ou instale pelo terminal", "copy-label": "Copiar", "hx-install-link": "Instalar pelo terminal", "hx-more-link": "Mais versões", "dl-harmonyos": "HarmonyOS" },
    ru: { "hx-history": "С 2026.03\u00a0\u00a0·\u00a0\u00a0С первого дня на Rust\u00a0\u00a0·\u00a0\u00a0Оркестрация агентов 2026.04\u00a0\u00a0·\u00a0\u00a0Не подменяет настройки, данные не собирает", "download-intro": "Выберите платформу или установите привычным способом.", "more-downloads": "Другие загрузки", "install-title": "Или установите из терминала", "copy-label": "Копировать", "hx-install-link": "Установка из терминала", "hx-more-link": "Другие версии", "dl-harmonyos": "HarmonyOS" }
  };

  // Feature sections under the hero: [title, description] per feature.
  const FEATURE_COPY = {
    en: {
      split: ["Split view, up to four sessions", "Drag a chat from the sidebar into the middle to split left/right or top/bottom. Watch two, three or four sessions at once and see who is working."],
      agents: ["One lead, many helpers", "Claude Code breaks a big job into parts and hands them to helpers like DeepSeek Harness that work at the same time. The sidebar shows each helper's progress and ticks it off when done."],
      keeper: ["Memory Keeper, one chat for good", "No switching windows. Just talk to your Keeper: it remembers how the project got here, hands the work to the right conversation, and brings the results back."],
      usage: ["Usage and balance at a glance", "Right next to the message box: the 5-hour and weekly limits for Claude and Codex, or your account balance with providers like DeepSeek. No more checking web dashboards."],
      themes: ["Themes × styles, hundreds of looks", "12 color themes in light, night or follow-system mode, combined with several interface styles. Pick one in Settings and it applies instantly."],
      modes: ["Desktop mode or terminal mode", "Claude Code, Codex, OpenCode and Pi switch with one click on their launch card: IDE for a desktop chat view, CLI for the native terminal."],
      changes: ["See every change", "The right panel lists every file the AI changed; open one for a line-by-line diff, green added and red removed. The sidebar color-codes each session's pull request."],
      tasks: ["To-do style prompts, one click to send", "Jot ideas into the task list on the right while the AI is busy, then send one with a click when it's free. Keep your favourite prompts ready too."],
      workcode: ["Work mode or Code mode", "Work mode keeps just the conversation; Code mode brings back tabs, sidebars and terminals. Switch beside the title on My workbench."],
      steps: ["See the work move", "While the AI works, the conversation and the session list both show which step it is on. Once done, only file edits (blue) and failures (red) stand out."],
      composer: ["A cleaner message box", "Empty, it shows only the mic. Start typing and a return icon appears; while the AI works, it turns into a stop button."],
      model: ["Switch models from the message box", "Click the model name under the message box to pick another one, such as Sonnet or Opus, without leaving the conversation."],
      copy: ["Copy code in one click", "Hover a code block in a reply and a copy button appears in its top-right corner."]
    },
    zh: {
      split: ["拖拽分屏，最多四个会话同屏", "把侧栏里的会话直接拖到中间，就能左右或上下分屏。两个、三个、四个会话一起看，谁在干活一眼就知道。"],
      agents: ["一个主管，带一群帮手", "Claude Code 把大任务拆成几块，交给 DeepSeek Harness 等帮手同时去做。侧栏实时显示每个帮手的进度，做完自动打勾。"],
      keeper: ["主理人，陪你聊到底", "工作无需切换窗口。你只管和主理人说，它记得项目的来龙去脉，把活交给合适的对话去做，再把结果带回来。"],
      usage: ["额度和余额，随时看得到", "输入框旁边直接显示当前工具还剩多少：Claude、Codex 的 5 小时和每周额度，DeepSeek 等服务商的账户余额，不用再去网页上查。"],
      themes: ["配色 × 风格，上百种个性界面", "12 种配色，白天、夜晚或跟随系统，再配上多种界面风格，组合出上百种样子。在设置里点一下，立刻生效。"],
      modes: ["桌面模式，或者终端模式", "Claude Code、Codex、OpenCode、Pi 在启动卡片上点 IDE / CLI 一键切换：喜欢聊天窗口就选 IDE 桌面，习惯命令行就回到原生终端。"],
      changes: ["改了什么，一目了然", "右侧面板列出 AI 改过的每个文件，点开逐行对比：绿色是新增，红色是删除。侧栏还会用颜色标出每个会话的 PR 状态。"],
      tasks: ["ToDo 式预输入，一键发给 AI", "想到要做的事，先写进右侧的任务列表，等 AI 忙完，点一下就发过去。常用的提示词也能提前存好。"],
      workcode: ["工作模式，或者代码模式", "工作模式只留对话，清清爽爽；代码模式带回标签页、侧栏和终端。在「我的工作台」标题旁一键切换。"],
      steps: ["工作进度，看得见", "AI 干活时，对话里和左侧会话列表都显示正在第几步。做完后只突出改文件（蓝）和失败（红），做了什么一眼看清。"],
      composer: ["输入框更简洁", "空着时只有话筒，输入文字就出现回车图标，AI 工作中变成停止按钮。"],
      model: ["输入框下直接换模型", "点输入框下方的模型名，就能换成 Sonnet、Opus 等其他模型，不用离开对话。"],
      copy: ["代码一键复制", "回复里的代码块，鼠标移上去，右上角就出现复制按钮。"]
    },
    "zh-TW": {
      split: ["拖曳分割，最多四個會話同畫面", "把側欄裡的會話直接拖到中間，就能左右或上下分割。兩個、三個、四個會話一起看，誰在工作一眼就知道。"],
      agents: ["一個主管，帶一群幫手", "Claude Code 把大任務拆成幾塊，交給 DeepSeek Harness 等幫手同時去做。側欄即時顯示每個幫手的進度，完成自動打勾。"],
      keeper: ["主理人，陪你聊到底", "工作無需切換視窗。你只管和主理人說，它記得專案的來龍去脈，把工作交給合適的對話去做，再把結果帶回來。"],
      usage: ["額度和餘額，隨時看得到", "輸入框旁邊直接顯示目前工具還剩多少：Claude、Codex 的 5 小時與每週額度，DeepSeek 等服務商的帳戶餘額，不用再上網頁查。"],
      themes: ["配色 × 風格，上百種個性介面", "12 種配色，白天、夜晚或跟隨系統，再搭配多種介面風格，組合出上百種樣子。在設定裡點一下，立即生效。"],
      modes: ["桌面模式，或是終端機模式", "Claude Code、Codex、OpenCode、Pi 在啟動卡片上點 IDE / CLI 一鍵切換：喜歡聊天視窗就選 IDE 桌面，習慣命令列就回到原生終端機。"],
      changes: ["改了什麼，一目了然", "右側面板列出 AI 改過的每個檔案，點開逐行比對：綠色是新增，紅色是刪除。側欄還會用顏色標出每個會話的 PR 狀態。"],
      tasks: ["ToDo 式預輸入，一鍵送給 AI", "想到要做的事，先寫進右側的任務清單，等 AI 忙完，點一下就送過去。常用的提示詞也能預先存好。"],
      workcode: ["工作模式，或者程式碼模式", "工作模式只留對話，清清爽爽；程式碼模式帶回分頁、側欄和終端機。在「我的工作台」標題旁一鍵切換。"],
      steps: ["工作進度，看得見", "AI 工作時，對話裡和左側會話列表都顯示正在第幾步。完成後只突顯改檔案（藍）和失敗（紅），做了什麼一眼看清。"],
      composer: ["輸入框更簡潔", "空著時只有麥克風，輸入文字就出現 Enter 圖示，AI 工作中變成停止按鈕。"],
      model: ["輸入框下直接換模型", "點輸入框下方的模型名稱，就能換成 Sonnet、Opus 等其他模型，不用離開對話。"],
      copy: ["程式碼一鍵複製", "回覆裡的程式碼區塊，滑鼠移上去，右上角就出現複製按鈕。"]
    },
    ja: {
      split: ["画面分割、最大4セッション", "サイドバーの会話を中央へドラッグ。2つでも4つでも同時に見られます。"],
      agents: ["ひとりのリーダーと、たくさんのヘルパー", "Claude が大きな作業を分け、ヘルパーが同時に進めます。"],
      keeper: ["Memory Keeper、ずっと話せる相手", "ウィンドウを切り替える必要はありません。Keeper に話すだけで、プロジェクトの経緯を覚えていて、作業を合う会話に任せ、結果を持ち帰ります。"],
      usage: ["利用枠と残高がひと目でわかる", "入力欄のすぐ横に、残りの利用枠と残高を表示します。"],
      themes: ["好きな色、好きなスタイル", "12 色のテーマ、ライトもナイトも。クリックですぐ切り替え。"],
      modes: ["デスクトップモードとターミナルモード", "起動カードでワンクリック切り替え：チャット画面かターミナルか。"],
      changes: ["変更内容がひと目でわかる", "AI が変更したファイルを1行ずつ表示。緑は追加、赤は削除。"],
      tasks: ["タスクリストからワンクリック送信", "右側に ToDo を書いておき、クリックで AI に送信。"],
      workcode: ["ワークモードとコードモード", "ワークモードは会話だけのすっきり画面、コードモードはタブ・サイドバー・ターミナルがそろった作業場。「マイワークベンチ」のタイトル横で切り替えます。"],
      steps: ["作業の進み具合が見える", "AI の作業中は、会話とセッション一覧の両方に今のステップが表示されます。完了後はファイルの編集（青）と失敗（赤）だけが目立ちます。"],
      composer: ["すっきりした入力欄", "空のときはマイクだけ。入力するとリターンのアイコンが出て、AI の作業中は停止ボタンになります。"],
      model: ["入力欄からモデルを切り替え", "入力欄の下のモデル名をクリックすると、会話を離れずに Sonnet や Opus など別のモデルを選べます。"],
      copy: ["コードをワンクリックでコピー", "返信内のコードブロックにマウスを乗せると、右上にコピーボタンが出ます。"]
    },
    ko: {
      split: ["화면 분할, 최대 4개 세션", "사이드바의 대화를 가운데로 끌어 두 개, 네 개를 함께 보세요."],
      agents: ["리더 하나, 도우미 여럿", "Claude가 큰 일을 나누고 도우미들이 동시에 처리합니다."],
      keeper: ["Memory Keeper, 끝까지 함께하는 대화", "창을 바꿀 필요가 없습니다. Keeper에게 말하기만 하면 프로젝트의 경위를 기억하고, 일을 알맞은 대화에 맡긴 뒤 결과를 가져옵니다."],
      usage: ["사용량과 잔액을 한눈에", "입력창 바로 옆에서 남은 한도와 잔액을 확인하세요."],
      themes: ["원하는 색, 원하는 스타일", "12가지 색상 테마, 라이트와 나이트. 클릭 한 번이면 바뀝니다."],
      modes: ["데스크톱 모드 또는 터미널 모드", "실행 카드에서 한 번에 전환: 채팅 창 또는 기본 터미널."],
      changes: ["무엇이 바뀌었는지 한눈에", "AI가 바꾼 파일을 한 줄씩: 초록은 추가, 빨강은 삭제."],
      tasks: ["작업 목록, 클릭 한 번으로 전송", "오른쪽에 할 일을 적어 두고 클릭 한 번으로 AI에 보내세요."],
      workcode: ["작업 모드 또는 코드 모드", "작업 모드는 대화만 깔끔하게, 코드 모드는 탭·사이드바·터미널을 모두 보여 줍니다. \"내 작업대\" 제목 옆에서 바로 전환하세요."],
      steps: ["작업 진행이 보입니다", "AI가 일하는 동안 대화와 세션 목록 모두에 지금 몇 단계인지 표시됩니다. 끝나면 파일 수정(파랑)과 실패(빨강)만 눈에 띕니다."],
      composer: ["더 깔끔한 입력창", "비어 있으면 마이크만 보이고, 입력하면 리턴 아이콘이, AI가 일하는 중에는 정지 버튼이 나타납니다."],
      model: ["입력창에서 바로 모델 전환", "입력창 아래 모델 이름을 클릭하면 대화를 떠나지 않고 Sonnet, Opus 등 다른 모델로 바꿀 수 있습니다."],
      copy: ["코드 한 번에 복사", "답변 속 코드 블록에 마우스를 올리면 오른쪽 위에 복사 버튼이 나타납니다."]
    },
    es: {
      split: ["Pantalla dividida, hasta cuatro sesiones", "Arrastra un chat de la barra lateral al centro y mira dos o cuatro a la vez."],
      agents: ["Un líder, muchos ayudantes", "Claude divide un trabajo grande y los ayudantes lo hacen a la vez."],
      keeper: ["Memory Keeper, una charla para siempre", "Sin cambiar de ventana. Habla con tu Keeper: recuerda cómo llegó aquí el proyecto, da el trabajo a la conversación adecuada y te trae los resultados."],
      usage: ["Uso y saldo de un vistazo", "Mira la cuota o el saldo restante junto al cuadro de mensaje."],
      themes: ["Tus colores, tu estilo", "12 temas de color, claro u oscuro. Un clic en Ajustes y listo."],
      modes: ["Modo escritorio o modo terminal", "Un interruptor en la tarjeta: ventana de chat o terminal clásica."],
      changes: ["Mira cada cambio", "Cada archivo que cambió la IA, línea a línea: verde añadido, rojo quitado."],
      tasks: ["Lista de tareas, enviar con un clic", "Anota tus tareas a la derecha y envía una a la IA con un clic."],
      workcode: ["Modo trabajo o modo código", "El modo trabajo deja solo la conversación; el modo código trae pestañas, barras laterales y terminales. Cámbialo junto al título de Mi mesa de trabajo."],
      steps: ["Mira avanzar el trabajo", "Mientras la IA trabaja, la conversación y la lista de sesiones muestran en qué paso va. Al terminar solo destacan los archivos editados (azul) y los fallos (rojo)."],
      composer: ["Un cuadro de mensaje más limpio", "Vacío, solo muestra el micrófono. Al escribir aparece el icono de enviar; mientras la IA trabaja se convierte en un botón de parar."],
      model: ["Cambia de modelo desde el cuadro de mensaje", "Haz clic en el nombre del modelo bajo el cuadro de mensaje para elegir otro, como Sonnet u Opus, sin salir de la conversación."],
      copy: ["Copia código en un clic", "Pasa el ratón sobre un bloque de código de la respuesta y aparece un botón de copiar en su esquina."]
    },
    fr: {
      split: ["Écran partagé, jusqu'à quatre sessions", "Glissez une discussion au centre pour en voir deux ou quatre à la fois."],
      agents: ["Un chef, plusieurs assistants", "Claude découpe un gros travail, les assistants s'y mettent en même temps."],
      keeper: ["Memory Keeper, une seule conversation", "Plus besoin de changer de fenêtre. Parlez à votre Keeper : il se souvient de l’histoire du projet, confie le travail à la bonne conversation et vous rapporte les résultats."],
      usage: ["Quotas et solde d'un coup d'œil", "Le quota ou le solde restant s'affiche à côté de la zone de message."],
      themes: ["Vos couleurs, votre style", "12 thèmes de couleur, clair ou sombre. Un clic et c'est appliqué."],
      modes: ["Mode bureau ou mode terminal", "Un interrupteur sur la carte : fenêtre de discussion ou terminal classique."],
      changes: ["Voyez chaque modification", "Chaque fichier modifié par l'IA, ligne par ligne : vert ajouté, rouge supprimé."],
      tasks: ["Liste de tâches, envoi en un clic", "Notez vos tâches à droite et envoyez-en une à l'IA d'un clic."],
      workcode: ["Mode travail ou mode code", "Le mode travail ne garde que la conversation ; le mode code ramène onglets, barres latérales et terminaux. Basculez à côté du titre de Mon espace de travail."],
      steps: ["Voyez le travail avancer", "Pendant que l'IA travaille, la conversation et la liste des sessions indiquent l'étape en cours. Une fois fini, seules les modifications de fichiers (bleu) et les échecs (rouge) ressortent."],
      composer: ["Une zone de saisie épurée", "Vide, elle n'affiche que le micro. Dès que vous tapez, une icône d'envoi apparaît ; pendant que l'IA travaille, elle devient un bouton stop."],
      model: ["Changez de modèle depuis la zone de saisie", "Cliquez sur le nom du modèle sous la zone de saisie pour en choisir un autre, comme Sonnet ou Opus, sans quitter la conversation."],
      copy: ["Copiez le code en un clic", "Survolez un bloc de code dans une réponse : un bouton de copie apparaît dans son coin."]
    },
    de: {
      split: ["Geteilte Ansicht, bis zu vier Sitzungen", "Ziehe einen Chat aus der Seitenleiste in die Mitte und sieh zwei oder vier zugleich."],
      agents: ["Eine Leitung, viele Helfer", "Claude teilt eine große Aufgabe auf, Helfer arbeiten gleichzeitig daran."],
      keeper: ["Memory Keeper, ein Gespräch für immer", "Kein Fensterwechsel. Sprich einfach mit deinem Keeper: Er kennt die Geschichte des Projekts, gibt die Arbeit an das passende Gespräch und bringt die Ergebnisse zurück."],
      usage: ["Kontingent und Guthaben auf einen Blick", "Restkontingent und Guthaben direkt neben dem Eingabefeld."],
      themes: ["Ihre Farben, Ihr Stil", "12 Farbthemen, hell oder dunkel. Ein Klick, und es wechselt."],
      modes: ["Desktop-Modus oder Terminal-Modus", "Ein Schalter auf der Startkarte: Chatfenster oder klassisches Terminal."],
      changes: ["Jede Änderung im Blick", "Jede von der KI geänderte Datei Zeile für Zeile: grün neu, rot entfernt."],
      tasks: ["Aufgabenliste, mit einem Klick senden", "Aufgaben rechts notieren und mit einem Klick an die KI senden."],
      workcode: ["Arbeitsmodus oder Code-Modus", "Der Arbeitsmodus zeigt nur das Gespräch; der Code-Modus bringt Tabs, Seitenleisten und Terminals zurück. Umschalten neben dem Titel von Mein Arbeitsplatz."],
      steps: ["Sieh die Arbeit voranschreiten", "Während die KI arbeitet, zeigen Gespräch und Sitzungsliste den aktuellen Schritt. Danach stechen nur Dateiänderungen (blau) und Fehler (rot) hervor."],
      composer: ["Ein aufgeräumtes Eingabefeld", "Leer zeigt es nur das Mikrofon. Beim Tippen erscheint ein Senden-Symbol; während die KI arbeitet, wird es zur Stopp-Taste."],
      model: ["Modell direkt im Eingabefeld wechseln", "Klicke auf den Modellnamen unter dem Eingabefeld und wähle ein anderes, etwa Sonnet oder Opus, ohne das Gespräch zu verlassen."],
      copy: ["Code mit einem Klick kopieren", "Fahre über einen Codeblock in einer Antwort, und oben rechts erscheint eine Kopieren-Taste."]
    },
    pt: {
      split: ["Tela dividida, até quatro sessões", "Arraste um chat da barra lateral para o centro e veja dois ou quatro de uma vez."],
      agents: ["Um líder, vários ajudantes", "O Claude divide um trabalho grande e os ajudantes fazem as partes ao mesmo tempo."],
      keeper: ["Memory Keeper, uma conversa para sempre", "Sem trocar de janela. Fale com seu Keeper: ele lembra como o projeto chegou até aqui, passa o trabalho para a conversa certa e traz os resultados."],
      usage: ["Uso e saldo num relance", "Veja a cota ou o saldo restante ao lado da caixa de mensagem."],
      themes: ["Suas cores, seu estilo", "12 temas de cor, claro ou escuro. Um clique e muda na hora."],
      modes: ["Modo desktop ou modo terminal", "Um botão no cartão: janela de chat ou o terminal clássico."],
      changes: ["Veja cada alteração", "Cada arquivo que a IA alterou, linha a linha: verde adicionado, vermelho removido."],
      tasks: ["Lista de tarefas, envio com um clique", "Anote suas tarefas à direita e envie uma para a IA com um clique."],
      workcode: ["Modo trabalho ou modo código", "O modo trabalho mantém só a conversa; o modo código traz abas, barras laterais e terminais. Troque ao lado do título de Minha bancada."],
      steps: ["Veja o trabalho andar", "Enquanto a IA trabalha, a conversa e a lista de sessões mostram em que passo ela está. Ao terminar, só as edições de arquivos (azul) e as falhas (vermelho) se destacam."],
      composer: ["Uma caixa de mensagem mais limpa", "Vazia, mostra só o microfone. Ao digitar aparece o ícone de enviar; enquanto a IA trabalha, vira um botão de parar."],
      model: ["Troque de modelo na caixa de mensagem", "Clique no nome do modelo abaixo da caixa de mensagem para escolher outro, como Sonnet ou Opus, sem sair da conversa."],
      copy: ["Copie código com um clique", "Passe o mouse sobre um bloco de código na resposta e um botão de copiar aparece no canto."]
    },
    ru: {
      split: ["Разделённый экран, до четырёх сессий", "Перетащите чат из боковой панели в центр — два или четыре сразу."],
      agents: ["Один руководитель, много помощников", "Claude делит большую задачу, помощники работают одновременно."],
      keeper: ["Memory Keeper, один разговор навсегда", "Не нужно переключать окна. Просто говорите с Keeper: он помнит историю проекта, отдаёт работу подходящему разговору и приносит результат."],
      usage: ["Лимиты и баланс с первого взгляда", "Остаток лимита и баланс видны прямо рядом с полем ввода."],
      themes: ["Ваши цвета, ваш стиль", "12 цветовых тем, светлые и тёмные. Один клик — и готово."],
      modes: ["Режим рабочего стола или терминала", "Один переключатель на карточке: окно чата или классический терминал."],
      changes: ["Все изменения на виду", "Каждый файл, изменённый ИИ, построчно: зелёное добавлено, красное удалено."],
      tasks: ["Список задач — отправка в один клик", "Запишите задачи справа и отправьте одну ИИ одним кликом."],
      workcode: ["Рабочий режим или режим кода", "Рабочий режим оставляет только диалог, режим кода возвращает вкладки, боковые панели и терминалы. Переключатель — рядом с заголовком «Моё рабочее место»."],
      steps: ["Видно, как идёт работа", "Пока ИИ работает, и диалог, и список сессий показывают текущий шаг. После завершения выделяются только правки файлов (синие) и ошибки (красные)."],
      composer: ["Аккуратное поле ввода", "Пустое — только микрофон. Начните печатать — появится значок отправки; пока ИИ работает, это кнопка остановки."],
      model: ["Смена модели прямо в поле ввода", "Нажмите на название модели под полем ввода и выберите другую, например Sonnet или Opus, не покидая диалог."],
      copy: ["Копирование кода в один клик", "Наведите курсор на блок кода в ответе — в его углу появится кнопка копирования."]
    }
  };

  // Thirteen feature names under the hero picture, as plain text tabs; clicking
  // one shows its clip (looped). Each feature also has a section further down
  // that plays the same clip. Clips live in
  // demo/features/<zh|en>/graphite-dark/<file>.(webm|mp4) + <file>-poster.webp:
  // zh / zh-TW visitors get the Chinese recordings, everyone else English;
  // light and dark pages alike use the Graphite dark recordings.
  const FEATURES = [
    { id: "agents", file: "multi-agent" },
    { id: "keeper", file: "keeper" },
    { id: "split", file: "split-drag" },
    { id: "usage", file: "usage-meter" },
    { id: "themes", file: "themes-shapes" },
    { id: "modes", file: "desktop-terminal" },
    { id: "changes", file: "git-diff-pr" },
    { id: "tasks", file: "task-list-send" },
    { id: "workcode", file: "work-code-switch" },
    { id: "steps", file: "work-steps" },
    { id: "composer", file: "composer-send" },
    { id: "model", file: "model-menu" },
    { id: "copy", file: "code-copy" }
  ];

  const clipLang = () => (currentLang === "zh" || currentLang === "zh-TW" ? "zh" : "en");
  // Every page theme plays the Graphite dark recordings.
  const clipTheme = () => "graphite-dark";
  const CAN_WEBM = (function () {
    try { return document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== ""; } catch (e) { return false; }
  })();
  const clipBase = (file) => "/demo/features/" + clipLang() + "/" + clipTheme() + "/" + file;

  // Every clip <video> on the page, so a theme or language switch can swap
  // them all. A clip downloads only when attach() is first called for it.
  const CLIP_VIDEOS = [];
  function makeClip(v, file) {
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-hidden", "true");
    v.preload = "none";
    v.dataset.file = file;
    v.dataset.base = clipBase(file);
    v.poster = v.dataset.base + "-poster.webp";
    CLIP_VIDEOS.push(v);
    return v;
  }
  // Loading state: a clip's box (data-loading on its container) shows a
  // shimmer until its poster or first frame is in. The hero box tracks
  // whichever clip is active (container._active).
  function setBoxLoading(box, on) {
    if (!box) return;
    if (on) box.setAttribute("data-loading", ""); else box.removeAttribute("data-loading");
  }
  function warm(v) {
    v._ready = false;
    const box = v._box;
    const done = function () {
      if (v._ready) return;
      v._ready = true;
      if (box && box._active === v) setBoxLoading(box, false);
    };
    const img = new Image();
    img.onload = done;
    img.src = v.dataset.base + "-poster.webp";
    if (img.complete && img.naturalWidth) done();
  }
  function track(v, box) {
    v._box = box;
    const ready = function () {
      v._ready = true;
      if (box._active === v) setBoxLoading(box, false);
    };
    v.addEventListener("loadeddata", ready);
    warm(v);
    // Already preloaded: the first frame is in, no need to wait for the poster.
    if (v.readyState >= 2) ready();
  }
  function showInBox(box, v) {
    box._active = v;
    setBoxLoading(box, !v._ready);
  }

  function attach(v) {
    if (!v.getAttribute("src")) v.src = v.dataset.base + (CAN_WEBM ? ".webm" : ".mp4");
  }
  function playClip(v) {
    attach(v);
    const p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  function refreshClips() {
    CLIP_VIDEOS.forEach(function (v) {
      const base = clipBase(v.dataset.file);
      if (v.dataset.base === base) return;
      const wasPlaying = !v.paused;
      const loaded = !!v.getAttribute("src");
      v.dataset.base = base;
      v.poster = base + "-poster.webp";
      if (v._box) {
        warm(v);
        if (v._box._active === v && !v._ready) setBoxLoading(v._box, true);
      }
      if (loaded) {
        v.src = base + (CAN_WEBM ? ".webm" : ".mp4");
        if (wasPlaying) playClip(v);
      }
    });
  }

  // One short label per clip.
  const LABELS = {
    en: { split: "Split view", agents: "Multi-agent", keeper: "Memory Keeper", usage: "Usage", themes: "Themes", modes: "Desktop mode", changes: "Diffs & PRs", tasks: "To-dos", workcode: "Work & Code", steps: "Step progress", composer: "Composer", model: "Model menu", copy: "Code copy" },
    zh: { split: "拖拽分屏", agents: "多智能体编排", keeper: "主理人", usage: "额度显示", themes: "配色与风格", modes: "桌面或终端", changes: "改动对比", tasks: "ToDo 预输入", workcode: "工作/代码模式", steps: "工作进度", composer: "简洁输入框", model: "切换模型", copy: "代码复制" },
    "zh-TW": { split: "拖曳分割", agents: "多智能體編排", keeper: "主理人", usage: "額度顯示", themes: "配色與風格", modes: "桌面或終端機", changes: "改動對比", tasks: "ToDo 預輸入", workcode: "工作/程式碼模式", steps: "工作進度", composer: "簡潔輸入框", model: "切換模型", copy: "程式碼複製" },
    ja: { split: "画面分割", agents: "マルチエージェント", keeper: "Memory Keeper", usage: "利用枠", themes: "テーマ", modes: "デスクトップ", changes: "差分と PR", tasks: "ToDo", workcode: "ワーク/コード", steps: "進み具合", composer: "入力欄", model: "モデル切替", copy: "コードコピー" },
    ko: { split: "화면 분할", agents: "멀티 에이전트", keeper: "Memory Keeper", usage: "사용량", themes: "테마", modes: "데스크톱 모드", changes: "변경 비교", tasks: "할 일", workcode: "작업/코드 모드", steps: "진행 단계", composer: "입력창", model: "모델 전환", copy: "코드 복사" },
    es: { split: "Pantalla dividida", agents: "Multiagente", keeper: "Memory Keeper", usage: "Uso", themes: "Temas", modes: "Modo escritorio", changes: "Cambios y PR", tasks: "Tareas", workcode: "Trabajo y código", steps: "Progreso", composer: "Mensaje", model: "Modelos", copy: "Copiar código" },
    fr: { split: "Écran partagé", agents: "Multi-agents", keeper: "Memory Keeper", usage: "Quotas", themes: "Thèmes", modes: "Mode bureau", changes: "Diffs et PR", tasks: "Tâches", workcode: "Travail et code", steps: "Progression", composer: "Saisie", model: "Modèles", copy: "Copier le code" },
    de: { split: "Split-View", agents: "Multi-Agent", keeper: "Memory Keeper", usage: "Kontingent", themes: "Themes", modes: "Desktop-Modus", changes: "Diffs & PRs", tasks: "To-dos", workcode: "Arbeit & Code", steps: "Fortschritt", composer: "Eingabefeld", model: "Modellwahl", copy: "Code kopieren" },
    pt: { split: "Tela dividida", agents: "Multiagente", keeper: "Memory Keeper", usage: "Uso", themes: "Temas", modes: "Modo desktop", changes: "Diffs e PRs", tasks: "Tarefas", workcode: "Trabalho e código", steps: "Progresso", composer: "Mensagem", model: "Modelos", copy: "Copiar código" },
    ru: { split: "Сплит-экран", agents: "Мультиагенты", keeper: "Memory Keeper", usage: "Лимиты", themes: "Темы", modes: "Режим стола", changes: "Диффы и PR", tasks: "Задачи", workcode: "Работа и код", steps: "Прогресс", composer: "Поле ввода", model: "Модели", copy: "Копия кода" }
  };

  if (typeof I18N_DICT === "object") {
    Object.keys(HERO_COPY).forEach(function (lang) {
      const dict = I18N_DICT[lang] || (I18N_DICT[lang] = {});
      Object.assign(dict, HERO_COPY[lang], INSTALL_COPY[lang] || {});
      Object.keys(LABELS[lang] || {}).forEach(function (id) {
        dict["fxl-" + id] = LABELS[lang][id];
      });
      Object.keys(FEATURE_COPY[lang] || {}).forEach(function (id) {
        dict["ft-" + id + "-title"] = FEATURE_COPY[lang][id][0];
        dict["ft-" + id + "-body"] = FEATURE_COPY[lang][id][1];
      });
    });
  }

  // Keep each headline row on one line: shrink the title until its widest
  // row fits the column (long languages get a smaller size instead of a
  // third line). Below the floor size, rows are allowed to wrap again.
  const TITLE_MIN_PX = 24;
  function fitTitle() {
    const title = document.querySelector(".hx-title");
    if (!title) return;
    title.style.fontSize = "";
    title.classList.add("is-fit");
    const lines = title.querySelectorAll(".hx-line");
    const avail = title.clientWidth;
    let widest = 0;
    lines.forEach(function (l) { widest = Math.max(widest, l.scrollWidth); });
    if (!avail || widest <= avail) return;
    const base = parseFloat(getComputedStyle(title).fontSize);
    const size = Math.floor(base * (avail / widest) * 0.98);
    if (size >= TITLE_MIN_PX) {
      title.style.fontSize = size + "px";
    } else {
      title.style.fontSize = TITLE_MIN_PX + "px";
      title.classList.remove("is-fit");
    }
  }

  function initTitleFit() {
    let raf = 0;
    const run = function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(fitTitle); };
    run();
    window.addEventListener("resize", run);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    return run;
  }

  // Background preload: once the first clip is showing, fetch every other
  // clip one at a time (hero tabs first, then the feature sections), so a
  // tab switch or a scroll down plays at once. ~1 MB in all. Skipped when
  // the visitor asked to save data. The feature sections use the same clip
  // files, so they come out of the browser cache.
  const preloadQueue = [];
  let preloading = false;
  function preloadAll(videos) {
    const conn = navigator.connection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;
    videos.forEach(function (v) { if (preloadQueue.indexOf(v) < 0) preloadQueue.push(v); });
    if (!preloading) preloadNext();
  }
  function preloadNext() {
    const v = preloadQueue.shift();
    if (!v) { preloading = false; return; }
    preloading = true;
    if (v.readyState >= 3) return preloadNext();
    let done = false;
    const next = function () {
      if (done) return;
      done = true;
      clearTimeout(timer);
      v.removeEventListener("canplaythrough", next);
      v.removeEventListener("error", next);
      preloadNext();
    };
    const timer = setTimeout(next, 15000);
    v.addEventListener("canplaythrough", next);
    v.addEventListener("error", next);
    v.preload = "auto";
    if (v.getAttribute("src")) v.load(); else attach(v);
  }

  function init() {
    const refitTitle = initTitleFit();
    const root = document.getElementById("hero-features");
    const screen = root && root.querySelector(".fx-screen");
    const tabs = root && root.querySelector(".fx-tabs");
    if (!screen || !tabs) return;

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = () => !!(reduce && reduce.matches);
    const dict = () => (typeof I18N_DICT === "object" && (I18N_DICT[currentLang] || I18N_DICT.en)) || {};

    const slides = FEATURES.map(function (f, i) {
      const v = makeClip(document.createElement("video"), f.file);
      v.className = "fx-video";
      v.width = 960;
      v.height = 540;
      screen.appendChild(v);
      // Only the first clip's poster is fetched up front; the rest warm up
      // once the first one is showing (see warmRest below).
      if (i === 0) track(v, screen); else v._box = screen;

      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "fx-tab";
      tab.setAttribute("data-i18n", "fxl-" + f.id);
      tab.innerHTML = dict()["fxl-" + f.id] || LABELS.en[f.id];
      tab.addEventListener("click", function () { show(i); });
      tabs.appendChild(tab);
      return { video: v, tab: tab };
    });

    let current = -1;
    let visible = true;

    // The tab row stays on one line; when it is wider than the column it
    // scrolls sideways, fades at the cut edge, and keeps the selected tab in view.
    function updateFade() {
      const over = tabs.scrollWidth > tabs.clientWidth + 1;
      tabs.classList.toggle("is-overflow", over);
      tabs.classList.toggle("at-end", !over || tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 1);
      tabs.classList.toggle("at-start", tabs.scrollLeft <= 1);
    }
    function revealTab(tab) {
      if (tabs.scrollWidth <= tabs.clientWidth + 1) return updateFade();
      const left = tab.offsetLeft - tabs.offsetLeft;
      const target = Math.max(0, Math.min(left - 24, tabs.scrollWidth - tabs.clientWidth));
      tabs.scrollTo({ left: target, behavior: "auto" });
      updateFade();
    }
    tabs.addEventListener("scroll", updateFade, { passive: true });
    window.addEventListener("resize", updateFade);

    function sync() {
      if (current < 0) return;
      const v = slides[current].video;
      if (reduced() || !visible || document.hidden) {
        v.pause();
        return;
      }
      playClip(v);
    }

    function show(i) {
      const prev = current >= 0 ? slides[current] : null;
      if (prev) {
        prev.tab.classList.remove("is-on");
        prev.tab.removeAttribute("aria-pressed");
        prev.video.pause();
        prev.video.classList.remove("is-on");
      }
      current = i;
      const s = slides[i];
      s.tab.classList.add("is-on");
      s.tab.setAttribute("aria-pressed", "true");
      revealTab(s.tab);
      s.video.classList.add("is-on");
      if (s.video._ready === undefined) track(s.video, screen);
      showInBox(screen, s.video);
      try { s.video.currentTime = 0; } catch (e) { /* not loaded yet */ }
      sync();
    }

    // Clicking the picture plays / pauses it (the only way to play it when
    // the visitor asked for reduced motion).
    screen.addEventListener("click", function () {
      const v = slides[current].video;
      if (v.paused) playClip(v); else v.pause();
    });

    show(0);
    // First clip in hand: fetch it eagerly, then warm the other posters in
    // the background so switching tabs shows a picture at once.
    slides[0].video.preload = "auto";
    let warmed = false;
    const warmRest = function () {
      if (warmed) return;
      warmed = true;
      slides.forEach(function (sl) { if (sl.video._ready === undefined) track(sl.video, screen); });
      preloadAll(slides.map(function (sl) { return sl.video; }).concat(featureVideos));
    };
    const first = slides[0].video;
    const later = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1200); };
    if (first._ready) later(warmRest);
    else first.addEventListener("loadeddata", function () { later(warmRest); }, { once: true });
    setTimeout(warmRest, 6000);

    if ("IntersectionObserver" in window) {
      const frame = root.querySelector(".clip-frame");
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (frame) { if (visible) frame.setAttribute("data-live", ""); else frame.removeAttribute("data-live"); }
        sync();
      }, { threshold: 0.25 }).observe(root);
    }
    document.addEventListener("visibilitychange", sync);
    if (reduce && reduce.addEventListener) reduce.addEventListener("change", sync);

    // Language changes swap the copy and the clips: refit the title, recheck
    // the tab row, point every clip at the right language.
    if (typeof window.renderI18N === "function") {
      const render = window.renderI18N;
      window.renderI18N = function () {
        render.apply(this, arguments);
        refitTitle();
        syncDocTitle();
        refreshClips();
        if (current >= 0) revealTab(slides[current].tab);
      };
    }
  }

  // Feature sections: each plays its own clip while it is on screen; after the
  // hero clips are preloaded they are fetched too (from the browser cache).
  let featureVideos = [];
  function initFeatureClips() {
    const vids = document.querySelectorAll(".ft-media video[data-clip]");
    if (!vids.length) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = () => !!(reduce && reduce.matches);
    featureVideos = Array.prototype.slice.call(vids);
    vids.forEach(function (v) {
      makeClip(v, v.getAttribute("data-clip"));
      const box = v.closest(".ft-media");
      box._active = v;
      setBoxLoading(box, true);
      v._box = box;
      v.addEventListener("loadeddata", function () {
        v._ready = true;
        if (box._active === v) setBoxLoading(box, false);
      });
      v.addEventListener("click", function () { if (v.paused) playClip(v); else v.pause(); });
    });
    if (!("IntersectionObserver" in window)) {
      vids.forEach(function (v) { track(v, v._box); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        const v = e.target;
        v.dataset.inView = e.isIntersecting ? "1" : "";
        const frame = v.parentElement;
        if (frame && frame.classList.contains("clip-frame")) {
          if (e.isIntersecting) frame.setAttribute("data-live", ""); else frame.removeAttribute("data-live");
        }
        if (e.isIntersecting && v._ready === undefined) track(v, v._box);
        if (e.isIntersecting && !reduced() && !document.hidden) playClip(v);
        else v.pause();
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { io.observe(v); });
    document.addEventListener("visibilitychange", function () {
      vids.forEach(function (v) {
        if (document.hidden) v.pause();
        else if (v.dataset.inView && !reduced()) playClip(v);
      });
    });
  }

  // The theme toggle (main.js) flips html[data-theme]: swap clips to match.
  function watchTheme() {
    if (!("MutationObserver" in window)) return;
    new MutationObserver(refreshClips).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  // Feature rows rise into place as they scroll into view (once each).
  // Without IntersectionObserver, or with reduced motion, they just show.
  function initReveal() {
    const rows = document.querySelectorAll("[data-reveal]");
    if (!rows.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    rows.forEach(function (r) {
      r.classList.add("reveal");
      io.observe(r);
    });
  }

  // Tool strip: duplicate the list once (hidden from assistive tech) so the
  // CSS animation can slide by exactly half and loop without a seam.
  function initMarquee() {
    const track = document.querySelector(".tm-track");
    if (!track || track.dataset.cloned) return;
    track.dataset.cloned = "1";
    Array.prototype.slice.call(track.children).forEach(function (li) {
      const copy = li.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    });
    track.classList.add("is-looping");
  }

  // Highlight the download button for the visitor's own OS (desktop only;
  // phones can't install it, so nothing is singled out there).
  function initPrimaryDownload() {
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return;
    // HarmonyOS PC / 2-in-1 report "OpenHarmony"; its package is desktop-only, so skip phones.
    const os = /OpenHarmony|HarmonyOS/i.test(ua) ? (/Phone/i.test(ua) ? "" : "harmonyos") : /Mac/i.test(ua) ? "macos" : /Win/i.test(ua) ? "windows" : /Linux/i.test(ua) ? "linux" : "";
    if (!os) return;
    document.querySelectorAll('.downloads-row .download-btn[data-platform="' + os + '"]').forEach(function (btn) {
      btn.classList.add("is-primary");
    });
  }

  // Tab title follows the page language: "Coffee CLI — <hero title>".
  function syncDocTitle() {
    const dict = (typeof I18N_DICT === "object" && (I18N_DICT[currentLang] || I18N_DICT.en)) || {};
    if (!dict["hx-title"]) return;
    const tmp = document.createElement("div");
    tmp.innerHTML = dict["hx-title"];
    // Join the two title rows; a space only after Latin text ("Agent 丝滑"),
    // none between CJK rows ("エージェントに美しい").
    const text = Array.prototype.reduce.call(tmp.querySelectorAll(".hx-line"), function (acc, el) {
      const part = el.textContent.trim();
      return acc ? acc + (/[A-Za-z0-9.,!?]$/.test(acc) ? " " : "") + part : part;
    }, "") || tmp.textContent.trim();
    document.title = "Coffee CLI — " + text;
  }

  // First screen = hero + tool strip: publish the space between the navbar
  // and the strip as --fold-h for the hero's min-height (CSS, desktop only).
  function initFold() {
    const nav = document.querySelector(".navbar");
    const strip = document.querySelector(".tool-marquee");
    if (!nav || !strip) return;
    const set = function () {
      const h = window.innerHeight - nav.offsetHeight - strip.offsetHeight;
      document.documentElement.style.setProperty("--fold-h", Math.max(0, h) + "px");
    };
    set();
    window.addEventListener("resize", set);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(set);
  }

  function boot() {
    initFold();
    initFeatureClips();
    watchTheme();
    syncDocTitle();
    initPrimaryDownload();
    init();
    initMarquee();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
