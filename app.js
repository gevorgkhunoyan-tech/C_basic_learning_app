const C_PRESETS = {
  basics: `#include <stdio.h>\n\nint main() {\n    int a = 12, b = 5;\n    double ratio = (double)a / b;\n    printf("a + b = %d\\n", a + b);\n    printf("a %% b = %d\\n", a % b);\n    printf("ratio = %.2f\\n", ratio);\n    return 0;\n}`,
  precisionIncDec: `#include <stdio.h>\n\nint main() {\n    double number1 = 45.5385;\n    float number2 = 45.0;\n    printf("%.2lf\\n", number1);\n    printf("%.2f\\n", number2);\n    int n1 = 5, n2 = 4;\n    ++n1;\n    --n2;\n    printf("n1 = %d\\n", n1);\n    printf("n2 = %d\\n", n2);\n    return 0;\n}`,
  sizeofSwap: `#include <stdio.h>\n\nint main() {\n    int a = 5, b = 10, temp;\n    temp = a; a = b; b = temp;\n    printf("a = %d, b = %d\\n", a, b);\n    printf("int: %zu, double: %zu, char: %zu\\n", sizeof(int), sizeof(double), sizeof(char));\n    return 0;\n}`,
  conditions: `#include <stdio.h>\n\nint main() {\n    int score = 86;\n    if (score >= 90) {\n        printf("Grade: A\\n");\n    } else if (score >= 75) {\n        printf("Grade: B\\n");\n    } else {\n        printf("Grade: C\\n");\n    }\n    return 0;\n}`,
  loops: `#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum += i;\n    }\n    printf("sum = %d\\n", sum);\n    int n = 3;\n    while (n > 0) {\n        printf("n = %d\\n", n);\n        n--;\n    }\n    return 0;\n}`,
  arraysPointers: `#include <stdio.h>\n\nint main() {\n    int arr[4] = {10, 20, 30, 40};\n    int *ptr = arr;\n    printf("arr[0] = %d\\n", arr[0]);\n    printf("*ptr = %d\\n", *ptr);\n    printf("*(ptr + 2) = %d\\n", *(ptr + 2));\n    printf("sizeof(arr) = %zu\\n", sizeof(arr));\n    return 0;\n}`
};

function loadCourseData() {
  const data = window.COURSE_DATA || {};
  const ordered = [data.ch1, data.ch2, data.ch3, data.ch4].filter(Boolean);
  if (ordered.length) return ordered;
  return Object.keys(data)
    .sort()
    .map(key => data[key])
    .filter(Boolean);
}

const course = loadCourseData();

const practiceTasks = Array.from({ length: 32 }, (_, idx) => {
  const n = idx + 1;
  return {
    id: `task-${n}`,
    level: n % 3 === 0 ? "Բարդ" : n % 2 === 0 ? "Միջին" : "Հեշտ",
    title: `Առաջադրանք ${n}`,
    description: `Տպեք «Task ${n}»։`,
    expectedOutput: `Task ${n}`,
    hint: `printf("Task ${n}");`,
    starterCode: `#include <stdio.h>\n\nint main() {\n    return 0;\n}`
  };
});

