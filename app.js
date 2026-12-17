// ============================================================
// 《給我投票！東京修羅場》核心遊戲引擎
// 對話推進 + 即時 LINE 群組吃瓜 + 惡搞端水小遊戲 + 結局圖鑑 + 音效合成
// ============================================================

(() => {
  const STORAGE_KEY = 'tokyo_love_vote_endings_v1';

  // ---------- 簡易 Web Audio 惡搞音效合成器（免外部檔案） ----------
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;

    function getCtx() {
      if (!enabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
      const c = getCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime + delay);
      gain.gain.setValueAtTime(vol, c.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(c.currentTime + delay);
      osc.stop(c.currentTime + delay + dur);
    }

    return {
      isEnabled: () => enabled,
      toggle() {
        enabled = !enabled;
        if (enabled) this.click();
        return enabled;
      },
      click() {
        tone(620, 0.06, 'triangle', 0.06);
      },
      line() {
        tone(880, 0.09, 'sine', 0.07, 0);
        tone(1175, 0.14, 'sine', 0.07, 0.08);
      },
      alert() {
        tone(440, 0.12, 'sawtooth', 0.07, 0);
        tone(370, 0.16, 'sawtooth', 0.07, 0.11);
      },
      alarm() {
        tone(740, 0.12, 'square', 0.06, 0);
        tone(520, 0.12, 'square', 0.06, 0.13);
        tone(740, 0.16, 'square', 0.06, 0.26);
      },
      shake() {
        tone(160, 0.22, 'sawtooth', 0.1, 0);
        tone(110, 0.28, 'sawtooth', 0.09, 0.1);
      },
      fanfare() {
        tone(523, 0.12, 'triangle', 0.08, 0);
        tone(659, 0.12, 'triangle', 0.08, 0.1);
        tone(784, 0.12, 'triangle', 0.08, 0.2);
        tone(1046, 0.35, 'triangle', 0.09, 0.3);
      },
      bad() {
        tone(340, 0.18, 'sawtooth', 0.08, 0);
        tone(280, 0.18, 'sawtooth', 0.08, 0.18);
        tone(210, 0.4, 'sawtooth', 0.09, 0.36);
      },
    };
  })();

  // ---------- 遊戲狀態 ----------
  const state = {
    nodeIndex: 0,
    chun: 35,
    yuanbao: 35,
    danger: 10,
    kaienFlag: 0,
    shining: 0,
    finalPick: null,
    typingTimer: null,
    isTyping: false,
    currentFullText: '',
    waitingChoice: false,
    unreadCount: 0,
    linePanelOpen: false,
    lineToastTimer: null,
    lastEnding: null,
  };

  // ---------- DOM 元素快取 ----------
  const el = {
    titleScreen: document.getElementById('title-screen'),
    gameScreen: document.getElementById('game-screen'),
    endingScreen: document.getElementById('ending-screen'),
    titleGinkgo: document.getElementById('title-ginkgo'),
    btnStart: document.getElementById('btn-start'),
    btnOpenGallery: document.getElementById('btn-open-gallery'),
    btnTitleSound: document.getElementById('btn-title-sound'),
    titleEndingCount: document.getElementById('title-ending-count'),

    vnContainer: document.getElementById('vn-container'),
    bgLayer: document.getElementById('bg-layer'),
    fxLayer: document.getElementById('fx-layer'),
    chapterPill: document.getElementById('chapter-pill'),
    meterChun: document.getElementById('meter-chun'),
    meterYuanbao: document.getElementById('meter-yuanbao'),
    meterDanger: document.getElementById('meter-danger'),
    valChun: document.getElementById('val-chun'),
    valYuanbao: document.getElementById('val-yuanbao'),
    valDanger: document.getElementById('val-danger'),

    btnMobileLine: document.getElementById('btn-mobile-line'),
    mobileUnreadBadge: document.getElementById('mobile-unread-badge'),
    btnSound: document.getElementById('btn-sound'),
    btnGalleryIngame: document.getElementById('btn-gallery-ingame'),
    btnRestartIngame: document.getElementById('btn-restart-ingame'),
    deltaToastContainer: document.getElementById('delta-toast-container'),
    lineToast: document.getElementById('line-toast'),
    lineToastSender: document.getElementById('line-toast-sender'),
    lineToastText: document.getElementById('line-toast-text'),

    portraitLeft: document.getElementById('portrait-left'),
    portraitCenter: document.getElementById('portrait-center'),
    portraitRight: document.getElementById('portrait-right'),

    choicesOverlay: document.getElementById('choices-overlay'),
    choicesPrompt: document.getElementById('choices-prompt'),
    choicesList: document.getElementById('choices-list'),

    dialogueBox: document.getElementById('dialogue-box'),
    speakerName: document.getElementById('speaker-name'),
    speakerSub: document.getElementById('speaker-sub'),
    dialogueText: document.getElementById('dialogue-text'),
    tapHint: document.getElementById('tap-hint'),

    linePanel: document.getElementById('line-panel'),
    btnCloseLine: document.getElementById('btn-close-line'),
    lineMessages: document.getElementById('line-messages'),
    lineStatusText: document.getElementById('line-status-text'),

    // Mini-game
    mgOverlay: document.getElementById('minigame-overlay'),
    mgIntro: document.getElementById('mg-intro'),
    mgPlay: document.getElementById('mg-play'),
    mgResult: document.getElementById('mg-result'),
    btnMgStart: document.getElementById('btn-mg-start'),
    mgRoundPill: document.getElementById('mg-round-pill'),
    mgTimerBar: document.getElementById('mg-timer-bar'),
    mgTimerText: document.getElementById('mg-timer-text'),
    mgBalPointer: document.getElementById('mg-bal-pointer'),
    mgCrisisLive: document.getElementById('mg-crisis-live'),
    mgCrisisGroup: document.getElementById('mg-crisis-group'),
    mgOptions: document.getElementById('mg-options'),
    mgFeedback: document.getElementById('mg-feedback'),
    mgResultRank: document.getElementById('mg-result-rank'),
    mgResultDesc: document.getElementById('mg-result-desc'),
    mgResultStats: document.getElementById('mg-result-stats'),
    btnMgContinue: document.getElementById('btn-mg-continue'),

    // Ending
    endingBg: document.getElementById('ending-bg'),
    endingBadge: document.getElementById('ending-badge'),
    endingPortrait: document.getElementById('ending-portrait'),
    endingTitle: document.getElementById('ending-title'),
    endingEpilogue: document.getElementById('ending-epilogue'),
    endingGroupReaction: document.getElementById('ending-group-reaction'),
    endingStatsRow: document.getElementById('ending-stats-row'),
    btnShareResult: document.getElementById('btn-share-result'),
    btnEndingGallery: document.getElementById('btn-ending-gallery'),
    endingCountEnd: document.getElementById('ending-count-end'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    copyToast: document.getElementById('copy-toast'),

    // Gallery
    galleryModal: document.getElementById('gallery-modal'),
    galleryGrid: document.getElementById('gallery-grid'),
    btnCloseGallery: document.getElementById('btn-close-gallery'),
    btnResetSave: document.getElementById('btn-reset-save'),
  };

  // ---------- 儲存與讀取結局圖鑑 ----------
  function getUnlockedEndings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function unlockEnding(id) {
    const list = getUnlockedEndings();
    if (!list.includes(id)) {
      list.push(id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch {}
    }
    updateEndingCounts();
  }

  function updateEndingCounts() {
    const count = getUnlockedEndings().length;
    el.titleEndingCount.textContent = count;
    el.endingCountEnd.textContent = count;
  }

  // ---------- 畫面切換與銀杏落葉特效 ----------
  function showScreen(target) {
    [el.titleScreen, el.gameScreen, el.endingScreen].forEach((s) => s.classList.remove('active'));
    target.classList.add('active');
  }

  function spawnGinkgoPetals(container, count = 14) {
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const leaf = document.createElement('span');
      leaf.className = 'ginkgo-petal';
      leaf.textContent = i % 3 === 0 ? '🍂' : '💛';
      leaf.style.left = `${Math.random() * 100}%`;
      leaf.style.animationDuration = `${6 + Math.random() * 7}s`;
      leaf.style.animationDelay = `${Math.random() * 6}s`;
      leaf.style.fontSize = `${0.9 + Math.random() * 0.7}rem`;
      container.appendChild(leaf);
    }
  }

  // ---------- 數值更新與浮動提示 ----------
  function clamp(val, min = 0, max = 100) {
    return Math.max(min, Math.min(max, val));
  }

  function updateHUD() {
    el.meterChun.style.width = `${state.chun}%`;
    el.valChun.textContent = state.chun;
    el.meterYuanbao.style.width = `${state.yuanbao}%`;
    el.valYuanbao.textContent = state.yuanbao;
    el.meterDanger.style.width = `${state.danger}%`;
    el.valDanger.textContent = `${state.danger}%`;
  }

  function showDeltaPills(delta) {
    if (!delta) return;
    const pills = [];
    if (delta.chun) pills.push({ text: `💛 小峮 ${delta.chun > 0 ? '+' : ''}${delta.chun}`, cls: delta.chun > 0 ? 'pos' : 'warn' });
    if (delta.yuanbao) pills.push({ text: `💙 元寶 ${delta.yuanbao > 0 ? '+' : ''}${delta.yuanbao}`, cls: delta.yuanbao > 0 ? 'blue' : 'warn' });
    if (delta.danger) pills.push({ text: `🔥 修羅場 ${delta.danger > 0 ? '+' : ''}${delta.danger}%`, cls: delta.danger > 0 ? 'warn' : 'pos' });
    if (delta.kaienFlag) pills.push({ text: `💘 神秘籤詩感應 +${delta.kaienFlag}`, cls: 'purple' });

    pills.forEach((p, idx) => {
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = `delta-pill ${p.cls}`;
        div.textContent = p.text;
        el.deltaToastContainer.appendChild(div);
        setTimeout(() => div.remove(), 1850);
      }, idx * 180);
    });
  }

  function applyDelta(delta) {
    if (!delta) return;
    if (delta.chun) state.chun = clamp(state.chun + delta.chun);
    if (delta.yuanbao) state.yuanbao = clamp(state.yuanbao + delta.yuanbao);
    if (delta.danger) state.danger = clamp(state.danger + delta.danger);
    if (delta.kaienFlag) state.kaienFlag += delta.kaienFlag;
    if (delta.shining) state.shining += delta.shining;
    if (delta.finalPick) state.finalPick = delta.finalPick;
    updateHUD();
    showDeltaPills(delta);
  }

  // ---------- LINE 群組「給我投票」即時訊息系統 ----------
  function pushLineMessages(msgs) {
    if (!msgs || !msgs.length) return;
    msgs.forEach((m, idx) => {
      setTimeout(() => {
        appendLineMsg(m);
      }, idx * 420);
    });
  }

  function appendLineMsg(m) {
    const info = GROUP_MEMBERS[m.sender] || { abbr: m.sender[0] || '?', color: '#64748b' };
    const row = document.createElement('div');
    row.className = `line-msg-row ${info.self ? 'self' : ''}`;

    const avatar = document.createElement('div');
    avatar.className = 'line-avatar';
    avatar.style.background = info.color;
    avatar.textContent = info.abbr;

    const wrap = document.createElement('div');
    wrap.className = 'line-bubble-wrap';

    if (!info.self) {
      const sender = document.createElement('div');
      sender.className = 'line-sender-name';
      sender.textContent = m.sender;
      wrap.appendChild(sender);
    }

    const bubble = document.createElement('div');
    bubble.className = 'line-bubble';
    if (m.type === 'photo') bubble.classList.add('photo-card');
    if (m.type === 'sticker') bubble.classList.add('sticker');
    bubble.textContent = m.text;
    wrap.appendChild(bubble);

    if (m.time) {
      const time = document.createElement('div');
      time.className = 'line-time';
      time.textContent = m.time;
      wrap.appendChild(time);
    }

    if (!info.self) row.appendChild(avatar);
    row.appendChild(wrap);
    el.lineMessages.appendChild(row);
    el.lineMessages.scrollTop = el.lineMessages.scrollHeight;

    el.lineStatusText.textContent = `${m.sender} 剛剛在群組發言了`;
    SoundFX.line();

    // 手機版未開啟 LINE 抽屜時，顯示頂部快閃通知＋未讀紅點
    if (window.innerWidth <= 900 && !state.linePanelOpen) {
      state.unreadCount += 1;
      el.mobileUnreadBadge.textContent = state.unreadCount > 9 ? '9+' : state.unreadCount;
      el.mobileUnreadBadge.classList.remove('hidden');
      showMobileLineToast(m.sender, m.text);
    }
  }

  function showMobileLineToast(sender, text) {
    el.lineToastSender.textContent = `給我投票 ‧ ${sender}`;
    el.lineToastText.textContent = text;
    el.lineToast.classList.remove('hidden');
    clearTimeout(state.lineToastTimer);
    state.lineToastTimer = setTimeout(() => {
      el.lineToast.classList.add('hidden');
    }, 3200);
  }

  function toggleLinePanel(forceOpen) {
    state.linePanelOpen = typeof forceOpen === 'boolean' ? forceOpen : !state.linePanelOpen;
    el.linePanel.classList.toggle('open', state.linePanelOpen);
    if (state.linePanelOpen) {
      state.unreadCount = 0;
      el.mobileUnreadBadge.classList.add('hidden');
      el.lineToast.classList.add('hidden');
      el.lineMessages.scrollTop = el.lineMessages.scrollHeight;
    }
  }

  // ---------- 角色立繪渲染 ----------
  function renderPortraits(portraits = {}) {
    const slots = [
      { dom: el.portraitLeft, cfg: portraits.left },
      { dom: el.portraitCenter, cfg: portraits.center },
      { dom: el.portraitRight, cfg: portraits.right },
    ];
    slots.forEach(({ dom, cfg }) => {
      dom.classList.remove('speaking', 'dimmed', 'bounce');
      if (!cfg) {
        dom.classList.add('hidden');
        return;
      }
      const charData = ASSETS.char[cfg.key];
      if (!charData) {
        dom.classList.add('hidden');
        return;
      }
      dom.classList.remove('hidden');
      const img = dom.querySelector('img');
      const tag = dom.querySelector('.portrait-tag');
      if (img.getAttribute('src') !== charData.img) img.src = charData.img;
      img.alt = charData.name;
      tag.textContent = charData.name;
      if (cfg.speaking) dom.classList.add('speaking');
      else dom.classList.add('dimmed');
      if (cfg.anim === 'bounce') {
        void dom.offsetWidth;
        dom.classList.add('bounce');
      }
    });
  }

  // ---------- 節點渲染與打字機效果 ----------
  function findNodeIndexById(id) {
    return STORY_NODES.findIndex((n) => n.id === id);
  }

  function renderNode(idx) {
    if (idx < 0 || idx >= STORY_NODES.length) {
      resolveAndShowEnding();
      return;
    }
    state.nodeIndex = idx;
    const node = STORY_NODES[idx];

    if (node.chapter) el.chapterPill.textContent = node.chapter;
    if (node.bg && ASSETS.bg[node.bg]) {
      el.bgLayer.style.backgroundImage = `url('${ASSETS.bg[node.bg]}')`;
    }
    if (node.fx === 'ginkgo') {
      spawnGinkgoPetals(el.fxLayer, 10);
    } else if (node.fx === 'none') {
      el.fxLayer.innerHTML = '';
    }

    if (node.shake) {
      el.vnContainer.classList.remove('shake');
      void el.vnContainer.offsetWidth;
      el.vnContainer.classList.add('shake');
    }

    if (node.sfx && SoundFX[node.sfx]) SoundFX[node.sfx]();

    renderPortraits(node.portraits || {});

    el.speakerName.textContent = node.speaker || '旁白';
    el.speakerName.className = `speaker-name ${node.speakerCls || 'sp-narrator'}`;
    el.speakerSub.textContent = node.speakerSub || '';

    if (node.lineMsgs) pushLineMessages(node.lineMsgs);

    el.choicesOverlay.classList.add('hidden');
    state.waitingChoice = false;

    typeDialogue(node.text, () => {
      if (node.choices) {
        showChoices(node);
      }
    });
  }

  function typeDialogue(fullText, onComplete) {
    clearInterval(state.typingTimer);
    state.currentFullText = fullText;
    state.isTyping = true;
    el.dialogueText.textContent = '';
    el.tapHint.textContent = '點擊快速顯示...';

    let i = 0;
    state.typingTimer = setInterval(() => {
      i += 1;
      el.dialogueText.textContent = fullText.slice(0, i);
      if (i >= fullText.length) {
        clearInterval(state.typingTimer);
        state.isTyping = false;
        el.tapHint.textContent = '點擊或按空白鍵繼續 ▼';
        if (onComplete) onComplete();
      }
    }, 22);
  }

  function finishTypingImmediately() {
    clearInterval(state.typingTimer);
    state.isTyping = false;
    el.dialogueText.textContent = state.currentFullText;
    el.tapHint.textContent = '點擊或按空白鍵繼續 ▼';
    const node = STORY_NODES[state.nodeIndex];
    if (node && node.choices) showChoices(node);
  }

  function showChoices(node) {
    state.waitingChoice = true;
    el.tapHint.textContent = '請做出你的選擇 👆';
    el.choicesPrompt.textContent = node.choicePrompt || '小謙的抉擇';
    el.choicesList.innerHTML = '';

    node.choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = `<span>${choice.text}</span><span class="choice-tag">${choice.tag || ''}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        SoundFX.click();
        el.choicesOverlay.classList.add('hidden');
        state.waitingChoice = false;

        applyDelta(choice.delta);
        if (choice.lineMsgs) pushLineMessages(choice.lineMsgs);

        if (choice.resolveEnding) {
          resolveAndShowEnding();
          return;
        }
        if (choice.next) {
          const nextIdx = findNodeIndexById(choice.next);
          renderNode(nextIdx !== -1 ? nextIdx : state.nodeIndex + 1);
        } else {
          renderNode(state.nodeIndex + 1);
        }
      });
      el.choicesList.appendChild(btn);
    });

    el.choicesOverlay.classList.remove('hidden');
  }

  function advanceDialogue() {
    if (!el.gameScreen.classList.contains('active')) return;
    if (!el.mgOverlay.classList.contains('hidden')) return;
    if (!el.galleryModal.classList.contains('hidden')) return;

    if (state.isTyping) {
      finishTypingImmediately();
      return;
    }
    if (state.waitingChoice) return;

    SoundFX.click();
    const node = STORY_NODES[state.nodeIndex];

    if (node.startMinigame) {
      openMinigame();
      return;
    }
    if (node.jump) {
      const targetIdx = findNodeIndexById(node.jump);
      renderNode(targetIdx !== -1 ? targetIdx : state.nodeIndex + 1);
      return;
    }
    renderNode(state.nodeIndex + 1);
  }

  // ============================================================
  // 唯一惡搞小遊戲：《神祕咖啡廳（溫泉）雙邊端水防翻車大作戰》
  // ============================================================
  const mg = {
    round: 0,
    balance: 50, // 0 = 偏小峮, 100 = 偏元寶, 50 = 完美端水
    trapsHit: 0,
    timeLeft: 12,
    timerId: null,
    locked: false,
  };

  function openMinigame() {
    mg.round = 0;
    mg.balance = 50;
    mg.trapsHit = 0;
    mg.locked = false;

    el.mgIntro.classList.remove('hidden');
    el.mgPlay.classList.add('hidden');
    el.mgResult.classList.add('hidden');
    el.mgOverlay.classList.remove('hidden');
  }

  function startMinigamePlay() {
    SoundFX.alarm();
    el.mgIntro.classList.add('hidden');
    el.mgPlay.classList.remove('hidden');
    loadMinigameRound(0);
  }

  function loadMinigameRound(rIdx) {
    mg.round = rIdx;
    mg.locked = false;
    mg.timeLeft = 12.0;

    const data = MINIGAME_ROUNDS[rIdx];
    el.mgRoundPill.textContent = `Round ${rIdx + 1} / ${MINIGAME_ROUNDS.length}`;
    el.mgBalPointer.style.left = `${clamp(mg.balance, 8, 92)}%`;
    el.mgCrisisLive.textContent = data.live;
    el.mgCrisisGroup.textContent = data.group;
    el.mgFeedback.classList.add('hidden');
    el.mgOptions.innerHTML = '';

    data.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.className = `mg-opt-btn ${opt.isTrap ? 'trap-btn' : ''}`;
      btn.textContent = opt.text;
      btn.addEventListener('click', () => handleMinigameAnswer(opt));
      el.mgOptions.appendChild(btn);
    });

    clearInterval(mg.timerId);
    el.mgTimerBar.style.width = '100%';
    el.mgTimerText.textContent = '12s';

    mg.timerId = setInterval(() => {
      mg.timeLeft = Math.max(0, mg.timeLeft - 0.1);
      el.mgTimerBar.style.width = `${(mg.timeLeft / 12) * 100}%`;
      el.mgTimerText.textContent = `${Math.ceil(mg.timeLeft)}s`;

      if (mg.timeLeft <= 0) {
        clearInterval(mg.timerId);
        handleMinigameTimeout();
      }
    }, 100);
  }

  function handleMinigameAnswer(opt) {
    if (mg.locked) return;
    mg.locked = true;
    clearInterval(mg.timerId);

    if (opt.isTrap) {
      mg.trapsHit += 1;
      SoundFX.shake();
    } else {
      SoundFX.click();
    }

    mg.balance = clamp(mg.balance + (opt.balDelta || 0), 5, 95);
    el.mgBalPointer.style.left = `${mg.balance}%`;
    applyDelta(opt.delta);
    if (opt.lineMsg) appendLineMsg({ ...opt.lineMsg, time: '剛剛' });

    el.mgOptions.innerHTML = '';
    el.mgFeedback.textContent = opt.feedback;
    el.mgFeedback.classList.remove('hidden');

    setTimeout(() => {
      if (mg.round + 1 < MINIGAME_ROUNDS.length) {
        loadMinigameRound(mg.round + 1);
      } else {
        showMinigameResult();
      }
    }, 2000);
  }

  function handleMinigameTimeout() {
    if (mg.locked) return;
    mg.locked = true;
    SoundFX.alert();
    applyDelta({ chun: -6, yuanbao: -6, danger: 18 });
    appendLineMsg({ sender: '小峮', text: '張以謙你當機了嗎？已讀不回喔？', time: '剛剛' });

    el.mgOptions.innerHTML = '';
    el.mgFeedback.textContent = '⏱️ 時間到！小謙現場腦袋當機，兩個人同時用嫌棄眼神看著你！（修羅場 +18%）';
    el.mgFeedback.classList.remove('hidden');

    setTimeout(() => {
      if (mg.round + 1 < MINIGAME_ROUNDS.length) {
        loadMinigameRound(mg.round + 1);
      } else {
        showMinigameResult();
      }
    }, 2000);
  }

  function showMinigameResult() {
    el.mgPlay.classList.add('hidden');
    el.mgResult.classList.remove('hidden');

    let rank = '⚖️ 驚險過關・端水實習生';
    let desc = '雖然過程冷汗直流，但至少咖啡廳沒有被拆掉，群組大家看得超爽！';

    if (state.danger >= 100 || mg.trapsHit >= 2) {
      rank = '💀 災難級翻車・雙邊進行自爆王';
      desc = '你在神祕咖啡廳徹底翻車，修羅場警報已經瀕臨核爆！去橫濱海邊前請先祈禱自己不會被踢出群組…';
      SoundFX.bad();
    } else if (Math.abs(mg.balance - 50) <= 15 && mg.trapsHit === 0) {
      rank = '🏆 傳說級端水大師・神乎其技';
      desc = '天秤座看了都流淚的完美平衡！小峮跟元寶居然都沒有翻桌，連竣顯都在群組幫你鼓掌！';
      SoundFX.fanfare();
    } else {
      SoundFX.click();
    }

    el.mgResultRank.textContent = rank;
    el.mgResultDesc.textContent = desc;
    el.mgResultStats.innerHTML = `
      <span class="stat-chip">💛 小峮：${state.chun}</span>
      <span class="stat-chip">💙 元寶：${state.yuanbao}</span>
      <span class="stat-chip">🔥 修羅場：${state.danger}%</span>
    `;
  }

  function finishMinigame() {
    SoundFX.click();
    el.mgOverlay.classList.add('hidden');
    // 若修羅場已經爆表 100%，直接給一個戲劇化警告但仍讓他們走完最後一小段或直接進橫濱判定
    const nextIdx = findNodeIndexById('scene4_start');
    renderNode(nextIdx !== -1 ? nextIdx : state.nodeIndex + 1);
  }

  // ============================================================
  // 結局判定邏輯（6 大結局）
  // ============================================================
  function determineEndingKey() {
    // 1. 徹底翻車 Bad End
    if (state.danger >= 100) return 'bad';

    // 2. 隱藏楷恩線：選擇楷恩或神籤旗標極高
    if (state.finalPick === 'kaien' || state.kaienFlag >= 4) return 'kaien';

    // 3. 極限端水修羅場後宮線
    if (state.finalPick === 'both') {
      if (state.chun >= 55 && state.yuanbao >= 55 && state.danger < 100) return 'harem';
      return state.danger >= 70 ? 'bad' : 'shining';
    }

    // 4. 小峮真愛線
    if (state.finalPick === 'chun' && state.chun >= 55) return 'chun';

    // 5. 元寶真愛線
    if (state.finalPick === 'yuanbao' && state.yuanbao >= 55) return 'yuanbao';

    // 6. 兩邊好感都不足 → 時寧搞笑純友誼線
    return 'shining';
  }

  function resolveAndShowEnding() {
    const key = determineEndingKey();
    const endData = ENDINGS[key];
    state.lastEnding = endData;
    unlockEnding(key);

    if (key === 'bad') SoundFX.bad();
    else SoundFX.fanfare();

    el.endingBg.style.backgroundImage = `url('${ASSETS.bg[endData.bg]}')`;
    el.endingBadge.textContent = endData.badge;
    el.endingPortrait.src = endData.portrait;
    el.endingTitle.textContent = endData.title;
    el.endingEpilogue.textContent = endData.epilogue;
    el.endingGroupReaction.textContent = endData.groupReaction;
    el.endingStatsRow.innerHTML = `
      <span class="stat-chip">💛 小峮好感：${state.chun}</span>
      <span class="stat-chip">💙 元寶好感：${state.yuanbao}</span>
      <span class="stat-chip">🔥 修羅場值：${state.danger}%</span>
    `;
    el.copyToast.classList.add('hidden');
    toggleLinePanel(false);
    showScreen(el.endingScreen);
  }

  // ---------- 結局圖鑑 Modal ----------
  function openGallery() {
    SoundFX.click();
    const unlocked = getUnlockedEndings();
    el.galleryGrid.innerHTML = '';

    Object.values(ENDINGS).forEach((item) => {
      const isDone = unlocked.includes(item.id);
      const card = document.createElement('div');
      card.className = `gallery-item ${isDone ? 'unlocked' : ''}`;
      card.innerHTML = `
        <div class="gallery-item-tag">${isDone ? item.badge : '🔒 尚未解鎖'}</div>
        <div class="gallery-item-title">${isDone ? item.title : '？？？？？'}</div>
        <div class="gallery-item-desc">${isDone ? item.shareText : item.hint}</div>
      `;
      el.galleryGrid.appendChild(card);
    });

    el.galleryModal.classList.remove('hidden');
  }

  // ---------- 開始／重新開始遊戲 ----------
  function startNewGame() {
    SoundFX.click();
    state.nodeIndex = 0;
    state.chun = 35;
    state.yuanbao = 35;
    state.danger = 10;
    state.kaienFlag = 0;
    state.shining = 0;
    state.finalPick = null;
    state.unreadCount = 0;
    state.waitingChoice = false;
    el.mobileUnreadBadge.classList.add('hidden');
    el.lineMessages.innerHTML = '<div class="line-system-msg">2026.12.16 星期三 ‧ 「給我投票」吃瓜實況已連線</div>';
    el.lineStatusText.textContent = '損友們正在窺屏中...';
    el.mgOverlay.classList.add('hidden');
    toggleLinePanel(false);
    updateHUD();
    showScreen(el.gameScreen);
    renderNode(0);
  }

  // ---------- 音效按鈕同步 ----------
  function syncSoundButtons() {
    const on = SoundFX.isEnabled();
    el.btnTitleSound.textContent = on ? '🔊 音效：開' : '🔇 音效：關';
    el.btnSound.textContent = on ? '🔊' : '🔇';
  }

  // ---------- 事件綁定 ----------
  el.btnStart.addEventListener('click', startNewGame);
  el.btnPlayAgain.addEventListener('click', startNewGame);
  el.btnRestartIngame.addEventListener('click', () => {
    if (confirm('要重新開始這趟東京修羅場嗎？')) startNewGame();
  });

  el.dialogueBox.addEventListener('click', advanceDialogue);
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      if (el.gameScreen.classList.contains('active') && el.mgOverlay.classList.contains('hidden') && el.galleryModal.classList.contains('hidden')) {
        e.preventDefault();
        advanceDialogue();
      }
    }
  });

  el.btnMobileLine.addEventListener('click', () => {
    SoundFX.click();
    toggleLinePanel();
  });
  el.lineToast.addEventListener('click', () => {
    SoundFX.click();
    toggleLinePanel(true);
  });
  el.btnCloseLine.addEventListener('click', () => toggleLinePanel(false));

  el.btnTitleSound.addEventListener('click', () => {
    SoundFX.toggle();
    syncSoundButtons();
  });
  el.btnSound.addEventListener('click', () => {
    SoundFX.toggle();
    syncSoundButtons();
  });

  el.btnOpenGallery.addEventListener('click', openGallery);
  el.btnGalleryIngame.addEventListener('click', openGallery);
  el.btnEndingGallery.addEventListener('click', openGallery);
  el.btnCloseGallery.addEventListener('click', () => {
    SoundFX.click();
    el.galleryModal.classList.add('hidden');
  });
  el.btnResetSave.addEventListener('click', () => {
    if (confirm('確定要清除所有結局收集紀錄嗎？')) {
      localStorage.removeItem(STORAGE_KEY);
      updateEndingCounts();
      openGallery();
    }
  });

  el.btnMgStart.addEventListener('click', startMinigamePlay);
  el.btnMgContinue.addEventListener('click', finishMinigame);

  el.btnShareResult.addEventListener('click', () => {
    SoundFX.click();
    const end = state.lastEnding;
    if (!end) return;
    const unlockedCount = getUnlockedEndings().length;
    const shareStr = `${end.shareText}\n💛小峮:${state.chun} ｜ 💙元寶:${state.yuanbao} ｜ 🔥修羅場:${state.danger}%\n🏆 結局圖鑑收集：${unlockedCount}/6`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareStr).then(() => {
        el.copyToast.classList.remove('hidden');
      });
    } else {
      prompt('複製以下戰績貼進群組：', shareStr);
    }
  });

  // 初始化
  spawnGinkgoPetals(el.titleGinkgo, 16);
  updateEndingCounts();
  syncSoundButtons();
})();
