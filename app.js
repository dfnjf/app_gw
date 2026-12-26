/* =========================================================================
 * 荒核 RUSTCORE — 宣传页交互逻辑
 * ========================================================================= */
(function () {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmtNum = (n) => Math.round(n).toLocaleString('en-US');

  /* ---------------- Toast ---------------- */
  const toastWrap = $('#toast-wrap');
  function toast(msg) {
    if (!toastWrap) return;
    while (toastWrap.children.length >= 3) toastWrap.firstChild.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastWrap.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .35s, transform .35s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 360);
    }, 2900);
  }

  /* ---------------- 静态美术挂载 ---------------- */
  $('#brand-mark').innerHTML = window.ART.brandMark();
  $('#brand-mark-footer').innerHTML = window.ART.brandMark();
  window.ART.renderHeroArt($('#hero-art'));
  window.ART.renderSectorMap($('#sector-map'));

  /* ---------------- 导航与滚动 ---------------- */
  const navbar = $('#navbar'), progressBar = $('#scroll-progress'), toTop = $('#to-top');
  const menuToggle = $('#menu-toggle'), navLinks = $('#nav-links');

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    navbar.classList.toggle('scrolled', y > 30);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docH > 0 ? (y / docH) * 100 : 0}%`;
    toTop.hidden = y < 700;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // 当前导航高亮（按滚动位置精确匹配）
  const allSectionEls = $$('main section[id]');
  function updateNavActive() {
    const line = window.scrollY + window.innerHeight * 0.36;
    let activeId = '';
    for (const s of allSectionEls) {
      const top = s.getBoundingClientRect().top + window.scrollY;
      if (top <= line) activeId = s.id;
    }
    $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + activeId));
  }
  window.addEventListener('scroll', updateNavActive, { passive: true });
  updateNavActive();

  // Reveal 动画
  if ('IntersectionObserver' in window) {
    const rObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    $$('.reveal').forEach(el => rObs.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }

  // 数字滚动
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const dur = 1700, t0 = performance.now();
    function tick(now) {
      const p = clamp((now - t0) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = dec ? val.toFixed(dec) : fmtNum(val);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const cObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { animateCount(en.target); obs.unobserve(en.target); } });
    }, { threshold: 0.5 });
    $$('[data-count]').forEach(el => cObs.observe(el));
  } else {
    $$('[data-count]').forEach(el => { el.textContent = el.dataset.count; });
  }

  /* ---------------- Hero 风沙粒子与视差 ---------------- */
  (function dustAndParallax() {
    const canvas = $('#dust-canvas'), hero = $('#hero'), art = $('#hero-art');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, running = true, raf = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = hero.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = reduceMotion ? 0 : 120;
    const parts = Array.from({ length: N }, () => ({
      x: Math.random() * 2000, y: Math.random() * 1200,
      len: 10 + Math.random() * 46, speed: 120 + Math.random() * 360,
      alpha: 0.05 + Math.random() * 0.16, ember: Math.random() < 0.22, size: 1 + Math.random() * 2
    }));

    let last = performance.now();
    function loop(now) {
      raf = 0;
      if (!running || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, w, h);
      const scaleY = h / 1080;
      for (const p of parts) {
        if (p.ember) {
          p.x -= p.speed * 0.35 * dt; p.y -= p.speed * 0.18 * dt;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          ctx.globalAlpha = p.alpha * 2.4;
          ctx.fillStyle = '#ff9b45';
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        } else {
          p.x += p.speed * dt;
          if (p.x - p.len > w) { p.x = -p.len - Math.random() * 200; p.y = Math.random() * h; }
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = '#f2c391';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len, p.y - p.len * 0.06); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    }
    if (!reduceMotion) raf = requestAnimationFrame(loop);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach(en => {
          running = en.isIntersecting;
          if (running && !raf && !reduceMotion) { last = performance.now(); raf = requestAnimationFrame(loop); }
        });
      }, { threshold: 0 }).observe(hero);
    }

    // 鼠标视差
    const layers = $$('[data-depth]', art);
    hero.addEventListener('mousemove', (e) => {
      if (reduceMotion) return;
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(g => {
        const d = parseFloat(g.dataset.depth || '10');
        g.style.transition = 'transform .35s ease-out';
        g.style.transform = `translate(${(-nx * d * 1.6).toFixed(1)}px, ${(-ny * d * 1.1).toFixed(1)}px)`;
      });
    });
    hero.addEventListener('mouseleave', () => {
      layers.forEach(g => { g.style.transform = 'translate(0px, 0px)'; });
    });
  })();

  /* ---------------- 干员档案 ---------------- */
  const OPS = [
    {
      id: 'raven', tabCode: 'R-07', tabName: '渡鸦', name: '渡鸦', real: '雷诺 · 卡斯帕 / 编号 R-07',
      role: '突击游骑兵', color: '#ff6a2b', weapon: '铁雨 · 脉冲步枪（定制改装）', faction: '炉心城第 9 远征军',
      watermark: 'R-07', codeLabel: 'UNIT R-07 // RAVEN',
      bio: '前地表快速反应部队侦察兵，在大静默后的撤离行动中失踪七年，独自徒步穿越三条锈潮带后敲响了炉心城的闸门。没人知道他左臂的机械义体是用什么修好的——他只说「是废土借给我的」。现在他是所有远征队里最熟悉禁区脾气的人。',
      stats: [['火力输出', 88], ['机动闪避', 94], ['防护护甲', 64], ['战术科技', 72]],
      skills: [
        { tag: 'Q · 主动战术', cd: '冷却 8s', name: '推进超载', desc: '向移动方向喷射突进 8 米，随后 3 秒内射击速度提升 35%，下一次换弹瞬间完成。' },
        { tag: '被动 · 核心天赋', cd: '常驻生效', name: '战场嗅觉', desc: '自动标记 40 米范围内所有敌方单位（含掩体后目标）；每次击杀立即回复 5 点护盾值。' }
      ]
    },
    {
      id: 'medic', tabCode: 'V-13', tabName: '锈医', name: '锈医', real: '薇拉 · 林 / 编号 V-13',
      role: '战地工程医师', color: '#4de2b3', weapon: '蜂鸟 · 电弧治疗手枪 + 纳米无人机群', faction: '自由医师协会 · 无国界',
      watermark: 'V-13', codeLabel: 'UNIT V-13 // MEDIC',
      bio: '曾任职于旧都地下第三医院的急诊主任。锈潮爆发后，她背着一整套自制的纳米医疗舱徒步走遍了 11 座废弃避难所，交易货币从来不是废料，而是「活着的人」。她的防毒面具内侧贴着一张泛黄的字条：先救人，再问价。',
      stats: [['火力输出', 68], ['机动闪避', 84], ['防护护甲', 58], ['战术科技', 97]],
      skills: [
        { tag: 'Q · 主动战术', cd: '冷却 16s', name: '纳米蜂群', desc: '释放 4 架医疗无人机环绕自身与小队成员，每秒修复 18 点生命并清除辐射侵蚀，持续 8 秒。' },
        { tag: '被动 · 核心天赋', cd: '常驻生效', name: '拆件专家', desc: '拆解机械残骸速度提升 50%，在野外工作台改装武器时基础材料消耗降低 35%。' }
      ]
    },
    {
      id: 'anvil', tabCode: 'K-09', tabName: '铁砧', name: '铁砧', real: '卡尔 · 奥托 / 编号 K-09',
      role: '重装壁垒', color: '#f5b81e', weapon: '碎骨 · 链锯霰弹枪 + 折叠防爆盾', faction: '铁砧矿业护卫队',
      watermark: 'K-09', codeLabel: 'UNIT K-09 // ANVIL',
      bio: '在矿井下穿了十五年外骨骼的重装护卫，身高两米一，沉默得像一堵墙。第二次锈潮时，他一个人顶着防爆门撑了六个小时，让 312 名矿工撤进了安全通道。门打开的时候，他的焊接面甲已经烧红了，人还站着。',
      stats: [['火力输出', 91], ['机动闪避', 52], ['防护护甲', 99], ['战术科技', 64]],
      skills: [
        { tag: 'Q · 主动战术', cd: '冷却 18s', name: '壁垒展开', desc: '展开可吸收 1200 点伤害的折叠能量盾，位于盾后的小队成员受到的伤害额外降低 30%，持续 10 秒。' },
        { tag: '被动 · 核心天赋', cd: '常驻生效', name: '动能反震', desc: '受到近战攻击时，将 40% 的伤害反弹给攻击者并将其击退 4 米，同时自身获得短暂霸体。' }
      ]
    }
  ];

  let currentOp = 0, opTimer = 0;
  const opsTabs = $('#ops-tabs');

  opsTabs.innerHTML = OPS.map((o, i) =>
    `<button type="button" class="op-tab${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" data-idx="${i}" style="--op-color:${o.color}">
      <small>${o.tabCode}</small><b>${o.tabName}</b>
    </button>`).join('');

  function renderOp(idx, instant) {
    currentOp = idx;
    const o = OPS[idx];
    $$('.op-tab', opsTabs).forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      b.setAttribute('aria-selected', String(i === idx));
    });
    const artWrap = $('#op-art'), infoWrap = $('#ops-info'), visual = $('.ops-visual');
    visual.style.setProperty('--op-color', o.color);
    infoWrap.style.setProperty('--op-accent', o.color);
    visual.style.background = `radial-gradient(circle at 50% 45%, ${o.color}24, transparent 62%), linear-gradient(180deg, #121720, #0b0e13)`;

    const applyContent = () => {
      artWrap.innerHTML = window.ART.operatorArt(o.id);
      $('#op-watermark').textContent = o.watermark;
      $('#op-code-label').textContent = o.codeLabel;
      $('#op-name').textContent = o.name;
      $('#op-real').textContent = o.real;
      $('#op-role-badge').textContent = o.role;
      $('#op-bio').textContent = o.bio;
      $('#op-weapon').textContent = o.weapon;
      $('#op-faction').textContent = o.faction;
      $('#op-stats').innerHTML = o.stats.map(([k, v]) =>
        `<div class="op-stat-row"><div class="lbl"><span>${k}</span><b>${v}</b></div><div class="op-stat-track"><i style="width:${v}%"></i></div></div>`).join('');
      $('#op-skills').innerHTML = o.skills.map(s =>
        `<div class="op-skill"><div class="sk-top"><h5><span>${s.tag.split(' · ')[0]}</span>${s.name}</h5><em class="sk-cd" style="font-style:normal">${s.cd}</em></div><p>${s.desc}</p></div>`).join('');
      artWrap.classList.remove('switching');
      infoWrap.classList.remove('switching');
    };

    clearTimeout(opTimer);
    if (instant) applyContent();
    else {
      artWrap.classList.add('switching');
      infoWrap.classList.add('switching');
      opTimer = setTimeout(applyContent, 200);
    }
  }
  renderOp(0, true);

  opsTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.op-tab');
    if (btn) renderOp(parseInt(btn.dataset.idx, 10), false);
  });
  opsTabs.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { const n = (currentOp + 1) % OPS.length; renderOp(n, false); $$('.op-tab', opsTabs)[n].focus(); }
    if (e.key === 'ArrowLeft') { const n = (currentOp - 1 + OPS.length) % OPS.length; renderOp(n, false); $$('.op-tab', opsTabs)[n].focus(); }
  });

  /* ---------------- 武器改装台 ---------------- */
  const WEAPONS = [
    {
      id: 'rifle', name: '铁雨 · 脉冲步枪', code: 'AR-07', type: '全自动突击步枪', serial: 'SN-8801-IRONRAIN',
      desc: '炉心城兵工厂最可靠的制式装备。枪身中部的橙色能量指示条标示剩余电容温度，皮实、耐锈、从不卡壳。',
      base: { dmg: 25, rpm: 780, stab: 86, range: 62, heat: 20 }
    },
    {
      id: 'rail', name: '长钉 · 磁轨狙击', code: 'SR-12', type: '重型磁轨狙击步枪', serial: 'SN-1290-LONGNAIL',
      desc: '双导轨加速的钨合金弹芯能在 900 米外贯穿掠夺者的轻型装甲车。发射时的蓝色电弧是废土上最致命的闪电。',
      base: { dmg: 96, rpm: 64, stab: 78, range: 96, heat: 34 }
    },
    {
      id: 'shotgun', name: '碎骨 · 链锯霰弹', code: 'SG-04', type: '近战破门霰弹枪', serial: 'SN-0444-SAWBONE',
      desc: '废土老兵的终极信任。泵动供弹、八发独头弹，枪管下方改装厂焊死的链锯齿刃专门用来对付扑到脸上的变异体。',
      base: { dmg: 68, rpm: 105, stab: 54, range: 28, heat: 16 }
    },
    {
      id: 'arc', name: '特斯拉 · 电弧发射器', code: 'ARC-9', type: '实验型能量武器', serial: 'EX-0913-TESLA',
      desc: '从战前天穹实验室抢救出的原型机。三道聚能叉维持一枚不稳定电浆球，无需实体弹药，但持续射击会让电容发出刺耳啸叫。',
      base: { dmg: 34, rpm: 520, stab: 92, range: 48, heat: 42 }
    }
  ];

  const MOD_SLOTS = [
    {
      id: 'muzzle', title: '枪口与枪管组件', code: 'SLOT-01', opts: [
        { name: '原厂标准枪管', note: '未改装的出厂状态', mod: {} },
        { name: '高效制退补偿器', note: '后坐稳定 +14 · 单发伤害 +3%', mod: { stab: 14, dmgAdd: 3 } },
        { name: '精密重枪管套件', note: '射程 +16% · 伤害 +9% · 稳定 -8', mod: { range: 14, dmgAdd: 9, stab: -8 } }
      ]
    },
    {
      id: 'feed', title: '供弹与装药模块', code: 'SLOT-02', opts: [
        { name: '原厂标准弹匣', note: '稳定可靠的出厂供弹', mod: {} },
        { name: '高压穿甲装药弹', note: '单发伤害 +16% · 后坐稳定 -8', mod: { dmgAdd: 16, stab: -8 } },
        { name: '无壳速射供弹机', note: '射速 +18% · 射程 -4%', mod: { rpmMul: 1.18, range: -4 } }
      ]
    },
    {
      id: 'core', title: '能源核心与散热', code: 'SLOT-03', opts: [
        { name: '标准电容核心', note: '军用级标准电容', mod: {} },
        { name: '超频裂变核心', note: '射速 +22% · 伤害 +12% · 负载 +22', mod: { rpmMul: 1.22, dmgMul: 1.12, heat: 22 } },
        { name: '液氮稳流核心', note: '负载 -20 · 稳定 +10 · 伤害 -4%', mod: { heat: -20, stab: 10, dmgMul: 0.96 } }
      ]
    }
  ];

  let curWeapon = 0;
  const modState = { muzzle: 0, feed: 0, core: 0 };
  const weaponTabsEl = $('#weapon-tabs');

  weaponTabsEl.innerHTML = WEAPONS.map((w, i) =>
    `<button type="button" class="wtab${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" data-idx="${i}">
      <small>${w.code}</small><b>${w.name}</b><span>${w.type}</span>
    </button>`).join('');

  function calcWeapon() {
    const w = WEAPONS[curWeapon], b = w.base;
    let dmgMul = 1, dmgAdd = 0, rpmMul = 1, stab = 0, range = 0, heat = 0;
    MOD_SLOTS.forEach(s => {
      const m = s.opts[modState[s.id]].mod;
      dmgMul *= m.dmgMul || 1;
      dmgAdd += m.dmgAdd || 0;
      rpmMul *= m.rpmMul || 1;
      stab += m.stab || 0;
      range += m.range || 0;
      heat += m.heat || 0;
    });
    const dmg = b.dmg * dmgMul * (1 + dmgAdd / 100);
    const rpm = b.rpm * rpmMul;
    const dps = Math.round(dmg * rpm / 60);
    const baseDps = Math.round(b.dmg * b.rpm / 60);
    return {
      dmg, rpm, dps, baseDps,
      stab: clamp(b.stab + stab, 8, 100),
      range: clamp(b.range + range, 8, 100),
      heat: clamp(b.heat + heat, 0, 100)
    };
  }

  function renderWeapon(instant) {
    const w = WEAPONS[curWeapon];
    $$('.wtab', weaponTabsEl).forEach((t, i) => { t.classList.toggle('active', i === curWeapon); t.setAttribute('aria-selected', String(i === curWeapon)); });
    const artWrap = $('#weapon-art');

    const applyArt = () => {
      artWrap.innerHTML = window.ART.weaponArt(w.id);
      artWrap.classList.remove('switching');
    };
    if (instant) applyArt();
    else { artWrap.classList.add('switching'); setTimeout(applyArt, 150); }

    $('#weapon-serial').textContent = w.serial;
    $('#weapon-name').textContent = w.name;
    $('#weapon-type').textContent = w.type;
    $('#weapon-desc').textContent = w.desc;

    // 改装面板（只首次生成按钮，之后只更新 active）
    if (!$('#mod-bench').dataset.built) {
      $('#mod-bench').innerHTML = MOD_SLOTS.map(s =>
        `<div class="mod-slot"><h4>${s.title}<span>${s.code}</span></h4><div class="mod-opts" data-slot="${s.id}">
          ${s.opts.map((o, i) => `<button type="button" class="mod-opt${i === 0 ? ' active' : ''}" data-idx="${i}"><b>${o.name}</b><small>${o.note}</small></button>`).join('')}
        </div></div>`).join('');
      $('#mod-bench').dataset.built = '1';
      $('#mod-bench').addEventListener('click', (e) => {
        const btn = e.target.closest('.mod-opt');
        if (!btn) return;
        const slotId = btn.parentElement.dataset.slot;
        modState[slotId] = parseInt(btn.dataset.idx, 10);
        $$(`.mod-opts[data-slot="${slotId}"] .mod-opt`).forEach((b, i) => b.classList.toggle('active', i === modState[slotId]));
        renderWeaponSpecs();
      });
    }
    renderWeaponSpecs();
  }

  function renderWeaponSpecs() {
    const s = calcWeapon();
    $('#w-dps').textContent = fmtNum(s.dps);
    const diff = ((s.dps - s.baseDps) / s.baseDps) * 100;
    const dEl = $('#w-dps-delta');
    dEl.textContent = `${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%`;
    dEl.className = 'delta ' + (diff > 0.05 ? 'up' : diff < -0.05 ? 'down' : '');

    const rows = [
      ['单发伤害', `${s.dmg.toFixed(1)}`, clamp(s.dmg / 180 * 100, 4, 100), true],
      ['射速 RPM', `${Math.round(s.rpm)}`, clamp(s.rpm / 1250 * 100, 4, 100), true],
      ['后坐稳定', `${Math.round(s.stab)} / 100`, s.stab, true],
      ['有效射程', `${Math.round(s.range)} / 100`, s.range, true],
      ['辐射负载', `${Math.round(s.heat)} / 100`, s.heat, s.heat <= 38]
    ];
    $('#wstat-rows').innerHTML = rows.map(([lbl, val, pct, good]) =>
      `<div class="ws-row"><div class="ws-head"><span>${lbl}</span><b>${val}</b></div><div class="ws-track"><i class="${good ? 'bonus' : ''}" style="width:${pct}%"></i></div></div>`).join('');

    let note = '当前改装建议：综合表现均衡，适合大多数禁区遭遇战。';
    if (s.heat >= 50) note = '警告：辐射负载过高，连续射击会加速枪管过热。建议启用「液氮稳流核心」。';
    else if (s.stab < 65 && s.rpm > 400) note = '提示：高射速伴随较大后坐，远距离点射比长按连射更精准。';
    else if (s.dps > s.baseDps * 1.25) note = '极限输出配置已就位：秒伤提升显著，注意弹药消耗与枪管温度。';
    $('#w-note').textContent = note;
  }

  renderWeapon(true);
  weaponTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.wtab');
    if (btn) {
      curWeapon = parseInt(btn.dataset.idx, 10);
      renderWeapon(false);
    }
  });

  /* ---------------- 禁区图鉴 ---------------- */
  const SECTORS = {
    hearth: {
      name: '炉心城', en: 'HEARTHFIRE SANCTUARY', coords: 'N 39°54′ · E 116°23′',
      tags: ['安全聚落', '推荐等级 LV.1+', '辐射 0.2 mSv'],
      desc: '依托旧时代地热反应堆建造的地下要塞，现存的最后一座大型人类聚居点。圆形合金防爆门之外是吃人的沙海，门之内是滚烫的蒸馏水、烤合成蛋白，和活下去的希望。玩家将在这里整备装备、招募队友、改装载具。',
      loot: ['基础弹药配给', '纯水与医疗包', '任务委托板', '黑市军火商']
    },
    shipyard: {
      name: '沉船峡谷', en: 'SHIPGRAVE CANYON', coords: 'N 38°21′ · E 119°07′',
      tags: ['中度危险', '推荐等级 LV.12+', '辐射 3.6 mSv'],
      desc: '锈潮改变地磁后的磁场旋涡曾把数百艘远洋货轮与轻型护卫舰抛离海面，重重摔进干涸的赤岩盆地。如今钢铁船壳半埋在流沙里，船腹成了拾荒者与变异鬣狗共同的巢穴。退潮时露出的货舱里，仍有未拆封的旧时代芯片。',
      loot: ['舰船钛合金板', '导航数据芯片', '密封军用口粮', '船用电池组']
    },
    metro: {
      name: '旧都地下铁', en: 'OLD METRO TUNNELS', coords: 'N 40°12′ · E 115°44′',
      tags: ['重度禁区', '推荐等级 LV.28+', '辐射 12.8 mSv'],
      desc: '纵横四百公里的地下隧道网络，如今被发光的辐射苔藓与菌毯占领。塌陷的立交桥砸穿了穹顶，半截地铁车厢悬在断口上，像一具被风干的时间标本。黑暗深处传来规律的敲击声——老拾荒者说，千万别回应那个节奏。',
      loot: ['战前实验血清', '高纯度铀棒', '失落乘客终端', '特种防化服']
    },
    spire: {
      name: '天穹尖塔', en: 'SKYDOME SPIRE', coords: 'N 41°03′ · E 118°59′',
      tags: ['灭绝级禁区', '推荐等级 LV.45+', '辐射 48.0 mSv'],
      desc: '「天穹矩阵」在旧世界数据中心遗址上自我生长出的千米级黑色金属塔。塔顶悬浮着巨大的环形天线，不分昼夜地向轨道广播指令——锈潮正是顺着这道信号流动的。所有深入尖塔三公里内的侦察无人机，都有去无回。',
      loot: ['源核坐标密钥', '矩阵主脑碎片', '纳米抑制核心', '神级模组图纸']
    }
  };

  const sectorMapEl = $('#sector-map');
  let curSector = 'hearth';

  function renderSector(id) {
    const s = SECTORS[id];
    if (!s) return;
    curSector = id;
    $$('.map-node', sectorMapEl).forEach(n => n.classList.toggle('active', n.dataset.sector === id));
    $('#sector-art').innerHTML = window.ART.sectorArt(id);
    $('#sec-coords').textContent = s.coords;
    $('#sec-tags').innerHTML = s.tags.map(t => `<span class="sec-tag">${t}</span>`).join('');
    $('#sec-name').textContent = s.name;
    $('#sec-en').textContent = s.en;
    $('#sec-desc-text').textContent = s.desc;
    $('#sec-loot').innerHTML = s.loot.map(l => `<span class="loot-chip">${l}</span>`).join('');
  }
  renderSector('hearth');

  sectorMapEl.addEventListener('click', (e) => {
    const node = e.target.closest('.map-node');
    if (node) renderSector(node.dataset.sector);
  });
  sectorMapEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const node = e.target.closest('.map-node');
    if (node) { e.preventDefault(); renderSector(node.dataset.sector); }
  });

  /* ---------------- 配置需求 ---------------- */
  const SPECS = {
    min: [
      ['操作系统', 'Windows 10 64-bit (21H2 或更高版本)'],
      ['处理器 CPU', 'Intel Core i5-9600K / AMD Ryzen 5 3600'],
      ['内存 RAM', '16 GB RAM（双通道）'],
      ['显卡 GPU', 'NVIDIA GeForce GTX 1660 Super / AMD Radeon RX 6600（6GB 显存）'],
      ['图形接口', 'DirectX 12'],
      ['存储空间', '110 GB 可用空间 · 必需 SSD 固态硬盘']
    ],
    rec: [
      ['操作系统', 'Windows 11 64-bit'],
      ['处理器 CPU', 'Intel Core i7-12700K / AMD Ryzen 7 7800X3D'],
      ['内存 RAM', '32 GB RAM'],
      ['显卡 GPU', 'NVIDIA GeForce RTX 4070 Super / AMD Radeon RX 7800 XT（12GB 显存）'],
      ['图形接口', 'DirectX 12 Ultimate'],
      ['存储空间', '110 GB 可用空间 · NVMe PCIe 4.0 SSD']
    ],
    ultra: [
      ['操作系统', 'Windows 11 64-bit（开启硬件调度）'],
      ['处理器 CPU', 'Intel Core Ultra 9 285K / AMD Ryzen 7 9800X3D'],
      ['内存 RAM', '64 GB DDR5 RAM'],
      ['显卡 GPU', 'NVIDIA GeForce RTX 5090 / AMD Radeon RX 9090 XTX（24GB+ 显存）'],
      ['图形接口', 'DirectX 12 Ultimate · 完整路径追踪'],
      ['存储空间', '140 GB 可用空间 · NVMe PCIe 5.0 SSD']
    ]
  };
  function renderSpec(key) {
    $('#spec-tbody').innerHTML = SPECS[key].map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
    $$('#spec-tabs button').forEach(b => {
      const on = b.dataset.spec === key;
      b.classList.toggle('active', on); b.setAttribute('aria-selected', String(on));
    });
  }
  renderSpec('min');
  $('#spec-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-spec]');
    if (b) renderSpec(b.dataset.spec);
  });

  /* ---------------- 集结预约系统 ---------------- */
  const LS_RES = 'rustcore_reserve_v1';
  const BASE_COUNT = 2847391;
  const MILESTONES = [
    { n: 100000, short: '10 万', reward: '「锈色黎明」涂装' },
    { n: 500000, short: '50 万', reward: '限定纪念头像框' },
    { n: 1500000, short: '150 万', reward: '「旧日荣光」外观' },
    { n: 5000000, short: '500 万', reward: '「拾荒之王」战甲' }
  ];

  function getSavedRes() {
    try { return JSON.parse(localStorage.getItem(LS_RES) || 'null'); } catch (e) { return null; }
  }
  function setSavedRes(data) {
    try { if (data) localStorage.setItem(LS_RES, JSON.stringify(data)); else localStorage.removeItem(LS_RES); } catch (e) { }
  }

  function totalCount() { return BASE_COUNT + (getSavedRes() ? 1 : 0); }

  function updateMilestones(animate) {
    const count = totalCount();
    $('#reserve-count').textContent = fmtNum(count);
    const maxN = MILESTONES[MILESTONES.length - 1].n;
    const pct = clamp((count / maxN) * 100, 0, 100);
    const fill = $('#ms-fill');
    if (!animate) fill.style.transition = 'none';
    fill.style.width = `${pct}%`;
    if (!animate) requestAnimationFrame(() => { fill.style.transition = ''; });

    let nextNodeFound = false;
    $('#ms-nodes').innerHTML = MILESTONES.map(m => {
      let cls = '';
      if (count >= m.n) cls = 'done';
      else if (!nextNodeFound) { cls = 'next'; nextNodeFound = true; }
      return `<div class="ms-node ${cls}">
        <div class="ms-dot"></div>
        <b>${m.short}</b>
        <small>${m.reward}</small>
      </div>`;
    }).join('');

    const next = MILESTONES.find(m => count < m.n);
    $('#ms-hint').innerHTML = next
      ? `距离「${next.reward}」解锁还差 <b style="color:var(--amber)">${fmtNum(next.n - count)}</b> 名拾荒者加入。`
      : '所有全服集结里程碑均已达成！锈土之上，人类再次集结。';
  }

  function maskEmail(email) {
    const [u, d] = email.split('@');
    if (!d) return email;
    const head = u.slice(0, Math.min(2, u.length));
    return `${head}***@${d}`;
  }

  function showSuccessCard(data) {
    $('#reserve-form').hidden = true;
    $('#reserve-success').hidden = false;
    $('#res-code').textContent = data.code;
    $('#res-email').textContent = maskEmail(data.email);
    $('#res-platforms').textContent = data.platforms.join(' / ');
    $('#res-gift').textContent = data.gift;
  }

  function showForm() {
    $('#reserve-form').hidden = false;
    $('#reserve-success').hidden = true;
  }

  updateMilestones(false);
  setTimeout(() => updateMilestones(true), 100);
  const existing = getSavedRes();
  if (existing) showSuccessCard(existing);

  // 平台多选
  $('#platform-chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (b) b.classList.toggle('active');
  });

  // 协议弹窗
  const privacyModal = $('#modal-privacy');
  function openPrivacy(e) {
    if (e) e.preventDefault();
    privacyModal.hidden = false;
    document.body.classList.add('modal-open');
    $('#close-privacy').focus();
  }
  function closePrivacy() {
    privacyModal.hidden = true;
    document.body.classList.remove('modal-open');
  }
  $('#open-privacy').addEventListener('click', openPrivacy);
  $('#close-privacy').addEventListener('click', closePrivacy);
  privacyModal.addEventListener('click', (e) => { if (e.target === privacyModal) closePrivacy(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !privacyModal.hidden) closePrivacy(); });

  // 表单提交
  const emailInput = $('#email-input'), emailErr = $('#email-err');
  function showEmailErr(msg) {
    if (msg) { emailErr.textContent = msg; emailErr.hidden = false; emailInput.classList.add('err'); }
    else { emailErr.hidden = true; emailInput.classList.remove('err'); }
  }
  emailInput.addEventListener('input', () => showEmailErr(''));

  $('#reserve-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const platforms = $$('#platform-chips .chip.active').map(b => b.dataset.plat);
    if (!platforms.length) { toast('请至少选择一个作战平台'); return; }

    const email = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showEmailErr('请输入有效的邮箱地址（例如 scavenger@wasteland.net）');
      emailInput.focus();
      return;
    }
    if (!$('#agree-check').checked) { toast('请先阅读并勾选《集结协议与隐私说明》'); return; }
    showEmailErr('');

    const btn = $('#submit-reserve');
    btn.disabled = true; btn.textContent = '正在写入炉心城名册…';

    setTimeout(() => {
      const code = 'RW-' + String(Math.floor(1000000 + Math.random() * 9000000));
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const seg = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
      const data = { email, platforms, code, gift: `RUST-${seg()}-${seg()}`, time: Date.now() };
      setSavedRes(data);
      showSuccessCard(data);
      updateMilestones(true);
      btn.disabled = false; btn.textContent = '立即集结 · 生成专属补给码';
      toast('集结成功！已生成专属补给码');
    }, 480);
  });

  $('#btn-copy-gift').addEventListener('click', () => {
    const text = $('#res-gift').textContent;
    const done = () => toast(`补给码 ${text} 已复制到剪贴板`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  });

  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove(); done();
    } catch (err) { toast('复制失败，请手动选中补给码复制'); }
  }

  $('#btn-reset-reserve').addEventListener('click', () => {
    const prev = getSavedRes();
    setSavedRes(null);
    if (prev) emailInput.value = prev.email;
    showForm();
    updateMilestones(true);
    toast('已清除本地集结记录，可重新登记');
  });

})();
