/**
 * 台語白話字 POJ 15 課自學堂 — 主互動應用程式
 */

(() => {
  const STORAGE_KEY = 'poj15_completed_lessons_v1';

  const state = {
    activeTab: 'lessons',
    activeLessonId: null,
    completed: new Set(loadCompleted()),
    dialect: 'south',
    toneMode: 'voice',
    convMode: 'tl2poj',
    inspectorWord: null,
    quizScope: 'all',
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
  };

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = JSON.parse(raw || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch {
      return [];
    }
  }

  function saveCompleted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.completed]));
    } catch {
      // ignore storage errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================
     1. 導覽分頁切換
     ========================================================= */
  function switchTab(tabName) {
    state.activeTab = tabName;
    const insp = document.getElementById('inspectorBar');
    if (insp) insp.hidden = true;
    document.querySelectorAll('.nav-btn').forEach(btn => {
      const on = btn.dataset.tab === tabName;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });

    ['lessons', 'tones', 'reference', 'quiz'].forEach(id => {
      const sec = document.getElementById(`view-${id}`);
      sec.hidden = id !== tabName;
      sec.classList.toggle('active', id === tabName);
    });

    if (tabName === 'lessons' && state.activeLessonId === null) {
      showOverview();
    }
    if (tabName === 'quiz' && state.quizQuestions.length === 0) {
      startQuizArena('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
     2. 15 課總覽網格
     ========================================================= */
  function renderOverview() {
    const grid = document.getElementById('lessonGrid');
    const doneCount = state.completed.size;
    document.getElementById('progressSummary').querySelector('strong').textContent = `${doneCount} / ${POJ_LESSONS.length}`;
    document.getElementById('progressFill').style.width = `${Math.round((doneCount / POJ_LESSONS.length) * 100)}%`;

    grid.innerHTML = POJ_LESSONS.map((lesson, idx) => {
      const isDone = state.completed.has(lesson.id);
      const isFeatured = idx === 0;
      return `
        <button class="lesson-card ${isFeatured ? 'featured' : ''} ${isDone ? 'completed' : ''}" data-lesson="${lesson.id}" role="listitem">
          ${isDone ? '<span class="lesson-done-badge" title="已完成">✓</span>' : ''}
          <span class="lesson-num">第 ${lesson.id} 課</span>
          <span class="lesson-title">${esc(lesson.title)}</span>
          <span class="lesson-sub poj-font">${esc(lesson.subtitle)}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.lesson-card').forEach(card => {
      card.addEventListener('click', () => {
        openLesson(Number(card.dataset.lesson));
      });
    });
  }

  function showOverview() {
    state.activeLessonId = null;
    document.getElementById('lesson-overview').hidden = false;
    document.getElementById('lesson-detail').hidden = true;
    renderOverview();
  }

  /* =========================================================
     3. 單課詳情頁
     ========================================================= */
  function openLesson(lessonId) {
    const lesson = POJ_LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;

    state.activeLessonId = lessonId;
    if (state.activeTab !== 'lessons') {
      switchTab('lessons');
    }

    document.getElementById('lesson-overview').hidden = true;
    const container = document.getElementById('lesson-detail');
    container.hidden = false;

    const isDone = state.completed.has(lesson.id);
    const prevId = lesson.id > 1 ? lesson.id - 1 : null;
    const nextId = lesson.id < POJ_LESSONS.length ? lesson.id + 1 : null;

    container.innerHTML = `
      <div class="lesson-nav-bar">
        <button class="btn" id="backOverviewBtn">← 返回 15 課總覽</button>
        <div class="lesson-nav-right">
          <button class="btn ${isDone ? 'btn-ok' : 'btn-primary'}" id="toggleDoneBtn">
            ${isDone ? '✓ 已完成本課' : '○ 標記為已完成'}
          </button>
          ${prevId ? `<button class="btn" id="prevLessonBtn">← 第 ${prevId} 課</button>` : ''}
          ${nextId ? `<button class="btn btn-dark" id="nextLessonBtn">第 ${nextId} 課 →</button>` : ''}
        </div>
      </div>

      <div class="lesson-hero">
        <div class="lesson-hero-top">
          <span class="tag-pill">第 ${lesson.id} 課</span>
          <span class="tag-pill tag-pill-light">${esc(lesson.category)}</span>
        </div>
        <h1>${esc(lesson.title)}</h1>
        <p class="lesson-hero-sub poj-font">${esc(lesson.subtitle)}</p>
        <p class="lesson-hero-intro">${esc(lesson.intro)}</p>
      </div>

      <div class="detail-section">
        <h2 class="detail-section-title">核心重點解說</h2>
        <div class="keypoints-grid">
          ${lesson.keyPoints.map(kp => `
            <div class="kp-card">
              <span class="kp-no">${esc(kp.no)}</span>
              <div class="kp-body">
                <h3>${esc(kp.title)}</h3>
                <p>${esc(kp.desc)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h2 class="detail-section-title">互動白話字音素與例詞卡（點擊例詞即播教育部真人發音）</h2>
        <div class="cards-grid">
          ${lesson.cards.map((card, cIdx) => `
            <article class="sound-card" data-card-idx="${cIdx}">
              <div class="sound-card-head">
                <div class="sound-poj poj-font">${esc(card.poj)}</div>
                <div class="sound-meta">
                  <span class="ipa-badge">${esc(card.ipa)}</span>
                  <span class="sound-label">${esc(card.label)}</span>
                </div>
              </div>
              <p class="sound-tip">${esc(card.tip)}</p>
              <div class="tone-demo-row">
                ${card.toneDemo ? `
                  <button class="btn btn-primary btn-sm tone-voice-btn" data-tone="${card.toneDemo}">🔊 聽真人示範（${esc(POJEngine.TONE_INFO[card.toneDemo].sample)} ${esc(POJEngine.TONE_INFO[card.toneDemo].hanzi)}）</button>
                  <button class="btn btn-sm tone-demo-btn" data-tone="${card.toneDemo}">🎵 五度音高</button>
                ` : `
                  <button class="btn btn-primary btn-sm card-play-all-btn" data-card-idx="${cIdx}">🔊 連播本卡例詞</button>
                `}
              </div>
              <div class="examples-list">
                ${card.examples.map((ex, eIdx) => {
                  const hasVoice = Boolean(POJEngine.getMoeId(ex.poj));
                  return `
                    <button class="ex-btn" data-ex-idx="${eIdx}" data-poj="${esc(ex.poj)}" data-hanzi="${esc(ex.hanzi)}" data-zh="${esc(ex.zh)}">
                      <span class="ex-top">
                        <span class="ex-poj poj-font">${hasVoice ? '<span class="spk" aria-hidden="true">🔊</span> ' : ''}${esc(ex.poj)}</span>
                        <span class="ex-hanzi">${esc(ex.hanzi)}</span>
                      </span>
                      <span class="ex-zh">${esc(ex.zh)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h2 class="detail-section-title">本課小測驗（${lesson.quiz.length} 題）</h2>
        <div class="quiz-box" id="lessonMiniQuiz">
          ${lesson.quiz.map((item, qIdx) => `
            <div class="quiz-q-item" data-qidx="${qIdx}">
              <p class="quiz-q-text">Q${qIdx + 1}. ${esc(item.q)}</p>
              <div class="quiz-options">
                ${item.options.map((opt, oIdx) => `
                  <button class="quiz-opt poj-font" data-qidx="${qIdx}" data-oidx="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>
                `).join('')}
              </div>
              <div class="quiz-explain" id="lq-exp-${qIdx}" hidden></div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="lesson-nav-bar">
        <button class="btn" id="backOverviewBtnBottom">← 返回 15 課總覽</button>
        <div class="lesson-nav-right">
          ${prevId ? `<button class="btn" id="prevLessonBtnBottom">← 第 ${prevId} 課</button>` : ''}
          ${nextId ? `<button class="btn btn-primary" id="nextLessonBtnBottom">繼續第 ${nextId} 課 →</button>` : '<button class="btn btn-primary" id="goQuizAllBtn">前往綜合測驗 →</button>'}
        </div>
      </div>
    `;

    // 綁定按鈕事件
    const goBack = () => showOverview();
    container.querySelector('#backOverviewBtn').addEventListener('click', goBack);
    container.querySelector('#backOverviewBtnBottom').addEventListener('click', goBack);

    if (prevId) {
      container.querySelector('#prevLessonBtn').addEventListener('click', () => openLesson(prevId));
      container.querySelector('#prevLessonBtnBottom').addEventListener('click', () => openLesson(prevId));
    }
    if (nextId) {
      container.querySelector('#nextLessonBtn').addEventListener('click', () => openLesson(nextId));
      container.querySelector('#nextLessonBtnBottom').addEventListener('click', () => openLesson(nextId));
    } else {
      const goQuiz = container.querySelector('#goQuizAllBtn');
      if (goQuiz) goQuiz.addEventListener('click', () => switchTab('quiz'));
    }

    container.querySelector('#toggleDoneBtn').addEventListener('click', () => {
      if (state.completed.has(lesson.id)) {
        state.completed.delete(lesson.id);
        showToast(`已取消第 ${lesson.id} 課完成標記`);
      } else {
        state.completed.add(lesson.id);
        showToast(`太棒了！已完成第 ${lesson.id} 課`);
      }
      saveCompleted();
      openLesson(lesson.id);
    });

    container.querySelectorAll('.tone-voice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = POJEngine.TONE_INFO[Number(btn.dataset.tone)];
        if (t) {
          POJEngine.playMoeAudio(t.sample, {
            onFallback: () => POJEngine.playTone(t.num),
          });
        }
      });
    });

    container.querySelectorAll('.tone-demo-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        POJEngine.playTone(Number(btn.dataset.tone));
      });
    });

    container.querySelectorAll('.card-play-all-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cardEl = btn.closest('.sound-card');
        const exBtns = [...cardEl.querySelectorAll('.ex-btn')];
        const words = exBtns.map(b => b.dataset.poj);
        btn.classList.add('is-playing');
        btn.textContent = '🔊 連播中…';
        POJEngine.playVoiceSequence(words, {
          onStep: (idx) => {
            exBtns.forEach((b, i) => b.classList.toggle('is-speaking', i === idx));
          },
          onDone: () => {
            exBtns.forEach(b => b.classList.remove('is-speaking'));
            btn.classList.remove('is-playing');
            btn.textContent = '🔊 連播本卡例詞';
          },
        });
      });
    });

    container.querySelectorAll('.ex-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        inspectAndPlayWord({
          poj: btn.dataset.poj,
          hanzi: btn.dataset.hanzi,
          zh: btn.dataset.zh,
        });
      });
    });

    // 本課小測驗互動
    let correctInLesson = 0;
    const answeredSet = new Set();
    container.querySelectorAll('#lessonMiniQuiz .quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.qidx);
        const oIdx = Number(btn.dataset.oidx);
        if (answeredSet.has(qIdx)) return;
        answeredSet.add(qIdx);

        const q = lesson.quiz[qIdx];
        const parent = btn.closest('.quiz-q-item');
        parent.querySelectorAll('.quiz-opt').forEach((ob, idx) => {
          ob.disabled = true;
          if (idx === q.answer) ob.classList.add('correct');
          else if (idx === oIdx) ob.classList.add('wrong');
        });

        const isCorrect = oIdx === q.answer;
        if (isCorrect) correctInLesson++;

        const exp = parent.querySelector(`#lq-exp-${qIdx}`);
        exp.hidden = false;
        exp.classList.add(isCorrect ? 'is-ok' : 'is-no');
        exp.innerHTML = `<strong>${isCorrect ? '✓ 答對了！' : '✕ 再看一次解析：'}</strong> ${esc(q.explain)}`;

        if (answeredSet.size === lesson.quiz.length && correctInLesson === lesson.quiz.length && !state.completed.has(lesson.id)) {
          state.completed.add(lesson.id);
          saveCompleted();
          const doneBtn = container.querySelector('#toggleDoneBtn');
          if (doneBtn) {
            doneBtn.className = 'btn btn-ok';
            doneBtn.textContent = '✓ 已完成本課';
          }
          showToast(`第 ${lesson.id} 課全對通關！已自動標記完成`);
        }
      });
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* =========================================================
     4. 底部浮動詞彙真人發音與變調拆解條
     ========================================================= */
  function inspectAndPlayWord(wordObj, mode = 'auto') {
    state.inspectorWord = wordObj;
    const bar = document.getElementById('inspectorBar');
    bar.hidden = false;

    document.getElementById('inspPoj').textContent = wordObj.poj;
    document.getElementById('inspHanzi').textContent = wordObj.hanzi || '';
    document.getElementById('inspZh').textContent = wordObj.zh ? `（${wordObj.zh}）` : '';
    document.getElementById('inspMoeLink').href = POJEngine.getMoeEntryUrl(wordObj.poj);
    document.getElementById('inspDictLink').href = POJEngine.getDictionaryUrl(wordObj.poj);

    const hasVoice = Boolean(POJEngine.getMoeId(wordObj.poj));
    const voiceBtn = document.getElementById('inspVoiceBtn');
    voiceBtn.hidden = !hasVoice;

    const steps = POJEngine.analyzeSandhi(wordObj.poj, state.dialect);
    const sylBox = document.getElementById('inspSyllables');
    sylBox.innerHTML = steps.map((st, idx) => {
      const label = st.isNeutral
        ? `輕聲`
        : st.isSandhi
          ? `本${st.baseTone}→變${st.spokenTone}`
          : `本調${st.baseTone}`;
      return `<span class="insp-chip poj-font" data-step="${idx}">${esc(st.syllable)} <small>(${label})</small></span>`;
    }).join('');

    const playMelody = () => {
      POJEngine.playPhraseMelody(wordObj.poj, state.dialect, (activeIdx) => {
        sylBox.querySelectorAll('.insp-chip').forEach((chip, i) => {
          chip.classList.toggle('active-play', i === activeIdx);
        });
      });
    };

    if (mode === 'melody' || !hasVoice) {
      playMelody();
    } else {
      POJEngine.playMoeAudio(wordObj.poj, {
        onStart: () => {
          voiceBtn.classList.add('is-playing');
          voiceBtn.textContent = '🔊 播放中…';
        },
        onEnd: () => {
          voiceBtn.classList.remove('is-playing');
          voiceBtn.textContent = '🔊 真人發音';
        },
        onFallback: () => playMelody(),
      });
    }
  }

  /* =========================================================
     5. 聲調與變調實驗室
     ========================================================= */
  function createPitchSvg(contour, shortDur) {
    const yMap = { 5: 10, 4: 20, 3: 30, 2: 40, 1: 50 };
    const x1 = 22;
    const x2 = shortDur ? 88 : 138;
    const y1 = yMap[contour[0]] || 30;
    const y2 = yMap[contour[1]] || 30;
    const midX = (x1 + x2) / 2;
    const path = contour[0] === 1 && contour[1] === 3
      ? `M ${x1} ${y1} Q ${midX} ${y1 + 6} ${x2} ${y2}`
      : `M ${x1} ${y1} L ${x2} ${y2}`;

    return `
      <svg class="tone-svg" viewBox="0 0 160 60" aria-hidden="true">
        <line x1="12" y1="10" x2="148" y2="10" stroke="#CBE3D3" stroke-dasharray="3 3"/>
        <line x1="12" y1="30" x2="148" y2="30" stroke="#CBE3D3" stroke-dasharray="3 3"/>
        <line x1="12" y1="50" x2="148" y2="50" stroke="#CBE3D3" stroke-dasharray="3 3"/>
        <path d="${path}" fill="none" stroke="#103827" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="${x1}" cy="${y1}" r="4.5" fill="#24B463" stroke="#103827" stroke-width="2"/>
        <circle cx="${x2}" cy="${y2}" r="${shortDur ? 5 : 4}" fill="${shortDur ? '#B8332A' : '#103827'}"/>
      </svg>
    `;
  }

  function renderToneLab() {
    const grid = document.getElementById('toneLabGrid');
    const tones = [1, 2, 3, 4, 5, 6, 7, 8];

    grid.innerHTML = tones.map(n => {
      const t = POJEngine.TONE_INFO[n];
      return `
        <button class="tone-card" data-tone="${n}">
          <div class="tone-card-top">
            <span class="tone-num-badge">第 ${t.num} 聲 ${t.name}</span>
            <span class="tone-pitch-num">${t.pitch}</span>
          </div>
          ${createPitchSvg(t.contour, t.shortDur)}
          <div class="tone-sample-row">
            <span class="tone-sample-poj poj-font">${esc(t.sample)}</span>
            <span class="tone-sample-hanzi">${esc(t.hanzi)}（${esc(t.meaning)}）</span>
          </div>
          <p class="tone-desc">${esc(t.mark)}・${esc(t.desc)}</p>
        </button>
      `;
    }).join('');

    function playSingleToneCard(n, cardEl) {
      const t = POJEngine.TONE_INFO[n];
      cardEl.classList.add('playing');
      if (state.toneMode === 'voice' && t) {
        POJEngine.playMoeAudio(t.sample, {
          onEnd: () => cardEl.classList.remove('playing'),
          onFallback: () => {
            POJEngine.playTone(n);
            setTimeout(() => cardEl.classList.remove('playing'), 420);
          },
        });
      } else {
        POJEngine.playTone(n);
        setTimeout(() => cardEl.classList.remove('playing'), 420);
      }
    }

    grid.querySelectorAll('.tone-card').forEach(card => {
      card.addEventListener('click', () => {
        playSingleToneCard(Number(card.dataset.tone), card);
      });
    });

    document.querySelectorAll('[data-tonemode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.toneMode = btn.dataset.tonemode;
        document.querySelectorAll('[data-tonemode]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // 依序播放八聲調
    document.getElementById('playAllTonesBtn').addEventListener('click', () => {
      const cards = [...grid.querySelectorAll('.tone-card')];
      const stepDelay = state.toneMode === 'voice' ? 850 : 540;
      tones.forEach((n, idx) => {
        setTimeout(() => {
          cards.forEach(c => c.classList.remove('playing'));
          playSingleToneCard(n, cards[idx]);
        }, idx * stepDelay);
      });
      setTimeout(() => cards.forEach(c => c.classList.remove('playing')), tones.length * stepDelay + 400);
    });

    // 變調循環圖 SVG（台灣翠綠配色）
    document.getElementById('sandhiWheelBox').innerHTML = `
      <svg viewBox="0 0 340 215" width="100%" style="max-width:340px" role="img" aria-label="台語變調循環圖：1變7、7變3、3變2、2變1，5變7或3">
        <defs>
          <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#103827"/>
          </marker>
        </defs>
        <!-- 5 -> 7 -->
        <line x1="62" y1="54" x2="112" y2="54" stroke="#103827" stroke-width="3" marker-end="url(#arrowHead)"/>
        <!-- 5 -> 3 (虛線偏泉北部腔) -->
        <path d="M 46 80 Q 65 150 112 162" fill="none" stroke="#4D7360" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#arrowHead)"/>
        <text x="26" y="138" font-size="11" fill="#3B614E" font-weight="700">偏泉/北</text>

        <!-- 1 -> 7 -->
        <line x1="252" y1="54" x2="176" y2="54" stroke="#103827" stroke-width="3" marker-end="url(#arrowHead)"/>
        <!-- 7 -> 3 -->
        <line x1="144" y1="84" x2="144" y2="132" stroke="#103827" stroke-width="3" marker-end="url(#arrowHead)"/>
        <!-- 3 -> 2 -->
        <line x1="176" y1="164" x2="252" y2="164" stroke="#103827" stroke-width="3" marker-end="url(#arrowHead)"/>
        <!-- 2 -> 1 -->
        <line x1="284" y1="132" x2="284" y2="84" stroke="#103827" stroke-width="3" marker-end="url(#arrowHead)"/>

        <!-- Nodes -->
        <g transform="translate(36,54)">
          <circle r="24" fill="#D9F5E3" stroke="#103827" stroke-width="3"/>
          <text y="6" text-anchor="middle" font-size="20" font-weight="900" fill="#103827">5</text>
          <text y="-30" text-anchor="middle" font-size="12" font-weight="700" fill="#103827">陽平 13</text>
        </g>
        <g transform="translate(144,54)">
          <circle r="24" fill="#1B8A4B" stroke="#103827" stroke-width="3"/>
          <text y="6" text-anchor="middle" font-size="20" font-weight="900" fill="#FFFFFF">7</text>
          <text y="-30" text-anchor="middle" font-size="12" font-weight="700" fill="#103827">陽去 33</text>
        </g>
        <g transform="translate(284,54)">
          <circle r="24" fill="#FAFDFA" stroke="#103827" stroke-width="3"/>
          <text y="6" text-anchor="middle" font-size="20" font-weight="900" fill="#103827">1</text>
          <text y="-30" text-anchor="middle" font-size="12" font-weight="700" fill="#103827">陰平 55</text>
        </g>
        <g transform="translate(144,164)">
          <circle r="24" fill="#FAFDFA" stroke="#103827" stroke-width="3"/>
          <text y="6" text-anchor="middle" font-size="20" font-weight="900" fill="#103827">3</text>
          <text y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#103827">陰去 21</text>
        </g>
        <g transform="translate(284,164)">
          <circle r="24" fill="#FAFDFA" stroke="#103827" stroke-width="3"/>
          <text y="6" text-anchor="middle" font-size="20" font-weight="900" fill="#103827">2</text>
          <text y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#103827">陰上 53</text>
        </g>
      </svg>
    `;

    // 預設例詞按鈕（全部皆有教育部辭典真人發音）
    const presets = [
      { poj: 'Pe̍h-ōe-jī', zh: '白話字' },
      { poj: 'Tâi-pak', zh: '臺北' },
      { poj: 'Tâi-lâm', zh: '臺南' },
      { poj: 'hó-thiⁿ', zh: '好天' },
      { poj: 'bah-pau', zh: '肉包' },
      { poj: 'tńg--lâi', zh: '轉來' },
    ];
    const presetRow = document.getElementById('sandhiPresets');
    presetRow.innerHTML = presets.map(p =>
      `<button class="chip-btn poj-font" data-val="${esc(p.poj)}">🔊 ${esc(p.poj)} (${esc(p.zh)})</button>`
    ).join('');

    const input = document.getElementById('sandhiInput');
    presetRow.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        input.value = b.dataset.val;
        updateSandhiSim();
        playSandhiVoice();
      });
    });

    input.addEventListener('input', updateSandhiSim);
    document.getElementById('playSandhiVoiceBtn').addEventListener('click', playSandhiVoice);
    document.getElementById('playSandhiBtn').addEventListener('click', playSandhiSim);

    document.querySelectorAll('.dialect-toggle .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.dialect = btn.dataset.dialect;
        document.querySelectorAll('.dialect-toggle .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
        updateSandhiSim();
      });
    });

    updateSandhiSim();
  }

  function getNormalizedSandhiInput() {
    const raw = document.getElementById('sandhiInput').value.trim();
    return /[1-9]/.test(raw) ? POJEngine.numericToPoj(raw) : raw;
  }

  function updateSandhiSim() {
    const phrase = getNormalizedSandhiInput();
    const voiceBtn = document.getElementById('playSandhiVoiceBtn');
    if (voiceBtn) {
      voiceBtn.disabled = !phrase;
      const isWhole = Boolean(POJEngine.getMoeId(phrase));
      voiceBtn.title = isWhole ? '播放教育部辭典整詞真人發音' : '依變調後音節串流教育部真人發音';
    }
    const box = document.getElementById('sandhiResult');
    if (!phrase) {
      box.innerHTML = '<p class="muted">請輸入白話字詞彙（以連字號 <code>-</code> 分隔音節）。</p>';
      return;
    }
    const steps = POJEngine.analyzeSandhi(phrase, state.dialect);
    box.innerHTML = steps.map((st, idx) => {
      const cls = st.isNeutral ? 'is-neutral' : st.isSandhi ? 'is-sandhi' : 'is-base';
      const statusText = st.isNeutral
        ? `本調 ${st.baseTone} → 輕聲`
        : st.isSandhi
          ? `本調 ${st.baseTone} → 變調 ${st.spokenTone}`
          : `維持本調 ${st.baseTone}`;
      return `
        <div class="syl-card ${cls}" data-step="${idx}">
          <span class="syl-written poj-font">${esc(st.syllable)}</span>
          <span class="syl-arrow">${statusText}</span>
          <span class="syl-spoken poj-font">實際讀音：${esc(st.spokenForm)}</span>
          <span class="syl-rule">${esc(st.rule)}</span>
        </div>
      `;
    }).join('');
  }

  function playSandhiVoice() {
    const phrase = getNormalizedSandhiInput();
    if (!phrase) return;
    const cards = document.querySelectorAll('#sandhiResult .syl-card');
    const isWhole = Boolean(POJEngine.getMoeId(phrase));
    POJEngine.speakPojText(phrase, state.dialect, {
      onStep: (idx) => {
        if (isWhole) {
          cards.forEach(c => c.classList.add('active-play'));
        } else {
          cards.forEach((c, i) => c.classList.toggle('active-play', i === idx));
        }
      },
      onDone: () => {
        cards.forEach(c => c.classList.remove('active-play'));
      },
    });
  }

  function playSandhiSim() {
    const phrase = getNormalizedSandhiInput();
    if (!phrase) return;
    const cards = document.querySelectorAll('#sandhiResult .syl-card');
    POJEngine.playPhraseMelody(phrase, state.dialect, (idx) => {
      cards.forEach((c, i) => c.classList.toggle('active-play', i === idx));
    });
  }

  /* =========================================================
     6. 總表與臺羅 ↔ 白話字轉換器
     ========================================================= */
  function renderReferenceAndConverter() {
    // 轉換器邏輯
    const convInput = document.getElementById('convInput');
    const convOutput = document.getElementById('convOutput');
    const inLabel = document.getElementById('convInputLabel');
    const outLabel = document.getElementById('convOutputLabel');
    const samplesBox = document.getElementById('convSamples');

    const modeMeta = {
      tl2poj: {
        inLbl: '輸入教育部臺羅（TL）',
        outLbl: '轉換結果（正統白話字 POJ）',
        samples: [
          'Guá ài Tâi-oân-uē, tsi̍t-pue tsuí tsin hó-lim!',
          'Tsia̍h-pá buē? Gún tau tī Tâi-tiong.',
          'Pîng-an sūn-lī, sik-tshái tsin suí.',
        ],
      },
      poj2tl: {
        inLbl: '輸入正統白話字（POJ）',
        outLbl: '轉換結果（教育部臺羅 TL）',
        samples: [
          'Góa ài Tâi-oân-ōe, chi̍t-poe chúi chin hó-lim!',
          'Pe̍h-ōe-jī chin hó-o̍h, pêng-an sūn-lī.',
          'Hó͘ kap káu lóng tī soaⁿ-téng.',
        ],
      },
      num2poj: {
        inLbl: '輸入數字調號白話字（支援 oo→o͘、nn/N→ⁿ）',
        outLbl: '轉換結果（標調白話字 POJ）',
        samples: [
          'goa2 ai3 Tai5-gi2, chui2 chin1 ho2-lim1',
          'Peh8-oe7-ji7 si7 Tai5-oan5 e5 bo2-gi2',
          'saN1 te2 khoo3 khoah4 lang5 oe2 phiN7 tit8',
        ],
      },
    };

    function runConvert() {
      const text = convInput.value;
      if (state.convMode === 'tl2poj') convOutput.value = POJEngine.tlToPoj(text);
      else if (state.convMode === 'poj2tl') convOutput.value = POJEngine.pojToTl(text);
      else convOutput.value = POJEngine.numericToPoj(text);
    }

    function applyConvMode(mode) {
      state.convMode = mode;
      const meta = modeMeta[mode];
      inLabel.textContent = meta.inLbl;
      outLabel.textContent = meta.outLbl;
      document.querySelectorAll('.conv-tabs .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.conv === mode));
      samplesBox.innerHTML = meta.samples.map((s, i) =>
        `<button class="chip-btn" data-sample="${esc(s)}">範例 ${i + 1}</button>`
      ).join('');
      samplesBox.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
          convInput.value = b.dataset.sample;
          runConvert();
        });
      });
      convInput.value = meta.samples[0];
      runConvert();
    }

    document.querySelectorAll('.conv-tabs .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => applyConvMode(btn.dataset.conv));
    });
    convInput.addEventListener('input', runConvert);

    document.getElementById('copyConvBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(convOutput.value);
        showToast('已複製轉換結果！');
      } catch {
        convOutput.select();
        document.execCommand('copy');
        showToast('已複製轉換結果！');
      }
    });

    document.getElementById('speakConvBtn').addEventListener('click', () => {
      const pojStr = state.convMode === 'poj2tl' ? convInput.value : convOutput.value;
      const firstClause = pojStr.split(/[,，.。!！?？]/)[0].trim();
      if (!firstClause) return;
      const btn = document.getElementById('speakConvBtn');
      btn.classList.add('is-playing');
      btn.textContent = '🔊 朗讀中…';
      POJEngine.speakPojText(firstClause, state.dialect, {
        onDone: () => {
          btn.classList.remove('is-playing');
          btn.textContent = '🔊 真人朗讀';
        },
      });
    });

    document.getElementById('playConvBtn').addEventListener('click', () => {
      const pojStr = state.convMode === 'poj2tl' ? convInput.value : convOutput.value;
      const firstClause = pojStr.split(/[,，.。!！?？]/)[0].trim();
      if (firstClause) POJEngine.playPhraseMelody(firstClause, state.dialect);
    });

    applyConvMode('tl2poj');

    // 聲母速查表（點擊播真人例詞，點課號跳轉）
    document.getElementById('initialsRef').innerHTML = POJ_REFERENCE.initials.map(grp => `
      <div class="ref-group">
        <div class="ref-group-head">
          <h3 class="ref-group-title">${esc(grp.group)}</h3>
          <button class="ref-lesson-link" data-jump="${grp.items[0].lesson}">進第 ${grp.items[0].lesson} 課 →</button>
        </div>
        <div class="ref-chips">
          ${grp.items.map(it => {
            const sampleWord = it.ex.split(/\s+/)[0];
            return `
              <button class="ref-chip" data-speak="${esc(sampleWord)}" title="點擊播放「${esc(it.ex)}」教育部真人發音">
                <span class="spk" aria-hidden="true">🔊</span>
                <strong class="poj-font">${esc(it.poj)}</strong>
                <small>${esc(it.ipa)}・${esc(it.ex)}</small>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    // 韻母速查表（點擊播該韻母的教育部真人示範音節，點課號跳轉）
    document.getElementById('finalsRef').innerHTML = POJ_REFERENCE.finals.map(grp => `
      <div class="ref-group">
        <div class="ref-group-head">
          <h3 class="ref-group-title">${esc(grp.group)}</h3>
          <button class="ref-lesson-link" data-jump="${grp.lesson}">進第 ${grp.lesson} 課 →</button>
        </div>
        <div class="ref-chips">
          ${grp.items.map(item => {
            const demo = POJEngine.findDemoForFinal(item) || item;
            return `
              <button class="ref-chip" data-speak="${esc(demo)}" title="點擊播放示範音「${esc(demo)}」">
                <span class="spk" aria-hidden="true">🔊</span>
                <strong class="poj-font">${esc(item)}</strong>
                ${demo !== item ? `<small class="poj-font">(${esc(demo)})</small>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    document.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => {
        const word = btn.dataset.speak;
        btn.classList.add('is-speaking');
        POJEngine.playMoeAudio(word, {
          onEnd: () => btn.classList.remove('is-speaking'),
          onFallback: () => {
            POJEngine.playPhraseMelody(word, state.dialect);
            setTimeout(() => btn.classList.remove('is-speaking'), 420);
          },
        });
      });
    });

    document.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => openLesson(Number(btn.dataset.jump)));
    });

    // 對照表
    document.getElementById('compareTableBody').innerHTML = POJ_REFERENCE.tlCompare.map(row => `
      <tr>
        <td><strong>${esc(row.item)}</strong></td>
        <td class="poj-font"><strong>${esc(row.poj)}</strong></td>
        <td class="poj-font">${esc(row.tl)}</td>
      </tr>
    `).join('');
  }

  /* =========================================================
     7. 綜合測驗區
     ========================================================= */
  function collectQuestions(scope) {
    const pool = [];
    POJ_LESSONS.forEach(lesson => {
      const include =
        scope === 'all' ||
        (scope === 'basics' && lesson.id <= 3) ||
        (scope === 'initials' && lesson.id >= 4 && lesson.id <= 8) ||
        (scope === 'finals' && lesson.id >= 9 && lesson.id <= 14) ||
        (scope === 'sandhi' && lesson.id === 15);
      if (include) {
        lesson.quiz.forEach(q => {
          pool.push({ ...q, lessonId: lesson.id, lessonTitle: lesson.title });
        });
      }
    });
    // 洗牌
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, Math.min(10, pool.length));
  }

  function startQuizArena(scope) {
    state.quizScope = scope;
    state.quizQuestions = collectQuestions(scope);
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuizArena();
  }

  function renderQuizArena() {
    const arena = document.getElementById('quizArena');
    const scopes = [
      { id: 'all', label: '全部 15 課（隨機 10 題）' },
      { id: 'basics', label: '規則・聲調・單元音 (1–3課)' },
      { id: 'initials', label: '聲母篇 (4–8課)' },
      { id: 'finals', label: '韻母與入聲 (9–14課)' },
      { id: 'sandhi', label: '變調實戰 (第15課)' },
    ];

    const headerHtml = `
      <div class="quiz-arena-top">
        <div class="quiz-filters">
          ${scopes.map(s => `<button class="chip-btn ${state.quizScope === s.id ? 'active' : ''}" data-scope="${s.id}">${esc(s.label)}</button>`).join('')}
        </div>
        <span class="quiz-score-pill">目前得分：${state.quizScore} / ${state.quizQuestions.length}</span>
      </div>
    `;

    if (state.quizIndex >= state.quizQuestions.length) {
      const pct = Math.round((state.quizScore / Math.max(1, state.quizQuestions.length)) * 100);
      const comment = pct >= 90 ? '台語白話字高手！真厲害！' : pct >= 70 ? '觀念很穩囉，再練幾次就能滿分！' : '不錯的開始，可以回顧相關課程再挑戰一次！';
      arena.innerHTML = `
        ${headerHtml}
        <div class="quiz-summary-card">
          <span class="tag-pill">測驗完成</span>
          <div class="quiz-summary-score">${state.quizScore} / ${state.quizQuestions.length}（${pct}%）</div>
          <p class="section-sub" style="margin-bottom:18px">${comment}</p>
          <button class="btn btn-primary" id="restartQuizBtn">再測一次（重新抽題）</button>
        </div>
      `;
      bindQuizScopeButtons(arena);
      arena.querySelector('#restartQuizBtn').addEventListener('click', () => startQuizArena(state.quizScope));
      return;
    }

    const q = state.quizQuestions[state.quizIndex];
    arena.innerHTML = `
      ${headerHtml}
      <div class="quiz-q-item">
        <p class="muted" style="margin:0 0 6px">第 ${state.quizIndex + 1} / ${state.quizQuestions.length} 題・出處：第 ${q.lessonId} 課《${esc(q.lessonTitle)}》</p>
        <p class="quiz-q-text">${esc(q.q)}</p>
        <div class="quiz-options">
          ${q.options.map((opt, idx) => `
            <button class="quiz-opt poj-font" data-idx="${idx}">${String.fromCharCode(65 + idx)}. ${esc(opt)}</button>
          `).join('')}
        </div>
        <div class="quiz-explain" id="arenaExplain" hidden></div>
        <div style="margin-top:16px;text-align:right">
          <button class="btn btn-dark" id="arenaNextBtn" hidden>${state.quizIndex + 1 === state.quizQuestions.length ? '查看成績 →' : '下一題 →'}</button>
        </div>
      </div>
    `;

    bindQuizScopeButtons(arena);

    arena.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.idx);
        const isOk = chosen === q.answer;
        if (isOk) state.quizScore++;

        arena.querySelectorAll('.quiz-opt').forEach((ob, i) => {
          ob.disabled = true;
          if (i === q.answer) ob.classList.add('correct');
          else if (i === chosen) ob.classList.add('wrong');
        });

        const exp = arena.querySelector('#arenaExplain');
        exp.hidden = false;
        exp.classList.add(isOk ? 'is-ok' : 'is-no');
        exp.innerHTML = `<strong>${isOk ? '✓ 答對了！' : '✕ 答錯了，正確答案為 ' + String.fromCharCode(65 + q.answer) + '：'}</strong> ${esc(q.explain)}`;

        arena.querySelector('.quiz-score-pill').textContent = `目前得分：${state.quizScore} / ${state.quizQuestions.length}`;
        arena.querySelector('#arenaNextBtn').hidden = false;
      });
    });

    arena.querySelector('#arenaNextBtn').addEventListener('click', () => {
      state.quizIndex++;
      state.quizAnswered = false;
      renderQuizArena();
    });
  }

  function bindQuizScopeButtons(arena) {
    arena.querySelectorAll('[data-scope]').forEach(btn => {
      btn.addEventListener('click', () => startQuizArena(btn.dataset.scope));
    });
  }

  /* =========================================================
     8. 初始化與全域事件綁定
     ========================================================= */
  function init() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.tab === 'lessons') {
          state.activeLessonId = null;
        }
        switchTab(btn.dataset.tab);
      });
    });

    document.getElementById('brandHome').addEventListener('click', (e) => {
      e.preventDefault();
      state.activeLessonId = null;
      switchTab('lessons');
      showOverview();
    });

    document.getElementById('inspVoiceBtn').addEventListener('click', () => {
      if (state.inspectorWord) inspectAndPlayWord(state.inspectorWord, 'voice');
    });
    document.getElementById('inspReplayBtn').addEventListener('click', () => {
      if (state.inspectorWord) inspectAndPlayWord(state.inspectorWord, 'melody');
    });
    document.getElementById('inspCloseBtn').addEventListener('click', () => {
      POJEngine.stopMoeAudio();
      document.getElementById('inspectorBar').hidden = true;
    });

    renderOverview();
    renderToneLab();
    renderReferenceAndConverter();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
