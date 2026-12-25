const TRACKS = [
  { id: "c", name: "C լեզու", badge: "Ակտիվ", desc: "Հիմունքներ, ցուցիչներ և համակարգային մտածողություն", ready: true },
  { id: "python", name: "Python", badge: "Նախնական", desc: "Ավտոմատացում, տվյալներ և արագ նախատիպավորում", ready: true },
  { id: "java", name: "Java", badge: "Նախնական", desc: "Օբյեկտակողմնորոշված ծրագրավորում և կառուցվածքներ", ready: true }
];

const TRACK_PRESETS = {
  c: {
    basics: `#include <stdio.h>\n\nint main() {\n    int a = 12, b = 5;\n    printf("sum = %d\\n", a + b);\n    return 0;\n}`,
    types: `#include <stdio.h>\n\nint main() {\n    double pi = 3.14;\n    printf("pi = %.2f\\n", pi);\n    return 0;\n}`
  },
  python: {
    basics: `a, b = 12, 5\nprint(f"sum = {a + b}")`,
    types: `pi = 3.14\nprint(f"pi = {pi:.2f}")`
  },
  java: {
    basics: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("sum = 17");\n    }\n}`,
    types: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("pi = 3.14");\n    }\n}`
  }
};

const STORAGE_KEYS = {
  done: "vektoris_done_v1",
  noHoliday: "vektoris_no_holiday"
};

