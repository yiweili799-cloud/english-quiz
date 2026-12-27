(() => {
  "use strict";

  const STORAGE_KEY = "words_in_use_quiz_state_v1";
  const LABELS = ["A", "B", "C", "D", "E", "F"];
  const MODE_NAMES = {
    bank: "词框选词",
    form: "词形辨析",
    mixed: "混合模式",
    original: "原卷选项"
  };

  const units = window.QUIZ_UNITS || [];
  const pptQuestions = window.QUIZ_QUESTIONS || [];
  const optionGlossary = window.OPTION_GLOSSARY || {};
  const midtermSections = window.MIDTERM_SECTIONS || [];
  const midtermPassages = window.MIDTERM_PASSAGES || {};
  const midtermQuestions = window.MIDTERM_QUESTIONS || [];
  const allQuestions = [...pptQuestions, ...midtermQuestions];
  const qById = new Map(allQuestions.map((q) => [q.id, q]));

  // 默认持久化状态
  function createDefaultState() {
    return {
      theme: "light",
      qmode: "bank",
      settings: {
        hideGloss: false,
        autoNext: false,
        autoClearWrong: true,
        shuffleOptions: true
      },
      // stats[id] = { attempts, correct, lastCorrect, wrongStreak, rightStreak }
      stats: {},
      wrongIds: [],
      starredIds: [],
      totalAttempts: 0,
      totalCorrect: 0
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        settings: { ...def.settings, ...(parsed.settings || {}) },
        stats: parsed.stats || {},
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        starredIds: Array.isArray(parsed.starredIds) ? parsed.starredIds : []
      };
    } catch {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  // 当前刷题会话
  let session = null;
  let timerInterval = null;
  let autoNextTimeout = null;
  let toastTimeout = null;
  let vocabActiveUnit = 0; // 0 = 全部
  let examDraft = { preset: "ppt-40", mode: "bank" };
  let lastRenderedPassageId = null;
  let passageTransOpen = false;

  // DOM 简写
  const $ = (id) => document.getElementById(id);

  // ==================== 工具函数 ====================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getOptionTranslation(q, optText) {
    if (Array.isArray(q.fixedOptions) && Array.isArray(q.optionTranslations)) {
      const idx = q.fixedOptions.indexOf(optText);
      if (idx !== -1 && q.optionTranslations[idx]) return q.optionTranslations[idx];
    }
    const key = String(optText || "").toLowerCase();
    if (optionGlossary[key]) return optionGlossary[key];
    if (optText === q.answer && q.meaning) return `${q.pos || ""} ${q.meaning}`.trim();
    return "";
  }

  function renderOptionGlossaryHtml(q, item) {
    const rows = item.options.map((opt, idx) => {
      const zh = getOptionTranslation(q, opt);
      const isCorrect = opt === q.answer;
      const isWrongChoice = !isCorrect && opt === item.chosen;
      const rowCls = isCorrect ? "is-correct" : isWrongChoice ? "is-wrong" : "";
      const badge = isCorrect
        ? `<span class="exp-opt-badge">正确答案</span>`
        : isWrongChoice
          ? `<span class="exp-opt-badge">你的选择</span>`
          : "";
      return `
        <div class="exp-opt-row ${rowCls}">
          <span class="exp-opt-key">${LABELS[idx]}</span>
          <div class="exp-opt-body">
            <span class="exp-opt-word">${escapeHtml(opt)}</span>
            ${zh ? `<span class="exp-opt-zh">${escapeHtml(zh)}</span>` : ""}
            ${badge}
          </div>
        </div>
      `;
    }).join("");
    const title = q.passageId ? "选项翻译" : "各选项词义对照";
    return `<div class="exp-options-title">${title}</div>${rows}`;
  }

  function formatSentenceText(raw) {
    if (!state.settings.hideGloss) return raw;
    // 隐藏原题中的中文括号注释，如 ( 心血管的 )、( 海啸 )
    return raw.replace(/\s*[\(（][^\(\)（）]*[\u4e00-\u9fa5][^\(\)（）]*[\)）]/g, "");
  }

  function renderSentenceWithBlank(q, chosen, revealMode) {
    const text = formatSentenceText(q.sentence);
    if (!text.includes("____")) {
      return escapeHtml(text);
    }
    const parts = text.split("____");
    const safeBefore = escapeHtml(parts[0] || "");
    const safeAfter = escapeHtml(parts.slice(1).join("____") || "");

    let slotText = "____";
    let slotClass = "blank-slot empty";

    if (revealMode && chosen !== undefined) {
      if (chosen === q.answer) {
        slotText = q.answer;
        slotClass = "blank-slot correct";
      } else {
        slotText = chosen;
        slotClass = "blank-slot wrong";
      }
    } else if (chosen !== undefined) {
      slotText = chosen;
      slotClass = "blank-slot";
    }

    return `${safeBefore}<span class="${slotClass}">${escapeHtml(slotText)}</span>${safeAfter}`;
  }

  function buildOptionsForQuestion(q, mode) {
    // 期中题保留原卷固定选项顺序（3/4/6 项），保证与参考答案字母一致
    if (Array.isArray(q.fixedOptions) && q.fixedOptions.length > 0) {
      return { options: q.fixedOptions.slice(), usedMode: "original" };
    }
    let usedMode = mode;
    if (mode === "mixed") {
      usedMode = Math.random() < 0.5 ? "bank" : "form";
    }
    const pool = usedMode === "form" && q.formDistractors?.length === 3
      ? q.formDistractors
      : q.distractors;

    const rawOptions = [q.answer, ...pool.slice(0, 3)];
    const unique = Array.from(new Set(rawOptions));
    // 极小概率去重后不足 4 个时用另一组补齐
    for (const fallback of [...(q.distractors || []), ...(q.formDistractors || [])]) {
      if (unique.length >= 4) break;
      if (!unique.includes(fallback)) unique.push(fallback);
    }
    const opts = state.settings.shuffleOptions ? shuffle(unique) : unique;
    return { options: opts, usedMode };
  }

  function formatPassageParagraphHtml(paraText, highlights) {
    let html = escapeHtml(paraText);
    if (Array.isArray(highlights) && highlights.length > 0) {
      highlights.forEach((kw) => {
        const safeKw = escapeHtml(kw);
        html = html.split(safeKw).join(`<span class="passage-kw">${safeKw}</span>`);
      });
    }
    return html;
  }

  // 期中仔细阅读：逐段中英对照的全文翻译（折叠模块）
  function renderPassageTranslationHtml(q) {
    if (!q.passageId) return "";
    const passage = midtermPassages[q.passageId];
    if (!passage || !Array.isArray(passage.translation) || !passage.translation.length) return "";
    const rows = passage.paragraphs.map((en, idx) => {
      const zh = passage.translation[idx] || "";
      if (!zh) return "";
      return `
        <div class="ft-para">
          <p class="ft-en">${escapeHtml(en)}</p>
          <p class="ft-zh"><span class="ft-no">${idx + 1}</span><span>${escapeHtml(zh)}</span></p>
        </div>`;
    }).join("");
    if (!rows) return "";
    return `
      <details class="exp-fulltrans">
        <summary class="exp-fulltrans-head">
          <span class="exp-fulltrans-name">全文翻译</span>
          <span class="exp-fulltrans-sub">中英对照 · 共 ${passage.paragraphs.length} 段</span>
          <span class="exp-fulltrans-arrow" aria-hidden="true"></span>
        </summary>
        <div class="exp-fulltrans-body">${rows}</div>
      </details>`;
  }

  function hasPassageTranslation(passage) {
    return !!(passage && Array.isArray(passage.translation) && passage.translation.length);
  }

  // 阅读原文面板内的「全文翻译」独立模块（答题前即可展开，与解析无关）
  function renderPassageTransBlock(passage, highlightTarget) {
    if (!hasPassageTranslation(passage)) return "";
    const rows = passage.paragraphs.map((en, idx) => {
      const zh = passage.translation[idx] || "";
      if (!zh) return "";
      const tagMatch = String(en).trim().match(/^(\[[IVX0-9]+\])/);
      const isHi = highlightTarget && tagMatch && tagMatch[1] === highlightTarget;
      return `<p class="passage-trans-para${isHi ? " is-highlighted" : ""}">${escapeHtml(zh)}</p>`;
    }).join("");
    if (!rows) return "";
    return `
      <section class="passage-trans" id="passageTrans"${passageTransOpen ? "" : " hidden"}>
        <div class="passage-trans-head">
          <span class="passage-trans-badge">译</span>
          <span class="passage-trans-title">全文翻译</span>
          <span class="passage-trans-sub">逐段对照 · 随时可看</span>
        </div>
        ${rows}
      </section>`;
  }

  function syncPassageTransVisibility() {
    const btn = $("btnTogglePassageTrans");
    const section = $("passageTrans");
    if (!btn) return;
    const hasTrans = !!section;
    btn.hidden = !hasTrans;
    btn.classList.toggle("is-active", hasTrans && passageTransOpen);
    btn.setAttribute("aria-pressed", hasTrans && passageTransOpen ? "true" : "false");
    btn.textContent = hasTrans && passageTransOpen ? "收起译文" : "全文翻译";
    if (section) section.hidden = !passageTransOpen;
  }

  function renderPassagePanel(q, reveal) {
    const layout = $("quizLayout");
    const panel = $("passagePanel");
    if (!q.passageId || !midtermPassages[q.passageId]) {
      panel.hidden = true;
      layout.classList.remove("has-passage");
      lastRenderedPassageId = null;
      return;
    }

    const passage = midtermPassages[q.passageId];
    panel.hidden = false;
    layout.classList.add("has-passage");
    $("passageTitle").textContent = passage.title;

    const highlightTarget = q.highlightPara && (q.num <= 15 || reveal) ? q.highlightPara : "";

    const body = $("passageBody");
    body.innerHTML = passage.paragraphs.map((p) => {
      const isHi = highlightTarget && p.trim().startsWith(highlightTarget);
      return `<p class="passage-para${isHi ? " is-highlighted" : ""}">${formatPassageParagraphHtml(p, passage.highlights)}</p>`;
    }).join("") + renderPassageTransBlock(passage, highlightTarget);
    syncPassageTransVisibility();

    if (lastRenderedPassageId !== q.passageId) {
      body.scrollTop = 0;
      lastRenderedPassageId = q.passageId;
    }
    if (highlightTarget) {
      const activePara = body.querySelector(".passage-para.is-highlighted");
      if (activePara) {
        activePara.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  // ==================== 主题与视图切换 ====================
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    $("themeIconSun").style.display = state.theme === "dark" ? "none" : "block";
    $("themeIconMoon").style.display = state.theme === "dark" ? "block" : "none";
    saveState();
  }

  function showView(name) {
    clearTimeout(autoNextTimeout);
    if (name !== "quiz") stopTimer();

    $("viewHome").hidden = name !== "home";
    $("viewQuiz").hidden = name !== "quiz";
    $("viewResult").hidden = name !== "result";
    $("viewVocab").hidden = name !== "vocab";

    if (name === "home") {
      renderHome();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (name === "vocab") {
      renderVocab();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  // ==================== 首页渲染 ====================
  function renderHome() {
    // 顶部统计
    const mastered = allQuestions.filter((q) => state.stats[q.id]?.lastCorrect).length;
    const total = allQuestions.length;
    $("statMastered").textContent = `${mastered} / ${total}`;
    $("statMasteredBar").style.width = `${total ? Math.round((mastered / total) * 100) : 0}%`;

    const acc = state.totalAttempts > 0
      ? `${Math.round((state.totalCorrect / state.totalAttempts) * 100)}%`
      : "—";
    $("statAccuracy").textContent = acc;
    $("statAttempts").textContent = `累计作答 ${state.totalAttempts} 次`;
    $("statWrong").textContent = state.wrongIds.length;
    $("statStarred").textContent = state.starredIds.length;

    // 同步出题模式按钮
    document.querySelectorAll("[data-qmode]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.qmode === state.qmode);
    });

    // 渲染期中考试原题卡片
    const mtGrid = $("midtermGrid");
    if (mtGrid) {
      const mtMasteredAll = midtermQuestions.filter((q) => state.stats[q.id]?.lastCorrect).length;
      const mtPctAll = midtermQuestions.length ? Math.round((mtMasteredAll / midtermQuestions.length) * 100) : 0;

      const fullCard = `
        <button type="button" class="midterm-card is-full" data-mt-section="all">
          <div class="midterm-card-top">
            <span class="midterm-badge">整套刷题</span>
            <span class="midterm-card-count">${mtMasteredAll}/${midtermQuestions.length}</span>
          </div>
          <strong>期中考试全部原题</strong>
          <small>词汇 + 快速阅读 + 仔细阅读 3 篇</small>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${mtPctAll}%"></div></div>
        </button>
      `;

      const sectionCards = midtermSections.map((sec) => {
        const sQs = midtermQuestions.filter((q) => q.section === sec.id);
        const sDone = sQs.filter((q) => state.stats[q.id]?.lastCorrect).length;
        const pct = sQs.length ? Math.round((sDone / sQs.length) * 100) : 0;
        const tag = sec.passageId ? "含原文" : "单选";
        return `
          <button type="button" class="midterm-card" data-mt-section="${escapeHtml(sec.id)}">
            <div class="midterm-card-top">
              <span class="midterm-badge">${tag} · ${sQs.length} 题</span>
              <span class="midterm-card-count">${sDone}/${sQs.length}</span>
            </div>
            <strong>${escapeHtml(sec.title)}</strong>
            <small>${escapeHtml(sec.subtitle)}</small>
            <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
          </button>
        `;
      }).join("");

      mtGrid.innerHTML = fullCard + sectionCards;
    }

    // 渲染单元卡片
    const grid = $("unitsGrid");
    grid.innerHTML = units.map((unit) => {
      const unitQs = pptQuestions.filter((q) => q.unit === unit.id);
      const unitMastered = unitQs.filter((q) => state.stats[q.id]?.lastCorrect).length;
      const pct = Math.round((unitMastered / unitQs.length) * 100);

      const readingRows = unit.readings.map((r) => {
        const rQs = unitQs.filter((q) => q.reading === r.reading);
        const rDone = rQs.filter((q) => state.stats[q.id]?.lastCorrect).length;
        const errataTag = r.errata ? `<span class="errata-dot" title="${escapeHtml(r.errata)}">含勘误</span>` : "";
        return `
          <button type="button" class="reading-row" data-start-unit="${unit.id}" data-start-reading="${r.reading}">
            <div class="reading-row-info">
              <strong>Reading ${r.reading} ${errataTag}</strong>
              <small>${escapeHtml(r.slides)} · ${rQs.length} 题</small>
            </div>
            <div class="reading-row-right">
              <span>${rDone}/${rQs.length}</span>
              <span>→</span>
            </div>
          </button>
        `;
      }).join("");

      return `
        <div class="unit-card">
          <div class="unit-card-head">
            <div>
              <span class="unit-badge">${escapeHtml(unit.name)}</span>
              <h3>${escapeHtml(unit.topic)}</h3>
            </div>
            <div class="unit-progress-wrap">
              <strong>${pct}%</strong>
              <div>${unitMastered}/${unitQs.length} 已掌握</div>
            </div>
          </div>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${pct}%"></div></div>
          <div class="reading-list">${readingRows}</div>
          <div class="unit-card-foot">
            <button type="button" class="link-btn" data-vocab-unit="${unit.id}">查看本单元词表</button>
            <button type="button" class="btn btn-secondary btn-sm" data-start-unit="${unit.id}" data-start-reading="0">刷整个 ${escapeHtml(unit.name)}</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // ==================== 启动刷题 / 模拟考 ====================
  function startSession({ title, questions, mode = state.qmode, isExam = false, randomize = false, timerSeconds = 0, reviewOnly = false }) {
    if (!questions.length) {
      showToast("当前列表没有题目");
      return;
    }

    const list = randomize ? shuffle(questions) : questions.slice();
    const items = list.map((q) => {
      const { options, usedMode } = buildOptionsForQuestion(q, mode);
      return {
        id: q.id,
        options,
        usedMode,
        chosen: undefined,
        isCorrect: undefined
      };
    });

    passageTransOpen = false;
    session = {
      title,
      mode,
      isExam,
      reviewOnly,
      items,
      index: 0,
      streak: 0,
      maxStreak: 0,
      submitted: false,
      startedAt: Date.now(),
      remainingSeconds: timerSeconds
    };

    $("quizTitle").textContent = title;
    $("quizModeBadge").textContent = isExam ? `模拟考 · ${MODE_NAMES[mode]}` : MODE_NAMES[mode];
    $("btnSubmitExam").hidden = !isExam;
    $("streakPill").hidden = isExam;
    $("examTimer").hidden = !isExam || timerSeconds <= 0;

    if (isExam && timerSeconds > 0) {
      startTimer();
    } else {
      stopTimer();
    }

    showView("quiz");
    renderQuizQuestion();
  }

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    timerInterval = setInterval(() => {
      if (!session || session.submitted) {
        stopTimer();
        return;
      }
      session.remainingSeconds -= 1;
      updateTimerDisplay();
      if (session.remainingSeconds <= 0) {
        stopTimer();
        showToast("时间到，已自动交卷！");
        submitExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    if (!session) return;
    const el = $("examTimer");
    el.textContent = `⏱ ${formatTime(session.remainingSeconds)}`;
    el.classList.toggle("urgent", session.remainingSeconds <= 60);
  }

  // ==================== 渲染当前题目 ====================
  function renderQuizQuestion() {
    if (!session) return;
    const item = session.items[session.index];
    const q = qById.get(item.id);
    const total = session.items.length;
    const reveal = (!session.isExam || session.submitted || session.reviewOnly) && item.chosen !== undefined;

    $("progressText").textContent = `${session.index + 1} / ${total}`;
    const answeredCount = session.items.filter((i) => i.chosen !== undefined).length;
    $("progressFill").style.width = `${Math.round((answeredCount / total) * 100)}%`;

    if (!session.isExam) {
      $("streakPill").textContent = `🔥 连对 ${session.streak}`;
    }

    $("qUnitTag").textContent = q.source === "midterm"
      ? `${q.sectionLabel} · Q${q.num}`
      : `Unit ${q.unit} · Reading ${q.reading} · Q${q.num}`;
    $("qSlideTag").textContent = q.source === "midterm" ? "期中真题" : `PPT 第 ${q.slide} 页`;
    $("qTypeTag").hidden = item.usedMode !== "form";
    $("qTypeTag").textContent = "词形辨析";

    renderPassagePanel(q, reveal);

    const isStarred = state.starredIds.includes(q.id);
    $("btnStar").classList.toggle("starred", isStarred);
    $("btnStarText").textContent = isStarred ? "已收藏" : "收藏";

    $("qSentence").innerHTML = renderSentenceWithBlank(q, item.chosen, reveal);

    // 期中阅读题：答题前直接显示题干中文翻译（题干本身为中文的题不重复显示）
    const qTransEl = $("qTrans");
    const showQTrans = !reveal
      && q.source === "midterm"
      && !!q.passageId
      && !!q.translation
      && !/[\u3400-\u9fff]/.test(q.sentence);
    if (showQTrans) {
      qTransEl.hidden = false;
      qTransEl.innerHTML = `<span class="q-trans-label">题干翻译</span><span>${escapeHtml(q.translation)}</span>`;
    } else {
      qTransEl.hidden = true;
      qTransEl.textContent = "";
    }

    // 选项（长句子或 6 选项时自动切换单列，阅读更舒适）
    const optList = $("optionsList");
    const useSingleCol = item.options.length > 4 || item.options.some((o) => o.length > 26);
    optList.classList.toggle("options-single-col", useSingleCol);
    optList.innerHTML = item.options.map((opt, idx) => {
      const classes = ["option-btn"];
      if (reveal) {
        if (opt === q.answer) classes.push("correct");
        else if (opt === item.chosen) classes.push("wrong");
      } else if (opt === item.chosen) {
        classes.push("selected");
      }
      const disabled = reveal || session.submitted ? "disabled" : "";
      return `
        <button type="button" class="${classes.join(" ")}" data-opt-index="${idx}" ${disabled}>
          <span class="option-key">${LABELS[idx]}</span>
          <span class="option-word">${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    // 更新快捷键提示
    const maxKey = LABELS[item.options.length - 1] || "D";
    $("kbdHint").textContent = `快捷键：A-${maxKey} 选答案 · Enter 下一题`;

    // 解析
    const expBox = $("explanationBox");
    if (reveal) {
      expBox.hidden = false;
      const ok = item.chosen === q.answer;
      expBox.className = `explanation-box ${ok ? "is-correct" : "is-wrong"}`;
      $("expVerdict").textContent = ok ? "✓ 回答正确" : "✗ 回答错误";
      const altText = q.answerAlt ? `（原 PPT 亦可：${q.answerAlt}）` : "";
      const letterPrefix = q.answerLetter ? `${q.answerLetter} · ` : "";
      $("expAnswer").textContent = `正确答案：${letterPrefix}${q.answer}  [${q.pos} ${q.meaning}] ${altText}`;
      $("expTranslation").textContent = q.passageId ? `题干/主旨：${q.translation}` : `译文：${q.translation}`;

      if (q.note) {
        $("expNote").hidden = false;
        $("expNote").textContent = `解析：${q.note}`;
      } else {
        $("expNote").hidden = true;
      }

      const expOpts = $("expOptions");
      expOpts.hidden = false;
      expOpts.innerHTML = renderOptionGlossaryHtml(q, item);

      const expPassageTrans = $("expPassageTrans");
      const passageTransHtml = renderPassageTranslationHtml(q);
      expPassageTrans.hidden = !passageTransHtml;
      expPassageTrans.innerHTML = passageTransHtml;

      $("expWrongActions").hidden = !state.wrongIds.includes(q.id);
    } else {
      expBox.hidden = true;
    }

    // 底部导航
    $("btnPrev").disabled = session.index === 0;
    const isLast = session.index === total - 1;
    if (session.isExam && !session.submitted) {
      $("btnNext").textContent = isLast ? "检查并交卷" : "下一题 →";
    } else {
      $("btnNext").textContent = isLast ? "查看本轮结果" : "下一题 →";
    }

    renderSheet();
  }

  function renderSheet() {
    if (!session) return;
    const answered = session.items.filter((i) => i.chosen !== undefined).length;
    $("sheetSummary").textContent = `已答 ${answered} / ${session.items.length}`;

    $("sheetGrid").innerHTML = session.items.map((item, idx) => {
      const classes = ["sheet-num"];
      if (idx === session.index) classes.push("current");
      if (state.starredIds.includes(item.id)) classes.push("starred");
      if (item.chosen !== undefined) {
        if (!session.isExam || session.submitted || session.reviewOnly) {
          classes.push(item.chosen === qById.get(item.id).answer ? "correct" : "wrong");
        } else {
          classes.push("selected");
        }
      }
      return `<button type="button" class="${classes.join(" ")}" data-jump="${idx}">${idx + 1}</button>`;
    }).join("");
  }

  // ==================== 作答与判分 ====================
  function recordAnswer(qId, ok) {
    state.totalAttempts += 1;
    if (ok) state.totalCorrect += 1;

    const prev = state.stats[qId] || { attempts: 0, correct: 0, lastCorrect: false, rightStreak: 0 };
    prev.attempts += 1;
    if (ok) {
      prev.correct += 1;
      prev.lastCorrect = true;
      prev.rightStreak = (prev.rightStreak || 0) + 1;
      if (state.settings.autoClearWrong && prev.rightStreak >= 2) {
        state.wrongIds = state.wrongIds.filter((id) => id !== qId);
      }
    } else {
      prev.lastCorrect = false;
      prev.rightStreak = 0;
      if (!state.wrongIds.includes(qId)) {
        state.wrongIds.push(qId);
      }
    }
    state.stats[qId] = prev;
    saveState();
  }

  function selectOption(optIndex) {
    if (!session || session.submitted || session.reviewOnly) return;
    const item = session.items[session.index];
    const opt = item.options[optIndex];
    if (opt === undefined) return;

    // 模拟考允许反复改答案
    if (session.isExam) {
      item.chosen = opt;
      renderQuizQuestion();
      return;
    }

    // 普通刷题：选后锁定并判分
    if (item.chosen !== undefined) return;
    const q = qById.get(item.id);
    const ok = opt === q.answer;
    item.chosen = opt;
    item.isCorrect = ok;

    if (ok) {
      session.streak += 1;
      session.maxStreak = Math.max(session.maxStreak, session.streak);
    } else {
      session.streak = 0;
    }

    recordAnswer(q.id, ok);
    renderQuizQuestion();

    if (ok && state.settings.autoNext && session.index < session.items.length - 1) {
      clearTimeout(autoNextTimeout);
      autoNextTimeout = setTimeout(() => {
        if (session && !session.submitted) {
          session.index += 1;
          renderQuizQuestion();
        }
      }, 900);
    }
  }

  function submitExam() {
    if (!session) return;
    stopTimer();
    const unanswered = session.items.filter((i) => i.chosen === undefined).length;
    if (unanswered > 0 && session.remainingSeconds > 0) {
      const ok = window.confirm(`还有 ${unanswered} 题未作答，确定现在交卷吗？`);
      if (!ok) {
        startTimer();
        return;
      }
    }

    session.submitted = true;
    session.items.forEach((item) => {
      const q = qById.get(item.id);
      const ok = item.chosen === q.answer;
      item.isCorrect = ok;
      if (item.chosen !== undefined) {
        recordAnswer(q.id, ok);
      } else {
        // 未作答也计入错题
        if (!state.wrongIds.includes(q.id)) state.wrongIds.push(q.id);
        state.stats[q.id] = {
          ...(state.stats[q.id] || { attempts: 0, correct: 0 }),
          lastCorrect: false,
          rightStreak: 0
        };
      }
    });
    saveState();
    showResults();
  }

  function showResults() {
    if (!session) return;
    const total = session.items.length;
    const correct = session.items.filter((i) => i.chosen === qById.get(i.id).answer).length;
    const wrongItems = session.items.filter((i) => i.chosen !== qById.get(i.id).answer);
    const pct = Math.round((correct / total) * 100);
    const elapsedSec = Math.round((Date.now() - session.startedAt) / 1000);

    $("resPercent").textContent = `${pct}%`;
    $("resFraction").textContent = `${correct} / ${total}`;

    let title = "继续加油，把错题过一遍就稳了！";
    if (pct === 100) title = "满分通关！考场稳赢！";
    else if (pct >= 85) title = "非常棒！掌握得很扎实！";
    else if (pct >= 70) title = "不错！再消灭几道易错题！";
    $("resTitle").textContent = title;
    $("resSub").textContent = `本次共答对 ${correct} 题，答错/未答 ${wrongItems.length} 题（已自动收入错题本）。`;

    $("resMeta").innerHTML = `
      <span class="result-pill">模式：${escapeHtml(MODE_NAMES[session.mode])}</span>
      <span class="result-pill">用时：${formatTime(elapsedSec)}</span>
      <span class="result-pill">最高连对：${session.maxStreak}</span>
    `;

    $("btnRetryWrong").hidden = wrongItems.length === 0;

    // 错题/全部复盘列表
    const sorted = [...wrongItems, ...session.items.filter((i) => i.chosen === qById.get(i.id).answer)];
    $("reviewList").innerHTML = sorted.map((item) => {
      const q = qById.get(item.id);
      const ok = item.chosen === q.answer;
      const myAnsHtml = ok
        ? `<span class="ans-ok">${escapeHtml(q.answer)}</span>`
        : `<span class="ans-bad">${escapeHtml(item.chosen || "未作答")}</span> → <span class="ans-ok">${escapeHtml(q.answer)}</span>`;
      const qMeta = q.source === "midterm"
        ? `${q.sectionLabel} · Q${q.num}（期中真题）`
        : `Unit ${q.unit} · Reading ${q.reading} · Q${q.num}（PPT 第 ${q.slide} 页）`;
      const qLine = q.sentence.includes("____")
        ? escapeHtml(formatSentenceText(q.sentence)).replace("____", `<strong>[${myAnsHtml}]</strong>`)
        : `${escapeHtml(formatSentenceText(q.sentence))} <strong>[${myAnsHtml}]</strong>`;
      const optReviewRows = item.options.map((opt, idx) => {
        const zh = getOptionTranslation(q, opt);
        if (!zh) return "";
        const isCorrect = opt === q.answer;
        const isWrong = !isCorrect && opt === item.chosen;
        const cls = isCorrect ? "is-correct" : isWrong ? "is-wrong" : "";
        return `<div class="exp-opt-row ${cls}"><span class="exp-opt-key">${LABELS[idx]}</span><div class="exp-opt-body"><span class="exp-opt-word">${escapeHtml(opt)}</span><span class="exp-opt-zh">${escapeHtml(zh)}</span></div></div>`;
      }).filter(Boolean).join("");
      const transReviewHtml = renderPassageTranslationHtml(q);
      return `
        <div class="review-item ${ok ? "correct" : "wrong"}">
          <div class="review-item-head">
            <span>${escapeHtml(qMeta)}</span>
            <span>${ok ? "✓ 正确" : "✗ 错误"}</span>
          </div>
          <p>${qLine}</p>
          <p style="color:var(--text-muted);font-size:13px">${escapeHtml(q.pos)} ${escapeHtml(q.meaning)} · ${escapeHtml(q.translation)}</p>
          ${q.note ? `<p style="color:var(--accent);font-size:12.5px">${escapeHtml(q.note)}</p>` : ""}
          ${optReviewRows ? `<div class="exp-options">${optReviewRows}</div>` : ""}
          ${transReviewHtml ? `<div class="exp-passage-trans">${transReviewHtml}</div>` : ""}
        </div>
      `;
    }).join("");

    showView("result");
  }

  // ==================== 朗读 ====================
  function speakCurrentSentence() {
    if (!session) return;
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持语音朗读");
      return;
    }
    const item = session.items[session.index];
    const q = qById.get(item.id);
    const fillWord = item.chosen !== undefined && (!session.isExam || session.submitted) ? q.answer : "blank";
    const text = formatSentenceText(q.sentence).replace("____", fillWord);
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  // ==================== 词表速背 ====================
  function renderVocab() {
    const query = ($("vocabSearch").value || "").trim().toLowerCase();
    const masked = $("chkMaskAnswer").checked;

    $("vocabUnitTabs").innerHTML = [
      `<button type="button" class="tab-btn ${vocabActiveUnit === 0 ? "active" : ""}" data-vtab="0">全部单元</button>`,
      ...units.map((u) => `<button type="button" class="tab-btn ${vocabActiveUnit === u.id ? "active" : ""}" data-vtab="${u.id}">${escapeHtml(u.name)}</button>`)
    ].join("");

    const container = $("vocabContent");
    container.classList.toggle("vocab-masked", masked);

    const targetUnits = vocabActiveUnit === 0 ? units : units.filter((u) => u.id === vocabActiveUnit);
    const htmlParts = [];

    targetUnits.forEach((unit) => {
      unit.readings.forEach((r) => {
        const rQs = pptQuestions.filter((q) => q.unit === unit.id && q.reading === r.reading);
        const filteredBank = r.wordBank.filter((w) =>
          !query || w.word.toLowerCase().includes(query) || w.meaning.toLowerCase().includes(query)
        );
        const filteredQs = rQs.filter((q) =>
          !query ||
          q.sentence.toLowerCase().includes(query) ||
          q.answer.toLowerCase().includes(query) ||
          q.translation.toLowerCase().includes(query) ||
          q.meaning.toLowerCase().includes(query)
        );

        if (query && !filteredBank.length && !filteredQs.length) return;

        const bankHtml = (filteredBank.length ? filteredBank : r.wordBank).map((w) => `
          <div class="wb-chip">
            <strong>${escapeHtml(w.word)}</strong>
            <span>${escapeHtml(w.pos)} ${escapeHtml(w.meaning)}</span>
          </div>
        `).join("");

        const qsHtml = filteredQs.map((q) => {
          const sent = escapeHtml(q.sentence).replace(
            "____",
            `<span class="vs-ans" title="点击显示/隐藏答案">${escapeHtml(q.answerAlt || q.answer)}</span>`
          );
          return `
            <div class="vs-row">
              <div class="vs-en"><strong>${q.num}.</strong> ${sent}</div>
              <div class="vs-zh">${escapeHtml(q.translation)}${q.note ? ` — <em>${escapeHtml(q.note)}</em>` : ""}</div>
            </div>
          `;
        }).join("");

        htmlParts.push(`
          <section class="vocab-section">
            <div class="vocab-section-head">
              <h3>${escapeHtml(r.title)} · <small style="color:var(--text-muted);font-weight:500">${escapeHtml(r.slides)}</small></h3>
              <button type="button" class="btn btn-secondary btn-sm" data-start-unit="${unit.id}" data-start-reading="${r.reading}">刷这篇 (${rQs.length} 题)</button>
            </div>
            ${r.errata ? `<div class="vocab-errata">⚠️ ${escapeHtml(r.errata)}</div>` : ""}
            <div class="word-bank-grid">${bankHtml}</div>
            ${qsHtml ? `<div class="vocab-sentences">${qsHtml}</div>` : ""}
          </section>
        `);
      });
    });

    container.innerHTML = htmlParts.length
      ? htmlParts.join("")
      : `<div class="vocab-section" style="text-align:center;color:var(--text-muted)">没有匹配“${escapeHtml(query)}”的词汇或原句</div>`;
  }

  // ==================== 导出 / 导入 / 重置 ====================
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `english-quiz-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("学习记录已导出");
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (typeof parsed !== "object" || !parsed) throw new Error("invalid");
        const def = createDefaultState();
        state = {
          ...def,
          ...parsed,
          settings: { ...def.settings, ...(parsed.settings || {}) }
        };
        saveState();
        applyTheme(state.theme);
        syncSettingsUI();
        renderHome();
        showToast("学习记录导入成功！");
      } catch {
        showToast("导入失败：文件格式不正确");
      }
    };
    reader.readAsText(file);
  }

  function syncSettingsUI() {
    $("chkHideGloss").checked = !!state.settings.hideGloss;
    $("chkAutoNext").checked = !!state.settings.autoNext;
    $("chkAutoClearWrong").checked = !!state.settings.autoClearWrong;
    $("chkShuffleOptions").checked = !!state.settings.shuffleOptions;
  }

  // ==================== 事件绑定 ====================
  function bindEvents() {
    // 顶部
    $("btnHome").addEventListener("click", () => showView("home"));
    $("btnTheme").addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    $("btnSettings").addEventListener("click", () => {
      syncSettingsUI();
      $("settingsModal").hidden = false;
    });

    // 首页按钮
    $("btnStartAll").addEventListener("click", () => {
      startSession({ title: "PPT 全部 77 题 · 顺序刷", questions: pptQuestions, randomize: false });
    });
    $("btnStartMidterm").addEventListener("click", () => {
      startSession({ title: "期中考试全部 35 题", questions: midtermQuestions, mode: "original", randomize: false });
    });
    $("btnStartRandom").addEventListener("click", () => {
      startSession({ title: "PPT 77 题 · 随机打乱", questions: pptQuestions, randomize: true });
    });
    $("btnGoWrong").addEventListener("click", () => {
      const wrongQs = state.wrongIds.map((id) => qById.get(id)).filter(Boolean);
      if (!wrongQs.length) {
        showToast("错题本还是空的，真棒！");
        return;
      }
      startSession({ title: `错题本专项 (${wrongQs.length} 题)`, questions: wrongQs, randomize: true });
    });
    $("btnGoStarred").addEventListener("click", () => {
      const starQs = state.starredIds.map((id) => qById.get(id)).filter(Boolean);
      if (!starQs.length) {
        showToast("还没有收藏题目，做题时点右上角「收藏」即可");
        return;
      }
      startSession({ title: `收藏夹复盘 (${starQs.length} 题)`, questions: starQs, randomize: false });
    });
    $("btnOpenVocab").addEventListener("click", () => {
      vocabActiveUnit = 0;
      showView("vocab");
    });

    // 出题模式切换
    document.querySelectorAll("[data-qmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qmode = btn.dataset.qmode;
        saveState();
        renderHome();
        showToast(`已切换为：${MODE_NAMES[state.qmode]}`);
      });
    });

    // 期中考试卡片事件委托
    $("midtermGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-mt-section]");
      if (!card) return;
      const secId = card.dataset.mtSection;
      if (secId === "all") {
        startSession({ title: "期中考试全部 35 题", questions: midtermQuestions, mode: "original", randomize: false });
        return;
      }
      const sec = midtermSections.find((s) => s.id === secId);
      const qs = midtermQuestions.filter((q) => q.section === secId);
      startSession({
        title: `期中 · ${sec ? sec.title : secId}`,
        questions: qs,
        mode: "original",
        randomize: false
      });
    });

    // 单元卡片事件委托
    $("unitsGrid").addEventListener("click", (e) => {
      const startBtn = e.target.closest("[data-start-unit]");
      if (startBtn) {
        const u = Number(startBtn.dataset.startUnit);
        const r = Number(startBtn.dataset.startReading);
        const qs = pptQuestions.filter((q) => q.unit === u && (r === 0 || q.reading === r));
        const title = r === 0 ? `Unit ${u} 全部 (${qs.length} 题)` : `Unit ${u} · Reading ${r}`;
        startSession({ title, questions: qs, randomize: false });
        return;
      }
      const vocabBtn = e.target.closest("[data-vocab-unit]");
      if (vocabBtn) {
        vocabActiveUnit = Number(vocabBtn.dataset.vocabUnit);
        showView("vocab");
      }
    });

    // 刷题视图
    $("btnBackHome").addEventListener("click", () => {
      if (session && session.isExam && !session.submitted) {
        if (!window.confirm("模拟考尚未交卷，返回将放弃本次进度，确定返回吗？")) return;
      }
      showView("home");
    });

    $("btnToggleSheet").addEventListener("click", () => {
      $("quizLayout").classList.toggle("sheet-collapsed");
    });

    $("btnTogglePassage").addEventListener("click", () => {
      const panel = $("passagePanel");
      const collapsed = panel.classList.toggle("is-collapsed");
      $("btnTogglePassage").textContent = collapsed ? "展开原文" : "收起";
    });

    $("btnTogglePassageTrans").addEventListener("click", () => {
      if (!$("passageTrans")) return;
      passageTransOpen = !passageTransOpen;
      const panel = $("passagePanel");
      if (passageTransOpen && panel.classList.contains("is-collapsed")) {
        panel.classList.remove("is-collapsed");
        $("btnTogglePassage").textContent = "收起";
      }
      syncPassageTransVisibility();
      if (passageTransOpen) {
        const section = $("passageTrans");
        if (section) section.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    $("btnSubmitExam").addEventListener("click", submitExam);

    $("optionsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt-index]");
      if (!btn) return;
      selectOption(Number(btn.dataset.optIndex));
    });

    $("sheetGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump]");
      if (!btn || !session) return;
      clearTimeout(autoNextTimeout);
      session.index = Number(btn.dataset.jump);
      renderQuizQuestion();
    });

    $("btnPrev").addEventListener("click", () => {
      if (!session || session.index === 0) return;
      clearTimeout(autoNextTimeout);
      session.index -= 1;
      renderQuizQuestion();
    });

    $("btnNext").addEventListener("click", () => {
      if (!session) return;
      clearTimeout(autoNextTimeout);
      if (session.index < session.items.length - 1) {
        session.index += 1;
        renderQuizQuestion();
      } else if (session.isExam && !session.submitted) {
        submitExam();
      } else {
        showResults();
      }
    });

    $("btnStar").addEventListener("click", () => {
      if (!session) return;
      const qId = session.items[session.index].id;
      if (state.starredIds.includes(qId)) {
        state.starredIds = state.starredIds.filter((id) => id !== qId);
        showToast("已取消收藏");
      } else {
        state.starredIds.push(qId);
        showToast("已加入收藏夹");
      }
      saveState();
      renderQuizQuestion();
    });

    $("btnSpeak").addEventListener("click", speakCurrentSentence);

    $("btnRemoveWrong").addEventListener("click", () => {
      if (!session) return;
      const qId = session.items[session.index].id;
      state.wrongIds = state.wrongIds.filter((id) => id !== qId);
      saveState();
      $("expWrongActions").hidden = true;
      showToast("已从错题本移出");
    });

    // 成绩单按钮
    $("btnRetryWrong").addEventListener("click", () => {
      if (!session) return;
      const wrongQs = session.items
        .filter((i) => i.chosen !== qById.get(i.id).answer)
        .map((i) => qById.get(i.id));
      startSession({ title: `再战错题 (${wrongQs.length} 题)`, questions: wrongQs, mode: session.mode, randomize: true });
    });
    $("btnReviewSession").addEventListener("click", () => {
      if (!session) return;
      session.reviewOnly = true;
      session.index = 0;
      $("btnSubmitExam").hidden = true;
      showView("quiz");
      renderQuizQuestion();
    });
    $("btnRetryAll").addEventListener("click", () => {
      if (!session) return;
      const qs = session.items.map((i) => qById.get(i.id));
      startSession({ title: session.title, questions: qs, mode: session.mode, randomize: true });
    });
    $("btnResultHome").addEventListener("click", () => showView("home"));

    // 词表速背
    $("btnVocabBack").addEventListener("click", () => showView("home"));
    $("vocabSearch").addEventListener("input", renderVocab);
    $("chkMaskAnswer").addEventListener("change", renderVocab);
    $("vocabUnitTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vtab]");
      if (!btn) return;
      vocabActiveUnit = Number(btn.dataset.vtab);
      renderVocab();
    });
    $("vocabContent").addEventListener("click", (e) => {
      const startBtn = e.target.closest("[data-start-unit]");
      if (startBtn) {
        const u = Number(startBtn.dataset.startUnit);
        const r = Number(startBtn.dataset.startReading);
        const qs = pptQuestions.filter((q) => q.unit === u && q.reading === r);
        startSession({ title: `Unit ${u} · Reading ${r}`, questions: qs });
        return;
      }
      const ans = e.target.closest(".vs-ans");
      if (ans) ans.classList.toggle("revealed");
    });

    // 模拟考弹窗
    $("btnOpenExam").addEventListener("click", () => ($("examModal").hidden = false));
    $("btnCloseExamModal").addEventListener("click", () => ($("examModal").hidden = true));
    $("btnCancelExam").addEventListener("click", () => ($("examModal").hidden = true));
    $("examModal").addEventListener("click", (e) => {
      if (e.target === $("examModal")) $("examModal").hidden = true;
    });
    $("examCountGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exam]");
      if (!btn) return;
      examDraft.preset = btn.dataset.exam;
      $("examCountGroup").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      $("examModeField").hidden = examDraft.preset === "midterm-all";
    });
    $("examModeGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-emode]");
      if (!btn) return;
      examDraft.mode = btn.dataset.emode;
      $("examModeGroup").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
    $("btnStartExamNow").addEventListener("click", () => {
      $("examModal").hidden = true;
      const enableTimer = $("chkExamTimer").checked;
      if (examDraft.preset === "midterm-all") {
        startSession({
          title: "模拟考试 · 期中整套 (35 题)",
          questions: midtermQuestions,
          mode: "original",
          isExam: true,
          randomize: false,
          timerSeconds: enableTimer ? 45 * 60 : 0
        });
        return;
      }
      const countMap = { "ppt-20": 20, "ppt-40": 40, "ppt-77": pptQuestions.length };
      const count = countMap[examDraft.preset] || 40;
      const pool = shuffle(pptQuestions).slice(0, count);
      const timerSec = enableTimer ? Math.round(pool.length * 30) : 0; // 每题 30 秒
      startSession({
        title: `模拟考试 · PPT (${pool.length} 题)`,
        questions: pool,
        mode: examDraft.mode,
        isExam: true,
        randomize: false,
        timerSeconds: timerSec
      });
    });

    // 设置弹窗
    const closeSettings = () => {
      state.settings.hideGloss = $("chkHideGloss").checked;
      state.settings.autoNext = $("chkAutoNext").checked;
      state.settings.autoClearWrong = $("chkAutoClearWrong").checked;
      state.settings.shuffleOptions = $("chkShuffleOptions").checked;
      saveState();
      $("settingsModal").hidden = true;
      if (!$("viewQuiz").hidden && session) renderQuizQuestion();
    };
    $("btnCloseSettingsModal").addEventListener("click", closeSettings);
    $("btnSaveSettings").addEventListener("click", closeSettings);
    $("settingsModal").addEventListener("click", (e) => {
      if (e.target === $("settingsModal")) closeSettings();
    });

    $("btnExportData").addEventListener("click", exportData);
    $("btnImportData").addEventListener("click", () => $("importFileInput").click());
    $("importFileInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) importData(file);
      e.target.value = "";
    });
    $("btnResetData").addEventListener("click", () => {
      if (!window.confirm("确定要清空所有刷题记录、错题本和收藏夹吗？此操作不可撤销。")) return;
      const keepTheme = state.theme;
      state = createDefaultState();
      state.theme = keepTheme;
      saveState();
      renderHome();
      showToast("进度已重置");
      $("settingsModal").hidden = true;
    });

    // 键盘快捷键
    document.addEventListener("keydown", (e) => {
      if ($("viewQuiz").hidden || !session) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (!$("examModal").hidden || !$("settingsModal").hidden) return;

      const key = e.key.toLowerCase();
      if (["1", "2", "3", "4", "5", "6"].includes(key)) {
        selectOption(Number(key) - 1);
      } else if (["a", "b", "c", "d", "e", "f"].includes(key)) {
        selectOption(["a", "b", "c", "d", "e", "f"].indexOf(key));
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        $("btnNext").click();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        $("btnPrev").click();
      } else if (key === "s") {
        $("btnStar").click();
      } else if (key === "r") {
        speakCurrentSentence();
      }
    });
  }

  // 初始化
  applyTheme(state.theme);
  bindEvents();
  renderHome();
})();
