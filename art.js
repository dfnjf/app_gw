/* =========================================================
 * 荒核 RUSTCORE — 纯代码矢量美术库（零外部图片）
 * 暴露 window.ART 供 app.js 调用
 * ========================================================= */
(function () {
  'use strict';

  const SVG_OPEN = (vb, extra = '') =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${extra} aria-hidden="true">`;

  /* ---------- 品牌标识 ---------- */
  function brandMark() {
    return SVG_OPEN('0 0 48 48', 'class="brand-svg"') + `
      <polygon points="0,8 8,0 48,0 48,40 40,48 0,48" fill="#16191f" stroke="#ff5a1f" stroke-width="2"/>
      <path d="M11 11h15l7 7v6H20v11h-9z" fill="#ff5a1f"/>
      <path d="M23 27h13l-4 8H21z" fill="#f5b81e"/>
    </svg>`;
  }

  /* ---------- 辐射符号 ---------- */
  function radSymbol(cx, cy, r, color = '#111') {
    let blades = '';
    for (let i = 0; i < 3; i++) {
      const a = (i * 120 - 90) * Math.PI / 180;
      const a1 = a - 1.05, a2 = a + 1.05, ri = r * 0.32;
      const p = (ang, rad) => `${(cx + Math.cos(ang) * rad).toFixed(2)},${(cy + Math.sin(ang) * rad).toFixed(2)}`;
      blades += `<path d="M${p(a1, ri)} L${p(a1, r)} A${r},${r} 0 0,1 ${p(a2, r)} L${p(a2, ri)} A${ri},${ri} 0 0,0 ${p(a1, ri)} Z" fill="${color}"/>`;
    }
    return `<circle cx="${cx}" cy="${cy}" r="${r * 0.19}" fill="${color}"/>${blades}`;
  }

  /* ---------- HERO 废土全景 ---------- */
  function renderHeroArt(el) {
    el.innerHTML = SVG_OPEN('0 0 1920 1080', 'preserveAspectRatio="xMidYMid slice"') + `
      <defs>
        <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#101318"/><stop offset=".34" stop-color="#2c2320"/>
          <stop offset=".66" stop-color="#8f4826"/><stop offset=".88" stop-color="#d97c3b"/><stop offset="1" stop-color="#e89a54"/>
        </linearGradient>
        <radialGradient id="h-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff3cf"/><stop offset=".45" stop-color="#ffd188"/>
          <stop offset=".75" stop-color="#f08a43" stop-opacity=".55"/><stop offset="1" stop-color="#f08a43" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="h-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3b32"/><stop offset=".35" stop-color="#2b2422"/><stop offset="1" stop-color="#161315"/>
        </linearGradient>
        <linearGradient id="h-hull2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3b302b"/><stop offset="1" stop-color="#191515"/>
        </linearGradient>
        <linearGradient id="h-duneFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7c4c2c"/><stop offset="1" stop-color="#3a251b"/>
        </linearGradient>
        <linearGradient id="h-duneMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3d281e"/><stop offset="1" stop-color="#1a1311"/>
        </linearGradient>
        <linearGradient id="h-beam" x1="1" y1=".5" x2="0" y2=".5">
          <stop offset="0" stop-color="#ffe08a" stop-opacity=".5"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="h-shadeL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#0b0d10" stop-opacity=".8"/><stop offset=".36" stop-color="#0b0d10" stop-opacity=".52"/>
          <stop offset=".66" stop-color="#0b0d10" stop-opacity=".08"/><stop offset="1" stop-color="#0b0d10" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="h-shadeB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0b0d10" stop-opacity="0"/><stop offset="1" stop-color="#0b0d10" stop-opacity=".95"/>
        </linearGradient>
        <pattern id="h-hz" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="20" fill="#d99a1e"/><rect x="10" width="10" height="20" fill="#181515"/>
        </pattern>
        <pattern id="h-win" width="18" height="24" patternUnits="userSpaceOnUse">
          <rect x="3" y="4" width="9" height="13" fill="#120e0d"/>
        </pattern>
      </defs>

      <!-- 天空 -->
      <rect width="1920" height="1080" fill="url(#h-sky)"/>

      <g data-depth="4">
        <!-- 轨道星环残骸 -->
        <g transform="rotate(-13 1100 300)">
          <path d="M160,330 A980,240 0 0,1 980,72" fill="none" stroke="#4a3528" stroke-width="38"/>
          <path d="M1090,66 A980,240 0 0,1 1860,210" fill="none" stroke="#4a3528" stroke-width="38"/>
          <path d="M196,344 A980,240 0 0,1 960,98" fill="none" stroke="#c97f4a" stroke-width="4" opacity=".65"/>
          <path d="M1110,90 A980,240 0 0,1 1830,225" fill="none" stroke="#c97f4a" stroke-width="4" opacity=".65"/>
          <g stroke="#241c18" stroke-width="8">
            <line x1="420" y1="236" x2="412" y2="214"/><line x1="640" y1="158" x2="636" y2="134"/>
            <line x1="1340" y1="96" x2="1344" y2="70"/><line x1="1580" y1="128" x2="1588" y2="104"/>
          </g>
        </g>
        <!-- 尘暴云层 -->
        <g fill="#1c1513" opacity=".28">
          <path d="M0,210 Q480,180 960,214 T1920,196 L1920,252 Q1440,270 960,248 T0,268 Z"/>
          <path d="M0,420 Q620,392 1180,416 T1920,404 L1920,452 Q1300,468 0,456 Z" opacity=".7"/>
        </g>
        <!-- 苍白落日 -->
        <circle cx="1390" cy="575" r="360" fill="url(#h-sun)" opacity=".55"/>
        <circle cx="1390" cy="575" r="205" fill="url(#h-sun)"/>
      </g>

      <!-- 远山 -->
      <g data-depth="8">
        <path d="M0,700 L110,626 L230,656 L380,586 L520,640 L690,610 L860,668 L1030,632 L1230,676 L1440,646 L1640,672 L1800,618 L1920,646 L1920,820 L0,820 Z" fill="#4c3223" opacity=".65"/>
      </g>

      <!-- 远景楼群与塔吊（左） -->
      <g data-depth="14">
        <g transform="translate(95,400) rotate(-6)">
          <rect x="0" y="0" width="86" height="300" fill="#2d211b"/>
          <rect x="8" y="10" width="70" height="280" fill="url(#h-win)" opacity=".7"/>
        </g>
        <g transform="translate(205,442) rotate(7)">
          <rect x="0" y="0" width="70" height="270" fill="#281d18"/>
          <rect x="7" y="8" width="56" height="250" fill="url(#h-win)" opacity=".65"/>
        </g>
        <g transform="translate(310,478) rotate(-3)">
          <rect x="0" y="0" width="96" height="240" fill="#30221b"/>
          <rect x="8" y="10" width="80" height="220" fill="url(#h-win)" opacity=".6"/>
        </g>
        <!-- 塔吊 -->
        <g stroke="#261b15" stroke-width="7" fill="none">
          <line x1="430" y1="700" x2="430" y2="445"/><line x1="352" y1="472" x2="565" y2="452"/>
          <line x1="430" y1="445" x2="525" y2="456"/><line x1="430" y1="445" x2="376" y2="468"/>
        </g>
        <line x1="535" y1="455" x2="535" y2="548" stroke="#261b15" stroke-width="3"/>
      </g>

      <!-- 坠毁巨型星舰残骸（右中视觉核心） -->
      <g data-depth="22">
        <g transform="translate(1180,430) rotate(-11)">
          <!-- 斜刺苍穹的断裂主翼 -->
          <polygon points="250,40 560,-250 650,-230 430,110" fill="url(#h-hull2)" stroke="#d98243" stroke-opacity=".3" stroke-width="2"/>
          <polygon points="560,-250 602,-284 622,-262 650,-230" fill="#1a1514"/>
          <!-- 外露肋骨断面 -->
          <g fill="#1d1716" stroke="#4d3a2e" stroke-width="1.5">
            <rect x="-290" y="20" width="14" height="95" transform="rotate(-14 -290 20)"/>
            <rect x="-262" y="30" width="14" height="120" transform="rotate(-14 -262 30)"/>
            <rect x="-234" y="38" width="14" height="86" transform="rotate(-14 -234 38)"/>
          </g>
          <!-- 主舰体 -->
          <path d="M-340,120 L-282,26 L120,-18 L560,-38 L660,-4 L636,46 L596,52 L618,86 L572,142 L80,196 L-210,196 Z" fill="url(#h-hull)" stroke="#e38b49" stroke-opacity=".38" stroke-width="2.5"/>
          <!-- 上部装甲叠层 -->
          <polygon points="-250,28 120,-10 520,-28 470,26 40,58" fill="#3b3029" opacity=".8"/>
          <!-- 舰身警示涂装带 -->
          <rect x="-96" y="92" width="390" height="20" fill="url(#h-hz)" opacity=".62" transform="skewX(-18)"/>
          <!-- 编号涂装 -->
          <text x="-48" y="78" font-family="Consolas, monospace" font-weight="900" font-size="74" fill="#e8d5b5" opacity=".2" letter-spacing="4">07</text>
          <text x="150" y="66" font-family="Consolas, monospace" font-size="18" fill="#e8d5b5" opacity=".22" letter-spacing="6">ARK-HEAVY · KESTREL</text>
          <!-- 装甲焊缝线 -->
          <g stroke="#121010" stroke-width="2" opacity=".7">
            <line x1="40" y1="58" x2="22" y2="176"/><line x1="210" y1="42" x2="198" y2="168"/><line x1="380" y1="28" x2="372" y2="156"/>
          </g>
          <!-- 尾部三联引擎喷口 -->
          <g transform="translate(612,22)">
            <g transform="translate(0,-16)"><ellipse cx="0" cy="0" rx="22" ry="34" fill="#0c0b0c" stroke="#4f3d31" stroke-width="6"/><ellipse cx="0" cy="0" rx="12" ry="20" fill="#a33b1c" opacity=".45"/></g>
            <g transform="translate(-8,34)"><ellipse cx="0" cy="0" rx="24" ry="36" fill="#0c0b0c" stroke="#4f3d31" stroke-width="6"/><ellipse cx="0" cy="0" rx="13" ry="21" fill="#ff6a2b" opacity=".35"/></g>
            <g transform="translate(-6,84)"><ellipse cx="0" cy="0" rx="20" ry="28" fill="#0c0b0c" stroke="#4f3d31" stroke-width="6"/></g>
          </g>
          <!-- 折断的顶部天线 -->
          <path d="M60,-16 L46,-116 L92,-156" stroke="#201a17" stroke-width="7" fill="none"/>
          <path d="M104,130 C116,186 86,218 108,262" stroke="#151211" stroke-width="4" fill="none"/>
        </g>
      </g>

      <!-- 远沙丘 -->
      <g data-depth="30">
        <path d="M0,742 C260,674 480,742 720,712 C980,680 1220,742 1480,708 C1680,684 1820,710 1920,694 L1920,920 L0,920 Z" fill="url(#h-duneFar)"/>
        <path d="M0,742 C260,674 480,742 720,712 C980,680 1220,742 1480,708 C1680,684 1820,710 1920,694" fill="none" stroke="#ffbe78" stroke-width="3" opacity=".38"/>
      </g>

      <!-- 倾斜高压电塔与断线（左前中景） -->
      <g data-depth="42">
        <g transform="translate(420,792) rotate(15)">
          <g stroke="#171210" stroke-width="6" fill="none">
            <polygon points="-14,0 -44,-250 44,-250 14,0"/>
            <line x1="-70" y1="-228" x2="70" y2="-228"/><line x1="-92" y1="-196" x2="92" y2="-196"/><line x1="-52" y1="-262" x2="52" y2="-262"/>
          </g>
          <g stroke="#171210" stroke-width="2.5">
            <line x1="-34" y1="-200" x2="32" y2="-100"/><line x1="34" y1="-200" x2="-32" y2="-100"/>
            <line x1="-28" y1="-130" x2="26" y2="-40"/><line x1="28" y1="-130" x2="-26" y2="-40"/>
          </g>
        </g>
        <g transform="translate(74,822) rotate(-9)">
          <g stroke="#171210" stroke-width="4" fill="none">
            <polygon points="-9,0 -26,-172 26,-172 9,0"/>
            <line x1="-42" y1="-156" x2="42" y2="-156"/><line x1="-52" y1="-130" x2="52" y2="-130"/>
          </g>
        </g>
        <path d="M30,672 Q96,718 152,670" stroke="#171210" stroke-width="2.5" fill="none"/>
        <path d="M62,644 Q124,688 186,642" stroke="#171210" stroke-width="2" fill="none"/>
        <path d="M536,668 Q672,806 860,772" stroke="#171210" stroke-width="3" fill="none"/>
      </g>

      <!-- 中沙丘 -->
      <path d="M0,842 C300,782 560,864 880,818 C1200,772 1540,850 1920,796 L1920,1080 L0,1080 Z" fill="url(#h-duneMid)"/>

      <!-- 前景地面 -->
      <g data-depth="62">
        <path d="M0,948 C380,912 760,968 1160,936 C1480,912 1740,948 1920,928 L1920,1080 L0,1080 Z" fill="#100d0c"/>
        <!-- 拾荒者装甲车与车灯光锥 -->
        <g transform="translate(1290,862)">
          <polygon points="6,28 -340,-38 -340,132 6,44" fill="url(#h-beam)"/>
          <ellipse cx="76" cy="92" rx="128" ry="14" fill="#050404" opacity=".7"/>
          <!-- 车斗与车身装甲 -->
          <polygon points="0,26 36,2 96,2 122,-22 182,-22 206,12 214,60 0,60" fill="#2a2725" stroke="#57504a" stroke-width="1.5"/>
          <polygon points="126,-18 178,-18 198,10 120,10" fill="#15181c" stroke="#4d5a63" stroke-width="1.5"/>
          <rect x="4" y="34" width="92" height="10" fill="url(#h-hz)" opacity=".85"/>
          <!-- 车顶架与探照灯 -->
          <path d="M118,-24 L118,-36 L190,-36 L194,-22" stroke="#1a1817" stroke-width="5" fill="none"/>
          <rect x="112" y="-46" width="24" height="12" rx="2" fill="#222" stroke="#f5b81e" stroke-width="1.5"/>
          <!-- 备胎与油桶 -->
          <circle cx="30" cy="16" r="22" fill="#141211" stroke="#2f2b28" stroke-width="5"/>
          <rect x="186" y="-8" width="16" height="22" fill="#8a321c"/>
          <!-- 大轮胎 -->
          <g>
            <circle cx="38" cy="68" r="28" fill="#0b0a0a" stroke="#252220" stroke-width="5"/><circle cx="38" cy="68" r="12" fill="#3b3835"/>
            <circle cx="164" cy="68" r="28" fill="#0b0a0a" stroke="#252220" stroke-width="5"/><circle cx="164" cy="68" r="12" fill="#3b3835"/>
          </g>
          <!-- 车灯 -->
          <rect x="1" y="28" width="8" height="14" fill="#ffe494"/>
        </g>
        <!-- 辐射警示路牌 -->
        <g transform="translate(196,858) rotate(-8)">
          <rect x="24" y="64" width="9" height="76" fill="#1d1a17"/>
          <polygon points="28,0 66,64 -10,64" fill="#d9a11c" stroke="#15120e" stroke-width="5"/>
          ${radSymbol(28, 42, 19, '#17130f')}
        </g>
        <!-- 前景残骸石块 -->
        <polygon points="460,986 512,952 582,960 610,1002 452,1004" fill="#181412"/>
        <polygon points="1640,980 1692,944 1760,968 1784,1010 1630,1006" fill="#161210"/>
      </g>

      <rect width="1920" height="1080" fill="url(#h-shadeL)"/>
      <rect y="780" width="1920" height="300" fill="url(#h-shadeB)"/>
    </svg>`;
  }

  /* ---------- 干员外骨骼立绘 ---------- */
  function operatorArt(id) {
    const cfg = {
      raven: { acc: '#ff6a2b', glow: '#ffb066', eye: '#ff9c3a', frame: '#2c313a', plate: '#3b424d', dark: '#181c22', mark: '#f5b81e' },
      medic: { acc: '#39d6b5', glow: '#8ff5df', eye: '#4dffe0', frame: '#27363a', plate: '#35484d', dark: '#152024', mark: '#4de2b3' },
      anvil: { acc: '#f5b81e', glow: '#ffe08a', eye: '#9be8ff', frame: '#333129', plate: '#454237', dark: '#1c1b16', mark: '#ff5a1f' }
    }[id] || {};

    let head = '';
    if (id === 'raven') {
      head = `
        <!-- 头盔壳 -->
        <path d="M180,166 C180,96 226,64 260,64 C294,64 340,96 340,166 L332,214 L188,214 Z" fill="url(#op-shell)" stroke="${cfg.plate}" stroke-width="3"/>
        <path d="M196,112 C214,84 242,76 260,76" stroke="#6d7785" stroke-width="3" opacity=".5" fill="none"/>
        <!-- 耳部通讯模块 -->
        <rect x="168" y="146" width="26" height="62" rx="6" fill="${cfg.dark}" stroke="${cfg.plate}" stroke-width="2"/>
        <rect x="326" y="146" width="26" height="62" rx="6" fill="${cfg.dark}" stroke="${cfg.plate}" stroke-width="2"/>
        <!-- 夜视仪翻斗支架与三目 -->
        <rect x="244" y="56" width="32" height="22" rx="3" fill="#1c2026" stroke="#525c69"/>
        <rect x="212" y="128" width="96" height="34" rx="8" fill="#171a1f" stroke="${cfg.plate}" stroke-width="3"/>
        <circle cx="232" cy="145" r="11" fill="${cfg.eye}" opacity=".9"/><circle cx="232" cy="145" r="18" fill="${cfg.eye}" opacity=".18"/>
        <circle cx="288" cy="145" r="11" fill="${cfg.eye}" opacity=".9"/><circle cx="288" cy="145" r="18" fill="${cfg.eye}" opacity=".18"/>
        <!-- 主目镜大镜 -->
        <circle cx="260" cy="148" r="25" fill="#111318" stroke="#4e5764" stroke-width="5"/>
        <circle cx="260" cy="148" r="18" fill="${cfg.eye}"/>
        <circle cx="254" cy="142" r="6" fill="#fff2d6" opacity=".85"/>
        <!-- 防毒面具吻部 -->
        <path d="M216,182 L304,182 L318,242 L290,274 L230,274 L202,242 Z" fill="${cfg.dark}" stroke="#4a535f" stroke-width="3"/>
        <circle cx="260" cy="236" r="27" fill="#1f242b" stroke="#5b6673" stroke-width="4"/>
        <circle cx="260" cy="236" r="18" fill="#111418"/>
        <g stroke="#46505c" stroke-width="2.5"><line x1="248" y1="224" x2="272" y2="224"/><line x1="245" y1="233" x2="275" y2="233"/><line x1="245" y1="242" x2="275" y2="242"/><line x1="248" y1="251" x2="272" y2="251"/></g>`;
    } else if (id === 'medic') {
      head = `
        <path d="M182,168 C182,98 226,68 260,68 C294,68 338,98 338,168 L330,222 L190,222 Z" fill="url(#op-shell)" stroke="#4b6a6e" stroke-width="3"/>
        <!-- 绿色十字医疗徽标 -->
        <g fill="#4de2b3"><rect x="252" y="86" width="16" height="40" rx="2"/><rect x="240" y="98" width="40" height="16" rx="2"/></g>
        <rect x="170" y="150" width="24" height="58" rx="10" fill="${cfg.dark}" stroke="#4b6a6e" stroke-width="2"/>
        <rect x="326" y="150" width="24" height="58" rx="10" fill="${cfg.dark}" stroke="#4b6a6e" stroke-width="2"/>
        <!-- 全封闭大弧面护目镜 -->
        <path d="M196,142 Q260,120 324,142 L318,184 Q260,198 202,184 Z" fill="#0c1c1e" stroke="#4b6a6e" stroke-width="4"/>
        <path d="M206,152 Q260,136 314,152 L310,176 Q260,186 210,176 Z" fill="${cfg.eye}" opacity=".28"/>
        <line x1="260" y1="134" x2="260" y2="190" stroke="${cfg.eye}" stroke-width="2" opacity=".8"/>
        <line x1="206" y1="162" x2="314" y2="162" stroke="${cfg.eye}" stroke-width="2" opacity=".8"/>
        <circle cx="260" cy="162" r="14" fill="none" stroke="${cfg.eye}" stroke-width="2"/>
        <!-- 呼吸面罩 -->
        <path d="M222,190 L298,190 L308,246 L284,270 L236,270 L212,246 Z" fill="${cfg.dark}" stroke="#4b6a6e" stroke-width="3"/>
        <circle cx="222" cy="236" r="15" fill="#1c2d2f" stroke="${cfg.acc}" stroke-width="2"/>
        <circle cx="298" cy="236" r="15" fill="#1c2d2f" stroke="${cfg.acc}" stroke-width="2"/>
        <rect x="246" y="218" width="28" height="26" rx="4" fill="#141e20"/><line x1="252" y1="224" x2="252" y2="238" stroke="${cfg.acc}" stroke-width="2"/><line x1="260" y1="224" x2="260" y2="238" stroke="${cfg.acc}" stroke-width="2"/><line x1="268" y1="224" x2="268" y2="238" stroke="${cfg.acc}" stroke-width="2"/>`;
    } else {
      head = `
        <!-- 重型焊接头盔 -->
        <path d="M172,164 L186,96 L224,68 L296,68 L334,96 L348,164 L338,236 L296,280 L224,280 L182,236 Z" fill="url(#op-shell)" stroke="#6b6248" stroke-width="4"/>
        <polygon points="172,164 186,96 210,116 204,176" fill="#1f1e19"/>
        <polygon points="348,164 334,96 310,116 316,176" fill="#1f1e19"/>
        <!-- 顶部警示条 -->
        <rect x="216" y="80" width="88" height="14" fill="url(#op-hz)"/>
        <!-- T 形焊接观察缝 -->
        <path d="M198,142 L322,142 L322,174 L276,174 L276,220 L244,220 L244,174 L198,174 Z" fill="#0b0e12" stroke="#6b6248" stroke-width="4"/>
        <path d="M206,149 L314,149 L314,166 L206,166 Z" fill="${cfg.eye}" opacity=".85"/>
        <path d="M251,178 L269,178 L269,212 L251,212 Z" fill="${cfg.eye}" opacity=".7"/>
        <path d="M204,154 L260,154" stroke="#ffffff" stroke-width="2" opacity=".7"/>
        <!-- 下颚护甲板 -->
        <polygon points="224,232 296,232 286,266 234,266" fill="#2b2820" stroke="#5b533f" stroke-width="2"/>`;
    }

    // 肩部造型差异化
    const shoulders = id === 'anvil' ? `
      <polygon points="60,300 116,252 196,262 200,392 48,404 40,348" fill="url(#op-plate)" stroke="#6b6248" stroke-width="3"/>
      <polygon points="460,300 404,252 324,262 320,392 472,404 480,348" fill="url(#op-plate)" stroke="#6b6248" stroke-width="3"/>
      <rect x="66" y="280" width="70" height="16" fill="url(#op-hz)" transform="rotate(-8 66 280)"/>
      <rect x="382" y="272" width="70" height="16" fill="url(#op-hz)" transform="rotate(8 382 272)"/>
    ` : `
      <polygon points="84,300 128,258 198,268 202,376 72,386 66,336" fill="url(#op-plate)" stroke="${cfg.plate}" stroke-width="3"/>
      <polygon points="436,300 392,258 322,268 318,376 448,386 454,336" fill="url(#op-plate)" stroke="${cfg.plate}" stroke-width="3"/>
      <polygon points="96,308 132,278 188,286 190,316 92,324" fill="${cfg.acc}" opacity=".8"/>
      <polygon points="424,308 388,278 332,286 330,316 428,324" fill="${cfg.acc}" opacity=".8"/>
    `;

    return SVG_OPEN('0 0 520 680', 'class="op-svg"') + `
      <defs>
        <linearGradient id="op-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${cfg.plate}"/><stop offset=".55" stop-color="${cfg.frame}"/><stop offset="1" stop-color="${cfg.dark}"/>
        </linearGradient>
        <linearGradient id="op-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${cfg.plate}"/><stop offset="1" stop-color="${cfg.dark}"/>
        </linearGradient>
        <radialGradient id="op-core" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="${cfg.glow}"/><stop offset="1" stop-color="${cfg.acc}" stop-opacity="0"/>
        </radialGradient>
        <pattern id="op-hz" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="14" fill="${cfg.mark}"/><rect x="7" width="7" height="14" fill="#16171a"/>
        </pattern>
      </defs>

      <!-- 背部散热与动力背包 -->
      <g fill="${cfg.dark}" stroke="${cfg.plate}" stroke-width="3">
        <rect x="136" y="224" width="36" height="176" rx="8"/>
        <rect x="348" y="224" width="36" height="176" rx="8"/>
        <rect x="146" y="202" width="16" height="34"/><rect x="358" y="202" width="16" height="34"/>
      </g>
      <g stroke="${cfg.acc}" stroke-width="2" opacity=".45">
        <line x1="144" y1="244" x2="164" y2="244"/><line x1="144" y1="258" x2="164" y2="258"/><line x1="144" y1="272" x2="164" y2="272"/>
        <line x1="356" y1="244" x2="376" y2="244"/><line x1="356" y1="258" x2="376" y2="258"/><line x1="356" y1="272" x2="376" y2="272"/>
      </g>

      ${shoulders}

      <!-- 手臂外骨骼（垂于两侧） -->
      <polygon points="70,386 192,380 186,640 82,640 62,490" fill="url(#op-shell)" stroke="${cfg.plate}" stroke-width="3"/>
      <polygon points="450,386 328,380 334,640 438,640 458,490" fill="url(#op-shell)" stroke="${cfg.plate}" stroke-width="3"/>
      <rect x="82" y="436" width="100" height="26" fill="${cfg.dark}" stroke="${cfg.plate}" stroke-width="2"/>
      <rect x="338" y="436" width="100" height="26" fill="${cfg.dark}" stroke="${cfg.plate}" stroke-width="2"/>
      <rect x="92" y="441" width="80" height="6" fill="${cfg.acc}" opacity=".65"/>
      <rect x="348" y="441" width="80" height="6" fill="${cfg.acc}" opacity=".65"/>

      <!-- 颈部护甲 -->
      <path d="M198,246 L322,246 L334,300 L186,300 Z" fill="${cfg.dark}" stroke="#46505c" stroke-width="3"/>
      <path d="M204,262 L316,262 M200,278 L320,278" stroke="#3d4652" stroke-width="4"/>

      <!-- 胸甲主体 -->
      <polygon points="194,292 326,292 366,340 354,568 166,568 154,340" fill="url(#op-plate)" stroke="#525c68" stroke-width="3"/>
      <polygon points="206,310 314,310 338,346 322,420 198,420 182,346" fill="${cfg.frame}" stroke="${cfg.plate}" stroke-width="2"/>

      <!-- 胸前核心反应炉 -->
      <polygon points="260,334 294,356 284,396 236,396 226,356" fill="#14181d" stroke="${cfg.acc}" stroke-width="3"/>
      <circle cx="260" cy="366" r="44" fill="url(#op-core)" opacity=".55"/>
      <circle cx="260" cy="366" r="17" fill="${cfg.acc}"/>
      <circle cx="260" cy="366" r="8" fill="#ffffff"/>

      <!-- 战术织带与弹匣包 -->
      <rect x="168" y="430" width="184" height="16" fill="#1c2026" stroke="#3c4450"/>
      <rect x="244" y="426" width="32" height="24" rx="3" fill="#2f3640" stroke="${cfg.acc}" stroke-width="1.5"/>
      <g fill="${cfg.dark}" stroke="#4a5360" stroke-width="2">
        <rect x="180" y="452" width="42" height="72" rx="4"/><rect x="239" y="452" width="42" height="72" rx="4"/><rect x="298" y="452" width="42" height="72" rx="4"/>
      </g>
      <rect x="186" y="462" width="30" height="5" fill="${cfg.acc}" opacity=".5"/>
      <rect x="245" y="462" width="30" height="5" fill="${cfg.acc}" opacity=".5"/>
      <rect x="304" y="462" width="30" height="5" fill="${cfg.acc}" opacity=".5"/>

      <!-- 下腹甲 -->
      <polygon points="176,532 344,532 338,572 182,572" fill="${cfg.dark}" stroke="#3c4450" stroke-width="2"/>

      <!-- 呼吸软管（波纹管） -->
      <path d="M222,256 C180,286 176,330 192,392" fill="none" stroke="#12151a" stroke-width="18" stroke-linecap="round"/>
      <path d="M222,256 C180,286 176,330 192,392" fill="none" stroke="#333b46" stroke-width="18" stroke-dasharray="3 5"/>
      <path d="M298,256 C340,286 344,330 328,392" fill="none" stroke="#12151a" stroke-width="18" stroke-linecap="round"/>
      <path d="M298,256 C340,286 344,330 328,392" fill="none" stroke="#333b46" stroke-width="18" stroke-dasharray="3 5"/>

      ${head}

      <!-- 边缘轮廓高光 -->
      <path d="M180,166 C180,96 226,64 260,64" fill="none" stroke="${cfg.glow}" stroke-width="2.5" opacity=".7"/>
      <path d="M194,292 L326,292 L366,340" fill="none" stroke="${cfg.glow}" stroke-width="2" opacity=".5"/>
    </svg>`;
  }

  /* ---------- 武器侧视图 ---------- */
  function weaponArt(id) {
    const railTeeth = (x0, x1, y) => {
      let s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="7" fill="#1d2127"/>`;
      for (let x = x0 + 4; x < x1 - 4; x += 13) s += `<rect x="${x}" y="${y - 6}" width="8" height="7" fill="#343b45"/>`;
      return s;
    };
    const screw = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#15181c" stroke="#59626e" stroke-width="1.2"/>`;

    let inner = '';
    if (id === 'rifle') {
      inner = `
        ${railTeeth(265, 650, 146)}
        <!-- 枪托 -->
        <path d="M96,150 L272,150 L272,232 L204,236 L196,204 L108,246 L78,246 L78,156 Z" fill="#252a32" stroke="#535d69" stroke-width="2.5"/>
        <rect x="76" y="154" width="12" height="92" rx="3" fill="#16191e"/>
        <!-- 机匣 -->
        <path d="M264,146 L508,146 L522,172 L512,230 L268,230 Z" fill="url(#w-body)" stroke="#5a6472" stroke-width="2.5"/>
        <!-- 握把 -->
        <polygon points="286,228 326,228 314,300 272,296" fill="#1f242b" stroke="#4d5662" stroke-width="2"/>
        <!-- 扳机护圈 -->
        <path d="M328,228 L376,228 L372,258 L332,258 Z" fill="none" stroke="#48505c" stroke-width="4"/>
        <!-- 弹匣 -->
        <path d="M386,230 L434,230 L446,316 L396,322 Z" fill="#232830" stroke="#535d69" stroke-width="2.5"/>
        <line x1="394" y1="250" x2="438" y2="248" stroke="#111419" stroke-width="3"/>
        <line x1="397" y1="272" x2="441" y2="270" stroke="#111419" stroke-width="3"/>
        <!-- 护木 -->
        <path d="M518,148 L692,148 L692,214 L518,214 Z" fill="url(#w-body)" stroke="#5a6472" stroke-width="2.5"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${530 + i * 26}" y="164" width="17" height="30" rx="3" fill="#12151a"/>`).join('')}
        <!-- 发光能量条 -->
        <rect x="286" y="172" width="164" height="14" rx="3" fill="#15181c"/>
        <rect x="292" y="176" width="46" height="6" fill="#ff6a2b"/><rect x="344" y="176" width="46" height="6" fill="#ff6a2b"/><rect x="396" y="176" width="46" height="6" fill="#ffb066"/>
        <!-- 枪管与制退器 -->
        <rect x="692" y="168" width="112" height="20" fill="#2b313a" stroke="#525b67" stroke-width="2"/>
        <rect x="798" y="161" width="48" height="34" rx="3" fill="#1d2228" stroke="#5a6472" stroke-width="2"/>
        <rect x="808" y="167" width="8" height="22" fill="#0d0f13"/><rect x="824" y="167" width="8" height="22" fill="#0d0f13"/>
        <!-- 全息瞄准镜 -->
        <path d="M322,146 L322,128 L418,128 L418,146 Z" fill="#232830" stroke="#555f6c" stroke-width="2"/>
        <path d="M310,126 L314,88 L422,88 L428,126 Z" fill="url(#w-body)" stroke="#5d6775" stroke-width="2.5"/>
        <rect x="414" y="94" width="8" height="26" fill="#53e0d4" opacity=".8"/>
        <circle cx="366" cy="107" r="6" fill="#ff3b3b"/>`;
    } else if (id === 'rail') {
      inner = `
        ${railTeeth(230, 510, 152)}
        <!-- 科幻骨架枪托 -->
        <path d="M50,166 L240,154 L240,232 L196,232 L182,206 L118,206 L96,252 L48,252 Z" fill="#22272e" stroke="#535d69" stroke-width="2.5"/>
        <polygon points="108,170 200,166 200,192 108,194" fill="#101318"/>
        <!-- 机匣 -->
        <path d="M236,152 L526,152 L548,182 L532,228 L240,228 Z" fill="url(#w-body)" stroke="#5d6775" stroke-width="2.5"/>
        <polygon points="280,300 268,300 284,226 322,226 334,298" fill="#1f242b" stroke="#4d5662" stroke-width="2"/>
        <path d="M394,228 L440,228 L448,294 L402,294 Z" fill="#252b34" stroke="#535d69" stroke-width="2"/>
        <!-- 超长双磁轨 -->
        <path d="M546,150 L866,150 L880,162 L546,170 Z" fill="#2c333d" stroke="#66717f" stroke-width="2"/>
        <path d="M546,202 L880,192 L866,208 L546,214 Z" fill="#232932" stroke="#525c68" stroke-width="2"/>
        <rect x="552" y="172" width="314" height="24" fill="#0d1a1e"/>
        <rect x="552" y="180" width="314" height="7" fill="#53e0d4"/>
        <!-- 多孔重型制退器 -->
        <path d="M862,140 L906,140 L914,158 L910,216 L862,216 Z" fill="#1d2229" stroke="#5a6472" stroke-width="2.5"/>
        <rect x="874" y="150" width="8" height="56" fill="#53e0d4" opacity=".45"/><rect x="890" y="150" width="8" height="56" fill="#53e0d4" opacity=".45"/>
        <!-- 高倍狙击镜 -->
        <path d="M290,152 L290,126 L456,126 L456,152 Z" fill="#22272f" stroke="#5a6472" stroke-width="2"/>
        <path d="M266,126 L280,88 L446,88 L466,126 Z" fill="url(#w-body)" stroke="#5d6775" stroke-width="2.5"/>
        <ellipse cx="278" cy="107" rx="8" ry="19" fill="#53e0d4" opacity=".65"/>
        ${screw(350, 190)}${screw(472, 190)}`;
    } else if (id === 'shotgun') {
      inner = `
        ${railTeeth(270, 510, 152)}
        <!-- 木质/复合材料厚托 -->
        <path d="M74,166 L274,154 L274,232 L186,238 L112,272 L72,272 Z" fill="#4a2f22" stroke="#7c523b" stroke-width="2.5"/>
        <rect x="64" y="166" width="12" height="104" rx="3" fill="#1b1e23"/>
        <!-- 厚重机匣 -->
        <rect x="268" y="152" width="260" height="82" rx="6" fill="url(#w-body)" stroke="#5a6472" stroke-width="2.5"/>
        <polygon points="292,232 332,232 322,304 278,300" fill="#242931" stroke="#4d5662" stroke-width="2"/>
        <path d="M336,232 L384,232 L380,260 L340,260 Z" fill="none" stroke="#48505c" stroke-width="4"/>
        <!-- 粗枪管与管状弹仓 -->
        <rect x="524" y="158" width="342" height="24" fill="#2c323b" stroke="#5d6775" stroke-width="2"/>
        <rect x="524" y="194" width="308" height="24" fill="#232830" stroke="#4d5662" stroke-width="2"/>
        <!-- 泵动护木 -->
        <rect x="546" y="186" width="152" height="52" rx="6" fill="#3b2a20" stroke="#7c523b" stroke-width="2.5"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${558 + i * 24}" y1="190" x2="${558 + i * 24}" y2="234" stroke="#1e140f" stroke-width="5"/>`).join('')}
        <!-- 外挂一排霰弹 -->
        ${[0, 1, 2, 3].map(i => `<g transform="translate(${304 + i * 34},136)"><rect x="0" y="-26" width="18" height="22" fill="#b83224"/><rect x="0" y="-8" width="18" height="8" fill="#d9a441"/><rect x="0" y="-26" width="18" height="5" fill="#5c626b"/></g>`).join('')}
        <!-- 下挂链锯齿刃 -->
        <path d="M560,218 L864,218 L858,236 L844,230 L832,250 L818,232 L804,254 L790,234 L776,256 L762,234 L748,254 L734,232 L720,250 L706,232 L692,248 L678,230 Z" fill="#5c6470" stroke="#9aa4b2" stroke-width="1.5"/>
        <!-- 制退器与瞄具 -->
        <rect x="860" y="152" width="44" height="34" rx="4" fill="#1d2228" stroke="#5a6472" stroke-width="2"/>
        <rect x="330" y="132" width="70" height="22" rx="4" fill="#1d2228" stroke="#5a6472" stroke-width="2"/>
        <circle cx="396" cy="143" r="7" fill="#ff5a1f" opacity=".85"/>`;
    } else {
      inner = `
        ${railTeeth(250, 470, 152)}
        <!-- 后电磁电容组 -->
        <g transform="translate(84,120)">
          <rect x="0" y="10" width="150" height="110" rx="14" fill="url(#w-body)" stroke="#535d69" stroke-width="2.5"/>
          ${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${20 + i * 28}" cy="65" rx="10" ry="58" fill="none" stroke="#4d5966" stroke-width="5"/>`).join('')}
          <rect x="24" y="52" width="104" height="24" rx="4" fill="#0e2326"/>
          <rect x="28" y="58" width="96" height="12" fill="#53e0d4"/>
        </g>
        <!-- 机匣 -->
        <path d="M230,148 L480,148 L520,186 L490,240 L230,236 Z" fill="url(#w-body)" stroke="#5d6775" stroke-width="2.5"/>
        <polygon points="276,236 316,236 306,304 262,300" fill="#1f242b" stroke="#4d5662" stroke-width="2"/>
        <!-- 电池弹匣（荧光棒电池） -->
        <rect x="356" y="234" width="64" height="96" rx="10" fill="#16292c" stroke="#53e0d4" stroke-width="2.5"/>
        <rect x="366" y="244" width="44" height="74" rx="4" fill="#53e0d4" opacity=".55"/>
        <!-- 粗大电缆 -->
        <path d="M226,224 C180,290 290,326 358,286" fill="none" stroke="#111519" stroke-width="14"/>
        <path d="M226,224 C180,290 290,326 358,286" fill="none" stroke="#53e0d4" stroke-width="3" opacity=".5" stroke-dasharray="6 8"/>
        <!-- 三叉电极炮口 -->
        <path d="M514,158 L742,96 L756,116 L548,184 Z" fill="#2b333d" stroke="#5d6775" stroke-width="2.5"/>
        <path d="M520,196 L784,196 L784,220 L520,222 Z" fill="#2b333d" stroke="#5d6775" stroke-width="2.5"/>
        <path d="M514,228 L742,298 L756,278 L548,208 Z" fill="#2b333d" stroke="#5d6775" stroke-width="2.5"/>
        <circle cx="750" cy="106" r="10" fill="#53e0d4"/><circle cx="782" cy="208" r="10" fill="#53e0d4"/><circle cx="750" cy="288" r="10" fill="#53e0d4"/>
        <!-- 悬浮电浆核心 -->
        <circle cx="738" cy="208" r="86" fill="url(#w-plasma)" opacity=".5"/>
        <circle cx="738" cy="208" r="26" fill="#b8fff8"/>
        <circle cx="738" cy="208" r="40" fill="none" stroke="#53e0d4" stroke-width="2.5" opacity=".8"/>
        <g stroke="#9ffcf2" stroke-width="2.5" fill="none">
          <path d="M748,106 L730,146 L752,176"/><path d="M772,206 L764,184"/><path d="M748,278 L734,250 L752,236"/>
        </g>`;
    }

    return SVG_OPEN('0 0 960 420', 'class="weapon-svg"') + `
      <defs>
        <linearGradient id="w-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#464f5b"/><stop offset=".5" stop-color="#2d333c"/><stop offset="1" stop-color="#1d2229"/>
        </linearGradient>
        <radialGradient id="w-plasma" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#53e0d4" stop-opacity=".85"/><stop offset="1" stop-color="#53e0d4" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="490" cy="346" rx="390" ry="18" fill="#000" opacity=".45"/>
      <g transform="translate(0,24)">${inner}</g>
      ${screw(118, 196)}${screw(252, 190)}
    </svg>`;
  }

  /* ---------- 战术地图 ---------- */
  const NODE_META = [
    { id: 'hearth', x: 168, y: 396, label: '炉心城', color: '#4de2b3' },
    { id: 'shipyard', x: 486, y: 414, label: '沉船峡谷', color: '#f5b81e' },
    { id: 'metro', x: 268, y: 178, label: '旧都地下铁', color: '#ff6a2b' },
    { id: 'spire', x: 592, y: 124, label: '天穹尖塔', color: '#ff3b3b' }
  ];

  function renderSectorMap(el) {
    let gridX = '', gridY = '', gridLabels = '';
    for (let x = 40; x <= 740; x += 100) {
      gridX += `<line x1="${x}" y1="20" x2="${x}" y2="540" class="mg"/>`;
      gridLabels += `<text x="${x}" y="14" class="mgl">${String.fromCharCode(64 + x / 100)}</text>`;
    }
    for (let y = 60; y <= 540; y += 100) {
      gridY += `<line x1="20" y1="${y}" x2="740" y2="${y}" class="mg"/>`;
      gridLabels += `<text x="6" y="${y + 4}" class="mgl">0${y / 100}</text>`;
    }

    const nodes = NODE_META.map(n => `
      <g class="map-node" data-sector="${n.id}" tabindex="0" role="button" aria-label="查看区域：${n.label}">
        <circle class="mn-halo" cx="${n.x}" cy="${n.y}" r="30" fill="${n.color}" opacity=".12"/>
        <circle class="mn-ring" cx="${n.x}" cy="${n.y}" r="20" fill="none" stroke="${n.color}" stroke-width="2"/>
        <polygon points="${n.x},${n.y - 13} ${n.x + 13},${n.y} ${n.x},${n.y + 13} ${n.x - 13},${n.y}" fill="${n.color}" stroke="#0b100e" stroke-width="2"/>
        <g transform="translate(${n.x + 24},${n.y - 14})">
          <rect x="0" y="0" width="${n.label.length * 16 + 20}" height="28" rx="3" class="mn-tag-bg"/>
          <text x="10" y="20" class="mn-label">${n.label}</text>
        </g>
      </g>`).join('');

    el.innerHTML = SVG_OPEN('0 0 760 560', 'class="map-svg"') + `
      <defs>
        <pattern id="radHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="4" height="10" fill="#ff5a1f" opacity=".16"/>
        </pattern>
      </defs>
      <rect width="760" height="560" fill="#101917"/>
      ${gridX}${gridY}${gridLabels}

      <!-- 干涸河床与裂谷 -->
      <path d="M-10,250 C120,220 190,290 320,320 C450,350 520,300 640,340 C700,360 740,380 770,390" fill="none" stroke="#1d2d28" stroke-width="34"/>
      <path d="M-10,250 C120,220 190,290 320,320 C450,350 520,300 640,340 C700,360 740,380 770,390" fill="none" stroke="#2b443c" stroke-width="2" stroke-dasharray="8 6"/>

      <!-- 等高线 -->
      <g fill="none" stroke="#2a443b" stroke-width="1.5" opacity=".65">
        <path d="M60,110 C120,50 230,60 270,110 C310,160 240,240 150,230 C60,220 20,160 60,110 Z"/>
        <path d="M85,120 C130,76 210,80 240,118 C266,154 214,210 152,204 C90,198 56,156 85,120 Z"/>
        <path d="M430,360 C480,320 590,330 640,380 C690,430 640,500 540,498 C440,496 380,400 430,360 Z"/>
        <path d="M456,378 C494,350 574,356 612,392 C648,426 610,474 544,472 C478,470 422,408 456,378 Z"/>
      </g>

      <!-- 锈潮辐射带 -->
      <path d="M470,20 L750,20 L750,290 C640,310 540,260 480,180 C440,124 446,60 470,20 Z" fill="url(#radHatch)" stroke="#ff5a1f" stroke-dasharray="8 6" opacity=".85"/>
      <text x="604" y="58" fill="#ff8a5b" font-size="12" font-family="Consolas,monospace" letter-spacing="2" opacity=".9">RUST STORM ZONE</text>

      <!-- 连接公路 -->
      <g fill="none" stroke="#586b60" stroke-width="3" stroke-dasharray="7 6">
        <path d="M168,396 L240,290 L268,178"/>
        <path d="M168,396 L330,420 L486,414"/>
        <path d="M486,414 L540,280 L592,124"/>
        <path d="M268,178 L430,140 L592,124"/>
      </g>

      <!-- 风暴推进箭头 -->
      <g stroke="#ff5a1f" stroke-width="3" fill="none" opacity=".75">
        <path d="M692,52 L628,92" stroke-dasharray="6 5"/>
        <polygon points="628,92 642,88 636,80" fill="#ff5a1f" stroke="none"/>
      </g>
      <text x="660" y="44" fill="#ff8a5b" font-size="11" font-family="Consolas,monospace">风暴推进向</text>

      ${nodes}
    </svg>`;
  }

  /* ---------- 区域场景横幅插画 ---------- */
  function sectorArt(id) {
    const base = (top, mid, bot, sunC, sx, sy, sr, mountain, dune, inner) => SVG_OPEN('0 0 900 420', 'preserveAspectRatio="xMidYMid slice" class="sector-svg"') + `
      <defs>
        <linearGradient id="sa-sky-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${top}"/><stop offset=".58" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/>
        </linearGradient>
        <radialGradient id="sa-sun-${id}" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="${sunC}"/><stop offset=".55" stop-color="${sunC}" stop-opacity=".5"/><stop offset="1" stop-color="${sunC}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="900" height="420" fill="url(#sa-sky-${id})"/>
      <circle cx="${sx}" cy="${sy}" r="${sr * 2.3}" fill="url(#sa-sun-${id})" opacity=".55"/>
      <circle cx="${sx}" cy="${sy}" r="${sr}" fill="${sunC}" opacity=".85"/>
      <path d="M0,300 L110,232 L210,264 L330,196 L460,256 L580,214 L710,268 L820,226 L900,252 L900,420 L0,420 Z" fill="${mountain}"/>
      ${inner}
      <path d="M0,336 C180,306 340,352 530,328 C700,306 810,336 900,322 L900,420 L0,420 Z" fill="${dune}"/>
    `;

    if (id === 'hearth') {
      return base('#132026', '#2e484b', '#d1924e', '#ffe3a8', 680, 190, 46, '#1d2d30', '#141d20', `
        <!-- 山坡巨型掩体 -->
        <path d="M150,340 C160,180 280,112 430,110 C580,108 696,190 708,340 Z" fill="#1c2528" stroke="#3a4c50" stroke-width="2"/>
        <!-- 巨大圆形防爆门 -->
        <circle cx="430" cy="286" r="112" fill="#0d1315" stroke="#465b60" stroke-width="10"/>
        <circle cx="430" cy="286" r="92" fill="#2b383c" stroke="#687f85" stroke-width="4"/>
        <g stroke="#141c1e" stroke-width="7">
          <line x1="430" y1="196" x2="430" y2="376"/><line x1="340" y1="286" x2="520" y2="286"/>
          <line x1="366" y1="222" x2="494" y2="350"/><line x1="494" y1="222" x2="366" y2="350"/>
        </g>
        <circle cx="430" cy="286" r="34" fill="#182225" stroke="#f5b81e" stroke-width="3"/>
        ${radSymbol(430, 286, 25, '#f5b81e')}
        <!-- 门周探照灯与灯光 -->
        <g fill="#ffe6a8"><rect x="320" y="160" width="12" height="8"/><rect x="528" y="160" width="12" height="8"/><rect x="294" y="232" width="9" height="7"/><rect x="557" y="232" width="9" height="7"/></g>
        <polygon points="326,160 250,10 300,10" fill="#ffe6a8" opacity=".12"/>
        <polygon points="534,160 580,10 630,10" fill="#ffe6a8" opacity=".12"/>
        <!-- 探照灯塔 -->
        <g fill="#141c1f"><rect x="112" y="206" width="10" height="128"/><rect x="92" y="196" width="48" height="14"/><rect x="752" y="218" width="10" height="116"/><rect x="734" y="208" width="46" height="14"/></g>
      `);
    }
    if (id === 'shipyard') {
      return base('#1a1514', '#6e3520', '#e08640', '#ffd08a', 250, 168, 56, '#2b1b16', '#1b120f', `
        <!-- 峡谷赤岩壁 -->
        <path d="M0,330 L0,120 L58,142 L96,206 L132,262 L156,336 Z" fill="#231511"/>
        <path d="M900,330 L900,96 L832,124 L792,198 L758,272 L736,336 Z" fill="#231511"/>
        <!-- 船肋龙骨林 -->
        <g fill="none" stroke="#120c0a" stroke-width="9">
          <path d="M270,340 C264,260 286,206 322,178"/><path d="M306,340 C300,254 326,194 366,166"/>
          <path d="M344,340 C338,250 366,190 408,166"/><path d="M384,340 C380,254 406,200 446,180"/>
          <path d="M424,340 C420,264 444,216 480,198"/><path d="M462,340 C460,276 482,232 512,216"/>
        </g>
        <!-- 半埋巨轮船壳 -->
        <path d="M200,326 L560,322 L668,218 L696,224 L646,344 L236,350 Z" fill="#1e1714" stroke="#5d3a28" stroke-width="2"/>
        <polygon points="492,318 528,252 600,254 628,316" fill="#181210"/>
        <rect x="540" y="222" width="10" height="36" fill="#14100e"/>
        <g fill="#e08640" opacity=".28"><rect x="530" y="264" width="10" height="8"/><rect x="552" y="264" width="10" height="8"/><rect x="574" y="264" width="10" height="8"/></g>
        <!-- 秃鹫 -->
        <g stroke="#1a110d" stroke-width="2.5" fill="none"><path d="M560,86 q7,-7 14,0 q7,-7 14,0"/><path d="M594,72 q5,-5 10,0 q5,-5 10,0"/></g>
      `);
    }
    if (id === 'metro') {
      return base('#0a1413', '#1c3b31', '#5d7d44', '#b9ff9c', 710, 230, 40, '#12221d', '#0d1714', `
        <!-- 废墟山体与地铁隧道口 -->
        <path d="M160,336 L186,160 L310,120 L520,124 L654,178 L688,336 Z" fill="#15201d" stroke="#2d453c" stroke-width="2"/>
        <path d="M272,336 L272,250 C272,178 348,158 410,158 C472,158 548,178 548,250 L548,336 Z" fill="#040807" stroke="#354f45" stroke-width="8"/>
        <!-- 隧道内幽绿辐射雾 -->
        <ellipse cx="410" cy="304" rx="116" ry="40" fill="#6dff7a" opacity=".14"/>
        <!-- 倾塌的高架桥板 -->
        <polygon points="40,96 330,162 318,196 26,134" fill="#26352f" stroke="#4b6358" stroke-width="2"/>
        <polygon points="560,138 900,60 900,98 572,174" fill="#26352f" stroke="#4b6358" stroke-width="2"/>
        <rect x="118" y="124" width="26" height="212" fill="#1b2823"/>
        <rect x="760" y="96" width="28" height="240" fill="#1b2823"/>
        <!-- 断口悬垂的地铁车厢 -->
        <g transform="translate(318,114) rotate(17)">
          <rect x="0" y="0" width="210" height="48" rx="8" fill="#3d4c45" stroke="#74887d" stroke-width="2"/>
          <rect x="0" y="18" width="210" height="8" fill="#b87b2a" opacity=".7"/>
          <g fill="#0b1412"><rect x="14" y="6" width="26" height="14" rx="2"/><rect x="50" y="6" width="26" height="14" rx="2"/><rect x="86" y="6" width="26" height="14" rx="2"/><rect x="122" y="6" width="26" height="14" rx="2"/><rect x="158" y="6" width="26" height="14" rx="2"/></g>
        </g>
        <!-- 辐射标志灯 -->
        <circle cx="410" cy="136" r="15" fill="#c6ff4a" opacity=".85"/>
        <circle cx="410" cy="136" r="30" fill="#c6ff4a" opacity=".18"/>
      `);
    }
    // spire 天穹尖塔
    return base('#0b0916', '#331436', '#b12c2a', '#ff6a3d', 450, 110, 60, '#1d1024', '#130a16', `
      <defs>
        <linearGradient id="sa-spire-${id}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#0d0a14"/><stop offset=".5" stop-color="#2a1b30"/><stop offset="1" stop-color="#0d0a14"/>
        </linearGradient>
      </defs>
      <!-- 地面玻璃化熔痕 -->
      <g stroke="#ff6a2b" stroke-width="2" opacity=".55" fill="none">
        <path d="M200,352 L340,336 L450,342 L560,334 L710,350"/>
        <path d="M340,336 L318,322 M560,334 L586,318 M450,342 L448,326"/>
      </g>
      <!-- 通天尖塔主体 -->
      <polygon points="404,336 426,92 450,12 474,92 496,336" fill="url(#sa-spire-${id})" stroke="#ff5a1f" stroke-opacity=".45" stroke-width="2"/>
      <polygon points="416,336 434,110 440,336" fill="#ff5a1f" opacity=".14"/>
      <!-- 塔身能量环纹 -->
      <g fill="none" stroke="#ff6a2b" stroke-width="3">
        <ellipse cx="450" cy="256" rx="31" ry="6"/><ellipse cx="450" cy="212" rx="26" ry="5"/>
        <ellipse cx="450" cy="170" rx="21" ry="4.5"/><ellipse cx="450" cy="132" rx="16" ry="4"/>
      </g>
      <!-- 塔顶悬浮巨环与能量光柱 -->
      <ellipse cx="450" cy="82" rx="112" ry="24" fill="none" stroke="#2a1b30" stroke-width="12"/>
      <ellipse cx="450" cy="82" rx="112" ry="24" fill="none" stroke="#ff8b45" stroke-width="3" stroke-dasharray="18 10"/>
      <ellipse cx="450" cy="82" rx="62" ry="13" fill="none" stroke="#ffc178" stroke-width="2"/>
      <polygon points="438,0 462,0 456,86 444,86" fill="#ffd6a0" opacity=".75"/>
      <ellipse cx="450" cy="82" rx="150" ry="52" fill="url(#sa-sun-spire)" opacity=".7"/>
    `);
  }

  window.ART = {
    brandMark,
    renderHeroArt,
    operatorArt,
    weaponArt,
    renderSectorMap,
    sectorArt,
    NODE_META
  };
})();
