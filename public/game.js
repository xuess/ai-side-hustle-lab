(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Data
  // ---------------------------------------------------------------------------

  const PLANTS = [
    {
      id: 'pothos',
      name: '绿萝',
      cost: 10,
      grow: 10,
      yield: 15,
      unlock: 0,
      color: '#4F8B5F',
      desc: '办公室最好养的绿植',
    },
    {
      id: 'succulent',
      name: '多肉',
      cost: 25,
      grow: 20,
      yield: 35,
      unlock: 3,
      color: '#6E9F62',
      desc: '晒晒太阳就胖乎乎',
    },
    {
      id: 'mint',
      name: '薄荷',
      cost: 60,
      grow: 45,
      yield: 90,
      unlock: 8,
      color: '#3F8F68',
      desc: '摸鱼时闻一闻，提神',
    },
    {
      id: 'monstera',
      name: '龟背竹',
      cost: 150,
      grow: 120,
      yield: 260,
      unlock: 15,
      color: '#2F6B45',
      desc: '一片叶子就是一个夏天',
    },
    {
      id: 'moonflower',
      name: '月光花',
      cost: 400,
      grow: 300,
      yield: 800,
      unlock: 25,
      color: '#6B7FBF',
      desc: '只在你想下班时开花',
    },
    {
      id: 'fishgrass',
      name: '摸鱼草',
      cost: 1000,
      grow: 600,
      yield: 2200,
      unlock: 40,
      color: '#C79A3E',
      desc: '传说中摸鱼人的本命草',
    },
  ];

  const POTS = [
    {
      id: 'clay',
      name: '陶土盆',
      className: '',
      baseYield: 1,
      baseSpeed: 1,
      upgrade: [0, 120, 300, 700, 1500],
    },
    {
      id: 'speed',
      name: '加速盆',
      className: 'is-speed',
      baseYield: 1,
      baseSpeed: 1.25,
      upgrade: [0, 180, 450, 1000, 2200],
    },
    {
      id: 'harvest',
      name: '丰收盆',
      className: 'is-harvest',
      baseYield: 1.25,
      baseSpeed: 1,
      upgrade: [0, 220, 550, 1200, 2600],
    },
  ];

  const QUESTS = [
    {
      id: 'plant',
      icon: '种',
      title: '种下 3 棵植物',
      desc: '今天的小院要热闹一点',
      target: 3,
      reward: 50,
    },
    {
      id: 'harvest',
      icon: '收',
      title: '收获 5 次',
      desc: '把长大的植物收回家',
      target: 5,
      reward: 120,
    },
    {
      id: 'share',
      icon: '享',
      title: '分享 1 次小院',
      desc: '让朋友看看你的工位',
      target: 1,
      reward: 80,
    },
  ];

  const SAVE_KEY = 'moyu-garden-prototype-v1';
  const OFFLINE_CAP_MS = 12 * 60 * 60 * 1000;
  const WELCOME_THRESHOLD_MS = 60 * 1000;

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  let state = createState();
  let selectedSlot = null;
  let adTimer = null;
  let adReward = null;
  let adRemaining = 0;
  let toastTimer = null;

  const els = {
    dayNum: document.getElementById('dayNum'),
    leafCount: document.getElementById('leafCount'),
    potRow: document.getElementById('potRow'),
    panel: document.getElementById('panel'),
    scene: document.getElementById('scene'),
    sceneHint: document.getElementById('sceneHint'),
    floatingLayer: document.getElementById('floatingLayer'),
    tabbar: document.getElementById('tabbar'),
    modalRoot: document.getElementById('modalRoot'),
    shareBtn: document.getElementById('shareBtn'),
    settingsBtn: document.getElementById('settingsBtn'),
    questBadge: document.getElementById('questBadge'),
  };

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate(),
    ).padStart(2, '0')}`;
  }

  function createState() {
    const now = Date.now();
    return {
      version: 1,
      leaves: 60,
      day: 1,
      lastDay: todayKey(),
      lastSeen: now,
      slots: [
        { plantId: 'pothos', plantedAt: now - 7000, notified: false },
        { plantId: null, plantedAt: 0, notified: false },
        { plantId: null, plantedAt: 0, notified: false },
      ],
      pots: [{ level: 1 }, { level: 1 }, { level: 1 }],
      harvests: {},
      totalHarvests: 0,
      quests: { plant: 0, harvest: 0, share: 0, claimed: [] },
      stats: { plants: 1, harvests: 0, shares: 0, ads: 0 },
      tab: 'garden',
    };
  }

  function normalizeState(raw) {
    const base = createState();
    if (!raw || typeof raw !== 'object') return base;

    const next = { ...base, ...raw };
    next.slots = Array.from({ length: 3 }, (_, index) => {
      const slot = raw.slots && raw.slots[index] ? raw.slots[index] : {};
      const validPlant = PLANTS.some((plant) => plant.id === slot.plantId);
      const plantId = validPlant ? slot.plantId : null;
      return {
        plantId,
        plantedAt: plantId ? Number(slot.plantedAt) || Date.now() : 0,
        notified: Boolean(slot.notified),
      };
    });
    next.pots = Array.from({ length: 3 }, (_, index) => ({
      level: Math.min(5, Math.max(1, Number(raw.pots?.[index]?.level) || 1)),
    }));
    next.harvests = raw.harvests && typeof raw.harvests === 'object' ? raw.harvests : {};
    next.totalHarvests = Math.max(0, Number(raw.totalHarvests) || 0);
    next.quests = {
      plant: Math.max(0, Number(raw.quests?.plant) || 0),
      harvest: Math.max(0, Number(raw.quests?.harvest) || 0),
      share: Math.max(0, Number(raw.quests?.share) || 0),
      claimed: Array.isArray(raw.quests?.claimed) ? raw.quests.claimed : [],
    };
    next.stats = { ...base.stats, ...(raw.stats || {}) };
    next.leaves = Math.max(0, Number(raw.leaves) || 0);
    next.day = Math.max(1, Number(raw.day) || 1);
    next.lastDay = raw.lastDay || todayKey();
    next.lastSeen = Number(raw.lastSeen) || Date.now();
    next.tab = ['garden', 'collection', 'shop', 'quests'].includes(raw.tab) ? raw.tab : 'garden';
    return next;
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      return raw ? normalizeState(JSON.parse(raw)) : createState();
    } catch {
      return createState();
    }
  }

  function save() {
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  function plantDef(id) {
    return PLANTS.find((plant) => plant.id === id);
  }

  function potDef(index) {
    return POTS[index] || POTS[0];
  }

  function potLevel(index) {
    return state.pots[index]?.level || 1;
  }

  function potYield(index) {
    const pot = potDef(index);
    const level = potLevel(index);
    if (pot.id === 'clay') return 1 + (level - 1) * 0.1;
    if (pot.id === 'harvest') return 1.25 + (level - 1) * 0.15;
    return 1;
  }

  function potSpeed(index) {
    const pot = potDef(index);
    const level = potLevel(index);
    if (pot.id === 'speed') return 1.25 + (level - 1) * 0.15;
    return 1;
  }

  function growthMs(index) {
    const slot = state.slots[index];
    if (!slot.plantId) return 0;
    const plant = plantDef(slot.plantId);
    if (!plant) return 0;
    return (plant.grow * 1000) / potSpeed(index);
  }

  function elapsedMs(slot) {
    if (!slot.plantId || !slot.plantedAt) return 0;
    return Math.min(Math.max(0, Date.now() - slot.plantedAt), OFFLINE_CAP_MS);
  }

  function progress(index) {
    const slot = state.slots[index];
    const total = growthMs(index);
    if (!slot.plantId || !total) return 0;
    return Math.min(1, elapsedMs(slot) / total);
  }

  function isMature(slot) {
    if (!slot || !slot.plantId) return false;
    const index = state.slots.indexOf(slot);
    return progress(index) >= 1;
  }

  function remainingMs(index) {
    const slot = state.slots[index];
    if (!slot.plantId) return 0;
    return Math.max(0, growthMs(index) - elapsedMs(slot));
  }

  function harvestYield(index) {
    const slot = state.slots[index];
    if (!slot.plantId) return 0;
    const plant = plantDef(slot.plantId);
    if (!plant) return 0;
    return Math.max(1, Math.floor(plant.yield * potYield(index)));
  }

  function isUnlocked(plant) {
    return state.totalHarvests >= plant.unlock;
  }

  function nextLockedPlant() {
    return PLANTS.find((plant) => state.totalHarvests < plant.unlock);
  }

  function formatNum(value) {
    const n = Math.floor(Number(value) || 0);
    if (n >= 10000) return `${(n / 10000).toFixed(1)}w`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return String(n);
  }

  function formatDuration(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    if (total < 60) return `${total}s`;
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    if (minutes < 60) return `${minutes}:${String(seconds).padStart(2, '0')}`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return `${hours}h${String(rest).padStart(2, '0')}`;
  }

  function formatAway(ms) {
    const minutes = Math.floor(ms / 60000);
    if (minutes < 60) return `${minutes} 分钟`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} 小时`;
    return `${Math.floor(hours / 24)} 天`;
  }

  function vibrate(ms = 10) {
    if (navigator.vibrate) {
      try {
        navigator.vibrate(ms);
      } catch {
        // ignore
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Plant art
  // ---------------------------------------------------------------------------

  function pothosLeaf(x, y, scale, rotate, fill) {
    return `<path d="M0 0C-9 -8 -12 -20 -3 -24C6 -28 16 -20 14 -10C12 -2 5 2 0 0Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})"/>`;
  }

  function plantSvg(id, className = 'plant-svg') {
    const shadow = '<ellipse cx="50" cy="95" rx="22" ry="4" fill="rgba(92,66,42,.12)"/>';
    let art = '';

    if (id === 'pothos') {
      art = `
        <path d="M50 95C48 78 52 60 50 42" stroke="#4F8B5F" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M50 76C40 74 32 66 30 56" stroke="#4F8B5F" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M50 64C60 62 70 54 72 44" stroke="#4F8B5F" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        ${pothosLeaf(30, 56, 1, -35, '#5C9E6C')}
        ${pothosLeaf(72, 44, 1, 25, '#6FB077')}
        ${pothosLeaf(50, 42, 1.05, -8, '#7BBE82')}
        ${pothosLeaf(38, 68, 0.9, -50, '#4F8B5F')}
        ${pothosLeaf(62, 54, 0.9, 35, '#4F8B5F')}
        ${pothosLeaf(50, 26, 0.8, 2, '#8CC48A')}
        <g class="plant-bloom">
          ${pothosLeaf(44, 20, 0.7, -20, '#A8D6A2')}
          ${pothosLeaf(56, 18, 0.65, 20, '#A8D6A2')}
        </g>
      `;
    } else if (id === 'succulent') {
      const petals = [-78, -52, -26, 0, 26, 52, 78, 104]
        .map(
          (rotate, index) =>
            `<path d="M50 84C40 76 38 60 50 48C62 60 60 76 50 84Z" fill="${
              index % 2 ? '#8DBE77' : '#6E9F62'
            }" transform="rotate(${rotate} 50 84)"/>`,
        )
        .join('');
      art = `${petals}
        <circle cx="50" cy="84" r="5" fill="#B5D69A"/>
        <g class="plant-bloom">
          <circle cx="50" cy="46" r="3.2" fill="#E7B1A8"/>
          <circle cx="44.5" cy="49" r="2.6" fill="#F0C6BE"/>
          <circle cx="55.5" cy="49" r="2.6" fill="#F0C6BE"/>
        </g>`;
    } else if (id === 'mint') {
      const stems = [
        { x: 38, topX: 34, topY: 42, leaves: [[36, 72, -35], [33, 58, 30], [37, 48, -25]] },
        { x: 50, topX: 50, topY: 32, leaves: [[46, 64, -45], [54, 54, 45], [47, 44, -35], [53, 38, 35]] },
        { x: 62, topX: 66, topY: 46, leaves: [[64, 72, 35], [67, 60, -30], [63, 52, 25]] },
      ];
      art = stems
        .map(
          (stem) =>
            `<path d="M${stem.x} 95C${stem.x - 2} 82 ${stem.topX} 62 ${stem.topX} ${
              stem.topY
            }" stroke="#3F8F68" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
            stem.leaves
              .map(
                ([x, y, rotate]) =>
                  `<ellipse cx="${x}" cy="${y}" rx="6" ry="11" fill="#6BBF8A" transform="rotate(${rotate} ${x} ${y})"/>`,
              )
              .join(''),
        )
        .join('');
      art += `<g class="plant-bloom">
        <circle cx="50" cy="28" r="3" fill="#FFF6D8"/>
        <circle cx="44" cy="34" r="2.2" fill="#FFF6D8"/>
        <circle cx="56" cy="34" r="2.2" fill="#FFF6D8"/>
      </g>`;
    } else if (id === 'monstera') {
      const leaf = (x, y, scale, rotate, fill, dark) => `
        <g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">
          <path d="M0 0C-24 -10 -32 -36 -19 -52C-8 -65 14 -63 24 -47C36 -29 25 -8 0 0Z" fill="${fill}"/>
          <path d="M0 0C-5 -18 -2 -38 9 -52" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/>
          <path d="M-14 -26L-3 -22M-9 -38L2 -34M7 -24L18 -20" stroke="${dark}" stroke-width="1.8" stroke-linecap="round"/>
        </g>`;
      art = `
        <path d="M50 95C47 78 52 62 50 48" stroke="#2F6B45" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M50 72C40 68 32 58 30 48" stroke="#2F6B45" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M50 62C60 58 68 50 70 40" stroke="#2F6B45" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        ${leaf(30, 48, 0.85, -28, '#4C8E5C', '#2F6B45')}
        ${leaf(70, 40, 0.8, 26, '#4C8E5C', '#2F6B45')}
        ${leaf(50, 50, 1.05, -2, '#5C9E6C', '#2F6B45')}
        <g class="plant-bloom">${leaf(50, 36, 0.55, 8, '#7DB77A', '#2F6B45')}</g>
      `;
    } else if (id === 'moonflower') {
      const petals = [0, 72, 144, 216, 288]
        .map(
          (rotate) =>
            `<ellipse cx="50" cy="18" rx="6.5" ry="13" fill="#F4E7A8" transform="rotate(${rotate} 50 30)"/>`,
        )
        .join('');
      art = `
        <path d="M50 95C46 78 54 58 50 38" stroke="#6B7FBF" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <ellipse cx="38" cy="62" rx="6" ry="12" fill="#9AAEE8" transform="rotate(-45 38 62)"/>
        <ellipse cx="62" cy="54" rx="5.5" ry="11" fill="#9AAEE8" transform="rotate(45 62 54)"/>
        <ellipse cx="40" cy="44" rx="5" ry="10" fill="#B8C8F0" transform="rotate(-35 40 44)"/>
        <g class="plant-bloom">
          <circle cx="50" cy="30" r="17" fill="rgba(244,231,168,.16)"/>
          ${petals}
          <circle cx="50" cy="30" r="4.5" fill="#E8B84A"/>
          <path d="M70 16A12 12 0 1 1 54 4A10 10 0 1 0 70 16Z" fill="#F4E7A8" opacity=".7"/>
        </g>
      `;
    } else if (id === 'fishgrass') {
      const blades = [
        'M38 95C34 78 40 62 36 46',
        'M46 95C44 74 48 58 46 38',
        'M54 95C58 76 52 60 56 42',
        'M62 95C66 80 60 66 64 52',
      ]
        .map(
          (path, index) =>
            `<path d="${path}" stroke="${index % 2 ? '#E0B85C' : '#C79A3E'}" stroke-width="${
              index === 1 ? 4 : 3
            }" fill="none" stroke-linecap="round"/>`,
        )
        .join('');
      art = `${blades}
        <path d="M30 95C28 82 34 72 32 60" stroke="#E0B85C" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <g class="plant-bloom">
          <ellipse cx="50" cy="34" rx="11" ry="6" fill="#E8A85C" transform="rotate(-8 50 34)"/>
          <path d="M39 34L29 27L29 41Z" fill="#E8A85C"/>
          <circle cx="55" cy="32" r="1.5" fill="#3E342B"/>
          <circle cx="46" cy="18" r="2" fill="rgba(255,250,240,.6)"/>
          <circle cx="58" cy="12" r="1.4" fill="rgba(255,250,240,.5)"/>
        </g>`;
    }

    return `<svg class="${className}" viewBox="0 0 100 100" aria-hidden="true">${shadow}${art}</svg>`;
  }

  function sproutSvg(className = '') {
    return `<svg class="${className}" viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="50" cy="95" rx="18" ry="3" fill="rgba(92,66,42,.1)"/>
      <path d="M50 95C48 82 52 72 50 62" stroke="#7FB77E" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="42" cy="64" rx="10" ry="5" fill="#B9D9A9" transform="rotate(-30 42 64)"/>
      <ellipse cx="58" cy="60" rx="10" ry="5" fill="#B9D9A9" transform="rotate(30 58 60)"/>
    </svg>`;
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  function render() {
    els.dayNum.textContent = String(state.day);
    els.leafCount.textContent = formatNum(state.leaves);
    renderPots();
    renderPanel();
    renderTabs();
    updateQuestBadge();
    updateSceneHint();
  }

  function renderPots() {
    els.potRow.innerHTML = state.slots
      .map((slot, index) => {
        const pot = potDef(index);
        const level = potLevel(index);
        const plant = slot.plantId ? plantDef(slot.plantId) : null;
        const mature = plant ? progress(index) >= 1 : false;
        const pct = plant ? Math.round(progress(index) * 100) : 0;
        const scale = plant ? (0.55 + progress(index) * 0.45).toFixed(2) : 0.55;

        if (!plant) {
          return `
            <button class="pot is-empty" type="button" data-slot="${index}" aria-label="空花盆，点击种植物">
              <div class="plant-holder"><span class="empty-plus">+</span></div>
              <div class="pot-body ${pot.className}"><span>${pot.name}</span></div>
              <div class="pot-progress"><i style="width:0%"></i></div>
              <div class="pot-status">点我种下</div>
            </button>
          `;
        }

        return `
          <button class="pot ${mature ? 'is-mature' : 'is-growing'}" type="button" data-slot="${index}" style="--scale:${scale}" aria-label="${plant.name}，${mature ? '可收获' : '生长中'}">
            ${mature ? '<span class="pot-badge">可收获</span>' : ''}
            <div class="plant-holder">${plantSvg(plant.id)}</div>
            <div class="pot-body ${pot.className}"><span>${pot.name} · Lv.${level}</span></div>
            <div class="pot-progress"><i style="width:${pct}%"></i></div>
            <div class="pot-status">${mature ? `+${formatNum(harvestYield(index))} 叶子` : `生长中 ${formatDuration(remainingMs(index))}`}</div>
          </button>
        `;
      })
      .join('');
  }

  function updatePotProgress() {
    state.slots.forEach((slot, index) => {
      if (!slot.plantId) return;
      const potEl = els.potRow.querySelector(`.pot[data-slot="${index}"]`);
      if (!potEl) return;

      const p = progress(index);
      const mature = p >= 1;
      const plant = plantDef(slot.plantId);
      if (!plant) return;

      const fill = potEl.querySelector('.pot-progress i');
      if (fill) fill.style.width = `${Math.round(p * 100)}%`;

      potEl.style.setProperty('--scale', (0.55 + p * 0.45).toFixed(2));
      potEl.classList.toggle('is-mature', mature);
      potEl.classList.toggle('is-growing', !mature);

      const status = potEl.querySelector('.pot-status');
      if (status) {
        status.innerHTML = mature
          ? `<span class="ready">+${formatNum(harvestYield(index))} 叶子</span>`
          : `生长中 ${formatDuration(remainingMs(index))}`;
      }

      let badge = potEl.querySelector('.pot-badge');
      if (mature && !badge) {
        badge = document.createElement('span');
        badge.className = 'pot-badge';
        badge.textContent = '可收获';
        potEl.appendChild(badge);
      } else if (!mature && badge) {
        badge.remove();
      }

      if (mature && !slot.notified) {
        slot.notified = true;
        save();
        showToast(`${plant.name} 成熟了，点它收获`);
        vibrate(14);
      }
    });
  }

  function seedCard(plant, index) {
    const unlocked = isUnlocked(plant);
    const lockedHint = unlocked
      ? `+${plant.yield} 叶 · ${formatDuration(plant.grow * 1000)}`
      : `收获 ${plant.unlock} 次解锁`;
    return `
      <button class="seed-card ${unlocked ? '' : 'is-locked'}" type="button"
        data-action="quick-plant" data-plant="${plant.id}"
        ${unlocked ? '' : 'disabled'} aria-label="${plant.name}，${lockedHint}">
        <span class="seed-art">${plantSvg(plant.id, '')}</span>
        <span class="seed-name">${plant.name}</span>
        <span class="seed-cost">${plant.cost} 叶</span>
        <span class="seed-meta">${unlocked ? `${formatDuration(plant.grow * 1000)} · +${plant.yield}` : lockedHint}</span>
        ${unlocked ? '' : '<span class="seed-lock">未解锁</span>'}
      </button>
    `;
  }

  function renderPanel() {
    if (state.tab === 'garden') {
      const unlocked = PLANTS.filter(isUnlocked).length;
      const next = nextLockedPlant();
      const tip = next
        ? `再收获 <strong>${next.unlock - state.totalHarvests}</strong> 次，解锁${next.name}`
        : '图鉴已全部解锁，继续攒叶子升级花盆吧';
      els.panel.innerHTML = `
        <div class="panel-head">
          <h2>今天种点什么？</h2>
          <small>${unlocked}/${PLANTS.length} 已解锁</small>
        </div>
        <div class="seed-bar">${PLANTS.map(seedCard).join('')}</div>
        <div class="garden-tip">
          <span class="tip-dot"></span>
          <div>点空花盆选种子；<strong>离线也会生长</strong>。${tip}。</div>
        </div>
      `;
      return;
    }

    if (state.tab === 'collection') {
      const unlocked = PLANTS.filter(isUnlocked).length;
      els.panel.innerHTML = `
        <div class="panel-head">
          <h2>植物图鉴</h2>
          <small>${unlocked}/${PLANTS.length} 已收集</small>
        </div>
        <div class="collection-grid">
          ${PLANTS.map((plant) => {
            const isOpen = isUnlocked(plant);
            const count = state.harvests[plant.id] || 0;
            const target = Math.max(1, plant.unlock || 1);
            const pct = isOpen ? 100 : Math.min(100, Math.round((state.totalHarvests / target) * 100));
            return `
              <div class="collection-card ${isOpen ? '' : 'is-locked'}">
                <div class="collection-art">${plantSvg(plant.id, '')}</div>
                <div class="collection-info">
                  <strong>${plant.name}</strong>
                  <span>${isOpen ? `已收获 ${count} 次` : `收获 ${plant.unlock} 次解锁`}</span>
                  <div class="collection-progress"><i style="width:${pct}%"></i></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      return;
    }

    if (state.tab === 'shop') {
      els.panel.innerHTML = `
        <div class="panel-head">
          <h2>小院商店</h2>
          <small>升级花盆，长得更快</small>
        </div>
        <div class="shop-list">
          ${POTS.map((pot, index) => {
            const level = potLevel(index);
            const maxed = level >= 5;
            const cost = maxed ? 0 : pot.upgrade[level];
            const canBuy = !maxed && state.leaves >= cost;
            const effect =
              pot.id === 'speed'
                ? `生长速度 +${Math.round((potSpeed(index) - 1) * 100)}%`
                : `产量 +${Math.round((potYield(index) - 1) * 100)}%`;
            return `
              <div class="shop-card">
                <div class="shop-icon"><span class="mini-pot ${pot.className}"></span></div>
                <div class="shop-info">
                  <strong>${pot.name} · Lv.${level}</strong>
                  <span>${effect}${maxed ? ' · 已满级' : ''}</span>
                </div>
                <div class="shop-action">
                  <span class="price">${maxed ? 'MAX' : `${formatNum(cost)} 叶`}</span>
                  <button class="btn btn-primary btn-small" type="button"
                    data-action="upgrade-pot" data-slot="${index}"
                    ${canBuy ? '' : 'disabled'}>
                    ${maxed ? '已满级' : '升级'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      return;
    }

    els.panel.innerHTML = `
      <div class="panel-head">
        <h2>今日任务</h2>
        <small>每天 0 点刷新</small>
      </div>
      <div class="quest-list">
        ${QUESTS.map((quest) => {
          const value = Math.min(state.quests[quest.id] || 0, quest.target);
          const done = value >= quest.target;
          const claimed = state.quests.claimed.includes(quest.id);
          const pct = Math.round((value / quest.target) * 100);
          return `
            <div class="quest-card">
              <div class="quest-icon">${quest.icon}</div>
              <div class="quest-info">
                <strong>${quest.title}</strong>
                <span>${quest.desc} · ${value}/${quest.target}</span>
                <div class="quest-bar"><i style="width:${pct}%"></i></div>
              </div>
              <div class="quest-reward">
                <span class="price">+${quest.reward} 叶</span>
                ${
                  claimed
                    ? '<span class="quest-claimed">已领取</span>'
                    : `<button class="btn ${done ? 'btn-gold' : 'btn-ghost'} btn-small" type="button"
                        data-action="claim-quest" data-quest="${quest.id}"
                        ${done ? '' : 'disabled'}>${done ? '领取' : '进行中'}</button>`
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderTabs() {
    els.tabbar.querySelectorAll('.tab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.tab === state.tab);
    });
  }

  function updateQuestBadge() {
    const hasClaimable = QUESTS.some(
      (quest) =>
        (state.quests[quest.id] || 0) >= quest.target && !state.quests.claimed.includes(quest.id),
    );
    els.questBadge.hidden = !hasClaimable;
  }

  function updateSceneHint() {
    const anyMature = state.slots.some((slot) => isMature(slot));
    const allEmpty = state.slots.every((slot) => !slot.plantId);
    let text = '植物在慢慢长大，随时回来看看';
    if (allEmpty) {
      text = state.stats.plants > 0 ? '点空花盆，继续种一棵' : '点一点空花盆，种下第一棵植物';
    } else if (anyMature) {
      text = '有植物成熟了，点它收获';
    }
    if (els.sceneHint.textContent !== text) {
      els.sceneHint.textContent = text;
      els.sceneHint.style.opacity = '1';
    }
  }

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  function checkDay() {
    const today = todayKey();
    if (state.lastDay === today) return false;
    state.lastDay = today;
    state.day += 1;
    state.quests = { plant: 0, harvest: 0, share: 0, claimed: [] };
    state.leaves += 20;
    save();
    showToast('新的一天，任务刷新，送你 20 叶子');
    return true;
  }

  function plant(slotIndex, plantId) {
    const slot = state.slots[slotIndex];
    const plantInfo = plantDef(plantId);
    if (!slot || !plantInfo) return;
    if (slot.plantId) {
      showToast('这个花盆已经有植物了');
      return;
    }
    if (!isUnlocked(plantInfo)) {
      showToast(`再收获 ${plantInfo.unlock - state.totalHarvests} 次，解锁${plantInfo.name}`);
      return;
    }
    if (state.leaves < plantInfo.cost) {
      showToast(`叶子不够，还差 ${plantInfo.cost - state.leaves}`);
      return;
    }

    state.leaves -= plantInfo.cost;
    slot.plantId = plantInfo.id;
    slot.plantedAt = Date.now();
    slot.notified = false;
    state.quests.plant += 1;
    state.stats.plants += 1;
    save();
    closeModal();
    render();
    showToast(`种下了${plantInfo.name}`);
    vibrate(8);
  }

  function quickPlant(plantId) {
    const empty = state.slots.findIndex((slot) => !slot.plantId);
    if (empty < 0) {
      showToast('小院满了，先收获一盆');
      return;
    }
    plant(empty, plantId);
  }

  function harvest(slotIndex, multiplier = 1) {
    const slot = state.slots[slotIndex];
    if (!slot.plantId) return 0;
    if (progress(slotIndex) < 1) {
      showToast(`还要等 ${formatDuration(remainingMs(slotIndex))}`);
      return 0;
    }
    const plantInfo = plantDef(slot.plantId);
    if (!plantInfo) return 0;

    const amount = harvestYield(slotIndex) * multiplier;
    const previousTotal = state.totalHarvests;

    state.leaves += amount;
    state.harvests[plantInfo.id] = (state.harvests[plantInfo.id] || 0) + 1;
    state.totalHarvests += 1;
    state.quests.harvest += 1;
    state.stats.harvests += 1;
    state.slots[slotIndex] = { plantId: null, plantedAt: 0, notified: false };

    save();
    render();
    floatText(slotIndex, `+${formatNum(amount)}`);
    spawnLeaves(slotIndex);
    showToast(`收获${plantInfo.name} +${formatNum(amount)} 叶子${multiplier > 1 ? '（x2）' : ''}`);
    vibrate(12);
    checkUnlocks(previousTotal, state.totalHarvests);
    return amount;
  }

  function collectMature(multiplier = 1) {
    const previousTotal = state.totalHarvests;
    let total = 0;
    let count = 0;

    state.slots.forEach((slot, index) => {
      if (!slot.plantId || progress(index) < 1) return;
      const plantInfo = plantDef(slot.plantId);
      if (!plantInfo) return;
      const amount = harvestYield(index) * multiplier;
      total += amount;
      count += 1;
      state.harvests[plantInfo.id] = (state.harvests[plantInfo.id] || 0) + 1;
      state.slots[index] = { plantId: null, plantedAt: 0, notified: false };
    });

    if (!count) return 0;

    state.leaves += total;
    state.totalHarvests += count;
    state.quests.harvest += count;
    state.stats.harvests += count;
    save();
    render();
    showToast(`收下 ${count} 盆，+${formatNum(total)} 叶子${multiplier > 1 ? '（x2）' : ''}`);
    vibrate(16);
    checkUnlocks(previousTotal, state.totalHarvests);
    return total;
  }

  function checkUnlocks(previousTotal, nextTotal) {
    const newlyUnlocked = PLANTS.filter(
      (plant) => plant.unlock > previousTotal && plant.unlock <= nextTotal,
    );
    if (!newlyUnlocked.length) return;
    window.setTimeout(() => {
      showToast(`解锁新种子：${newlyUnlocked.map((plant) => plant.name).join('、')}`);
    }, 700);
  }

  function upgradePot(slotIndex) {
    const pot = potDef(slotIndex);
    const level = potLevel(slotIndex);
    if (level >= 5) {
      showToast('这个花盆已经满级了');
      return;
    }
    const cost = pot.upgrade[level];
    if (state.leaves < cost) {
      showToast(`叶子不够，还差 ${cost - state.leaves}`);
      return;
    }
    state.leaves -= cost;
    state.pots[slotIndex].level = level + 1;
    save();
    render();
    showToast(`${pot.name}升到 Lv.${level + 1}`);
    vibrate(10);
  }

  function claimQuest(questId) {
    const quest = QUESTS.find((item) => item.id === questId);
    if (!quest) return;
    if (state.quests.claimed.includes(quest.id)) return;
    if ((state.quests[quest.id] || 0) < quest.target) {
      showToast('任务还没完成');
      return;
    }
    state.leaves += quest.reward;
    state.quests.claimed.push(quest.id);
    save();
    render();
    showToast(`任务完成，+${quest.reward} 叶子`);
    vibrate(10);
  }

  // ---------------------------------------------------------------------------
  // Modals
  // ---------------------------------------------------------------------------

  function openModal(html, { sheet = false } = {}) {
    els.modalRoot.innerHTML = `
      <div class="modal-backdrop ${sheet ? 'is-sheet' : ''}">
        <div class="modal-card ${sheet ? 'is-sheet' : ''}" role="dialog" aria-modal="true">
          ${html}
        </div>
      </div>
    `;
  }

  function closeModal() {
    if (adTimer) {
      window.clearInterval(adTimer);
      adTimer = null;
    }
    adReward = null;
    els.modalRoot.innerHTML = '';
  }

  function openSeedSheet(slotIndex) {
    selectedSlot = slotIndex;
    const pot = potDef(slotIndex);
    openModal(
      `
        <div class="modal-head">
          <div>
            <h3>给${pot.name}选一棵</h3>
            <p>种子越贵，长得越久，收得越多。离线也会生长。</p>
          </div>
          <button class="modal-close" type="button" data-close="1" aria-label="关闭">×</button>
        </div>
        <div class="sheet-list">
          ${PLANTS.map((plant) => {
            const unlocked = isUnlocked(plant);
            const affordable = state.leaves >= plant.cost;
            const disabled = !unlocked || !affordable;
            return `
              <button class="sheet-seed" type="button"
                data-action="plant-seed" data-slot="${slotIndex}" data-plant="${plant.id}"
                ${disabled ? 'disabled' : ''}>
                <span class="seed-art">${plantSvg(plant.id, '')}</span>
                <span class="sheet-seed-info">
                  <strong>${plant.name}</strong>
                  <span>${plant.desc} · ${formatDuration(plant.grow * 1000)} · +${plant.yield} 叶</span>
                </span>
                <span class="sheet-seed-price">${unlocked ? `${plant.cost} 叶` : `收获 ${plant.unlock} 次解锁`}</span>
              </button>
            `;
          }).join('')}
        </div>
      `,
      { sheet: true },
    );
  }

  function openWelcomeModal() {
    const mature = state.slots
      .map((slot, index) => ({ slot, index }))
      .filter(({ slot }) => slot.plantId && progress(state.slots.indexOf(slot)) >= 1);
    if (!mature.length) return;

    let total = 0;
    const items = mature
      .map(({ index }) => {
        const plantInfo = plantDef(state.slots[index].plantId);
        if (!plantInfo) return '';
        const amount = harvestYield(index);
        total += amount;
        return `
          <div class="welcome-item">
            <div class="mini-art">${plantSvg(plantInfo.id, '')}</div>
            <div class="welcome-item-info">
              <strong>${plantInfo.name}</strong>
              <span>${POTS[index].name} · +${formatNum(amount)} 叶子</span>
            </div>
          </div>
        `;
      })
      .join('');

    openModal(`
      <div class="modal-head">
        <div>
          <h3>欢迎回来</h3>
          <p>你不在的时候，小院也在慢慢长。</p>
        </div>
        <button class="modal-close" type="button" data-close="1" aria-label="关闭">×</button>
      </div>
      <div class="welcome-list">${items}</div>
      <div class="welcome-total">
        <span>成熟 ${mature.length} 盆，共可收</span>
        <strong>+${formatNum(total)} 叶子</strong>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-action="collect-welcome">收下</button>
        <button class="btn btn-gold" type="button" data-action="collect-welcome-ad">看广告 x2</button>
      </div>
      <p class="welcome-ad-note">正式版接入微信激励视频；当前为模拟广告。</p>
    `);
  }

  function openAdModal(onReward) {
    adReward = onReward;
    adRemaining = 3;
    openModal(`
      <div class="ad-card">
        <div class="ad-visual">
          <div>
            <span class="ad-badge">广告位 · 模拟</span>
            <strong>摸鱼小院</strong>
            <span>看 3 秒，领双倍</span>
          </div>
        </div>
        <div class="ad-progress"><i id="adProgress" style="width:0%"></i></div>
        <div class="ad-countdown" id="adCountdown">3 秒后可以领取</div>
        <div class="modal-actions">
          <button class="btn btn-gold" type="button" data-action="claim-ad" id="claimAdBtn" disabled>
            请稍候
          </button>
        </div>
        <button class="text-btn" type="button" data-close="1" style="margin-top: 8px; color: var(--muted); font-size: 9px; background: none; border: 0; cursor: pointer;">
          关闭广告（不领取）
        </button>
      </div>
    `);

    if (adTimer) window.clearInterval(adTimer);
    adTimer = window.setInterval(() => {
      adRemaining -= 1;
      const progressEl = document.getElementById('adProgress');
      const countdownEl = document.getElementById('adCountdown');
      const claimBtn = document.getElementById('claimAdBtn');
      if (progressEl) progressEl.style.width = `${Math.min(100, ((3 - adRemaining) / 3) * 100)}%`;
      if (adRemaining > 0) {
        if (countdownEl) countdownEl.textContent = `${adRemaining} 秒后可以领取`;
      } else {
        window.clearInterval(adTimer);
        adTimer = null;
        if (countdownEl) countdownEl.textContent = '广告看完了，领取奖励';
        if (claimBtn) {
          claimBtn.disabled = false;
          claimBtn.textContent = '领取奖励';
        }
      }
    }, 1000);
  }

  function claimAd() {
    if (adRemaining > 0) return;
    const callback = adReward;
    adReward = null;
    state.stats.ads += 1;
    save();
    closeModal();
    if (callback) callback();
  }

  function openShareModal() {
    const sharePlants = state.slots
      .map((slot, index) => {
        if (!slot.plantId) {
          return `<div class="share-plant">${sproutSvg('')}<div class="share-pot ${potDef(index).className}"></div></div>`;
        }
        return `<div class="share-plant">${plantSvg(slot.plantId, '')}<div class="share-pot ${potDef(index).className}"></div></div>`;
      })
      .join('');

    const qr = Array.from({ length: 49 }, (_, index) => {
      const filled = (index * 7 + state.day * 3 + index * index) % 5 < 2;
      return `<i class="${filled ? '' : 'is-empty'}"></i>`;
    }).join('');

    openModal(`
      <div class="modal-head">
        <div>
          <h3>分享我的小院</h3>
          <p>一张图，让朋友看看你的工位盆栽。</p>
        </div>
        <button class="modal-close" type="button" data-close="1" aria-label="关闭">×</button>
      </div>
      <div class="share-card">
        <h4 class="share-title">我的摸鱼小院</h4>
        <p class="share-sub">DAY ${state.day} · 工位盆栽</p>
        <div class="share-garden">${sharePlants}</div>
        <div class="share-stats">
          <div class="share-stat"><span>叶子</span><strong>${formatNum(state.leaves)}</strong></div>
          <div class="share-stat"><span>收获</span><strong>${state.stats.harvests}</strong></div>
          <div class="share-stat"><span>图鉴</span><strong>${PLANTS.filter(isUnlocked).length}/6</strong></div>
        </div>
        <div class="share-qr">${qr}</div>
        <p class="share-qr-note">扫码来我的小院（示意图）</p>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-action="share-copy">复制文案</button>
        <button class="btn btn-primary" type="button" data-action="share-save">保存图片</button>
      </div>
    `);
  }

  function shareText() {
    return `我在《摸鱼小院》养了 ${state.day} 天植物，收获了 ${state.stats.harvests} 次，攒了 ${formatNum(
      state.leaves,
    )} 片叶子。来我的工位小院坐坐，随时退出、随时继续。`;
  }

  async function copyShare() {
    const text = shareText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    recordShare();
    showToast('文案已复制，去分享吧');
  }

  function recordShare() {
    state.quests.share += 1;
    state.stats.shares += 1;
    save();
    render();
    const done = state.quests.share >= 1;
    if (done) updateQuestBadge();
  }

  function saveShareImage() {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 640, 840);
    bg.addColorStop(0, '#f8ecd9');
    bg.addColorStop(1, '#ecd2ad');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 640, 840);

    ctx.fillStyle = '#fffaf0';
    roundRect(ctx, 40, 40, 560, 760, 32);
    ctx.fill();

    ctx.fillStyle = '#3e342b';
    ctx.textAlign = 'center';
    ctx.font = '600 44px "Songti SC", "Noto Serif SC", serif';
    ctx.fillText('我的摸鱼小院', 320, 130);

    ctx.fillStyle = '#8c7a66';
    ctx.font = '18px "PingFang SC", sans-serif';
    ctx.fillText(`DAY ${state.day} · 工位盆栽`, 320, 168);

    // Stats
    const stats = [
      ['叶子', formatNum(state.leaves)],
      ['收获', String(state.stats.harvests)],
      ['图鉴', `${PLANTS.filter(isUnlocked).length}/6`],
    ];
    stats.forEach(([label, value], index) => {
      const x = 110 + index * 145;
      ctx.fillStyle = '#f8ecd9';
      roundRect(ctx, x, 210, 125, 78, 16);
      ctx.fill();
      ctx.fillStyle = '#8c7a66';
      ctx.font = '14px "PingFang SC", sans-serif';
      ctx.fillText(label, x + 62, 238);
      ctx.fillStyle = '#8b5f2a';
      ctx.font = '600 26px "PingFang SC", sans-serif';
      ctx.fillText(value, x + 62, 272);
    });

    // Garden
    const potColors = ['#c97b5a', '#7fa8c9', '#d9a441'];
    state.slots.forEach((slot, index) => {
      const x = 160 + index * 160;
      const plantInfo = slot.plantId ? plantDef(slot.plantId) : null;
      if (plantInfo) {
        ctx.strokeStyle = plantInfo.color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, 500);
        ctx.quadraticCurveTo(x - 10, 440, x, 380);
        ctx.stroke();
        for (let i = 0; i < 5; i += 1) {
          const angle = -1.1 + i * 0.55;
          const leafX = x + Math.cos(angle) * 34;
          const leafY = 420 + Math.sin(angle) * 30 + i * 8;
          ctx.fillStyle = plantInfo.color;
          ctx.beginPath();
          ctx.ellipse(leafX, leafY, 16, 9, angle, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.strokeStyle = '#b9d9a9';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, 500);
        ctx.quadraticCurveTo(x - 8, 470, x, 440);
        ctx.stroke();
        ctx.fillStyle = '#b9d9a9';
        ctx.beginPath();
        ctx.ellipse(x - 12, 448, 18, 9, -0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = potColors[index];
      ctx.beginPath();
      ctx.moveTo(x - 42, 500);
      ctx.lineTo(x + 42, 500);
      ctx.lineTo(x + 52, 570);
      ctx.lineTo(x - 52, 570);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      roundRect(ctx, x - 46, 496, 92, 10, 5);
      ctx.fill();
    });

    // QR-like block
    ctx.fillStyle = '#3e342b';
    for (let row = 0; row < 7; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        if ((row * 7 + col + state.day) % 3 !== 0) {
          ctx.fillRect(292 + col * 8, 640 + row * 8, 6, 6);
        }
      }
    }
    ctx.fillStyle = '#8c7a66';
    ctx.font = '14px "PingFang SC", sans-serif';
    ctx.fillText('扫码来我的小院（示意图）', 320, 720);

    ctx.fillStyle = '#8c7a66';
    ctx.font = '14px "PingFang SC", sans-serif';
    ctx.fillText(shareText(), 320, 766, 500);

    const link = document.createElement('a');
    link.download = `摸鱼小院-DAY${state.day}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    recordShare();
    showToast('分享卡片已保存');
  }

  function roundRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function openSettingsModal() {
    openModal(`
      <div class="modal-head">
        <div>
          <h3>小院设置</h3>
          <p>随时退出，随时继续。进度保存在本机。</p>
        </div>
        <button class="modal-close" type="button" data-close="1" aria-label="关闭">×</button>
      </div>
      <div class="settings-list">
        <div class="settings-item">
          <div>
            <strong>重置进度</strong>
            <span>清空小院、叶子、图鉴和任务</span>
          </div>
          <button class="btn btn-ghost btn-small" type="button" data-action="reset-confirm">重置</button>
        </div>
        <div class="settings-item">
          <div>
            <strong>关于</strong>
            <span>摸鱼小院 · Web 原型 v0.1</span>
          </div>
          <a href="/" target="_blank" rel="noreferrer">AI 副业实验室 →</a>
        </div>
        <div class="settings-item">
          <div>
            <strong>正式版</strong>
            <span>微信小游戏（IAA）· 待移植</span>
          </div>
          <span style="color: var(--muted); font-size: 8px;">Cocos 3.8</span>
        </div>
      </div>
    `);
  }

  function confirmReset() {
    openModal(`
      <div class="modal-head">
        <div>
          <h3>确认重置？</h3>
          <p>会清空当前小院的所有进度，无法恢复。</p>
        </div>
        <button class="modal-close" type="button" data-close="1" aria-label="关闭">×</button>
      </div>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-close="1">取消</button>
        <button class="btn btn-primary" type="button" data-action="reset-yes">确认重置</button>
      </div>
    `);
  }

  function resetGame() {
    try {
      window.localStorage.removeItem(SAVE_KEY);
    } catch {
      // ignore
    }
    state = createState();
    selectedSlot = null;
    closeModal();
    render();
    showToast('小院已重置');
  }

  // ---------------------------------------------------------------------------
  // Feedback
  // ---------------------------------------------------------------------------

  function showToast(message) {
    if (toastTimer) window.clearTimeout(toastTimer);
    document.querySelectorAll('.toast').forEach((toast) => toast.remove());
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    toastTimer = window.setTimeout(() => toast.remove(), 2100);
  }

  function potCenter(slotIndex) {
    const pot = els.potRow.querySelector(`.pot[data-slot="${slotIndex}"]`);
    if (!pot) return { x: 0, y: 0 };
    const potRect = pot.getBoundingClientRect();
    const sceneRect = els.scene.getBoundingClientRect();
    return {
      x: potRect.left + potRect.width / 2 - sceneRect.left,
      y: potRect.top - sceneRect.top + 12,
    };
  }

  function floatText(slotIndex, text) {
    const { x, y } = potCenter(slotIndex);
    const el = document.createElement('span');
    el.className = 'float-text';
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    els.floatingLayer.appendChild(el);
    window.setTimeout(() => el.remove(), 1000);
  }

  function spawnLeaves(slotIndex) {
    const { x, y } = potCenter(slotIndex);
    for (let i = 0; i < 7; i += 1) {
      const el = document.createElement('span');
      el.className = 'leaf-particle';
      el.style.left = `${x + (Math.random() - 0.5) * 20}px`;
      el.style.top = `${y + 20}px`;
      el.style.setProperty('--x', `${(Math.random() - 0.5) * 70}px`);
      el.style.setProperty('--y', `${-30 - Math.random() * 50}px`);
      el.style.setProperty('--r', `${Math.random() * 260 - 130}deg`);
      el.style.background = i % 2 ? '#7FB77E' : '#B9D9A9';
      els.floatingLayer.appendChild(el);
      window.setTimeout(() => el.remove(), 900);
    }
  }

  // ---------------------------------------------------------------------------
  // Ad / welcome
  // ---------------------------------------------------------------------------

  function watchAdForWelcome() {
    closeModal();
    openAdModal(() => {
      collectMature(2);
    });
  }

  function checkWelcomeBack() {
    if (els.modalRoot.innerHTML) return;
    const away = Date.now() - (state.lastSeen || Date.now());
    const matureCount = state.slots.filter((slot) => slot.plantId && isMature(slot)).length;
    if (matureCount > 0 && away > WELCOME_THRESHOLD_MS) {
      openWelcomeModal();
    } else if (away > 5 * 60 * 1000) {
      showToast(`你离开了 ${formatAway(away)}，植物在慢慢长大`);
    }
    state.lastSeen = Date.now();
    save();
  }

  // ---------------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------------

  function handleAction(element) {
    const action = element.dataset.action;
    switch (action) {
      case 'quick-plant':
        quickPlant(element.dataset.plant);
        break;
      case 'plant-seed':
        plant(Number(element.dataset.slot), element.dataset.plant);
        break;
      case 'upgrade-pot':
        upgradePot(Number(element.dataset.slot));
        break;
      case 'claim-quest':
        claimQuest(element.dataset.quest);
        break;
      case 'share-copy':
        copyShare();
        break;
      case 'share-save':
        saveShareImage();
        break;
      case 'collect-welcome':
        closeModal();
        collectMature(1);
        break;
      case 'collect-welcome-ad':
        watchAdForWelcome();
        break;
      case 'claim-ad':
        claimAd();
        break;
      case 'reset-confirm':
        confirmReset();
        break;
      case 'reset-yes':
        resetGame();
        break;
      default:
        break;
    }
  }

  els.potRow.addEventListener('click', (event) => {
    const pot = event.target.closest('.pot');
    if (!pot) return;
    const slotIndex = Number(pot.dataset.slot);
    const slot = state.slots[slotIndex];
    if (!slot) return;
    if (!slot.plantId) {
      openSeedSheet(slotIndex);
      return;
    }
    if (progress(slotIndex) >= 1) {
      harvest(slotIndex);
    } else {
      showToast(`${plantDef(slot.plantId).name} 还要等 ${formatDuration(remainingMs(slotIndex))}`);
    }
  });

  els.panel.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl && !actionEl.disabled) handleAction(actionEl);
  });

  els.tabbar.addEventListener('click', (event) => {
    const tab = event.target.closest('.tab');
    if (!tab) return;
    state.tab = tab.dataset.tab;
    save();
    render();
  });

  els.shareBtn.addEventListener('click', openShareModal);
  els.settingsBtn.addEventListener('click', openSettingsModal);

  els.modalRoot.addEventListener('click', (event) => {
    const backdrop = event.target.closest('.modal-backdrop');
    if (!backdrop) return;
    if (event.target === backdrop || event.target.closest('[data-close]')) {
      closeModal();
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (actionEl && !actionEl.disabled) handleAction(actionEl);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      state.lastSeen = Date.now();
      save();
    } else {
      window.setTimeout(checkWelcomeBack, 350);
    }
  });

  window.addEventListener('beforeunload', () => {
    state.lastSeen = Date.now();
    save();
  });

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------

  state = loadState();
  checkDay();
  render();
  window.setTimeout(checkWelcomeBack, 500);

  if (new URLSearchParams(window.location.search).has('debug')) {
    window.__moyuDebug = {
      state: () => state,
      openWelcomeModal,
      openAdModal,
      render,
    };
  }

  window.setInterval(() => {
    if (checkDay()) render();
    updatePotProgress();
    updateSceneHint();
  }, 250);
})();
