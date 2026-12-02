/* ==========================================================================
   How Money Moves · Multi-Source News Mosaic + Circular Brand Medallions
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     0. Crisp Vector Circular Brand & Institution Medallions (Retina-sharp)
     ------------------------------------------------------------------------ */
  const BRAND_INNER = {
    visa: `
      <circle cx="18" cy="18" r="17" fill="#1a1f71"/>
      <text x="18" y="22.5" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="900" font-style="italic" font-size="10.5" letter-spacing="-0.4">VISA</text>
      <path d="M7 11.5 L12 11.5 L10.5 14 L7 14 Z" fill="#f7b600"/>
    `,
    mc: `
      <circle cx="18" cy="18" r="17" fill="#1c1e24"/>
      <circle cx="13.5" cy="18" r="7.2" fill="#eb001b"/>
      <circle cx="22.5" cy="18" r="7.2" fill="#f79e1b" fill-opacity="0.9"/>
    `,
    unionpay: `
      <circle cx="18" cy="18" r="17" fill="#ffffff"/>
      <path d="M5 13 L13 13 L11 23 L3 23 Z" fill="#e21836"/>
      <path d="M13 13 L22 13 L20 23 L11 23 Z" fill="#00447c"/>
      <path d="M22 13 L31 13 L29 23 L20 23 Z" fill="#007b84"/>
      <text x="18" y="20.5" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="7.5">银联</text>
    `,
    amex: `
      <circle cx="18" cy="18" r="17" fill="#006fcf"/>
      <text x="18" y="21.5" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="900" font-size="8.2" letter-spacing="0.3">AMEX</text>
    `,
    stripe: `
      <circle cx="18" cy="18" r="17" fill="#635bff"/>
      <text x="18" y="23.5" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="900" font-size="16">S</text>
    `,
    eu: `
      <circle cx="18" cy="18" r="17" fill="#003399"/>
      <circle cx="18" cy="18" r="10.5" fill="none" stroke="#ffcc00" stroke-width="2" stroke-dasharray="1.8 3.7"/>
      <text x="18" y="21.2" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="8.5">EU</text>
    `,
    fed: `
      <circle cx="18" cy="18" r="17" fill="#1e293b"/>
      <path d="M9 14 L18 9 L27 14 Z" fill="#e2e8f0"/>
      <rect x="11" y="15.5" width="2.2" height="8" fill="#cbd5e1"/>
      <rect x="16.9" y="15.5" width="2.2" height="8" fill="#cbd5e1"/>
      <rect x="22.8" y="15.5" width="2.2" height="8" fill="#cbd5e1"/>
      <rect x="9" y="24.5" width="18" height="2" fill="#f8fafc"/>
    `,
    issuer: `
      <circle cx="18" cy="18" r="17" fill="#b91c1c"/>
      <rect x="8.5" y="12" width="19" height="12.5" rx="2.2" fill="none" stroke="#ffffff" stroke-width="1.8"/>
      <rect x="8.5" y="15.2" width="19" height="2.4" fill="#ffffff"/>
      <rect x="11.5" y="20" width="5" height="1.8" fill="#fde047"/>
    `,
    acquirer: `
      <circle cx="18" cy="18" r="17" fill="#0f766e"/>
      <rect x="11" y="9" width="14" height="18" rx="2.5" fill="none" stroke="#ffffff" stroke-width="1.8"/>
      <rect x="13.5" y="11.8" width="9" height="5" rx="1" fill="#99f6e4"/>
      <circle cx="15" cy="20.5" r="1.2" fill="#ffffff"/>
      <circle cx="18" cy="20.5" r="1.2" fill="#ffffff"/>
      <circle cx="21" cy="20.5" r="1.2" fill="#ffffff"/>
    `,
    network: `
      <circle cx="18" cy="18" r="17" fill="#6d28d9"/>
      <circle cx="14" cy="18" r="6" fill="none" stroke="#ffffff" stroke-width="2"/>
      <circle cx="22" cy="18" r="6" fill="none" stroke="#fde047" stroke-width="2"/>
    `,
    merchant: `
      <circle cx="18" cy="18" r="17" fill="#b45309"/>
      <path d="M9 15 L11 10 L25 10 L27 15 Z" fill="#fef3c7"/>
      <rect x="10.5" y="16" width="15" height="9.5" rx="1" fill="none" stroke="#ffffff" stroke-width="1.8"/>
      <rect x="15.5" y="19.5" width="5" height="6" fill="#fef3c7"/>
    `,
    fx: `
      <circle cx="18" cy="18" r="17" fill="#1e3a5f"/>
      <circle cx="18" cy="18" r="9.5" fill="none" stroke="#ffffff" stroke-width="1.6"/>
      <ellipse cx="18" cy="18" rx="4.5" ry="9.5" fill="none" stroke="#93c5fd" stroke-width="1.4"/>
      <line x1="8.5" y1="18" x2="27.5" y2="18" stroke="#93c5fd" stroke-width="1.4"/>
    `,
    all: `
      <circle cx="18" cy="18" r="17" fill="#26282d"/>
      <rect x="10.5" y="10.5" width="6" height="6" rx="1.2" fill="#ffffff"/>
      <rect x="19.5" y="10.5" width="6" height="6" rx="1.2" fill="#f87171"/>
      <rect x="10.5" y="19.5" width="6" height="6" rx="1.2" fill="#93c5fd"/>
      <rect x="19.5" y="19.5" width="6" height="6" rx="1.2" fill="#fde047"/>
    `
  };

  function brandSvg(key) {
    return `<svg viewBox="0 0 36 36" aria-hidden="true">${BRAND_INNER[key] || BRAND_INNER.all}</svg>`;
  }

  function hydrateInlineBrands() {
    document.querySelectorAll("[data-brand]").forEach((el) => {
      const k = el.dataset.brand;
      if (BRAND_INNER[k]) el.innerHTML = brandSvg(k);
    });
  }

  /* ------------------------------------------------------------------------
     Shared Floating Tooltip
     ------------------------------------------------------------------------ */
  const tooltipEl = document.getElementById("chartTooltip");

  function showTip(evt, html) {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = html;
    tooltipEl.classList.add("is-visible");
    const pad = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let x = evt.clientX + pad;
    let y = evt.clientY - rect.height * 0.5;
    if (x + rect.width > window.innerWidth - 12) x = evt.clientX - rect.width - pad;
    if (y < 10) y = 10;
    if (y + rect.height > window.innerHeight - 10) y = window.innerHeight - rect.height - 10;
    tooltipEl.style.left = x + "px";
    tooltipEl.style.top = y + "px";
  }

  function hideTip() {
    if (tooltipEl) tooltipEl.classList.remove("is-visible");
  }

  /* ------------------------------------------------------------------------
     1. Typewriter Hero & Top-Left Section Jump
     ------------------------------------------------------------------------ */
  function initTypewriter() {
    const el = document.getElementById("typewriterText");
    if (!el) return;
    const s1 = "卡片轻触终端，1.2 秒后小票就打出来了。";
    const s2 = "但在这个瞬间，真金白银其实一分都没有离开银行。";
    el.textContent = "";
    let i = 0;
    let j = 0;
    function t1() {
      if (i < s1.length) {
        el.textContent += s1[i++];
        setTimeout(t1, 44);
      } else {
        setTimeout(t2, 360);
      }
    }
    function t2() {
      if (j < s2.length) {
        el.textContent += s2[j++];
        setTimeout(t2, 46);
      }
    }
    setTimeout(t1, 260);
  }

  function initScrollChrome() {
    const bar = document.getElementById("scrollProgressBar");
    const select = document.getElementById("sectionJump");
    if (!select) return;

    const ids = Array.from(select.options).map((o) => o.value);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    let jumping = false;

    select.addEventListener("change", () => {
      const target = document.getElementById(select.value);
      if (target) {
        jumping = true;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => (jumping = false), 700);
      }
    });

    function onScroll() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && total > 0) {
        bar.style.width = Math.min(100, (window.scrollY / total) * 100).toFixed(2) + "%";
      }
      if (jumping) return;
      let active = ids[0];
      for (const el of els) {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.36) {
          active = el.id;
        }
      }
      if (select.value !== active) select.value = active;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function bindSteps(cards, onStep) {
    if (!cards.length) return;
    let current = -1;
    function set(idx) {
      if (idx === current || idx < 0 || idx >= cards.length) return;
      current = idx;
      onStep(idx);
    }
    function check() {
      const focal = window.innerHeight * 0.45;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height * 0.45 - focal);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      set(best);
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    check();
  }

  /* ------------------------------------------------------------------------
     2. Dense 9x9 (81-Tile) Micro-Mosaic Wall (Pudding Image 1 Archetype)
        - Starts 100% muted pale gray with ZERO tiles enlarged (Step 0 sentinel)
        - Scrolling into Steps 1, 2, 3 smoothly zooms 4 outer-flank tiles (2.32x)
          from gray into vivid full color with zero overlap against center card
     ------------------------------------------------------------------------ */
  function initRealMediaMosaic() {
    const grid = document.getElementById("mosaicDenseGrid");
    const badge = document.getElementById("mosaicBadge");
    const cards = Array.from(document.querySelectorAll("[data-mosaic-step]"));
    if (!grid || !cards.length) return;

    const COLS = 9;
    const ROWS = 9;
    const TOTAL = COLS * ROWS; // 81 dense micro-tiles

    // 12 primary spotlight tiles anchored strictly at outer flanks (Col 0 & Col 8)
    const PINNED = {
      // Step 3 Top-Left (Row 0, Col 0)
      0: {
        type: "news",
        org: "FINANCIAL TIMES · 金融时报",
        date: "欧洲监管追踪",
        headline: "英国 PSR 与欧盟严审 Visa 与 Mastercard <mark class='hl'>跨境费率暴涨</mark>",
        sub: "脱欧后英欧跨境刷卡费率跳升五倍，引发监管机构与零售行业联合审查。"
      },
      // Step 3 Top-Right (Row 0, Col 8)
      8: {
        type: "news",
        org: "EU COMMISSION · IFR 法规",
        date: "EU 2015/751",
        headline: "欧盟立法将个人信用卡交换费硬性封顶在 <mark class='hl'>0.30%</mark>",
        sub: "个人借记卡上限仅 0.20%，从制度层面切断高额返现向商品定价的转嫁。"
      },
      // Step 1 Upper-Left (Row 1, Col 0)
      9: {
        type: "news",
        org: "REUTERS · 路透社",
        date: "2024–2026",
        headline: "300 亿美元旧和解遭驳回，Visa/MC 改提 <mark class='hl'>380 亿美元新方案</mark>",
        sub: "新方案拟调降标准卡交换费并松绑「必须受理所有卡种」核心条款。"
      },
      // Step 1 Upper-Right (Row 1, Col 8)
      17: {
        type: "news",
        org: "WALL STREET JOURNAL · 华尔街日报",
        date: "美国零售联合会",
        headline: "零售业持续施压：全美年度刷卡手续费总额突破 <mark class='hl'>1,600 亿美元</mark>",
        sub: "大型商超推动《信用卡竞争法案》，要求高额信用卡引入第二清算路由。"
      },
      // Step 2 Upper-Left (Row 2, Col 0)
      18: {
        type: "img",
        src: "assets/cnbc/cnbc-open-loop.png",
        title: "四方开放环系统架构（Open-loop）",
        url: "https://www.youtube.com/watch?v=EbLmCRuoW1w&t=163s",
        cta: "CNBC 02:43 ↗"
      },
      // Step 2 Upper-Right (Row 2, Col 8)
      26: {
        type: "news",
        org: "BLOOMBERG · 彭博社",
        date: "实时支付轨道",
        headline: "美联储 <mark class='hl'>FedNow 实时支付轨道</mark>加速扩张，探索免交换费直连",
        sub: "账户对账户（A2A）秒级结算绕开卡组织过路费，但暂不提供信用授信与拒付仲裁。"
      },
      // Step 3 Lower-Left (Row 5, Col 0)
      45: {
        type: "news",
        org: "中国人民银行 · 96 费改",
        date: "中国监管基准",
        headline: "贷记卡发卡服务费封顶 <mark class='hl'>0.45%</mark>，市场标准扣率约 0.60%",
        sub: "借记卡 0.35% 且单笔封顶，显著降低国内实体零售与小微商户受理摩擦。"
      },
      // Step 3 Lower-Right (Row 5, Col 8)
      53: {
        type: "img",
        src: "assets/media/vox-interchange-premium.png",
        title: "Vox / US GAO · 高端返现卡与基础卡交换费对比",
        url: "https://www.youtube.com/watch?v=ySH5SudRwak&t=156s",
        cta: "Vox 02:36 ↗"
      },
      // Step 1 Lower-Left (Row 6, Col 0)
      54: {
        type: "news",
        org: "U.S. DOJ · 美国司法部",
        date: "2024.09.24",
        headline: "司法部正式起诉 Visa <mark class='hl'>非法垄断全美超 60% 借记卡网络</mark>",
        sub: "起诉书指控其通过排他性激励与惩罚条款阻止商户将借记交易转向竞争网络。"
      },
      // Step 1 Lower-Right (Row 6, Col 8)
      62: {
        type: "img",
        src: "assets/media/wsj-fee-split.png",
        title: "WSJ · 0.1% 处理 / 0.25% 网络 / 2–3% 交换费拆解",
        url: "https://www.youtube.com/watch?v=Z1dgvwpxud8&t=95s",
        cta: "WSJ 01:35 ↗"
      },
      // Step 2 Lower-Left (Row 7, Col 0)
      63: {
        type: "img",
        src: "assets/media/bytemonk-auth-flow.png",
        title: "ByteMonk · POS → 卡组织 → 发卡行两秒实时授权架构",
        url: "https://www.youtube.com/watch?v=8nufqAsoX1k&t=130s",
        cta: "ByteMonk 02:10 ↗"
      },
      // Step 2 Lower-Right (Row 7, Col 8)
      71: {
        type: "img",
        src: "assets/media/wsj-purchase-volume.png",
        title: "WSJ / Nilson Report · 美国主流卡组织刷卡体量格局",
        url: "https://www.youtube.com/watch?v=Z1dgvwpxud8&t=64s",
        cta: "WSJ 01:04 ↗"
      }
    };

    // Rich ambient background pool (muted gray texture tiles filling remaining 69 cells)
    const AMBIENT_POOL = [
      { type: "img", src: "assets/media/wsj-merchant-fees.png", title: "WSJ · 商户交换费趋势" },
      { type: "img", src: "assets/media/bytebytego-apple-pay-token.png", title: "ByteByteGo · 令牌化架构" },
      { type: "img", src: "assets/cnbc/cnbc-credit-income-pie.png", title: "美联储 2023 论文 · 收入构成" },
      { type: "img", src: "assets/cnbc/cnbc-closed-loop.png", title: "AmEx 三方闭环系统架构" },
      { type: "img", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Goldvault_nyc.jpg?width=480", title: "纽约联储地下金库" },
      { type: "img", src: "https://commons.wikimedia.org/wiki/Special:FilePath/PayPass_POS_terminal.jpg?width=480", title: "商业非接触终端" },
      { type: "img", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Credit_Card_Chip_(34684294971).jpg?width=480", title: "EMV 芯片微距" },
      { type: "img", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Credit_card_imprinter.JPG?width=480", title: "机械压卡机" },
      { type: "img", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Apple-payment-square.jpg?width=480", title: "手机 NFC 闪付" },
      { type: "img", src: "https://commons.wikimedia.org/wiki/Special:FilePath/HK_7-Eleven_shop_e-payment_system_signs_UnionPay_Alipay_QuickPass_MasterCard_Visa_JetCo_ApplePay_January_2019_IX2.jpg?width=480", title: "多卡组织受理标识" },
      {
        type: "news",
        org: "FEDERAL RESERVE · 美联储研究",
        date: "FEDS 2023",
        headline: "美国信用卡行业年收入 <mark class='hl'>1,400 亿美元</mark>，返现体系构成跨群体再分配",
        sub: "高信用分持卡人获得净返现补贴，低信用分循环透支群体承担利息成本。"
      },
      {
        type: "news",
        org: "STRIPE DOCS · 清算架构",
        date: "技术规范",
        headline: "授权、请款、清算与结算四阶段彻底分离信息流与资金流",
        sub: "实时通信仅锁定授信额度，最终交割通过央行准备金账户于 T+1 至 T+2 完成。"
      },
      {
        type: "news",
        org: "EMVCo · 交易安全标准",
        date: "3DS 2.x / Token",
        headline: "EMV 动态密文 ARQC 与 3DS2 百维风控构建双层交易防线",
        sub: "线下杜绝静态磁条物理克隆，线上实现逾八成低风险交易无感放行。"
      },
      {
        type: "news",
        org: "NILSON REPORT · 行业年报",
        date: "全球卡片清算",
        headline: "四方开放网络通过多边净额轧差压缩跨行准备金流动性占用",
        sub: "卡组织将成员银行间交叉应收应付抵消合并，仅输出净额划拨指令。"
      },
      {
        type: "news",
        org: "BIS · 国际清算银行",
        date: "支付体系报告",
        headline: "全球快速支付系统（Pix / UPI / FedNow）重塑零售小额清算",
        sub: "账户直连模式显著压低结算费率，但与银行卡体系在授信及争议保护上仍存分工。"
      }
    ];

    let ambientCursor = 0;
    const htmlParts = [];
    for (let idx = 0; idx < TOTAL; idx++) {
      const row = Math.floor(idx / COLS);
      const col = idx % COLS;
      const t = PINNED[idx] || AMBIENT_POOL[(ambientCursor++ * 7 + row * 3) % AMBIENT_POOL.length];

      if (t.type === "news") {
        htmlParts.push(`
          <div class="mosaic-cell" data-idx="${idx}" data-row="${row}" data-col="${col}">
            <svg class="mosaic-news-svg" viewBox="0 0 360 202.5" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <foreignObject x="0" y="0" width="360" height="202.5">
                <div xmlns="http://www.w3.org/1999/xhtml" class="mosaic-news-card">
                  <div class="mnc-source"><span>${t.org}</span><span class="mnc-date">${t.date}</span></div>
                  <div class="mnc-headline">${t.headline}</div>
                  <div class="mnc-sub">${t.sub}</div>
                </div>
              </foreignObject>
            </svg>
          </div>`);
      } else {
        htmlParts.push(`
          <div class="mosaic-cell" data-idx="${idx}" data-row="${row}" data-col="${col}">
            <img class="mosaic-cell__img" src="${t.src}" alt="${t.title}" loading="lazy" />
            <div class="mosaic-cell__bar">
              <span class="mcb-title">${t.title}</span>
              ${t.url ? `<a class="mcb-link" href="${t.url}" target="_blank" rel="noopener">${t.cta}</a>` : ""}
            </div>
          </div>`);
      }
    }
    grid.innerHTML = htmlParts.join("");

    const cellEls = Array.from(grid.querySelectorAll(".mosaic-cell"));

    // Step 0 = ZERO tiles enlarged! Steps 1, 2, 3 zoom 4 outer-flank tiles into full color.
    const STEP_SPOTLIGHTS = [
      {
        badge: "● 全球支付基础设施与监管报道图谱（向下滚动聚焦）",
        spots: [],
        featured: -1
      },
      {
        badge: "● 01 / 03 · Reuters / WSJ / U.S. DOJ：千亿美元刷卡手续费反垄断诉讼",
        spots: [9, 54, 17, 62],
        featured: 62
      },
      {
        badge: "● 02 / 03 · 四方开放环（Visa/MC）vs 三方闭环（AmEx）vs 实时轨道（FedNow）",
        spots: [18, 63, 26, 71],
        featured: 18
      },
      {
        badge: "● 03 / 03 · Financial Times / 欧盟 IFR / 人民银行 96 费改 / US GAO",
        spots: [0, 45, 8, 53],
        featured: 53
      }
    ];

    function render(stepIdx) {
      const cfg = STEP_SPOTLIGHTS[stepIdx];
      if (!cfg) return;
      badge.textContent = cfg.badge;
      cellEls.forEach((el, idx) => {
        el.classList.toggle("is-spotlight", cfg.spots.includes(idx));
        el.classList.toggle("is-featured", idx === cfg.featured);
      });
    }

    bindSteps(cards, render);
  }

  /* ------------------------------------------------------------------------
     3. Chapter 4: Standard Double-Entry Accounting Journal Table
        Supports stage switching (T0/T1/T2/T2+) & institution filtering
     ------------------------------------------------------------------------ */
  function initLedgerTable() {
    const orgStrip = document.getElementById("ledgerOrgStrip");
    const stageTabs = Array.from(document.querySelectorAll("#ledgerStageTabs .utab"));
    const noteEl = document.getElementById("ledgerStageNote");
    const tableWrap = document.getElementById("ledgerTableWrap");
    if (!tableWrap) return;

    const ORGS = [
      { key: "all", label: "全部机构", brand: "all" },
      { key: "issuer", label: "发卡行", brand: "issuer" },
      { key: "acquirer", label: "收单行", brand: "acquirer" },
      { key: "network", label: "卡组织", brand: "network" },
      { key: "fed", label: "中央银行", brand: "fed" },
      { key: "merchant", label: "咖啡馆", brand: "merchant" }
    ];

    const STAGES = {
      t0: {
        note: "T0 刷卡授权瞬间：发卡行只在授信系统中冻结 $100.00 可用额度（账单显示 Pending）。由于尚未请款，四家机构的资产负债表总账变动全部为 $0.00。",
        audit: "✓ 仅发生信息流，零资金移动",
        entries: [
          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "表外备查：持卡人授权冻结", tag: "表外", tagCls: "memo", dr: null, cr: null, desc: "锁定 $100.00 信用额度，不入资产负债表" },
          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "（未生成表内分录）", tag: "无变动", tagCls: "memo", dr: 0, cr: 0, desc: "等待商户日终切日提交请款批次文件" },
          { orgKey: "fed", org: "中央银行", brand: "fed", acct: "（准备金账户无变动）", tag: "无变动", tagCls: "memo", dr: 0, cr: 0, desc: "尚未收到卡组织净额清算划拨指令" },
          { orgKey: "merchant", org: "咖啡馆", brand: "merchant", acct: "（待请款确认）", tag: "无变动", tagCls: "memo", dr: 0, cr: 0, desc: "POS 端留存授权码，日终汇总请款" }
        ]
      },
      t1: {
        note: "T1 凌晨清算确认：商户批处理请款并经卡组织多边轧差后，各方同时确立债权债务。注意看发卡行「应付清算款 $98.20」与收单行「应收清算款 $98.06」——两者之差 $0.14 即为卡组织网络费。",
        audit: "✓ 借贷试算平衡（差额 $0.00）",
        entries: [
          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "应收持卡人账款", tag: "资产", tagCls: "asset", dr: 100.0, cr: null, desc: "对持卡人确立 $100.00 债权" },
          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "应付卡组织清算款", tag: "负债", tagCls: "liab", dr: null, cr: 98.2, desc: "清算过渡科目挂账，待次日央行扣款" },
          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "交换费收入", tag: "收入", tagCls: "rev", dr: null, cr: 1.8, desc: "确认 1.80% 交换费收益" },

          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "应收卡组织清算款", tag: "资产", tagCls: "asset", dr: 98.06, cr: null, desc: "清算过渡科目挂账，待次日央行入账" },
          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "应付商户结算款", tag: "负债", tagCls: "liab", dr: null, cr: 97.5, desc: "确认对咖啡馆的净应付义务" },
          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "收单服务费收入", tag: "收入", tagCls: "rev", dr: null, cr: 0.56, desc: "确认 0.56% 收单加价收益" },

          { orgKey: "network", org: "卡组织", brand: "network", acct: "应收发卡行清算款", tag: "资产", tagCls: "asset", dr: 98.2, cr: null, desc: "多边轧差应收头寸" },
          { orgKey: "network", org: "卡组织", brand: "network", acct: "应付收单行清算款", tag: "负债", tagCls: "liab", dr: null, cr: 98.06, desc: "多边轧差应付头寸" },
          { orgKey: "network", org: "卡组织", brand: "network", acct: "网络通道费收入", tag: "收入", tagCls: "rev", dr: null, cr: 0.14, desc: "确认 0.14% 评估与路由费" },

          { orgKey: "merchant", org: "咖啡馆", brand: "merchant", acct: "应收收单机构款", tag: "资产", tagCls: "asset", dr: 97.5, cr: null, desc: "在途待到账的净货款" },
          { orgKey: "merchant", org: "咖啡馆", brand: "merchant", acct: "支付手续费费用", tag: "费用", tagCls: "exp", dr: 2.5, cr: null, desc: "确认 2.50% 总扣率（MDR）成本" },
          { orgKey: "merchant", org: "咖啡馆", brand: "merchant", acct: "主营业务收入", tag: "收入", tagCls: "rev", dr: null, cr: 100.0, desc: "确认咖啡礼盒销售收入" }
        ]
      },
      t2: {
        note: "T2 央行准备金交割：中央银行通过 RTGS 系统实划准备金，真金白银首次发生跨行位移。商业银行与卡组织在 T1 挂起的「应收/应付清算款」同步反向冲销归零。",
        audit: "✓ 借贷平衡 · 清算过渡科目全部归零",
        entries: [
          { orgKey: "fed", org: "中央银行", brand: "fed", acct: "银行准备金 — 发卡行", tag: "负债↓", tagCls: "liab", dr: 98.2, cr: null, desc: "实扣发卡行在央行的准备金存款" },
          { orgKey: "fed", org: "中央银行", brand: "fed", acct: "银行准备金 — 收单行", tag: "负债↑", tagCls: "liab", dr: null, cr: 98.06, desc: "实付收单行在央行的准备金存款" },
          { orgKey: "fed", org: "中央银行", brand: "fed", acct: "清算专户 — 卡组织", tag: "负债↑", tagCls: "liab", dr: null, cr: 0.14, desc: "将网络费划入卡组织清算专户" },

          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "应付卡组织清算款", tag: "冲销", tagCls: "liab", dr: 98.2, cr: null, desc: "T1 挂起的清算负债彻底归零" },
          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "存放中央银行准备金", tag: "资产↓", tagCls: "asset", dr: null, cr: 98.2, desc: "发卡行央行准备金净流出" },

          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "存放中央银行准备金", tag: "资产↑", tagCls: "asset", dr: 98.06, cr: null, desc: "收单行实收央行准备金" },
          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "应收卡组织清算款", tag: "冲销", tagCls: "asset", dr: null, cr: 98.06, desc: "T1 挂起的清算资产彻底归零" },

          { orgKey: "network", org: "卡组织", brand: "network", acct: "应付收单行清算款", tag: "冲销", tagCls: "liab", dr: 98.06, cr: null, desc: "应付收单行头寸清零" },
          { orgKey: "network", org: "卡组织", brand: "network", acct: "央行清算专户存款", tag: "资产↑", tagCls: "asset", dr: 0.14, cr: null, desc: "网络通道费现金落袋" },
          { orgKey: "network", org: "卡组织", brand: "network", acct: "应收发卡行清算款", tag: "冲销", tagCls: "asset", dr: null, cr: 98.2, desc: "应收发卡行头寸清零" }
        ]
      },
      t2p: {
        note: "T2+ 商户打款与账单还款：收单行向咖啡馆基本户划款 $97.50 冲销应付负债；账单日持卡人偿还发卡行 $100.00，整笔交易的资金流与账簿记录彻底闭环。",
        audit: "✓ 闭环校验：持卡人 -$100.00 = 商户 +$97.50 + 三方费用 +$2.50",
        entries: [
          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "应付商户结算款", tag: "冲销", tagCls: "liab", dr: 97.5, cr: null, desc: "履行对咖啡馆的结算义务" },
          { orgKey: "acquirer", org: "收单行", brand: "acquirer", acct: "银行结算存款", tag: "资产↓", tagCls: "asset", dr: null, cr: 97.5, desc: "经本地出款通道打款至商户账户" },

          { orgKey: "merchant", org: "咖啡馆", brand: "merchant", acct: "企业基本户存款", tag: "资产↑", tagCls: "asset", dr: 97.5, cr: null, desc: "扣费后净额 $97.50 正式落袋" },
          { orgKey: "merchant", org: "咖啡馆", brand: "merchant", acct: "应收收单机构款", tag: "冲销", tagCls: "asset", dr: null, cr: 97.5, desc: "T1 挂起的在途应收款清零" },

          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "持卡人还款收款", tag: "资产↑", tagCls: "asset", dr: 100.0, cr: null, desc: "账单日持卡人全额偿还 $100.00" },
          { orgKey: "issuer", org: "发卡行", brand: "issuer", acct: "应收持卡人账款", tag: "冲销", tagCls: "asset", dr: null, cr: 100.0, desc: "持卡人信用债权清偿闭环" }
        ]
      }
    };

    let activeStage = "t1";
    let activeOrg = "all";

    if (orgStrip) {
      orgStrip.innerHTML = ORGS.map(
        (o) => `
          <button type="button" class="ledger-org-btn ${o.key === "all" ? "is-active" : ""}" data-org="${o.key}">
            <span class="ledger-org-ico">${brandSvg(o.brand)}</span>
            <span>${o.label}</span>
          </button>`
      ).join("");

      orgStrip.querySelectorAll(".ledger-org-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeOrg = btn.dataset.org;
          render();
        });
      });
    }

    function fmtAmt(v) {
      if (v === null || v === undefined) return "—";
      return "$" + v.toFixed(2);
    }

    function render() {
      stageTabs.forEach((t) => t.classList.toggle("is-active", t.dataset.ltab === activeStage));
      orgStrip?.querySelectorAll(".ledger-org-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.org === activeOrg);
      });

      const st = STAGES[activeStage];
      if (noteEl) noteEl.textContent = st.note;

      const filtered = activeOrg === "all" ? st.entries : st.entries.filter((e) => e.orgKey === activeOrg);

      if (!filtered.length) {
        tableWrap.innerHTML = `
          <table class="ledger-table">
            <tbody>
              <tr><td style="padding:1.2rem;text-align:center;color:#7c828f;">该机构在本阶段无资产负债表记账分录，请切换其他时点或选择「全部机构」。</td></tr>
            </tbody>
          </table>`;
        return;
      }

      let totalDr = 0;
      let totalCr = 0;
      let prevOrg = null;

      const rowsHtml = filtered
        .map((e) => {
          if (typeof e.dr === "number") totalDr += e.dr;
          if (typeof e.cr === "number") totalCr += e.cr;

          const isFirst = e.orgKey !== prevOrg;
          prevOrg = e.orgKey;

          const drCell =
            e.dr === null
              ? `<td class="num num-empty">—</td>`
              : `<td class="num ${e.dr > 0 ? "num-dr" : "num-empty"}">${fmtAmt(e.dr)}</td>`;
          const crCell =
            e.cr === null
              ? `<td class="num num-empty">—</td>`
              : `<td class="num ${e.cr > 0 ? "num-cr" : "num-empty"}">${fmtAmt(e.cr)}</td>`;

          const acctClass = e.cr !== null && e.cr > 0 && (e.dr === null || e.dr === 0) ? "ledger-acct ledger-acct--cr" : "ledger-acct";

          return `
            <tr class="${isFirst ? "is-org-start" : ""}">
              <td>${
                isFirst
                  ? `<span class="ledger-org-cell"><span class="mbr-logo">${brandSvg(e.brand)}</span>${e.org}</span>`
                  : ""
              }</td>
              <td><span class="${acctClass}">${e.acct}</span><span class="acct-tag acct-tag--${e.tagCls}">${e.tag}</span></td>
              ${drCell}
              ${crCell}
              <td class="ledger-desc">${e.desc}</td>
            </tr>`;
        })
        .join("");

      tableWrap.innerHTML = `
        <table class="ledger-table">
          <thead>
            <tr>
              <th style="width:104px;">记账主体</th>
              <th style="width:205px;">会计科目</th>
              <th class="num" style="width:90px;">借方 Dr.</th>
              <th class="num" style="width:90px;">贷方 Cr.</th>
              <th>变动说明</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
          <tfoot>
            <tr>
              <td colspan="2">本阶段试算合计</td>
              <td class="num num-dr">$${totalDr.toFixed(2)}</td>
              <td class="num num-cr">$${totalCr.toFixed(2)}</td>
              <td><span class="ledger-balance-pill">${st.audit}</span></td>
            </tr>
          </tfoot>
        </table>`;
    }

    stageTabs.forEach((t) => {
      t.addEventListener("click", () => {
        activeStage = t.dataset.ltab;
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     4. Core Mechanism 2: Fee Split 2D Ternary Plot WITH Circular Brand Logos!
     ------------------------------------------------------------------------ */
  function initTernaryPlot() {
    const wrap = document.getElementById("ternaryChart");
    const cards = Array.from(document.querySelectorAll("[data-ternary-step]"));
    const sandbox = document.getElementById("ternarySandbox");
    const statusEl = document.getElementById("ternarySandboxStatus");
    const slider = document.getElementById("ternaryAmountSlider");
    const amtVal = document.getElementById("ternaryAmountVal");
    const liveReadout = document.getElementById("ternaryLiveReadout");
    if (!wrap) return;

    const A = { x: 310, y: 56 };
    const B = { x: 76, y: 458 };
    const C = { x: 544, y: 458 };

    function baryToXY(iss, acq, net) {
      const sum = iss + acq + net || 1;
      return {
        x: (iss / sum) * A.x + (acq / sum) * B.x + (net / sum) * C.x,
        y: (iss / sum) * A.y + (acq / sum) * B.y + (net / sum) * C.y
      };
    }

    const mAB = baryToXY(0.5, 0.5, 0);
    const mAC = baryToXY(0.5, 0, 0.5);
    const mBC = baryToXY(0, 0.5, 0.5);

    let seed = 42;
    function rand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    let cloudSvg = "";
    for (let i = 0; i < 140; i++) {
      let wi, wa, wn;
      if (i < 75) {
        wi = 0.52 + rand() * 0.34;
        wa = 0.08 + rand() * (0.94 - wi);
        wn = Math.max(0.03, 1 - wi - wa);
      } else if (i < 115) {
        wa = 0.38 + rand() * 0.42;
        wi = 0.14 + rand() * (0.9 - wa);
        wn = Math.max(0.03, 1 - wi - wa);
      } else {
        wn = 0.15 + rand() * 0.35;
        wi = 0.25 + rand() * (0.85 - wn);
        wa = Math.max(0.08, 1 - wi - wn);
      }
      const p = baryToXY(wi, wa, wn);
      const col = wi >= wa && wi >= wn ? "#b91c1c" : wa >= wn ? "#6d28d9" : "#1e3a5f";
      cloudSvg += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(2.2 + rand() * 3.2).toFixed(1)}" fill="${col}" opacity="0.11" />`;
    }

    // Each point carries its real circular brand medallion right inside the chart!
    const POINTS = [
      { name: "美国 Visa Infinite", brand: "visa", iss: 78, acq: 17, net: 5, zone: "issuer", color: "#b91c1c", dx: -18, dy: -2, anchor: "end" },
      { name: "中国银联贷记卡", brand: "unionpay", iss: 75, acq: 13, net: 12, zone: "issuer", color: "#b91c1c", dx: 18, dy: 2, anchor: "start" },
      { name: "美国普通 Mastercard", brand: "mc", iss: 67, acq: 26, net: 7, zone: "issuer", color: "#b91c1c", dx: -18, dy: 6, anchor: "end" },
      { name: "欧盟限价卡 $100", brand: "eu", iss: 40, acq: 47, net: 13, zone: "acquirer", color: "#6d28d9", dx: -18, dy: 4, anchor: "end" },
      { name: "Stripe $10 小额", brand: "stripe", iss: 31, acq: 67, net: 2, zone: "acquirer", color: "#6d28d9", dx: -18, dy: 4, anchor: "end" },
      { name: "跨境外卡大额", brand: "fx", iss: 50, acq: 24, net: 26, zone: "network", color: "#1e3a5f", dx: 18, dy: 4, anchor: "start" },
      { name: "银联借记卡封顶", brand: "unionpay", iss: 42, acq: 27, net: 31, zone: "network", color: "#1e3a5f", dx: 18, dy: 4, anchor: "start" }
    ];

    let pointsSvg = "";
    POINTS.forEach((pt, idx) => {
      const pos = baryToXY(pt.iss, pt.acq, pt.net);
      pointsSvg += `
        <g class="ternary-dot" data-pidx="${idx}" data-zone="${pt.zone}" transform="translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})">
          <circle r="14.5" fill="#ffffff" stroke="${pt.color}" stroke-width="2.2" />
          <g transform="translate(-12.6, -12.6) scale(0.7)">${BRAND_INNER[pt.brand]}</g>
          <text x="${pt.dx}" y="${pt.dy}" text-anchor="${pt.anchor}" font-size="11.5" font-weight="700" fill="${pt.color}">${pt.name}</text>
        </g>
      `;
    });

    wrap.innerHTML = `
      <svg viewBox="0 0 620 510" role="img" aria-label="手续费三方分配三元图">
        <polygon points="${A.x},${A.y} ${mAB.x},${mAB.y} ${mAC.x},${mAC.y}" fill="#b91c1c" opacity="0.08" />
        <polygon points="${B.x},${B.y} ${mAB.x},${mAB.y} ${mBC.x},${mBC.y}" fill="#6d28d9" opacity="0.08" />
        <polygon points="${C.x},${C.y} ${mAC.x},${mAC.y} ${mBC.x},${mBC.y}" fill="#1e3a5f" opacity="0.08" />
        <polygon points="${mAB.x},${mAB.y} ${mAC.x},${mAC.y} ${mBC.x},${mBC.y}" fill="#a8a29e" opacity="0.1" />

        <line x1="${mAB.x}" y1="${mAB.y}" x2="${mAC.x}" y2="${mAC.y}" stroke="#cfc7ba" stroke-width="1" stroke-dasharray="3 3" />
        <line x1="${mAB.x}" y1="${mAB.y}" x2="${mBC.x}" y2="${mBC.y}" stroke="#cfc7ba" stroke-width="1" stroke-dasharray="3 3" />
        <line x1="${mAC.x}" y1="${mAC.y}" x2="${mBC.x}" y2="${mBC.y}" stroke="#cfc7ba" stroke-width="1" stroke-dasharray="3 3" />

        ${cloudSvg}

        <text x="310" y="226" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c" opacity="0.72">发卡行主导</text>
        <text x="310" y="344" text-anchor="middle" font-size="11" font-weight="800" fill="#57534e" opacity="0.7">三方均衡</text>
        <text x="200" y="400" text-anchor="middle" font-size="11" font-weight="800" fill="#6d28d9" opacity="0.72">收单行主导</text>
        <text x="420" y="400" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a5f" opacity="0.72">卡组织占比高</text>

        <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="none" stroke="#484e5a" stroke-width="1.3" />

        <text x="${A.x}" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">发卡行（交换费）</text>
        <text x="${B.x - 6}" y="486" text-anchor="start" font-size="13.5" font-weight="800" fill="#6d28d9">收单行 / PSP</text>
        <text x="${C.x + 6}" y="486" text-anchor="end" font-size="13.5" font-weight="800" fill="#1e3a5f">卡组织（网络费）</text>

        ${pointsSvg}

        <!-- Live Interactive Stripe Medallion Dot -->
        <g id="ternaryLiveDot" class="ternary-dot" transform="translate(310, 260)" opacity="0">
          <circle r="15.5" fill="#fef08a" stroke="#ca8a04" stroke-width="2.8" />
          <g transform="translate(-12.2, -12.2) scale(0.68)">${BRAND_INNER.stripe}</g>
          <text x="19" y="4" font-size="11.5" font-weight="800" fill="#854d0e" id="ternaryLiveLabel">Stripe $100</text>
        </g>
      </svg>
    `;

    const dotEls = Array.from(wrap.querySelectorAll(".ternary-dot[data-pidx]"));
    const liveDot = document.getElementById("ternaryLiveDot");
    const liveLabel = document.getElementById("ternaryLiveLabel");

    dotEls.forEach((el) => {
      const pt = POINTS[Number(el.dataset.pidx)];
      el.addEventListener("mousemove", (e) => {
        showTip(e, `<strong>${pt.name}</strong>发卡行：<b>${pt.iss}%</b><br/>收单行 / PSP：<b>${pt.acq}%</b><br/>卡组织：<b>${pt.net}%</b>`);
      });
      el.addEventListener("mouseleave", hideTip);
    });

    let unlocked = false;
    function updateLive() {
      const amt = Number(slider.value);
      amtVal.textContent = "$" + amt;
      const iss = amt * 0.018;
      const net = amt * 0.0014;
      const acq = amt * 0.0096 + 0.3;
      const tot = iss + net + acq;
      const pIss = Math.round((iss / tot) * 100);
      const pAcq = Math.round((acq / tot) * 100);
      const pNet = Math.max(1, 100 - pIss - pAcq);
      const pos = baryToXY(pIss, pAcq, pNet);
      liveDot.setAttribute("transform", `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})`);
      liveLabel.textContent = `Stripe $${amt} (${((tot / amt) * 100).toFixed(1)}%)`;
      liveReadout.textContent = `发卡 ${pIss}% · 收单 ${pAcq}% · 卡组织 ${pNet}%`;
    }

    slider.addEventListener("input", () => {
      unlocked = true;
      liveDot.setAttribute("opacity", "1");
      updateLive();
    });
    updateLive();

    function setStep(idx) {
      if (idx === 0) {
        dotEls.forEach((el) => (el.style.opacity = "1"));
        if (!unlocked) liveDot.setAttribute("opacity", "0");
      } else if (idx === 1) {
        dotEls.forEach((el) => (el.style.opacity = el.dataset.zone === "issuer" ? "1" : "0.18"));
        if (!unlocked) liveDot.setAttribute("opacity", "0");
      } else if (idx === 2) {
        dotEls.forEach((el) => (el.style.opacity = el.dataset.zone === "acquirer" ? "1" : "0.18"));
        if (!unlocked) liveDot.setAttribute("opacity", "0");
      } else {
        unlocked = true;
        dotEls.forEach((el) => (el.style.opacity = "0.45"));
        liveDot.setAttribute("opacity", "1");
        sandbox.classList.remove("is-locked");
        sandbox.classList.add("is-unlocked");
        statusEl.textContent = "✓ 交互试算已解锁：调节下方交易金额，观察 Stripe 徽标随固定处理费占比变化在三元图中的连续位移";
      }
    }

    bindSteps(cards, setStep);
  }

  /* ------------------------------------------------------------------------
     5. Chapter 6: Clean Reversal / Pre-Auth / Chargeback Reference Card
     ------------------------------------------------------------------------ */
  function initReversalCard() {
    const tabs = Array.from(document.querySelectorAll("#revReportTabs .utab"));
    const body = document.getElementById("revReportBody");
    if (!body) return;

    let active = "compare";
    let bill = 215;

    function render() {
      tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.rtab === active));

      if (active === "compare") {
        body.innerHTML = `
          <div class="rev-compare-grid">
            <div class="rev-col">
              <div class="rev-col__title">当天撤销（Void）</div>
              <p><strong>时间窗口：</strong>T+0 日终请款切日之前。</p>
              <p><strong>底层机制：</strong>资金尚未清算，直接<mark class="hl">抹除原始授权冻结</mark>。</p>
              <p><strong>到账耗时：</strong>数分钟至数小时恢复额度。</p>
              <p><strong>手续费成本：</strong><mark class="hl">几乎零手续费损耗</mark>。</p>
            </div>
            <div class="rev-col">
              <div class="rev-col__title">隔天退款（Refund）</div>
              <p><strong>时间窗口：</strong>T+1 已完成清算交割之后。</p>
              <p><strong>底层机制：</strong>发起一笔<mark class="hl">全新反向清算交易</mark>重走清结算。</p>
              <p><strong>到账耗时：</strong>通常需 <mark class="hl">3 ~ 7 个工作日</mark>。</p>
              <p><strong>手续费成本：</strong>多数国际渠道<mark class="hl">原交易手续费不退还</mark>。</p>
            </div>
          </div>
          <p class="rev-foot">核心分界点在于商户日终的「请款切日点（Batch Cutoff）」：切日之前仅撤销授权冻结，切日之后则须发起独立反向清算交易。</p>
        `;
      } else if (active === "preauth") {
        const hold = 300;
        const release = hold - bill;
        body.innerHTML = `
          <div style="font-size:0.85rem;line-height:1.72;color:#484e5a;margin-bottom:0.85rem;">
            入住时酒店刷卡预授权冻结 <strong>$${hold}.00</strong>（不入账、不计息）；退房按实际消费完成请款，未用完的额度自动释放。
          </div>
          <div style="display:flex;height:32px;border-radius:4px;overflow:hidden;margin-bottom:0.95rem;font-family:JetBrains Mono;font-size:0.78rem;font-weight:700;color:#ffffff;">
            <div style="width:${(bill / hold) * 100}%;background:#b91c1c;display:flex;align-items:center;justify-content:center;">实扣请款 $${bill}</div>
            <div style="width:${(release / hold) * 100}%;background:#0f766e;display:flex;align-items:center;justify-content:center;">${release > 30 ? "自动释放 $" + release : ""}</div>
          </div>
          <label style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem 0.95rem;background:#fefce8;border:1px solid #eab308;border-radius:4px;font-size:0.82rem;font-weight:600;">
            <span>调节退房实际账单：</span>
            <input type="range" id="revBillSlider" min="100" max="300" step="5" value="${bill}" style="flex:1;accent-color:#b91c1c" />
            <span class="mono">$${bill}.00</span>
          </label>
          <p class="rev-foot">退房最终实扣 <code>$${bill}.00</code>，差额 <code>$${release}.00</code> 自动解冻回卡片额度；超时未请款则 7–30 天自动过期释放。</p>
        `;
        document.getElementById("revBillSlider")?.addEventListener("input", (e) => {
          bill = Number(e.target.value);
          render();
        });
      } else {
        body.innerHTML = `
          <div class="rev-compare-grid">
            <div class="rev-col">
              <div class="rev-col__title">1. 发卡行强制扣款（Dispute）</div>
              <p>持卡人以「盗刷」或「未收到货」向发卡行投诉，发卡行附带 Reason Code 直接从收单行扣回货款。</p>
              <p>收单行立刻冻结商户资金，并额外收取 <mark class="hl">$15–$25 争议处理费</mark>（无论胜诉与否通常不退）。</p>
            </div>
            <div class="rev-col">
              <div class="rev-col__title">2. 商户限时抗辩（Representment）</div>
              <p>商户需在 7–20 天内提交物流签收凭证、IP 匹配与 3DS 认证记录举证反驳。</p>
              <p>若月度拒付率突破卡组织 <mark class="hl">~0.9%–1.0% 红线</mark>，将触发高额罚款甚至被列入 MATCH 行业黑名单。</p>
            </div>
          </div>
        `;
      }
    }

    tabs.forEach((t) =>
      t.addEventListener("click", () => {
        active = t.dataset.rtab;
        render();
      })
    );
    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateInlineBrands();
    initTypewriter();
    initScrollChrome();
    initRealMediaMosaic();
    initLedgerTable();
    initTernaryPlot();
    initReversalCard();
  });
})();