function safeLoadJson(key) {
  try { const p = JSON.parse(localStorage.getItem(key) || "{}"); return p && typeof p === "object" ? p : {}; } catch (_) { return {}; }
}
function safeSaveJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
}
function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function simulateCOutput(code) {
  const matches = [...String(code || "").matchAll(/printf\s*\(\s*"([^"]*)"/g)];
  return matches.map(m => m[1].replace(/\\n/g, "\n")).join("") || "Կոդում printf() չի գտնվել։";
}

let completed = safeLoadJson("c_learn_done");
let practiceDone = safeLoadJson("c_learn_practice_done");
let activeChapterId = course[0]?.id || 1, expandedLessonIdx = 0, activeStepIdx = 0, activeQuizIndex = 0, quizSelections = {}, activeTaskIndex = 0, practiceStatus = null;
let playgroundCode = C_PRESETS.basics, playgroundOutput = "Սպասում է գործարկմանը…";

function setChromeMode(isReader) {
  document.querySelector(".app")?.classList.toggle("reader-mode", isReader);
  document.getElementById("top-header")?.classList.toggle("hidden", isReader);
  document.getElementById("bottom-nav")?.classList.toggle("hidden", isReader);
}
function getChapterPercent(ch) {
  const done = ch.lessons.filter((_, i) => completed[`${ch.id}-${i}`]).length;
  return ch.lessons.length ? Math.round((done / ch.lessons.length) * 100) : 0;
}
function updateTotalProgress() {
  const total = course.reduce((s, ch) => s + ch.lessons.length, 0);
  const done = course.reduce((s, ch) => s + ch.lessons.filter((_, i) => completed[`${ch.id}-${i}`]).length, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const t = document.getElementById("total-progress-text"), f = document.getElementById("total-progress-fill");
  if (t) t.textContent = `${pct}% ավարտված`;
  if (f) f.style.width = `${pct}%`;
}
function setActiveNav(view) {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.view === view));
}
function bindInlineEditors() {
  document.querySelectorAll("[data-inline-try]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inlineTry;
      const pre = document.getElementById(`pre-${id}`), ed = document.getElementById(`editor-${id}`), run = document.querySelector(`[data-inline-run="${id}"]`);
      if (!pre || !ed || !run) return;
      pre.style.display = "none"; ed.style.display = "block"; btn.style.display = "none"; run.style.display = "inline-block";
    });
  });
  document.querySelectorAll("[data-inline-run]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.inlineRun;
      const ed = document.getElementById(`editor-${id}`), out = document.getElementById(`output-${id}`);
      if (ed && out) out.textContent = simulateCOutput(ed.value);
    });
  });
}

function renderChapters() {
  setChromeMode(false); setActiveNav("chapters");
  const container = document.getElementById("view-container");
  if (!container) return;
  container.innerHTML = `<div class="section-sub">Բոլոր գլուխները</div><h1 class="section-title">C հիմունքներ</h1>` + course.map(ch => `
    <div class="chapter-card ${ch.id === activeChapterId ? "active" : ""}" data-chapter-id="${ch.id}">
      <div class="chapter-title">#${ch.id} ${ch.title}</div>
      <div class="ring" style="--pct: ${getChapterPercent(ch)}%"><span>${getChapterPercent(ch)}%</span></div>
    </div>`).join("");
  container.querySelectorAll(".chapter-card").forEach(c => c.addEventListener("click", () => { activeChapterId = Number(c.dataset.chapterId); expandedLessonIdx = 0; renderLessons(); }));
  updateTotalProgress();
}

function renderLessons() {
  setChromeMode(false); setActiveNav("lessons");
  const ch = course.find(c => c.id === activeChapterId) || course[0];
  const container = document.getElementById("view-container");
  if (!container || !ch) return;
  container.innerHTML = `
    <div class="top-bar-actions"><button class="back-btn" type="button" id="back-to-chapters-btn">← Գլուխներ</button><span class="section-sub">${getChapterPercent(ch)}% ավարտված</span></div>
    <div class="section-sub">Գլուխ ${ch.id}․</div><h1 class="section-title">${ch.title}</h1>
    <div class="timeline-card">${ch.lessons.map((lesson, i) => {
      const key = `${ch.id}-${i}`, isDone = !!completed[key], isExpanded = i === expandedLessonIdx;
      return `<div class="lesson-item" data-lesson-idx="${i}"><div class="check-circle ${isDone ? "done" : ""}" data-toggle-key="${key}">${isDone ? "✓" : ""}</div><div class="lesson-body"><div class="lesson-name">${lesson.title}</div>${isExpanded ? `<button class="lesson-cta" type="button" data-open-lesson="${i}">${lesson.type === "quiz_pack" ? "Սկսել թեստը" : "Բացել դասը"}</button>` : ""}</div></div>`;
    }).join("")}</div>`;
  document.getElementById("back-to-chapters-btn")?.addEventListener("click", renderChapters);
  container.querySelectorAll(".lesson-item").forEach(it => it.addEventListener("click", () => { expandedLessonIdx = Number(it.dataset.lessonIdx); renderLessons(); }));
  container.querySelectorAll("[data-toggle-key]").forEach(el => el.addEventListener("click", e => { e.stopPropagation(); completed[el.dataset.toggleKey] = !completed[el.dataset.toggleKey]; safeSaveJson("c_learn_done", completed); renderLessons(); }));
  container.querySelectorAll("[data-open-lesson]").forEach(btn => btn.addEventListener("click", e => { e.stopPropagation(); activeQuizIndex = 0; openLessonReader(ch.id, Number(btn.dataset.openLesson), 0); }));
  updateTotalProgress();
}

