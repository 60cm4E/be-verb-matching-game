/* ===== Be동사 매칭 게임 - Game Logic ===== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // --- State ---
  let currentChapter = null;
  let activeQuestions = []; // questions for current round
  let shuffledAnswers = []; // shuffled answer cards
  let selectedSubject = null; // index in activeQuestions
  let selectedAnswer = null; // index in shuffledAnswers
  let matches = {}; // subjectIdx -> answerIdx
  let reverseMatches = {}; // answerIdx -> subjectIdx
  let results = null; // after checking
  let wrongOnly = false; // retry mode
  const LABELS = "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙ".split("");

  // --- DOM refs ---
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const screens = {
    chapters: $("#screen-chapters"),
    game: $("#screen-game"),
    result: $("#screen-result"),
  };

  // --- Progress (localStorage) ---
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem("beVerbProgress") || "{}");
    } catch {
      return {};
    }
  }
  function saveProgress(chId, score, total) {
    const p = loadProgress();
    if (!p[chId] || score > p[chId].score) {
      p[chId] = { score, total, ts: Date.now() };
    }
    localStorage.setItem("beVerbProgress", JSON.stringify(p));
  }

  // --- Screen management ---
  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo(0, 0);
  }

  // --- Chapter Grid ---
  function renderChapters() {
    const grid = $("#chapter-grid");
    const progress = loadProgress();
    grid.innerHTML = "";

    CHAPTERS.forEach((ch) => {
      const card = document.createElement("button");
      card.className = "chapter-card";
      card.id = `chapter-card-${ch.id}`;

      const prog = progress[ch.id];
      let statusIcon = "";
      let statusClass = "";
      if (prog) {
        if (prog.score === prog.total) {
          statusIcon = '<span class="ch-status perfect">★</span>';
          statusClass = "completed-perfect";
        } else {
          statusIcon = `<span class="ch-status partial">✓</span>`;
          statusClass = "completed-partial";
        }
      }

      if (statusClass) card.classList.add(statusClass);

      card.innerHTML = `
        <div class="ch-number">${ch.id}</div>
        <div class="ch-info">
          <div class="ch-title">${ch.title}</div>
          <div class="ch-desc">${ch.desc}</div>
          ${prog ? `<div class="ch-score">${prog.score}/${prog.total}</div>` : ""}
        </div>
        ${statusIcon}
      `;
      card.addEventListener("click", () => startChapter(ch.id, false));
      grid.appendChild(card);
    });
  }

  // --- Start Chapter ---
  function startChapter(chId, retryWrongOnlyFlag, wrongQuestions) {
    currentChapter = CHAPTERS.find((c) => c.id === chId);
    wrongOnly = retryWrongOnlyFlag;

    if (wrongQuestions && wrongQuestions.length > 0) {
      activeQuestions = wrongQuestions.map((q) => ({ ...q }));
    } else {
      activeQuestions = currentChapter.questions.map((q) => ({ ...q }));
    }

    // Build shuffled answer pool
    shuffledAnswers = activeQuestions.map((q, i) => ({
      label: LABELS[i],
      verb: q.answer,
      origIdx: i,
    }));
    // Shuffle
    for (let i = shuffledAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledAnswers[i], shuffledAnswers[j]] = [shuffledAnswers[j], shuffledAnswers[i]];
    }
    // Reassign labels after shuffle
    shuffledAnswers.forEach((a, i) => (a.label = LABELS[i]));

    matches = {};
    reverseMatches = {};
    selectedSubject = null;
    selectedAnswer = null;
    results = null;

    $("#game-chapter-title").textContent = currentChapter.title;
    $("#game-chapter-desc").textContent = currentChapter.desc + (wrongOnly ? " (오답 복습)" : "");
    $("#btn-check").disabled = true;

    renderGameBoard();
    showScreen("game");
  }

  // --- Render Game Board ---
  function renderGameBoard() {
    const subCol = $("#col-subjects");
    const ansCol = $("#col-answers");
    subCol.innerHTML = "";
    ansCol.innerHTML = "";

    activeQuestions.forEach((q, i) => {
      const card = document.createElement("button");
      card.className = "match-card subject-card";
      card.dataset.idx = i;
      card.id = `subject-${i}`;
      card.innerHTML = `
        <span class="card-num">${q.id}.</span>
        <span class="card-text">${q.subject}</span>
        ${q.hint ? `<span class="card-hint">${q.hint}</span>` : ""}
      `;
      card.addEventListener("click", () => onSubjectClick(i));
      subCol.appendChild(card);
    });

    shuffledAnswers.forEach((a, i) => {
      const card = document.createElement("button");
      card.className = "match-card answer-card";
      card.dataset.idx = i;
      card.id = `answer-${i}`;
      card.innerHTML = `
        <span class="card-label">${a.label}</span>
        <span class="card-text">${a.verb}</span>
      `;
      card.addEventListener("click", () => onAnswerClick(i));
      ansCol.appendChild(card);
    });

    updateLines();
    updateMatchCount();
  }

  // --- Click handlers ---
  function onSubjectClick(idx) {
    if (results) return;

    // If already matched, remove match
    if (matches[idx] !== undefined) {
      const aIdx = matches[idx];
      delete reverseMatches[aIdx];
      delete matches[idx];
      clearSelections();
      updateUI();
      return;
    }

    // Save any previously selected answer before clearing visual state
    const prevAnswer = selectedAnswer;
    clearSelections();
    selectedSubject = idx;
    $(`#subject-${idx}`).classList.add("selected");

    if (prevAnswer !== null) {
      selectedAnswer = prevAnswer;
      makeMatch();
    }
  }

  function onAnswerClick(idx) {
    if (results) return;

    // If already matched, remove that match
    if (reverseMatches[idx] !== undefined) {
      const sIdx = reverseMatches[idx];
      delete matches[sIdx];
      delete reverseMatches[idx];
      clearSelections();
      updateUI();
      return;
    }

    // Save any previously selected subject before clearing visual state
    const prevSubject = selectedSubject;
    clearSelections();
    selectedAnswer = idx;
    $(`#answer-${idx}`).classList.add("selected");

    if (prevSubject !== null) {
      selectedSubject = prevSubject;
      makeMatch();
    }
  }

  function makeMatch() {
    // Remove existing matches for these items
    if (matches[selectedSubject] !== undefined) {
      delete reverseMatches[matches[selectedSubject]];
    }
    if (reverseMatches[selectedAnswer] !== undefined) {
      delete matches[reverseMatches[selectedAnswer]];
    }

    matches[selectedSubject] = selectedAnswer;
    reverseMatches[selectedAnswer] = selectedSubject;
    clearSelections();
    updateUI();
  }

  function clearSelections() {
    $$(".match-card.selected").forEach((c) => c.classList.remove("selected"));
    selectedSubject = null;
    selectedAnswer = null;
  }

  function updateUI() {
    // Update matched state on cards
    $$(".subject-card").forEach((c) => {
      const idx = parseInt(c.dataset.idx);
      c.classList.toggle("matched", matches[idx] !== undefined);
    });
    $$(".answer-card").forEach((c) => {
      const idx = parseInt(c.dataset.idx);
      c.classList.toggle("matched", reverseMatches[idx] !== undefined);
    });

    updateLines();
    updateMatchCount();

    // Enable check button when all matched
    const allMatched = Object.keys(matches).length === activeQuestions.length;
    $("#btn-check").disabled = !allMatched;
  }

  function updateMatchCount() {
    const count = Object.keys(matches).length;
    $("#stat-matched").textContent = `${count}/${activeQuestions.length}`;
  }

  // --- Draw Lines ---
  function updateLines() {
    const svg = $("#lines-svg");
    svg.innerHTML = "";

    const board = $("#game-board");
    const boardRect = board.getBoundingClientRect();

    Object.entries(matches).forEach(([sIdx, aIdx]) => {
      const sCard = $(`#subject-${sIdx}`);
      const aCard = $(`#answer-${aIdx}`);
      if (!sCard || !aCard) return;

      const sRect = sCard.getBoundingClientRect();
      const aRect = aCard.getBoundingClientRect();

      const x1 = sRect.right - boardRect.left;
      const y1 = sRect.top + sRect.height / 2 - boardRect.top;
      const x2 = aRect.left - boardRect.left;
      const y2 = aRect.top + aRect.height / 2 - boardRect.top;

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", x1);
      line.setAttribute("y1", y1);
      line.setAttribute("x2", x2);
      line.setAttribute("y2", y2);

      // Color based on result
      let cls = "line-match";
      if (results) {
        const isCorrect = results[sIdx];
        cls = isCorrect ? "line-correct" : "line-wrong";
      }
      line.setAttribute("class", cls);
      svg.appendChild(line);
    });
  }

  // --- Check Answers ---
  function checkAnswers() {
    results = {};
    let correct = 0;

    activeQuestions.forEach((q, sIdx) => {
      const aIdx = matches[sIdx];
      const isCorrect = shuffledAnswers[aIdx].verb === q.answer;
      results[sIdx] = isCorrect;
      if (isCorrect) correct++;
    });

    // Apply result styles
    $$(".subject-card").forEach((c) => {
      const idx = parseInt(c.dataset.idx);
      c.classList.add(results[idx] ? "correct" : "wrong");
    });
    $$(".answer-card").forEach((c) => {
      const idx = parseInt(c.dataset.idx);
      const sIdx = reverseMatches[idx];
      if (sIdx !== undefined) {
        c.classList.add(results[sIdx] ? "correct" : "wrong");
      }
    });

    updateLines();

    // Save progress
    if (!wrongOnly) {
      saveProgress(currentChapter.id, correct, activeQuestions.length);
    }

    // Show result after delay
    setTimeout(() => showResult(correct), 1200);
  }

  // --- Result Screen ---
  function showResult(correct) {
    const total = activeQuestions.length;
    const pct = Math.round((correct / total) * 100);

    if (pct === 100) {
      $("#result-icon").textContent = "🎉";
      $("#result-title").textContent = "완벽해요!";
    } else if (pct >= 70) {
      $("#result-icon").textContent = "👏";
      $("#result-title").textContent = "잘했어요!";
    } else if (pct >= 40) {
      $("#result-icon").textContent = "💪";
      $("#result-title").textContent = "조금 더 노력해요!";
    } else {
      $("#result-icon").textContent = "📖";
      $("#result-title").textContent = "다시 복습해요!";
    }

    $("#result-score").innerHTML = `<span class="score-num">${correct}</span> / <span class="score-total">${total}</span> <span class="score-pct">(${pct}%)</span>`;

    // Details
    const details = $("#result-details");
    details.innerHTML = "";

    const wrongQuestions = [];
    activeQuestions.forEach((q, sIdx) => {
      if (!results[sIdx]) {
        wrongQuestions.push(q);
        const row = document.createElement("div");
        row.className = "result-row wrong";
        const aIdx = matches[sIdx];
        const chosen = shuffledAnswers[aIdx].verb;
        row.innerHTML = `
          <span class="rr-subject">${q.id}. ${q.subject}</span>
          <span class="rr-wrong">${chosen}</span>
          <span class="rr-arrow">→</span>
          <span class="rr-correct">${q.answer}</span>
        `;
        details.appendChild(row);
      }
    });

    // Retry wrong button
    const btnRetryWrong = $("#btn-retry-wrong");
    if (wrongQuestions.length > 0 && wrongQuestions.length < total) {
      btnRetryWrong.style.display = "";
      btnRetryWrong.textContent = `오답만 다시 풀기 (${wrongQuestions.length}문제)`;
      btnRetryWrong.onclick = () => {
        startChapter(currentChapter.id, true, wrongQuestions);
      };
    } else {
      btnRetryWrong.style.display = "none";
    }

    showScreen("result");
    renderChapters(); // update progress on chapter grid
  }

  // --- Reset ---
  function resetGame() {
    results = null;
    matches = {};
    reverseMatches = {};
    selectedSubject = null;
    selectedAnswer = null;

    // Re-shuffle
    for (let i = shuffledAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledAnswers[i], shuffledAnswers[j]] = [shuffledAnswers[j], shuffledAnswers[i]];
    }
    shuffledAnswers.forEach((a, i) => (a.label = LABELS[i]));

    renderGameBoard();
    $("#btn-check").disabled = true;

    // Remove result classes
    $$(".match-card").forEach((c) => {
      c.classList.remove("correct", "wrong", "matched", "selected");
    });
  }

  // --- Event Listeners ---
  $("#btn-back").addEventListener("click", () => {
    showScreen("chapters");
  });
  $("#btn-check").addEventListener("click", checkAnswers);
  $("#btn-reset").addEventListener("click", resetGame);
  $("#btn-retry-all").addEventListener("click", () => {
    startChapter(currentChapter.id, false);
  });
  $("#btn-to-chapters").addEventListener("click", () => {
    showScreen("chapters");
  });

  // Redraw lines on resize
  window.addEventListener("resize", () => {
    if (screens.game.classList.contains("active")) {
      updateLines();
    }
  });

  // --- Init ---
  renderChapters();
});