function safeLoad(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch (_) { return fallback; }
}
function safeSave(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
}
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function simulateOutput(trackId, code) {
  const src = String(code || "");
  if (trackId === "python") {
    const matches = [...src.matchAll(/print\s*\(\s*f?["']([^"']*)["']\s*\)/g)];
    return matches.map(m => m[1].replace(/\\n/g, "\n")).join("\n") || "print() չի գտնվել։";
  }
  if (trackId === "java") {
    const matches = [...src.matchAll(/System\.out\.println\s*\(\s*"([^"]*)"\s*\)/g)];
    return matches.map(m => m[1].replace(/\\n/g, "\n")).join("\n") || "println() չի գտնվել։";
  }
  const matches = [...src.matchAll(/printf\s*\(\s*"([^"]*)"/g)];
  return matches.map(m => m[1].replace(/\\n/g, "\n")).join("") || "printf() չի գտնվել։";
}

let activeTrackId = "c";
let completedByTrack = safeLoad(STORAGE_KEYS.done, { c: {}, python: {}, java: {} });
let activeChapterId = 1;
let expandedLessonIdx = 0;
let playgroundCodeByTrack = {
  c: TRACK_PRESETS.c.basics,
  python: TRACK_PRESETS.python.basics,
  java: TRACK_PRESETS.java.basics
};
let playgroundOutput = "Սպասում է գործարկմանը…";

function getTrackChapters(trackId) {
  const bucket = window.COURSE_DATA?.[trackId] || {};
  return Object.keys(bucket).map(k => bucket[k]).filter(Boolean);
}

function getChapterPercent(ch) {
  const doneMap = completedByTrack[activeTrackId] || {};
  const done = ch.lessons.filter((_, i) => doneMap[`${ch.id}-${i}`]).length;
  return ch.lessons.length ? Math.round((done / ch.lessons.length) * 100) : 0;
}

function updateProgress() {
  const chapters = getTrackChapters(activeTrackId);
  const doneMap = completedByTrack[activeTrackId] || {};
  const total = chapters.reduce((s, c) => s + c.lessons.length, 0);
  const done = chapters.reduce((s, c) => s + c.lessons.filter((_, i) => doneMap[`${c.id}-${i}`]).length, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const label = document.getElementById("active-track-label");
  const text = document.getElementById("total-progress-text");
  const fill = document.getElementById("total-progress-fill");
  if (label) {
    label.innerHTML = `<span class="brand-mark">◈</span><span class="brand-name">ՎԵԿՏՈՐԻՍ</span>`;
  }
  if (text) text.textContent = `${pct}% ավարտված`;
  if (fill) fill.style.width = `${pct}%`;
}

function setActiveNav(view) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
}
function setChromeMode(isReader) {
  document.getElementById("app")?.classList.toggle("reader-mode", isReader);
  document.getElementById("top-header")?.classList.toggle("hidden", isReader);
  document.getElementById("bottom-nav")?.classList.toggle("hidden", isReader);
}

function renderTracks() {
  setChromeMode(false);
  setActiveNav("tracks");
  const el = document.getElementById("view-container");
  el.innerHTML = `
    <div class="section-sub">Ընտրիր ուսումնական ուղղությունը</div>
    <h1 class="section-title">Ծրագրավորման լեզուներ</h1>
    <div class="track-grid">
      ${TRACKS.map(t => `
        <div class="track-card ${t.ready ? "" : "locked"}" data-track="${t.id}">
          <div>
            <div class="track-name">${t.name}</div>
            <div class="track-desc">${t.desc}</div>
          </div>
          <span class="pill-tag ${t.ready ? "" : "soon"}">${t.badge}</span>
        </div>
      `).join("")}
    </div>
  `;
  el.querySelectorAll(".track-card").forEach(card => {
    card.addEventListener("click", () => {
      const t = TRACKS.find(x => x.id === card.dataset.track);
      if (!t?.ready) return;
      activeTrackId = t.id;
      activeChapterId = 1;
      expandedLessonIdx = 0;
      playgroundOutput = "Սպասում է գործարկմանը…";
      renderChapters();
    });
  });
  updateProgress();
}

function renderChapters() {
  setChromeMode(false);
  setActiveNav("chapters");
  const chapters = getTrackChapters(activeTrackId);
  const el = document.getElementById("view-container");
  el.innerHTML = `
    <div class="section-sub">Ուղղություն՝ ${activeTrackId.toUpperCase()}</div>
    <h1 class="section-title">Գլուխներ</h1>
    ${chapters.map(ch => `
      <div class="chapter-card ${ch.id === activeChapterId ? "active" : ""}" data-ch="${ch.id}">
        <div class="chapter-title">#${ch.id} ${ch.title}</div>
        <div class="ring" style="--pct:${getChapterPercent(ch)}%"><span>${getChapterPercent(ch)}%</span></div>
      </div>
    `).join("")}
  `;
  el.querySelectorAll(".chapter-card").forEach(c => {
    c.addEventListener("click", () => {
      activeChapterId = Number(c.dataset.ch);
      expandedLessonIdx = 0;
      renderLessons();
    });
  });
  updateProgress();
}

function renderLessons() {
  setChromeMode(false);
  const chapters = getTrackChapters(activeTrackId);
  const ch = chapters.find(c => c.id === activeChapterId) || chapters[0];
  if (!ch) {
    document.getElementById("view-container").innerHTML = `<div class="lesson-card"><p class="step-text">Այս ուղղության դասերը դեռ բեռնված չեն։</p></div>`;
    return;
  }
  const doneMap = completedByTrack[activeTrackId] || {};
  const el = document.getElementById("view-container");
  el.innerHTML = `
    <div class="top-bar-actions">
      <button class="back-btn" type="button" id="back-ch-btn">← Գլուխներ</button>
      <span class="section-sub">${getChapterPercent(ch)}%</span>
    </div>
    <h1 class="section-title">${ch.title}</h1>
    <div class="timeline-card">
      ${ch.lessons.map((l, i) => {
        const key = `${ch.id}-${i}`;
        const isDone = !!doneMap[key];
        return `
          <div class="lesson-item" data-idx="${i}">
            <div class="check-circle ${isDone ? "done" : ""}" data-key="${key}">${isDone ? "✓" : ""}</div>
            <div class="lesson-body">
              <div class="lesson-name">${l.title}</div>
              ${i === expandedLessonIdx ? `<button class="lesson-cta" type="button" data-open="${i}">Բացել</button>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
  document.getElementById("back-ch-btn")?.addEventListener("click", renderChapters);
  el.querySelectorAll(".lesson-item").forEach(it => it.addEventListener("click", () => { expandedLessonIdx = Number(it.dataset.idx); renderLessons(); }));
  el.querySelectorAll("[data-key]").forEach(btn => btn.addEventListener("click", e => {
    e.stopPropagation();
    const k = btn.dataset.key;
    completedByTrack[activeTrackId] = completedByTrack[activeTrackId] || {};
    completedByTrack[activeTrackId][k] = !completedByTrack[activeTrackId][k];
    safeSave(STORAGE_KEYS.done, completedByTrack);
    renderLessons();
  }));
  el.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", e => {
    e.stopPropagation();
    openReader(ch.id, Number(btn.dataset.open), 0);
  }));
  updateProgress();
}

function openReader(chId, lessonIdx, stepIdx = 0) {
  const chapters = getTrackChapters(activeTrackId);
  const ch = chapters.find(c => c.id === chId) || chapters[0];
  const lesson = ch?.lessons?.[lessonIdx];
  if (!lesson) return;
  const el = document.getElementById("view-container");
  if (lesson.type === "steps") {
    setChromeMode(true);
    const step = lesson.steps[stepIdx] || lesson.steps[0];
    const isLast = stepIdx === lesson.steps.length - 1;
    el.innerHTML = `
      <div class="step-reader">
        <div class="step-progress-bar">${lesson.steps.map((_, i) => `<div class="step-segment ${i <= stepIdx ? "filled" : ""}"></div>`).join("")}</div>
        <div class="step-content"><h1 class="step-title">${step.title}</h1>${step.html}</div>
        <div class="step-footer">
          <div class="footer-icons">
            <button class="icon-btn" type="button" id="close-reader">✕</button>
            <button class="icon-btn" type="button" id="prev-step" ${stepIdx === 0 ? "disabled" : ""}>←</button>
          </div>
          <button class="next-btn ${isLast ? "finish" : ""}" type="button" id="next-step">${isLast ? "Ավարտել" : "Հաջորդը"}</button>
        </div>
      </div>
    `;
    document.getElementById("close-reader")?.addEventListener("click", renderLessons);
    document.getElementById("prev-step")?.addEventListener("click", () => openReader(chId, lessonIdx, stepIdx - 1));
    document.getElementById("next-step")?.addEventListener("click", () => {
      if (isLast) {
        completedByTrack[activeTrackId] = completedByTrack[activeTrackId] || {};
        completedByTrack[activeTrackId][`${chId}-${lessonIdx}`] = true;
        safeSave(STORAGE_KEYS.done, completedByTrack);
        renderLessons();
      } else openReader(chId, lessonIdx, stepIdx + 1);
    });
    return;
  }
  setChromeMode(false);
  el.innerHTML = `
    <div class="top-bar-actions"><button class="back-btn" type="button" id="back-l-btn">← Դասեր</button></div>
    <h1 class="section-title">${lesson.title}</h1>
    <div class="lesson-card">
      <p class="step-text">${lesson.body}</p>
      <div class="code-box">${escapeHtml(lesson.code)}</div>
      <button class="primary-btn" type="button" id="done-l-btn">Նշել ավարտված</button>
    </div>
  `;
  document.getElementById("back-l-btn")?.addEventListener("click", renderLessons);
  document.getElementById("done-l-btn")?.addEventListener("click", () => {
    completedByTrack[activeTrackId] = completedByTrack[activeTrackId] || {};
    completedByTrack[activeTrackId][`${chId}-${lessonIdx}`] = true;
    safeSave(STORAGE_KEYS.done, completedByTrack);
    renderLessons();
  });
}

function renderPractice() {
  setChromeMode(false); setActiveNav("practice");
  const el = document.getElementById("view-container");
  const starter = activeTrackId === "python"
    ? `print("")`
    : activeTrackId === "java"
      ? `public class Main {\n    public static void main(String[] args) {\n    }\n}`
      : `#include <stdio.h>\nint main() {\n    return 0;\n}`;

  el.innerHTML = `
    <div class="section-sub">Արագ ստուգում (${activeTrackId.toUpperCase()})</div>
    <h1 class="section-title">Գործնական</h1>
    <div class="lesson-card">
      <p class="step-text">Տպիր <code>Hello, 2027!</code> արտահայտությունը ${activeTrackId.toUpperCase()} լեզվով։</p>
      <textarea id="p-ed" class="code-editor">${escapeHtml(starter)}</textarea>
      <button class="primary-btn" type="button" id="p-check">▶ Ստուգել</button>
      <div class="output-panel"><pre id="p-out">Սպասում է ստուգմանը…</pre></div>
    </div>
  `;
  document.getElementById("p-check")?.addEventListener("click", () => {
    const out = simulateOutput(activeTrackId, document.getElementById("p-ed")?.value || "");
    document.getElementById("p-out").textContent = out === "Hello, 2027!" ? "✓ Ճիշտ է՝ Hello, 2027!" : `Ստացվեց՝ ${out}`;
  });
}

function renderPlayground() {
  setChromeMode(false); setActiveNav("code");
  const el = document.getElementById("view-container");
  const presets = TRACK_PRESETS[activeTrackId] || TRACK_PRESETS.c;
  const currentCode = playgroundCodeByTrack[activeTrackId] || presets.basics;

  el.innerHTML = `
    <div class="section-sub">Խմբագրիչ (${activeTrackId.toUpperCase()})</div>
    <h1 class="section-title">Փորձադաշտ</h1>
    <div class="preset-row">
      <button class="preset-btn" type="button" data-p="basics">Հիմունքներ</button>
      <button class="preset-btn" type="button" data-p="types">Տիպեր</button>
    </div>
    <textarea id="c-ed" class="code-editor">${escapeHtml(currentCode)}</textarea>
    <div class="task-actions">
      <button class="primary-btn" type="button" id="run-btn">▶ Գործարկել</button>
      <button class="secondary-btn" type="button" id="clr-btn">Մաքրել</button>
    </div>
    <div class="output-panel">
      <div class="output-panel-header"><span>STDOUT</span><span>Պատրաստ է</span></div>
      <pre id="c-out">${escapeHtml(playgroundOutput)}</pre>
    </div>
  `;
  el.querySelectorAll("[data-p]").forEach(b => b.addEventListener("click", () => {
    playgroundCodeByTrack[activeTrackId] = presets[b.dataset.p] || currentCode;
    playgroundOutput = "Սպասում է գործարկմանը…";
    renderPlayground();
  }));
  document.getElementById("run-btn")?.addEventListener("click", () => {
    const code = document.getElementById("c-ed")?.value || currentCode;
    playgroundCodeByTrack[activeTrackId] = code;
    playgroundOutput = simulateOutput(activeTrackId, code);
    renderPlayground();
  });
  document.getElementById("clr-btn")?.addEventListener("click", () => {
    playgroundOutput = "Սպասում է գործարկմանը…";
    renderPlayground();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const holidayBtn = document.getElementById("holiday-toggle-btn");
  if (safeLoad(STORAGE_KEYS.noHoliday, false)) document.body.classList.add("no-holiday");
  holidayBtn?.addEventListener("click", () => {
    const off = document.body.classList.toggle("no-holiday");
    safeSave(STORAGE_KEYS.noHoliday, off);
  });

  document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => {
    const v = btn.dataset.view;
    if (v === "tracks") renderTracks();
    else if (v === "chapters") renderChapters();
    else if (v === "practice") renderPractice();
    else if (v === "code") renderPlayground();
  }));

  try {
    renderTracks();
  } catch (err) {
    console.error(err);
    const el = document.getElementById("view-container");
    if (el) el.innerHTML = `<div class="lesson-card"><p class="step-text">Տվյալների բեռնման սխալ՝ ստուգիր Console-ը (F12)։</p></div>`;
  }
});