function renderQuizPack(ch, lessonIdx, lesson) {
  const container = document.getElementById("view-container");
  if (!container) return;
  const qIdx = Math.max(0, Math.min(activeQuizIndex, lesson.questions.length - 1));
  activeQuizIndex = qIdx;
  const q = lesson.questions[qIdx], selected = quizSelections[qIdx], hasAnswered = typeof selected === "number", isCorrect = hasAnswered && selected === q.answerIndex;
  const solvedCount = lesson.questions.filter((item, i) => quizSelections[i] === item.answerIndex).length;
  const feedbackHtml = hasAnswered ? (isCorrect ? `<div class="feedback-box"><strong>Ճիշտ է․</strong> ${escapeHtml(q.correctExplanation)}</div>` : `<div class="feedback-box error"><strong>Սխալ․</strong> ${escapeHtml(q.optionExplanations?.[selected] || "")}</div>`) : "";
  container.innerHTML = `
    <div class="top-bar-actions"><button class="back-btn" type="button" id="quiz-back-btn">← Գլուխ ${ch.id}</button><span class="section-sub">Հարց ${qIdx + 1} / ${lesson.questions.length} • Ճիշտ՝ ${solvedCount}</span></div>
    <h1 class="section-title">${lesson.title}</h1>
    <div class="quiz-stepper">${lesson.questions.map((item, i) => `<button class="quiz-pill ${i === qIdx ? "active" : ""} ${quizSelections[i] === item.answerIndex ? "solved" : ""}" type="button" data-q-pill="${i}">${i + 1}</button>`).join("")}</div>
    <div class="lesson-card">
      <p class="lesson-text"><strong>${escapeHtml(q.question)}</strong></p>
      ${q.code ? `<div class="code-box">${escapeHtml(q.code)}</div>` : ""}
      ${q.options.map((opt, idx) => `<button class="quiz-option ${hasAnswered ? (idx === q.answerIndex ? "correct" : idx === selected ? "wrong" : "") : ""}" type="button" data-opt-idx="${idx}">${escapeHtml(opt)}</button>`).join("")}
      ${feedbackHtml}
      <div class="task-actions">
        ${qIdx > 0 ? `<button class="secondary-btn" type="button" id="quiz-prev-btn">← Նախորդը</button>` : ""}
        ${qIdx + 1 < lesson.questions.length ? `<button class="primary-btn" type="button" id="quiz-next-btn">Հաջորդ հարցը →</button>` : `<button class="primary-btn" type="button" id="quiz-finish-btn">Ավարտել</button>`}
      </div>
    </div>`;
  document.getElementById("quiz-back-btn")?.addEventListener("click", renderLessons);
  container.querySelectorAll("[data-q-pill]").forEach(b => b.addEventListener("click", () => { activeQuizIndex = Number(b.dataset.qPill); renderQuizPack(ch, lessonIdx, lesson); }));
  container.querySelectorAll(".quiz-option").forEach(b => b.addEventListener("click", () => {
    quizSelections[qIdx] = Number(b.dataset.optIdx);
    if (lesson.questions.every((item, i) => quizSelections[i] === item.answerIndex)) { completed[`${ch.id}-${lessonIdx}`] = true; safeSaveJson("c_learn_done", completed); updateTotalProgress(); }
    renderQuizPack(ch, lessonIdx, lesson);
  }));
  document.getElementById("quiz-prev-btn")?.addEventListener("click", () => { activeQuizIndex--; renderQuizPack(ch, lessonIdx, lesson); });
  document.getElementById("quiz-next-btn")?.addEventListener("click", () => { activeQuizIndex++; renderQuizPack(ch, lessonIdx, lesson); });
  document.getElementById("quiz-finish-btn")?.addEventListener("click", renderLessons);
}

