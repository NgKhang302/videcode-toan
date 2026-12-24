(function () {
  const DE1_LIST = window.QUESTIONS || [];
  const DE2_LIST = window.DE2_QUESTIONS || [];
  const DE3_LIST = window.DE3_QUESTIONS || [];
  const DE4_LIST = window.DE4_QUESTIONS || [];
  const DE5_LIST = window.DE5_QUESTIONS || [];
  const DE6_LIST = window.DE6_QUESTIONS || [];
  const DE7_LIST = window.DE7_QUESTIONS || [];
  const DE8_LIST = window.DE8_QUESTIONS || [];
  const EXAMS = {
    de1: {
      id: "de1",
      title: "Đề 1 · MAD101 (100 câu)",
      subtitle: "Đề 1 · Tổng hợp 100 Câu Thực Chiến (Câu 1 – 100)",
      bannerTitle: "KẾT QUẢ BÀI LÀM — ĐỀ 1 (100 CÂU)",
      footer: "Đề 1 · MAD101 — Hoàn tất 100 câu hỏi. Hãy kiểm tra kỹ trước khi nộp bài.",
      questions: DE1_LIST,
      ansKey: "mad101_de1_100cau_answers_v1",
      cheatKey: "mad101_de1_100cau_custom_cheats_v1",
      flagKey: "mad101_de1_flags_v1",
      noteKey: "mad101_de1_exam_note_v1"
    },
    de2: {
      id: "de2",
      title: `Đề 2 · MAD101 (${DE2_LIST.length} câu: 101–${100 + DE2_LIST.length})`,
      subtitle: `Đề 2 · Tổng hợp ${DE2_LIST.length} Câu Thực Chiến (Câu 101 – ${100 + DE2_LIST.length})`,
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 2 (${DE2_LIST.length} CÂU)`,
      footer: `Đề 2 · MAD101 — Hoàn tất ${DE2_LIST.length} câu hỏi (101–${100 + DE2_LIST.length}).`,
      questions: DE2_LIST,
      ansKey: "mad101_de2_answers_v1",
      cheatKey: "mad101_de2_custom_cheats_v1",
      flagKey: "mad101_de2_flags_v1",
      noteKey: "mad101_de2_exam_note_v1"
    },
    de3: {
      id: "de3",
      title: DE3_LIST.length ? `Đề 3 · MAD101 (${DE3_LIST.length} câu: 201–${200 + DE3_LIST.length})` : "Đề 3 · MAD101 (chờ nạp câu 201–300)",
      subtitle: DE3_LIST.length ? `Đề 3 · Câu 201 – ${200 + DE3_LIST.length} (đang nạp tiếp tới 300)` : "Đề 3 · Chưa có câu hỏi (sẵn sàng nạp từ Câu 201)",
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 3 (${DE3_LIST.length} CÂU)`,
      footer: DE3_LIST.length ? `Đề 3 · MAD101 — Hiện có ${DE3_LIST.length} câu (201–${200 + DE3_LIST.length}).` : "Đề 3 · MAD101 — Chưa nạp câu hỏi.",
      questions: DE3_LIST,
      ansKey: "mad101_de3_answers_v1",
      cheatKey: "mad101_de3_custom_cheats_v1",
      flagKey: "mad101_de3_flags_v1",
      noteKey: "mad101_de3_exam_note_v1"
    },
    de4: {
      id: "de4",
      title: DE4_LIST.length ? `Đề 4 · MAD101 (${DE4_LIST.length} câu: 301–${300 + DE4_LIST.length})` : "Đề 4 · MAD101 (chờ nạp câu 301–400)",
      subtitle: DE4_LIST.length ? `Đề 4 · Câu 301 – ${300 + DE4_LIST.length} (đang nạp tiếp tới 400)` : "Đề 4 · Chưa có câu hỏi (sẵn sàng nạp từ Câu 301)",
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 4 (${DE4_LIST.length} CÂU)`,
      footer: DE4_LIST.length ? `Đề 4 · MAD101 — Hiện có ${DE4_LIST.length} câu (301–${300 + DE4_LIST.length}).` : "Đề 4 · MAD101 — Chưa nạp câu hỏi.",
      questions: DE4_LIST,
      ansKey: "mad101_de4_answers_v1",
      cheatKey: "mad101_de4_custom_cheats_v1",
      flagKey: "mad101_de4_flags_v1",
      noteKey: "mad101_de4_exam_note_v1"
    },
    de5: {
      id: "de5",
      title: DE5_LIST.length ? `Đề 5 · MAD101 (${DE5_LIST.length} câu: 401–${400 + DE5_LIST.length})` : "Đề 5 · MAD101 (chờ nạp câu 401–500)",
      subtitle: DE5_LIST.length ? `Đề 5 · Câu 401 – ${400 + DE5_LIST.length} (đang nạp tiếp tới 500)` : "Đề 5 · Chưa có câu hỏi (sẵn sàng nạp từ Câu 401)",
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 5 (${DE5_LIST.length} CÂU)`,
      footer: DE5_LIST.length ? `Đề 5 · MAD101 — Hiện có ${DE5_LIST.length} câu (401–${400 + DE5_LIST.length}).` : "Đề 5 · MAD101 — Chưa nạp câu hỏi.",
      questions: DE5_LIST,
      ansKey: "mad101_de5_answers_v1",
      cheatKey: "mad101_de5_custom_cheats_v1",
      flagKey: "mad101_de5_flags_v1",
      noteKey: "mad101_de5_exam_note_v1"
    },
    de6: {
      id: "de6",
      title: DE6_LIST.length ? `Đề 6 · MAD101 (${DE6_LIST.length} câu: 501–${500 + DE6_LIST.length})` : "Đề 6 · MAD101 (chờ nạp câu 501–600)",
      subtitle: DE6_LIST.length ? `Đề 6 · Câu 501 – ${500 + DE6_LIST.length} (đang nạp tiếp tới 600)` : "Đề 6 · Chưa có câu hỏi (sẵn sàng nạp từ Câu 501)",
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 6 (${DE6_LIST.length} CÂU)`,
      footer: DE6_LIST.length ? `Đề 6 · MAD101 — Hiện có ${DE6_LIST.length} câu (501–${500 + DE6_LIST.length}).` : "Đề 6 · MAD101 — Chưa nạp câu hỏi.",
      questions: DE6_LIST,
      ansKey: "mad101_de6_answers_v1",
      cheatKey: "mad101_de6_custom_cheats_v1",
      flagKey: "mad101_de6_flags_v1",
      noteKey: "mad101_de6_exam_note_v1"
    },
    de7: {
      id: "de7",
      title: DE7_LIST.length ? `Đề 7 · MAD101 (${DE7_LIST.length} câu: 601–${600 + DE7_LIST.length})` : "Đề 7 · MAD101 (chờ nạp câu 601–700)",
      subtitle: DE7_LIST.length ? `Đề 7 · Câu 601 – ${600 + DE7_LIST.length} (đang nạp tiếp tới 700)` : "Đề 7 · Chưa có câu hỏi (sẵn sàng nạp từ Câu 601)",
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 7 (${DE7_LIST.length} CÂU)`,
      footer: DE7_LIST.length ? `Đề 7 · MAD101 — Hiện có ${DE7_LIST.length} câu (601–${600 + DE7_LIST.length}).` : "Đề 7 · MAD101 — Chưa nạp câu hỏi.",
      questions: DE7_LIST,
      ansKey: "mad101_de7_answers_v1",
      cheatKey: "mad101_de7_custom_cheats_v1",
      flagKey: "mad101_de7_flags_v1",
      noteKey: "mad101_de7_exam_note_v1"
    },
    de8: {
      id: "de8",
      title: DE8_LIST.length ? `Đề 8 · MAD101 (${DE8_LIST.length} câu: 701–${700 + DE8_LIST.length})` : "Đề 8 · MAD101 (chờ nạp câu 701–800)",
      subtitle: DE8_LIST.length ? `Đề 8 · Câu 701 – ${700 + DE8_LIST.length} (đang nạp tiếp tới 800)` : "Đề 8 · Chưa có câu hỏi (sẵn sàng nạp từ Câu 701)",
      bannerTitle: `KẾT QUẢ BÀI LÀM — ĐỀ 8 (${DE8_LIST.length} CÂU)`,
      footer: DE8_LIST.length ? `Đề 8 · MAD101 — Hiện có ${DE8_LIST.length} câu (701–${700 + DE8_LIST.length}).` : "Đề 8 · MAD101 — Chưa nạp câu hỏi.",
      questions: DE8_LIST,
      ansKey: "mad101_de8_answers_v1",
      cheatKey: "mad101_de8_custom_cheats_v1",
      flagKey: "mad101_de8_flags_v1",
      noteKey: "mad101_de8_exam_note_v1"
    }
  };

  // Compute cross-exam samePatternIds & question -> exam lookup
  const QUESTION_EXAM_MAP = {};
  const ALL_BY_CODE = {};
  Object.entries(EXAMS).forEach(([exId, ex]) => {
    ex.questions.forEach((q) => {
      if (!QUESTION_EXAM_MAP[q.id]) QUESTION_EXAM_MAP[q.id] = exId;
      if (q.code) {
        if (!ALL_BY_CODE[q.code]) ALL_BY_CODE[q.code] = [];
        ALL_BY_CODE[q.code].push(q.id);
      }
    });
  });
  Object.values(EXAMS).forEach((ex) => {
    ex.questions.forEach((q) => {
      q.samePatternIds = (ALL_BY_CODE[q.code] || []).filter((pid) => pid !== q.id);
    });
  });

  const ACTIVE_EXAM_KEY = "mad101_active_exam_v1";
  const THEME_KEY = "discrete_math_theme_v1";
  const VIEW_MODE_KEY = "discrete_math_view_mode_v1";

  let activeExamId = localStorage.getItem(ACTIVE_EXAM_KEY) || "de1";
  if (!EXAMS[activeExamId] || !EXAMS[activeExamId].questions.length) activeExamId = "de1";

  let QUESTIONS = EXAMS[activeExamId].questions;
  let userAnswers = {};
  let customCheats = {};
  let userFlags = {};
  let examNoteText = "";
  let activeSideTab = "map";
  let revealedTrans = {};
  let revealedAns = {};
  let allTransOpen = false;
  let allAnsOpen = false;
  let isGraded = false;
  let isExamMode = false;
  let currentFilter = "all";
  let viewMode = localStorage.getItem(VIEW_MODE_KEY) || "single";
  let currentCardId = QUESTIONS.length ? `q-card-${QUESTIONS[0].id}` : null;

  let examSeconds = 0;
  let examTimerInterval = null;

  function loadState() {
    const ex = EXAMS[activeExamId];
    userAnswers = {};
    customCheats = {};
    userFlags = {};
    examNoteText = "";
    try {
      const raw = localStorage.getItem(ex.ansKey);
      if (raw) userAnswers = JSON.parse(raw) || {};
    } catch (_) {}
    try {
      const rawCheats = localStorage.getItem(ex.cheatKey);
      if (rawCheats) customCheats = JSON.parse(rawCheats) || {};
    } catch (_) {}
    try {
      const rawFlags = localStorage.getItem(ex.flagKey);
      if (rawFlags) userFlags = JSON.parse(rawFlags) || {};
    } catch (_) {}
    try {
      const rawNote = localStorage.getItem(ex.noteKey);
      if (rawNote !== null) examNoteText = rawNote;
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(EXAMS[activeExamId].ansKey, JSON.stringify(userAnswers));
    } catch (_) {}
  }

  function saveCustomCheats() {
    try {
      localStorage.setItem(EXAMS[activeExamId].cheatKey, JSON.stringify(customCheats));
    } catch (_) {}
  }

  function saveFlags() {
    try {
      localStorage.setItem(EXAMS[activeExamId].flagKey, JSON.stringify(userFlags));
    } catch (_) {}
  }

  function saveExamNote() {
    try {
      localStorage.setItem(EXAMS[activeExamId].noteKey, examNoteText);
    } catch (_) {}
  }

  function htmlToPlainText(htmlStr) {
    const tmp = document.createElement("div");
    tmp.innerHTML = String(htmlStr || "").replace(/<br\s*\/?>/gi, "\n");
    return (tmp.textContent || tmp.innerText || "").trim();
  }

  function splitCheatTextAndImages(rawText) {
    const imgRe = /!\[[^\]]*\]\((data:image\/[a-zA-Z0-9+.-]+;base64,[A-Za-z0-9+/=]+)\)/g;
    const images = [];
    const text = String(rawText || "")
      .replace(imgRe, (_, dataUrl) => {
        images.push(dataUrl);
        return "";
      })
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    return { text, images };
  }

  function compressImageToDataUrl(file, maxWidth = 900) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Read image failed"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const out = canvas.toDataURL("image/webp", 0.85);
          resolve(out.startsWith("data:image/webp") ? out : canvas.toDataURL("image/png"));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function formatCustomCheatHtml(rawText) {
    const esc = String(rawText || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return esc
      .replace(
        /!\[[^\]]*\]\((data:image\/[a-zA-Z0-9+.-]+;base64,[A-Za-z0-9+/=]+)\)/g,
        '<div class="cheat-img-wrap"><img src="$1" class="cheat-pasted-img" alt="Ảnh Cheat Lỏ"></div>'
      )
      .replace(/`([^`]+)`/g, '<kbd class="casio-key">$1</kbd>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function applyTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.textContent = dark ? "☀️ Sáng" : "🌙 Tối";
      btn.title = dark ? "Chuyển sang giao diện Sáng" : "Chuyển sang giao diện Tối";
    }
  }

  function renderMath(rootEl) {
    if (typeof window.renderMathInElement === "function" && rootEl) {
      window.renderMathInElement(rootEl, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function startExamTimer() {
    stopExamTimer();
    const el = document.getElementById("timerPill");
    if (el) el.textContent = `⏱ ${formatTime(examSeconds)}`;
    examTimerInterval = setInterval(() => {
      examSeconds++;
      if (el) el.textContent = `⏱ ${formatTime(examSeconds)}`;
    }, 1000);
  }

  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function buildQuestionCard(item) {
    const card = document.createElement("article");
    card.className = "question-card";
    card.id = `q-card-${item.id}`;

    const optsHtml = Object.entries(item.options)
      .map(
        ([letter, text]) => `
        <label class="option-item" id="opt-${item.id}-${letter}">
          <input type="radio" name="q-${item.id}" value="${letter}" />
          <span class="opt-letter">${letter}.</span>
          <span class="opt-text">${text}</span>
        </label>`
      )
      .join("");

    const viOptsEntries = Object.entries(item.viOptions || {});
    const viOptsHtml = viOptsEntries.length
      ? `<ul class="trans-opts">${viOptsEntries
          .map(([k, v]) => `<li><strong>${k}.</strong> ${v}</li>`)
          .join("")}</ul>`
      : "";

    const ansText = item.options[item.answer] || "";
    const peers = item.samePatternIds || [];
    const peerChips = peers.length
      ? `<span>🔗 Trùng cách giải với:</span> ${peers
          .map((pid) => `<button type="button" class="pattern-chip" data-jump="${pid}">Câu ${pid}</button>`)
          .join("")}`
      : `<span class="pattern-unique">🆕 Dạng riêng (chưa trùng câu khác)</span>`;

    const patternBarHtml = item.code
      ? `<div class="pattern-bar"><span class="pattern-code">🏷️ ${item.code}</span>${peerChips}</div>`
      : "";

    const solKhuonLabel = peers.length
      ? `${item.code} · Trùng: ${peers.map((pid) => `Câu ${pid}`).join(", ")}`
      : `${item.code}${item.codeNote ? ` (${item.codeNote})` : ""}`;

    const isFlagged = Boolean(userFlags[item.id]);

    card.innerHTML = `
      <div class="q-header">
        <div class="q-text"><span class="q-num">Câu ${item.id}.</span>${item.q}</div>
        <button type="button" class="q-flag-btn${isFlagged ? " flagged" : ""}" id="btn-flag-${item.id}" title="Đánh dấu câu này để xem lại">${isFlagged ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu"}</button>
      </div>

      ${patternBarHtml}

      <div class="options-list">${optsHtml}</div>

      <div class="q-controls">
        <button type="button" class="q-toggle-btn" id="btn-trans-${item.id}">🌐 Dịch đề</button>
        <button type="button" class="q-toggle-btn" id="btn-ans-${item.id}">💡 Xem đáp án &amp; Lời giải</button>
      </div>

      <div class="trans-box" id="trans-box-${item.id}">
        <div class="trans-title">Bản dịch tiếng Việt</div>
        <div>${item.viQ}</div>
        ${viOptsHtml}
      </div>

      <div class="sol-box" id="sol-box-${item.id}">
        <div class="sol-top-bar">
          <div class="sol-ans-left">
            <span class="ans-badge">Đáp án đúng: ${item.answer}</span>
            <span style="font-weight:600; font-size:13.5px;">${ansText}</span>
            <span class="status-tag" id="ans-status-${item.id}"></span>
          </div>
          ${item.code ? `<span class="khuon-pill">🏷️ ${solKhuonLabel}</span>` : ""}
        </div>

        <div class="sol-meta-bar">
          ${item.chapterTitle ? `<span class="sol-meta-item">📚 <strong>Chương:</strong> ${item.chapterTitle}</span>` : ""}
          ${item.topic ? `<span class="sol-meta-item">🎯 <strong>Dạng:</strong> ${item.topic}</span>` : ""}
        </div>

        <div class="cheat-callout" id="cheat-callout-${item.id}">
          <div class="cheat-head">
            <div class="cheat-head-left">
              <span class="cheat-label">⚡ Cheat Lỏ</span>
              <span class="cheat-custom-tag" id="cheat-custom-tag-${item.id}" style="display:${customCheats[item.id] !== undefined ? "inline-block" : "none"};">Đã tùy chỉnh</span>
              <span class="cheat-saved-badge" id="cheat-saved-${item.id}">✓ Đã lưu</span>
            </div>
            <div class="cheat-actions">
              <button type="button" class="cheat-edit-btn" id="cheat-edit-btn-${item.id}">✏️ Sửa Cheat</button>
              <button type="button" class="cheat-edit-btn" id="cheat-reset-btn-${item.id}" style="display:${customCheats[item.id] !== undefined ? "inline-block" : "none"};" title="Khôi phục Cheat Lỏ mặc định">↺ Mặc định</button>
            </div>
          </div>
          <div class="cheat-view" id="cheat-view-${item.id}">
            ${customCheats[item.id] !== undefined ? formatCustomCheatHtml(customCheats[item.id]) : (item.cheat || "<em>Chưa có Cheat Lỏ — bấm ✏️ Sửa Cheat để tự thêm!</em>")}
          </div>
          <div class="cheat-editor" id="cheat-editor-${item.id}">
            <textarea class="cheat-textarea" id="cheat-ta-${item.id}" placeholder="Nhập mẹo Cheat Lỏ / phím Casio của riêng bạn... hoặc bấm Ctrl+V để dán ảnh trực tiếp!"></textarea>
            <div class="cheat-img-preview-list" id="cheat-imgs-${item.id}"></div>
            <div class="cheat-editor-bar">
              <span class="cheat-hint">Mẹo: <code>**in đậm**</code> · <code>\`phím\`</code> · <strong>Ctrl+V</strong> dán ảnh · Ctrl+Enter lưu</span>
              <div class="cheat-actions">
                <label class="cheat-edit-btn cheat-upload-btn" title="Chọn ảnh từ máy">🖼️ Chọn ảnh<input type="file" accept="image/*" id="cheat-file-${item.id}" hidden></label>
                <button type="button" class="cheat-edit-btn" id="cheat-cancel-btn-${item.id}">Hủy</button>
                <button type="button" class="cheat-edit-btn save-btn" id="cheat-save-btn-${item.id}">💾 Lưu</button>
              </div>
            </div>
          </div>
        </div>

        <div class="sol-body">
          ${
            item.coreHtml
              ? `<div class="sol-sec">
                  <div class="sol-sec-title">🧠 Bản chất cốt lõi &amp; Kiến thức nền tảng</div>
                  ${item.coreHtml}
                </div>`
              : ""
          }
          ${
            item.stepsHtml
              ? `<div class="sol-sec">
                  <div class="sol-sec-title">🧮 Các bước giải &amp; Thao tác Casio fx-580VN X</div>
                  ${item.stepsHtml}
                </div>`
              : ""
          }
          ${
            item.trapsHtml
              ? `<div class="sol-sec sec-trap">
                  <div class="sol-sec-title">⚠️ Mẹo phòng thi / Bẫy dễ bấm nhầm</div>
                  ${item.trapsHtml}
                </div>`
              : ""
          }
        </div>
      </div>
    `;

    // Option radio listeners
    card.querySelectorAll(`input[name="q-${item.id}"]`).forEach((inp) => {
      if (userAnswers[item.id] === inp.value) inp.checked = true;
      inp.addEventListener("change", () => {
        userAnswers[item.id] = inp.value;
        saveState();
        updateProgress();
        updateQuestionVisual(item.id);
        if (isGraded) updateScoreBanner();
        syncNavigatorStates();
      });
    });

    // Flag / bookmark toggle
    card.querySelector(`#btn-flag-${item.id}`).addEventListener("click", () => {
      if (userFlags[item.id]) delete userFlags[item.id];
      else userFlags[item.id] = true;
      saveFlags();
      updateFlagButton(item.id);
      updateFlaggedCount();
      syncNavigatorStates();
      if (currentFilter === "flagged") applyFilter();
    });

    // Toggle translation
    card.querySelector(`#btn-trans-${item.id}`).addEventListener("click", () => {
      revealedTrans[item.id] = !revealedTrans[item.id];
      updateQuestionVisual(item.id);
    });

    // Toggle solution
    card.querySelector(`#btn-ans-${item.id}`).addEventListener("click", () => {
      revealedAns[item.id] = !revealedAns[item.id];
      updateQuestionVisual(item.id);
      syncNavigatorStates();
    });

    // Clickable same-pattern question chips
    card.querySelectorAll(".pattern-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const targetId = parseInt(chip.dataset.jump, 10);
        if (targetId) jumpToQuestionNumber(targetId);
      });
    });

    // Editable Cheat Lỏ handlers
    const cheatView = card.querySelector(`#cheat-view-${item.id}`);
    const cheatEditor = card.querySelector(`#cheat-editor-${item.id}`);
    const cheatTa = card.querySelector(`#cheat-ta-${item.id}`);
    const cheatImgsEl = card.querySelector(`#cheat-imgs-${item.id}`);
    const cheatFileInp = card.querySelector(`#cheat-file-${item.id}`);
    const cheatEditBtn = card.querySelector(`#cheat-edit-btn-${item.id}`);
    const cheatResetBtn = card.querySelector(`#cheat-reset-btn-${item.id}`);
    const cheatCustomTag = card.querySelector(`#cheat-custom-tag-${item.id}`);
    const cheatSavedBadge = card.querySelector(`#cheat-saved-${item.id}`);
    let draftImages = [];

    function renderDraftImages() {
      if (!cheatImgsEl) return;
      cheatImgsEl.innerHTML = "";
      draftImages.forEach((src, idx) => {
        const wrap = document.createElement("div");
        wrap.className = "cheat-img-thumb";
        const img = document.createElement("img");
        img.src = src;
        img.alt = `Ảnh ${idx + 1}`;
        const del = document.createElement("button");
        del.type = "button";
        del.className = "cheat-img-remove";
        del.title = "Xóa ảnh này";
        del.textContent = "×";
        del.addEventListener("click", () => {
          draftImages.splice(idx, 1);
          renderDraftImages();
        });
        wrap.appendChild(img);
        wrap.appendChild(del);
        cheatImgsEl.appendChild(wrap);
      });
    }

    async function addImageFiles(files) {
      for (const file of files) {
        if (!file || !file.type || !file.type.startsWith("image/")) continue;
        try {
          const dataUrl = await compressImageToDataUrl(file);
          draftImages.push(dataUrl);
          renderDraftImages();
        } catch (err) {
          console.error("Cannot process pasted image:", err);
        }
      }
    }

    function closeCheatEditor() {
      cheatEditor.classList.remove("open");
      cheatView.style.display = "block";
      cheatEditBtn.textContent = "✏️ Sửa Cheat";
    }

    function commitCheatEdit() {
      const textPart = cheatTa.value.trim();
      const imgPart = draftImages.map((src) => `![img](${src})`).join("\n");
      const val = [textPart, imgPart].filter(Boolean).join("\n");
      if (!val) {
        delete customCheats[item.id];
        cheatView.innerHTML = item.cheat || "<em>Chưa có Cheat Lỏ — bấm ✏️ Sửa Cheat để tự thêm!</em>";
        cheatCustomTag.style.display = "none";
        cheatResetBtn.style.display = "none";
      } else {
        customCheats[item.id] = val;
        cheatView.innerHTML = formatCustomCheatHtml(val);
        cheatCustomTag.style.display = "inline-block";
        cheatResetBtn.style.display = "inline-block";
      }
      saveCustomCheats();
      renderMath(cheatView);
      closeCheatEditor();
      cheatSavedBadge.classList.add("visible");
      setTimeout(() => cheatSavedBadge.classList.remove("visible"), 1500);
    }

    cheatEditBtn.addEventListener("click", () => {
      const isOpen = cheatEditor.classList.contains("open");
      if (isOpen) {
        closeCheatEditor();
        return;
      }
      if (customCheats[item.id] !== undefined) {
        const parsed = splitCheatTextAndImages(customCheats[item.id]);
        cheatTa.value = parsed.text;
        draftImages = parsed.images;
      } else {
        cheatTa.value = htmlToPlainText(item.cheat);
        draftImages = [];
      }
      renderDraftImages();
      cheatView.style.display = "none";
      cheatEditor.classList.add("open");
      cheatEditBtn.textContent = "✖ Đóng";
      cheatTa.focus();
    });

    cheatTa.addEventListener("paste", (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      const imgFiles = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type && items[i].type.startsWith("image/")) {
          const f = items[i].getAsFile();
          if (f) imgFiles.push(f);
        }
      }
      if (imgFiles.length) {
        e.preventDefault();
        addImageFiles(imgFiles);
      }
    });

    if (cheatFileInp) {
      cheatFileInp.addEventListener("change", () => {
        if (cheatFileInp.files && cheatFileInp.files.length) {
          addImageFiles(Array.from(cheatFileInp.files));
          cheatFileInp.value = "";
        }
      });
    }

    card.querySelector(`#cheat-save-btn-${item.id}`).addEventListener("click", commitCheatEdit);
    card.querySelector(`#cheat-cancel-btn-${item.id}`).addEventListener("click", closeCheatEditor);

    cheatTa.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        commitCheatEdit();
      }
    });

    cheatResetBtn.addEventListener("click", () => {
      delete customCheats[item.id];
      saveCustomCheats();
      draftImages = [];
      renderDraftImages();
      cheatView.innerHTML = item.cheat || "";
      renderMath(cheatView);
      cheatCustomTag.style.display = "none";
      cheatResetBtn.style.display = "none";
      closeCheatEditor();
    });

    return card;
  }

  function renderQuiz() {
    const container = document.getElementById("quizContainer");
    const grid = document.getElementById("qNavGrid");
    container.innerHTML = "";
    grid.innerHTML = "";

    const frag = document.createDocumentFragment();
    const navFrag = document.createDocumentFragment();

    QUESTIONS.forEach((item) => {
      frag.appendChild(buildQuestionCard(item));

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "q-nav-dot";
      dot.dataset.targetId = `q-card-${item.id}`;
      dot.textContent = item.id;
      dot.addEventListener("click", () => jumpToQuestionNumber(item.id));
      navFrag.appendChild(dot);
    });

    container.appendChild(frag);
    grid.appendChild(navFrag);

    QUESTIONS.forEach((item) => updateQuestionVisual(item.id));
    updateProgress();
    applyFilter();
    renderMath(container);
  }

  function updateQuestionVisual(id) {
    const item = QUESTIONS.find((q) => q.id === id);
    if (!item) return;

    const selected = userAnswers[id];
    const showAns = isExamMode ? Boolean(isGraded) : Boolean(revealedAns[id] || isGraded);
    const showTrans = Boolean(revealedTrans[id]);

    Object.keys(item.options).forEach((letter) => {
      const el = document.getElementById(`opt-${id}-${letter}`);
      if (!el) return;
      el.classList.remove("selected", "is-correct", "is-wrong");
      const inp = el.querySelector("input");
      if (inp) inp.checked = selected === letter;

      if (selected === letter) el.classList.add("selected");
      if (showAns) {
        if (letter === item.answer) {
          el.classList.add("is-correct");
        } else if (selected === letter && letter !== item.answer) {
          el.classList.add("is-wrong");
        }
      }
    });

    const transBox = document.getElementById(`trans-box-${id}`);
    const transBtn = document.getElementById(`btn-trans-${id}`);
    if (transBox && transBtn) {
      transBox.classList.toggle("show", showTrans);
      transBtn.classList.toggle("open", showTrans);
      transBtn.textContent = showTrans ? "🌐 Ẩn dịch đề" : "🌐 Dịch đề";
    }

    const solBox = document.getElementById(`sol-box-${id}`);
    const ansBtn = document.getElementById(`btn-ans-${id}`);
    const statusEl = document.getElementById(`ans-status-${id}`);
    if (solBox && ansBtn && statusEl) {
      if (showAns) {
        solBox.classList.add("show");
        ansBtn.classList.add("ans-open");
        ansBtn.textContent = "💡 Ẩn đáp án & Lời giải";
        if (!selected) {
          statusEl.textContent = "(Chưa chọn)";
          statusEl.className = "status-tag";
          solBox.classList.remove("user-wrong");
        } else if (selected === item.answer) {
          statusEl.textContent = "✓ Bạn chọn đúng!";
          statusEl.className = "status-tag ok";
          solBox.classList.remove("user-wrong");
        } else {
          statusEl.textContent = `✗ Bạn chọn ${selected}`;
          statusEl.className = "status-tag err";
          solBox.classList.add("user-wrong");
        }
      } else {
        solBox.classList.remove("show", "user-wrong");
        ansBtn.classList.remove("ans-open");
        ansBtn.textContent = "💡 Xem đáp án & Lời giải";
      }
    }
  }

  function updateProgress() {
    const done = Object.keys(userAnswers).length;
    const total = QUESTIONS.length || 1;
    const pill = document.getElementById("progressPill");
    if (pill) pill.textContent = `Đã chọn: ${done} / ${QUESTIONS.length}`;
    const fill = document.getElementById("topProgressFill");
    if (fill) fill.style.width = `${Math.round((done / total) * 100)}%`;
  }

  function updateScoreBanner() {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    QUESTIONS.forEach((q) => {
      const u = userAnswers[q.id];
      if (!u) unanswered++;
      else if (u === q.answer) correct++;
      else wrong++;
    });

    const pct = Math.round((correct / (QUESTIONS.length || 1)) * 100);
    const scorePill = document.getElementById("scorePill");
    if (scorePill) {
      scorePill.style.display = "inline-block";
      scorePill.textContent = `Điểm: ${correct}/${QUESTIONS.length} (${pct}%)`;
    }

    const banner = document.getElementById("resultBanner");
    if (banner) banner.classList.add("show");
    const scoreTxt = document.getElementById("resultScoreText");
    if (scoreTxt) scoreTxt.textContent = `${correct} / ${QUESTIONS.length} (${pct}%)`;
    const detailTxt = document.getElementById("resultDetailText");
    if (detailTxt) {
      const timePart = isExamMode ? ` · Thời gian: <strong>${formatTime(examSeconds)}</strong>` : "";
      detailTxt.innerHTML = `Đúng: <strong>${correct}</strong> · Sai: <strong>${wrong}</strong> · Bỏ trống: <strong>${unanswered}</strong>${timePart}`;
    }
  }

  function getVisibleCards() {
    return Array.from(document.querySelectorAll(".question-card")).filter(
      (c) => !c.classList.contains("hidden-by-filter")
    );
  }

  function getCardNum(cardId) {
    const m = String(cardId || "").match(/(\d+)$/);
    return m ? parseInt(m[1], 10) : 1;
  }

  function updateFlagButton(id) {
    const btn = document.getElementById(`btn-flag-${id}`);
    if (!btn) return;
    const isFlagged = Boolean(userFlags[id]);
    btn.classList.toggle("flagged", isFlagged);
    btn.textContent = isFlagged ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu";
  }

  function updateFlaggedCount() {
    const count = QUESTIONS.filter((q) => Boolean(userFlags[q.id])).length;
    const btn = document.getElementById("filterFlaggedBtn");
    if (btn) btn.textContent = `🚩 Đã đánh dấu (${count})`;
  }

  function applyFilter() {
    QUESTIONS.forEach((q) => {
      const card = document.getElementById(`q-card-${q.id}`);
      if (!card) return;
      let show = true;
      if (currentFilter === "flagged") {
        show = Boolean(userFlags[q.id]);
      } else if (currentFilter === "unanswered") {
        show = !userAnswers[q.id];
      } else if (currentFilter === "wrong") {
        show = Boolean(userAnswers[q.id] && userAnswers[q.id] !== q.answer);
      }
      card.classList.toggle("hidden-by-filter", !show);
    });
    applySingleCardView();
  }

  function applySingleCardView() {
    const isSingle = viewMode === "single";
    document.body.classList.toggle("single-mode", isSingle);

    const btnSingle = document.getElementById("viewSingleBtn");
    const btnList = document.getElementById("viewListBtn");
    if (btnSingle && btnList) {
      btnSingle.classList.toggle("active", isSingle);
      btnList.classList.toggle("active", !isSingle);
    }

    document.querySelectorAll(".question-card").forEach((c) => c.classList.remove("single-active"));

    if (!isSingle) {
      syncNavigatorStates();
      return;
    }

    const visible = getVisibleCards();
    const prevBtn = document.getElementById("pagerPrevBtn");
    const nextBtn = document.getElementById("pagerNextBtn");
    const statusEl = document.getElementById("pagerStatusText");

    if (!visible.length) {
      if (statusEl) statusEl.innerHTML = "Không có câu nào khớp bộ lọc hiện tại";
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      syncNavigatorStates();
      return;
    }

    let idx = visible.findIndex((c) => c.id === currentCardId);
    if (idx === -1) {
      idx = 0;
      currentCardId = visible[0].id;
    }

    const activeCard = visible[idx];
    activeCard.classList.add("single-active");

    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= visible.length - 1;
    if (statusEl) {
      const qNum = getCardNum(activeCard.id);
      statusEl.innerHTML = `Câu ${qNum} <span style="opacity:0.68; font-weight:500;">(${idx + 1} / ${visible.length})</span><span class="pager-hint">Dùng phím ← / → để chuyển câu nhanh</span>`;
    }

    syncNavigatorStates();
  }

  function stepCard(delta) {
    const visible = getVisibleCards();
    if (!visible.length) return;
    let idx = visible.findIndex((c) => c.id === currentCardId);
    if (idx === -1) idx = 0;
    const nextIdx = Math.max(0, Math.min(visible.length - 1, idx + delta));
    currentCardId = visible[nextIdx].id;
    applySingleCardView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToQuestionNumber(num) {
    let card = document.getElementById(`q-card-${num}`);
    if (!card) {
      const targetExam = QUESTION_EXAM_MAP[num];
      if (targetExam && targetExam !== activeExamId) {
        switchExam(targetExam, num);
        return;
      }
      return;
    }
    if (card.classList.contains("hidden-by-filter")) {
      currentFilter = "all";
      document.querySelectorAll("#filterGroup .filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === "all");
      });
      applyFilter();
    }
    currentCardId = card.id;
    if (viewMode === "single") {
      applySingleCardView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      syncNavigatorStates();
    }
    const aside = document.getElementById("qNavPanel");
    if (aside && window.innerWidth <= 1020) aside.classList.remove("mobile-open");
  }

  function switchSideTab(tabName) {
    activeSideTab = tabName === "note" ? "note" : "map";
    const layout = document.getElementById("appLayout");
    if (layout) layout.classList.toggle("note-open", activeSideTab === "note");

    document.querySelectorAll(".side-tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.sideTab === activeSideTab);
    });
    const mapPane = document.getElementById("sideTabMap");
    const notePane = document.getElementById("sideTabNote");
    if (mapPane) mapPane.classList.toggle("active", activeSideTab === "map");
    if (notePane) notePane.classList.toggle("active", activeSideTab === "note");

    const topBtn = document.getElementById("toggleExamNoteBtn");
    if (topBtn) {
      topBtn.textContent = activeSideTab === "note" ? "📒 Đang mở Ghi chú" : "📒 Ghi chú đề";
      topBtn.classList.toggle("btn-active", activeSideTab === "note");
    }
  }

  function syncExamHeaderUI() {
    const ex = EXAMS[activeExamId];
    const de2Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de2"]');
    if (de2Tab && DE2_LIST.length) {
      de2Tab.textContent = `📗 Đề 2 (101–${100 + DE2_LIST.length})`;
    }
    const de3Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de3"]');
    if (de3Tab) {
      de3Tab.textContent = DE3_LIST.length ? `📙 Đề 3 (201–${200 + DE3_LIST.length})` : "📙 Đề 3 (chờ nạp)";
    }
    const de4Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de4"]');
    if (de4Tab) {
      de4Tab.textContent = DE4_LIST.length ? `📕 Đề 4 (301–${300 + DE4_LIST.length})` : "📕 Đề 4 (chờ nạp)";
    }
    const de5Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de5"]');
    if (de5Tab) {
      de5Tab.textContent = DE5_LIST.length ? `📓 Đề 5 (401–${400 + DE5_LIST.length})` : "📓 Đề 5 (chờ nạp)";
    }
    const de6Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de6"]');
    if (de6Tab) {
      de6Tab.textContent = DE6_LIST.length ? `📔 Đề 6 (501–${500 + DE6_LIST.length})` : "📔 Đề 6 (chờ nạp)";
    }
    const de7Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de7"]');
    if (de7Tab) {
      de7Tab.textContent = DE7_LIST.length ? `📒 Đề 7 (601–${600 + DE7_LIST.length})` : "📒 Đề 7 (chờ nạp)";
    }
    const de8Tab = document.querySelector('#examTabsGroup .exam-tab[data-exam="de8"]');
    if (de8Tab) {
      de8Tab.textContent = DE8_LIST.length ? `📘 Đề 8 (701–${700 + DE8_LIST.length})` : "📘 Đề 8 (chờ nạp)";
    }
    document.querySelectorAll("#examTabsGroup .exam-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.exam === activeExamId);
    });
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText("examBadgeTitle", ex.title);
    setText("filterAllBtn", `Tất cả (${ex.questions.length})`);
    setText("editionSubtitle", ex.subtitle);
    setText("resultBannerTitle", ex.bannerTitle);
    setText("endFooter", ex.footer);
    setText("navCountBadge", `${ex.questions.length}`);
    setText("examNoteTitle", activeExamId === "de1" ? "✏️ Ghi chú riêng cho Đề 1" : "✏️ Ghi chú riêng cho Đề 2");

    const noteTa = document.getElementById("examNoteTextarea");
    if (noteTa) noteTa.value = examNoteText;
    const noteCount = document.getElementById("examNoteCount");
    if (noteCount) noteCount.textContent = `${examNoteText.length} ký tự`;
    updateFlaggedCount();
  }

  function switchExam(examId, targetQuestionId) {
    if (!EXAMS[examId]) return;
    activeExamId = examId;
    localStorage.setItem(ACTIVE_EXAM_KEY, examId);
    QUESTIONS = EXAMS[examId].questions;
    revealedTrans = {};
    revealedAns = {};
    allTransOpen = false;
    allAnsOpen = false;
    isGraded = false;
    currentFilter = "all";
    document.querySelectorAll("#filterGroup .filter-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === "all");
    });
    document.body.classList.remove("exam-graded");
    const sp = document.getElementById("scorePill");
    if (sp) sp.style.display = "none";
    const rb = document.getElementById("resultBanner");
    if (rb) rb.classList.remove("show");
    const transBtn = document.getElementById("toggleAllTransBtn");
    if (transBtn) {
      transBtn.textContent = "🌐 Hiện tất cả dịch đề";
      transBtn.classList.remove("btn-active");
    }
    const ansBtn = document.getElementById("toggleAllAnsBtn");
    if (ansBtn) {
      ansBtn.textContent = "👁️ Hiện tất cả đáp án";
      ansBtn.classList.remove("btn-active");
    }

    currentCardId = targetQuestionId
      ? `q-card-${targetQuestionId}`
      : (QUESTIONS.length ? `q-card-${QUESTIONS[0].id}` : null);

    loadState();
    syncExamHeaderUI();
    renderQuiz();
    if (targetQuestionId) {
      jumpToQuestionNumber(targetQuestionId);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function syncNavigatorStates() {
    const grid = document.getElementById("qNavGrid");
    if (!grid) return;

    grid.querySelectorAll(".q-nav-dot").forEach((dot) => {
      const card = document.getElementById(dot.dataset.targetId);
      if (!card) return;
      const qId = getCardNum(card.id);
      dot.classList.remove("answered", "correct", "wrong", "current", "flagged");

      if (viewMode === "single" && card.id === currentCardId) {
        dot.classList.add("current");
      }
      if (userFlags[qId]) {
        dot.classList.add("flagged");
      }

      const hasWrong = Boolean(card.querySelector(".option-item.is-wrong"));
      const hasCorrect = Boolean(card.querySelector(".option-item.is-correct"));
      const hasSelected = Boolean(card.querySelector(".option-item.selected"));

      if (hasWrong) dot.classList.add("wrong");
      else if (hasCorrect && hasSelected) dot.classList.add("correct");
      else if (hasSelected) dot.classList.add("answered");
    });
  }

  function setExamMode(enabled) {
    isExamMode = enabled;
    document.body.classList.toggle("exam-mode", enabled);
    document.body.classList.toggle("exam-graded", enabled && isGraded);

    document.getElementById("modeStudyBtn").classList.toggle("active", !enabled);
    document.getElementById("modeExamBtn").classList.toggle("exam-active", enabled);

    if (enabled) {
      isGraded = false;
      allAnsOpen = false;
      allTransOpen = false;
      revealedAns = {};
      revealedTrans = {};
      document.body.classList.remove("exam-graded");
      document.getElementById("scorePill").style.display = "none";
      document.getElementById("resultBanner").classList.remove("show");

      const transBtn = document.getElementById("toggleAllTransBtn");
      transBtn.textContent = "🌐 Hiện tất cả dịch đề";
      transBtn.classList.remove("btn-active");

      const ansBtn = document.getElementById("toggleAllAnsBtn");
      ansBtn.textContent = "👁️ Hiện tất cả đáp án";
      ansBtn.classList.remove("btn-active");

      if (currentFilter === "wrong") {
        currentFilter = "all";
        document.querySelectorAll("#filterGroup .filter-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === "all");
        });
      }
      examSeconds = 0;
      startExamTimer();
    } else {
      stopExamTimer();
    }

    QUESTIONS.forEach((q) => updateQuestionVisual(q.id));
    applyFilter();
  }

  function bindEvents() {
    // Theme toggle
    applyTheme(localStorage.getItem(THEME_KEY) === "dark");
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-mode");
      localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
      applyTheme(nextDark);
    });

    // Exam switcher tabs
    document.querySelectorAll("#examTabsGroup .exam-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.exam !== activeExamId) {
          switchExam(btn.dataset.exam);
        }
      });
    });

    // Study vs Exam mode
    document.getElementById("modeStudyBtn").addEventListener("click", () => setExamMode(false));
    document.getElementById("modeExamBtn").addEventListener("click", () => setExamMode(true));

    // Floating Ctrl+F Cross-Exam Question Finder (800 questions)
    const qfBar = document.getElementById("quickFindBar");
    const qfInput = document.getElementById("quickFindInput");
    const qfCount = document.getElementById("quickFindCount");
    const qfResults = document.getElementById("quickFindResults");
    const qfPrev = document.getElementById("quickFindPrev");
    const qfNext = document.getElementById("quickFindNext");
    const qfClose = document.getElementById("quickFindClose");
    const openQuickFindBtn = document.getElementById("openQuickFindBtn");

    function stripHtmlFast(html) {
      return String(html || "")
        .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/\s+/g, " ")
        .trim();
    }

    function escapeHtmlFind(s) {
      return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    const EXAM_SHORT_LABEL = {
      de1: "Đề 1", de2: "Đề 2", de3: "Đề 3", de4: "Đề 4",
      de5: "Đề 5", de6: "Đề 6", de7: "Đề 7", de8: "Đề 8"
    };

    const SEARCH_INDEX = [];
    Object.entries(EXAMS).forEach(([exId, ex]) => {
      ex.questions.forEach((q) => {
        const qText = stripHtmlFast(q.q);
        const viText = stripHtmlFast(q.viQ);
        const optText = q.options ? Object.values(q.options).map(stripHtmlFast).join(" ") : "";
        const cheatText = stripHtmlFast(q.cheat);
        const hay = `${q.id} câu ${q.id} ${q.code || ""} ${qText} ${viText} ${optText} ${cheatText}`.toLowerCase();
        SEARCH_INDEX.push({
          examId: exId,
          examLabel: EXAM_SHORT_LABEL[exId] || exId,
          id: q.id,
          code: q.code || "",
          qText,
          viText,
          hay
        });
      });
    });

    let qfMatches = [];
    let qfActiveIdx = -1;
    let qfTimer = null;

    function openQuickFind() {
      if (!qfBar || !qfInput) return;
      qfBar.classList.add("open");
      qfInput.focus();
      qfInput.select();
      if (qfInput.value.trim()) runQuickFind();
    }

    function closeQuickFind() {
      if (!qfBar) return;
      qfBar.classList.remove("open");
    }

    function highlightSnippet(text, terms) {
      let safe = escapeHtmlFind(text);
      terms.forEach((t) => {
        if (!t) return;
        const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
        safe = safe.replace(re, "<mark>$1</mark>");
      });
      return safe;
    }

    function selectQuickFindMatch(idx) {
      if (!qfMatches.length) return;
      qfActiveIdx = ((idx % qfMatches.length) + qfMatches.length) % qfMatches.length;
      const item = qfMatches[qfActiveIdx];
      if (qfCount) qfCount.textContent = `${qfActiveIdx + 1} / ${qfMatches.length}`;
      if (qfResults) {
        qfResults.querySelectorAll(".qf-item").forEach((el, i) => {
          const isAct = i === qfActiveIdx;
          el.classList.toggle("active", isAct);
          if (isAct) el.scrollIntoView({ block: "nearest" });
        });
      }
      jumpToQuestionNumber(item.id);
    }

    function runQuickFind() {
      if (!qfInput || !qfResults || !qfCount) return;
      const raw = qfInput.value.trim();
      if (!raw) {
        qfMatches = [];
        qfActiveIdx = -1;
        qfCount.textContent = "";
        qfResults.innerHTML = "";
        qfResults.classList.remove("has-items");
        return;
      }

      const lower = raw.toLowerCase();
      const terms = lower.split(/\s+/).filter(Boolean);
      const isPureNum = /^\d+$/.test(raw);
      const numVal = isPureNum ? parseInt(raw, 10) : -1;

      const exactIdMatches = [];
      const otherMatches = [];

      for (let i = 0; i < SEARCH_INDEX.length; i++) {
        const entry = SEARCH_INDEX[i];
        if (isPureNum && entry.id === numVal) {
          exactIdMatches.push(entry);
          continue;
        }
        let ok = true;
        for (let j = 0; j < terms.length; j++) {
          if (!entry.hay.includes(terms[j])) {
            ok = false;
            break;
          }
        }
        if (ok) otherMatches.push(entry);
      }

      qfMatches = exactIdMatches.concat(otherMatches);
      qfActiveIdx = qfMatches.length ? 0 : -1;
      qfCount.textContent = qfMatches.length ? `${qfMatches.length} câu` : "0 câu";
      qfResults.classList.add("has-items");

      if (!qfMatches.length) {
        qfResults.innerHTML = `<div class="qf-empty">Không tìm thấy câu nào khớp "${escapeHtmlFind(raw)}".</div>`;
        return;
      }

      const shown = qfMatches.slice(0, 30);
      qfResults.innerHTML = shown
        .map((m, idx) => {
          const preview = m.qText || m.viText || "";
          return `
            <div class="qf-item${idx === 0 ? " active" : ""}" data-qf-idx="${idx}">
              <div class="qf-item-head">
                <span class="qf-exam-badge">${m.examLabel} · Câu ${m.id}</span>
                ${m.code ? `<span class="qf-code-badge">${escapeHtmlFind(m.code)}</span>` : ""}
              </div>
              <div class="qf-snippet">${highlightSnippet(preview.slice(0, 180), terms)}</div>
            </div>
          `;
        })
        .join("") + (qfMatches.length > 30 ? `<div class="qf-empty">Còn ${qfMatches.length - 30} kết quả nữa — gõ thêm từ khóa để thu hẹp...</div>` : "");
    }

    if (openQuickFindBtn) openQuickFindBtn.addEventListener("click", openQuickFind);
    if (qfClose) qfClose.addEventListener("click", closeQuickFind);
    if (qfPrev) qfPrev.addEventListener("click", () => selectQuickFindMatch(qfActiveIdx - 1));
    if (qfNext) qfNext.addEventListener("click", () => selectQuickFindMatch(qfActiveIdx + 1));

    if (qfInput) {
      qfInput.addEventListener("input", () => {
        clearTimeout(qfTimer);
        qfTimer = setTimeout(runQuickFind, 90);
      });
      qfInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (!qfMatches.length) return;
          if (e.shiftKey) selectQuickFindMatch(qfActiveIdx - 1);
          else selectQuickFindMatch(qfActiveIdx < 0 ? 0 : (qfCount.textContent.includes("/") ? qfActiveIdx + 1 : 0));
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          selectQuickFindMatch(qfActiveIdx + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          selectQuickFindMatch(qfActiveIdx - 1);
        } else if (e.key === "Escape") {
          e.preventDefault();
          closeQuickFind();
        }
      });
    }

    if (qfResults) {
      qfResults.addEventListener("click", (e) => {
        const row = e.target.closest(".qf-item");
        if (!row) return;
        const idx = parseInt(row.dataset.qfIdx, 10);
        if (!isNaN(idx)) selectQuickFindMatch(idx);
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "f" || e.key.toLowerCase() === "k")) {
        e.preventDefault();
        openQuickFind();
        return;
      }
      if (e.key === "Escape" && qfBar && qfBar.classList.contains("open")) {
        closeQuickFind();
      }
    });

    // Backup Export / Import (all localStorage custom cheats, pasted images, notes, flags, answers)
    const exportBackupBtn = document.getElementById("exportBackupBtn");
    const importBackupBtn = document.getElementById("importBackupBtn");
    const importBackupFile = document.getElementById("importBackupFile");

    if (exportBackupBtn) {
      exportBackupBtn.addEventListener("click", () => {
        const data = {};
        let cheatCount = 0;
        let noteCount = 0;
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (!k) continue;
          if (k.startsWith("mad101_") || k.startsWith("discrete_math_")) {
            const val = localStorage.getItem(k);
            data[k] = val;
            if (k.includes("custom_cheats")) {
              try {
                const obj = JSON.parse(val || "{}");
                cheatCount += Object.keys(obj).length;
              } catch (_) {}
            } else if (k.includes("exam_note") && val && val.trim()) {
              noteCount += 1;
            }
          }
        }
        const payload = {
          version: 1,
          exportedAt: new Date().toISOString(),
          origin: window.location.href,
          storage: data
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const stamp = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `mad101_backup_${stamp}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        alert(`Đã xuất Backup thành công!\n- Số câu có Cheat Lỏ / ảnh tự sửa: ${cheatCount}\n- Số đề có Ghi chú riêng: ${noteCount}\n\nFile vừa tải về: mad101_backup_${stamp}.json`);
      });
    }

    if (importBackupBtn && importBackupFile) {
      importBackupBtn.addEventListener("click", () => {
        importBackupFile.value = "";
        importBackupFile.click();
      });
      importBackupFile.addEventListener("change", () => {
        const file = importBackupFile.files && importBackupFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            const storageObj = parsed && typeof parsed.storage === "object" ? parsed.storage : parsed;
            if (!storageObj || typeof storageObj !== "object") {
              alert("File backup không đúng định dạng JSON.");
              return;
            }
            let restoredKeys = 0;
            Object.entries(storageObj).forEach(([k, v]) => {
              if ((k.startsWith("mad101_") || k.startsWith("discrete_math_")) && typeof v === "string") {
                localStorage.setItem(k, v);
                restoredKeys += 1;
              }
            });
            loadState();
            syncExamHeaderUI();
            renderQuiz();
            alert(`Đã khôi phục thành công ${restoredKeys} mục dữ liệu (Cheat Lỏ, ảnh, ghi chú & tiến độ)!`);
          } catch (err) {
            alert("Không đọc được file backup: " + err.message);
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }

    // Global toolbar buttons
    document.getElementById("toggleAllTransBtn").addEventListener("click", (e) => {
      allTransOpen = !allTransOpen;
      QUESTIONS.forEach((q) => {
        revealedTrans[q.id] = allTransOpen;
        updateQuestionVisual(q.id);
      });
      e.currentTarget.textContent = allTransOpen ? "🌐 Ẩn tất cả dịch đề" : "🌐 Hiện tất cả dịch đề";
      e.currentTarget.classList.toggle("btn-active", allTransOpen);
    });

    document.getElementById("toggleAllAnsBtn").addEventListener("click", (e) => {
      allAnsOpen = !allAnsOpen;
      if (!allAnsOpen) isGraded = false;
      QUESTIONS.forEach((q) => {
        revealedAns[q.id] = allAnsOpen;
        updateQuestionVisual(q.id);
      });
      e.currentTarget.textContent = allAnsOpen ? "🙈 Ẩn tất cả đáp án" : "👁️ Hiện tất cả đáp án";
      e.currentTarget.classList.toggle("btn-active", allAnsOpen);
      syncNavigatorStates();
    });

    document.getElementById("gradeBtn").addEventListener("click", () => {
      isGraded = true;
      allAnsOpen = true;
      const ansBtn = document.getElementById("toggleAllAnsBtn");
      ansBtn.textContent = "🙈 Ẩn tất cả đáp án";
      ansBtn.classList.add("btn-active");

      QUESTIONS.forEach((q) => {
        revealedAns[q.id] = true;
        updateQuestionVisual(q.id);
      });

      if (isExamMode) {
        stopExamTimer();
        document.body.classList.add("exam-graded");
      }
      updateScoreBanner();
      syncNavigatorStates();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("resetBtn").addEventListener("click", () => {
      if (!confirm(`Xóa toàn bộ đáp án đã chọn để làm lại ${EXAMS[activeExamId].title}?`)) return;
      userAnswers = {};
      revealedTrans = {};
      revealedAns = {};
      isGraded = false;
      allTransOpen = false;
      allAnsOpen = false;
      document.body.classList.remove("exam-graded");
      saveState();

      if (isExamMode) {
        examSeconds = 0;
        startExamTimer();
      }

      document.getElementById("scorePill").style.display = "none";
      document.getElementById("resultBanner").classList.remove("show");

      const transBtn = document.getElementById("toggleAllTransBtn");
      transBtn.textContent = "🌐 Hiện tất cả dịch đề";
      transBtn.classList.remove("btn-active");

      const ansBtn = document.getElementById("toggleAllAnsBtn");
      ansBtn.textContent = "👁️ Hiện tất cả đáp án";
      ansBtn.classList.remove("btn-active");

      QUESTIONS.forEach((q) => updateQuestionVisual(q.id));
      updateProgress();
      applyFilter();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Filters
    document.querySelectorAll("#filterGroup .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#filterGroup .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        applyFilter();
      });
    });

    // View mode & pager
    document.getElementById("viewSingleBtn").addEventListener("click", () => {
      viewMode = "single";
      localStorage.setItem(VIEW_MODE_KEY, "single");
      applySingleCardView();
    });
    document.getElementById("viewListBtn").addEventListener("click", () => {
      viewMode = "list";
      localStorage.setItem(VIEW_MODE_KEY, "list");
      applySingleCardView();
    });

    document.getElementById("pagerPrevBtn").addEventListener("click", () => stepCard(-1));
    document.getElementById("pagerNextBtn").addEventListener("click", () => stepCard(1));

    document.addEventListener("keydown", (e) => {
      if (viewMode !== "single") return;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepCard(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepCard(-1);
      }
    });

    // Side tabs & Blank Per-Exam Notepad
    document.querySelectorAll(".side-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchSideTab(btn.dataset.sideTab));
    });

    const toggleExamNoteBtn = document.getElementById("toggleExamNoteBtn");
    if (toggleExamNoteBtn) {
      toggleExamNoteBtn.addEventListener("click", () => {
        const asideEl = document.getElementById("qNavPanel");
        if (window.innerWidth <= 1020 && asideEl) {
          asideEl.classList.add("mobile-open");
          switchSideTab("note");
        } else {
          switchSideTab(activeSideTab === "note" ? "map" : "note");
        }
      });
    }

    const examNoteTa = document.getElementById("examNoteTextarea");
    const examNoteSaved = document.getElementById("examNoteSaved");
    const examNoteCount = document.getElementById("examNoteCount");
    let examNoteTimer = null;
    if (examNoteTa) {
      examNoteTa.addEventListener("input", () => {
        examNoteText = examNoteTa.value;
        saveExamNote();
        if (examNoteCount) examNoteCount.textContent = `${examNoteText.length} ký tự`;
        if (examNoteSaved) {
          examNoteSaved.classList.add("visible");
          clearTimeout(examNoteTimer);
          examNoteTimer = setTimeout(() => examNoteSaved.classList.remove("visible"), 1300);
        }
      });
    }

    const clearExamNoteBtn = document.getElementById("clearExamNoteBtn");
    if (clearExamNoteBtn && examNoteTa) {
      clearExamNoteBtn.addEventListener("click", () => {
        if (!examNoteTa.value.trim()) return;
        if (!confirm(`Xóa trắng ghi chú riêng của ${activeExamId === "de1" ? "Đề 1" : "Đề 2"}?`)) return;
        examNoteText = "";
        examNoteTa.value = "";
        saveExamNote();
        if (examNoteCount) examNoteCount.textContent = "0 ký tự";
      });
    }

    // Floating buttons
    const aside = document.getElementById("qNavPanel");
    const fabNav = document.getElementById("fabNavBtn");
    const fabTop = document.getElementById("fabTopBtn");
    fabNav.addEventListener("click", () => aside.classList.toggle("mobile-open"));
    fabTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener(
      "scroll",
      () => {
        fabTop.classList.toggle("visible", window.scrollY > 300);
      },
      { passive: true }
    );
  }

  function boot() {
    const mHash = (window.location.hash || "").match(/^#q(\d+)$/i);
    if (mHash) {
      const targetNum = parseInt(mHash[1], 10);
      const targetExam = QUESTION_EXAM_MAP[targetNum];
      if (targetExam) {
        activeExamId = targetExam;
        QUESTIONS = EXAMS[activeExamId].questions;
        currentCardId = `q-card-${targetNum}`;
      }
    }
    loadState();
    syncExamHeaderUI();
    bindEvents();
    renderQuiz();
    if (mHash) {
      const targetNum = parseInt(mHash[1], 10);
      if (QUESTION_EXAM_MAP[targetNum]) {
        if (window.location.search.includes("open=1")) {
          revealedAns[targetNum] = true;
          revealedTrans[targetNum] = true;
          updateQuestionVisual(targetNum);
        }
        jumpToQuestionNumber(targetNum);
      }
    }
    window.addEventListener("load", () => renderMath(document.getElementById("quizContainer")));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