function openLessonReader(chapterId, lessonIdx, stepIdx = 0) {
  activeChapterId = chapterId; expandedLessonIdx = lessonIdx; activeStepIdx = stepIdx;
  const ch = course.find(c => c.id === chapterId) || course[0], lesson = ch.lessons[lessonIdx] || ch.lessons[0];
  const container = document.getElementById("view-container");
  if (!container || !lesson) return;
  if (lesson.type === "steps") {
    setChromeMode(true);
    const step = lesson.steps[stepIdx] || lesson.steps[0], isLast = stepIdx === lesson.steps.length - 1;
    container.innerHTML = `
      <div class="step-reader">
        <div class="step-progress-bar">${lesson.steps.map((_, i) => `<div class="step-segment ${i <= stepIdx ? "filled" : ""}"></div>`).join("")}</div>
        <div class="step-content"><h1 class="step-title">${step.title}</h1>${step.html}</div>
        <div class="step-footer">
          <div class="footer-icons">
            <button class="icon-btn" type="button" id="reader-close-btn">✕</button>
            <button class="icon-btn" type="button" id="reader-prev-btn" ${stepIdx === 0 ? 'disabled style="opacity:0.35;"' : ""}>←</button>
          </div>
          <button class="next-btn ${isLast ? "finish" : ""}" type="button" id="reader-next-btn">${isLast ? "Ավարտել" : "Հաջորդը"}</button>
        </div>
      </div>`;
    bindInlineEditors();
    document.getElementById("reader-close-btn")?.addEventListener("click", renderLessons);
    document.getElementById("reader-prev-btn")?.addEventListener("click", () => { if (activeStepIdx > 0) openLessonReader(chapterId, lessonIdx, activeStepIdx - 1); });
    document.getElementById("reader-next-btn")?.addEventListener("click", () => {
      if (isLast) { completed[`${chapterId}-${lessonIdx}`] = true; safeSaveJson("c_learn_done", completed); renderLessons(); }
      else openLessonReader(chapterId, lessonIdx, activeStepIdx + 1);
    });
    return;
  }
  setChromeMode(false);
  if (lesson.type === "quiz_pack") { renderQuizPack(ch, lessonIdx, lesson); return; }
  container.innerHTML = `
    <div class="top-bar-actions"><button class="back-btn" type="button" id="lesson-back-btn">← Գլուխ ${ch.id}</button><button class="secondary-btn" type="button" id="open-in-editor-btn">Փորձել խմբագրիչում</button></div>
    <h1 class="section-title">${lesson.title}</h1>
    <div class="lesson-card"><p class="lesson-text">${lesson.body}</p><div class="code-box">${escapeHtml(lesson.code)}</div><button class="primary-btn" type="button" id="mark-done-btn">Նշել որպես ավարտված</button></div>`;
  document.getElementById("lesson-back-btn")?.addEventListener("click", renderLessons);
  document.getElementById("open-in-editor-btn")?.addEventListener("click", () => { playgroundCode = lesson.code; renderPlayground(); });
  document.getElementById("mark-done-btn")?.addEventListener("click", () => { completed[`${chapterId}-${lessonIdx}`] = true; safeSaveJson("c_learn_done", completed); renderLessons(); });
}

function renderPractice(customCode = null) {
  setChromeMode(false); setActiveNav("practice");
  const task = practiceTasks[activeTaskIndex] || practiceTasks[0], isSolved = !!practiceDone[task.id], codeValue = customCode !== null ? customCode : task.starterCode;
  const container = document.getElementById("view-container");
  if (!container) return;
  container.innerHTML = `
    <div class="section-sub">Առաջադրանք ${activeTaskIndex + 1} / ${practiceTasks.length}</div>
    <h1 class="section-title">Գործնական աշխատանք</h1>
    <div class="task-stepper">${practiceTasks.map((t, i) => `<div class="task-step-pill ${practiceDone[t.id] ? "done" : i === activeTaskIndex ? "current" : ""}" data-task-pill="${i}"></div>`).join("")}</div>
    <div class="lesson-card ${isSolved ? "completed-task" : ""}">
      <div class="task-header"><div class="chapter-title">${task.title}</div><span class="task-badge ${isSolved ? "done" : ""}">${isSolved ? "✓ Լուծված" : task.level}</span></div>
      <p class="lesson-text">${task.description}</p>
      <textarea id="practice-editor" class="code-editor">${escapeHtml(codeValue)}</textarea>
      <div class="task-actions">
        <button class="primary-btn" type="button" id="practice-check-btn">▶ Ստուգել</button>
        <button class="secondary-btn" type="button" id="practice-hint-btn">Հուշում</button>
        <button class="secondary-btn" type="button" id="practice-reset-btn">Վերականգնել</button>
      </div>
      ${practiceStatus ? `<div class="status-banner ${practiceStatus.ok ? "ok" : "warn"}">${escapeHtml(practiceStatus.message)}</div>` : ""}
      ${practiceStatus && practiceStatus.ok && activeTaskIndex + 1 < practiceTasks.length ? `<button class="next-task-btn" type="button" id="practice-next-btn">Հաջորդը →</button>` : ""}
    </div>`;
  container.querySelectorAll("[data-task-pill]").forEach(p => p.addEventListener("click", () => { activeTaskIndex = Number(p.dataset.taskPill); practiceStatus = null; renderPractice(); }));
  document.getElementById("practice-check-btn")?.addEventListener("click", () => {
    const val = document.getElementById("practice-editor")?.value || "", out = simulateCOutput(val);
    if (out === task.expectedOutput) { practiceDone[task.id] = true; safeSaveJson("c_learn_practice_done", practiceDone); practiceStatus = { ok: true, message: "Ճիշտ է։" }; }
    else practiceStatus = { ok: false, message: `Ակնկալվում էր՝ «${task.expectedOutput}»։` };
    renderPractice(val);
  });
  document.getElementById("practice-hint-btn")?.addEventListener("click", () => { practiceStatus = { ok: false, message: `Հուշում․ ${task.hint}` }; renderPractice(document.getElementById("practice-editor")?.value || codeValue); });
  document.getElementById("practice-reset-btn")?.addEventListener("click", () => { practiceStatus = null; renderPractice(task.starterCode); });
  document.getElementById("practice-next-btn")?.addEventListener("click", () => { practiceStatus = null; activeTaskIndex++; renderPractice(); });
  updateTotalProgress();
}

function renderPlayground() {
  setChromeMode(false); setActiveNav("code");
  const container = document.getElementById("view-container");
  if (!container) return;
  container.innerHTML = `
    <div class="section-sub">C լեզվի խմբագրիչ</div><h1 class="section-title">C կոդի փորձադաշտ</h1>
    <div class="preset-row" id="c-presets">
      <button class="preset-btn" type="button" data-preset="basics">Հիմունքներ</button>
      <button class="preset-btn" type="button" data-preset="precisionIncDec">%.2lf &amp; ++/--</button>
      <button class="preset-btn" type="button" data-preset="sizeofSwap">sizeof &amp; Swap</button>
      <button class="preset-btn" type="button" data-preset="conditions">if / else</button>
      <button class="preset-btn" type="button" data-preset="loops">for / while</button>
      <button class="preset-btn" type="button" data-preset="arraysPointers">Զանգված</button>
    </div>
    <textarea id="c-editor" class="code-editor">${escapeHtml(playgroundCode)}</textarea>
    <div class="task-actions"><button class="primary-btn" type="button" id="run-c-btn">▶ Գործարկել</button><button class="secondary-btn" type="button" id="clear-c-btn">Մաքրել</button></div>
    <div class="output-panel"><div class="output-panel-header"><span>ԵԼՔ (STDOUT)</span><span>Պատրաստ է</span></div><pre id="c-output">${escapeHtml(playgroundOutput)}</pre></div>`;
  document.getElementById("run-c-btn")?.addEventListener("click", () => { playgroundCode = document.getElementById("c-editor")?.value || playgroundCode; playgroundOutput = simulateCOutput(playgroundCode); renderPlayground(); });
  document.getElementById("clear-c-btn")?.addEventListener("click", () => { playgroundOutput = "Սպասում է գործարկմանը…"; renderPlayground(); });
  document.getElementById("c-presets")?.addEventListener("click", e => { const k = e.target.closest(".preset-btn")?.dataset.preset; if (k && C_PRESETS[k]) { playgroundCode = C_PRESETS[k]; playgroundOutput = "Սպասում է գործարկմանը…"; renderPlayground(); } });
  updateTotalProgress();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => {
    const v = btn.dataset.view;
    if (v === "chapters") renderChapters();
    else if (v === "lessons") renderLessons();
    else if (v === "practice") { practiceStatus = null; renderPractice(); }
    else if (v === "code") renderPlayground();
  }));
  renderChapters();
});