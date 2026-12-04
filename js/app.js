/* =====================================================================
 * 大模型价格可视化面板 —— 模块化设计
 * 规则实现：
 *  1) cache_write_1h 为空 → 默认显示 5min 数据（斜体+脚注说明）
 *  2) deepseek 高峰/闲时、阿里输入阶梯 → 全部拆开成行/分段；
 *     阿里显式/隐式由「缓存模式」选择器控制（默认隐式；
 *     cache_mode 未标注的模型不受选择影响，始终显示）
 *  3) 未勾选「显示限时折扣价」→ 全部原价；勾选 → 仅显示折扣价
 *     （无折扣数据的条目仍显示原价）；价格模块与套餐模块规则一致
 * ===================================================================== */

/* ---------- 配置模块 ---------- */
const BRAND_COLORS = {
  "智谱":     "#6366f1",
  "阿里":     "#f59e0b",
  "字节":     "#3b82f6",
  "月之暗面": "#a855f7",
  "deepseek": "#10b981",
  "阶跃星辰": "#f43f5e",
  "minimax":  "#14b8a6",
  "腾讯":     "#22c55e",
};

const DIMS = [
  { key: "input",            label: "输入价格" },
  { key: "output",           label: "输出价格" },
  { key: "cache_hit",        label: "缓存命中价格" },
  { key: "cache_storage",    label: "缓存存储价格" },
  { key: "cache_write_5min", label: "缓存写入价格5min" },
  { key: "cache_write_1h",   label: "缓存写入价格1h" },
];

const CYCLE_LABEL = { month: "月付", quarter: "季付", year: "年付" };
const PLAN_TYPE = { personal: "个人版", team: "团队版", enterprise: "企业版" };

/* ---------- 状态模块 ---------- */
const state = {
  showPromo: false,
  planPromo: false,           // 套餐模块「显示限时折扣价」
  cacheMode: "隐式",          // 官方价「缓存模式」：隐式 / 显式 / all
  barDim: "input",
  brands: new Set(),          // 选中的品牌 code；空 = 全部
  models: new Set(),          // 选中的 "brand|model_name"；空 = 全部
  planBrands: new Set(),      // 套餐模块：选中的品牌 code；空 = 全部
  planTypes: new Set(),       // 套餐模块：选中的 plan_type；空 = 全部
};

/* ---------- 工具函数 ---------- */
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"' : "&quot;" }[c]));
const fmt = (v) => {
  if (v === null || v === undefined) return "—";
  return String(Math.round(Number(v) * 1e6) / 1e6);   // 截断浮点噪声（如 6.300000000000001）
};
const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgba = (hex, a) => { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; };
const lighten = (hex, k) => {   // k: 0~1，向白色渐变（阶梯1最深，阶梯N最浅）
  const [r, g, b] = hexToRgb(hex);
  const m = (c) => Math.round(c + (255 - c) * k);
  return `rgb(${m(r)},${m(g)},${m(b)})`;
};

/* =====================================================================
 * 数据模块：把 models.json 拍平成行
 * 每一行 = 品牌 × 模型 × 缓存模式 × 时段 × 输入阶梯 的一个定价条目
 * ===================================================================== */
function promoKey(p) { return `${p.input_range || ""}||${p.time_slot || ""}`; }

function buildRows() {
  const rows = [];
  for (const m of DATA.models) {
    const promoMap = new Map((m.promo || []).map(p => [promoKey(p), p]));
    m.pricing.forEach((p, idx) => {
      const promo = state.showPromo ? promoMap.get(promoKey(p)) : null;
      const src = promo || p;
      const cw1hRaw = src.cache_write_1h;
      rows.push({
        rowId: `${m.id}#${idx}`,
        brand: m.brand_name,
        brandCode: m.brand_code,
        model: m.model_name,
        series: m.series_name,
        cacheMode: m.cache_mode || "",
        contextLen: m.context_len,
        inputRange: p.input_range || "",
        timeSlot: p.time_slot || "",
        input: src.input,
        output: src.output,
        cache_hit: src.cache_hit,
        cache_storage: src.cache_storage,
        cache_write_5min: src.cache_write_5min,
        cache_write_1h: cw1hRaw,          // null → 按规则回退 5min
        cw1hFallback: cw1hRaw === null || cw1hRaw === undefined,
        note: p.note || "",
        isPromo: !!promo,
      });
    });
  }
  return rows;
}

const cw1hValue = (r) => r.cw1hFallback ? r.cache_write_5min : r.cache_write_1h;

const variantLabel = (r) =>
  [r.cacheMode, r.timeSlot, r.inputRange].filter(Boolean).join(" · ");

const fullName = (r) => r.model + (variantLabel(r) ? `（${variantLabel(r)}）` : "");

/* ---------- 过滤模块 ---------- */
function filterRows(rows) {
  return rows.filter(r => {
    const brandOk = state.brands.size === 0 || state.brands.has(r.brandCode);
    const modelOk = state.models.size === 0 || state.models.has(`${r.brandCode}|${r.model}`);
    // 缓存模式：未标注（cacheMode 为空）的模型不受选择影响，始终显示
    const cacheOk = state.cacheMode === "all" || r.cacheMode === "" || r.cacheMode === state.cacheMode;
    return brandOk && modelOk && cacheOk;
  });
}

/* =====================================================================
 * 浮窗模块：单例 tooltip，跟随鼠标，自动防溢出
 * ===================================================================== */
const tooltip = $("#tooltip");
function showTooltip(html, evt) {
  tooltip.innerHTML = html;
  tooltip.hidden = false;
  moveTooltip(evt);
}
function moveTooltip(evt) {
  if (tooltip.hidden) return;
  const pad = 14, w = tooltip.offsetWidth, h = tooltip.offsetHeight;
  let x = evt.clientX + pad, y = evt.clientY + pad;
  if (x + w > innerWidth - 8)  x = evt.clientX - w - pad;
  if (y + h > innerHeight - 8) y = evt.clientY - h - pad;
  tooltip.style.left = x + "px";
  tooltip.style.top = y + "px";
}
function hideTooltip() { tooltip.hidden = true; }

function rowInfoHtml(r) {
  const tags = [r.cacheMode, r.timeSlot, r.inputRange].filter(Boolean);
  return `
    <div class="tt-variant">
      <div class="tt-title">${esc(fullName(r))}${r.isPromo ? '<span class="tt-tag">限时折扣</span>' : ""}</div>
      <div class="tt-row"><span>输入价格</span><span>${fmt(r.input)}</span></div>
      <div class="tt-row"><span>输出价格</span><span>${fmt(r.output)}</span></div>
      <div class="tt-row"><span>缓存命中价格</span><span>${fmt(r.cache_hit)}</span></div>
      <div class="tt-row"><span>缓存存储价格</span><span>${fmt(r.cache_storage)}</span></div>
      <div class="tt-row"><span>缓存写入价格5min</span><span>${fmt(r.cache_write_5min)}</span></div>
      <div class="tt-row"><span>缓存写入价格1h</span><span>${fmt(cw1hValue(r))}${r.cw1hFallback ? ' <span class="tt-note">(按5min计)</span>' : ""}</span></div>
      ${tags.length ? `<div class="tt-note">标签：${esc(tags.join(" / "))} · 上下文 ${esc(r.contextLen || "—")}</div>` : ""}
      ${r.note ? `<div class="tt-note">${esc(r.note)}</div>` : ""}
    </div>`;
}
function brandInfoHtml(brand, rows) {
  return rows.map(rowInfoHtml).join("");
}

/* =====================================================================
 * 渲染模块 1：筛选栏
 * ===================================================================== */
function renderBrandFilters() {
  const box = $("#brandFilters");
  box.innerHTML = DATA.brands.map(b => `
    <span class="chip ${state.brands.has(b.code) ? "active" : ""}" data-brand="${esc(b.code)}">
      ${esc(b.name)}
    </span>`).join("");
  box.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    const code = chip.dataset.brand;
    state.brands.has(code) ? state.brands.delete(code) : state.brands.add(code);
    state.models.clear();                 // 品牌变化时重置模型筛选
    renderAll();
  }));
}

function renderModelFilters() {
  const box = $("#modelFilters");
  // 候选模型：有品牌筛选时只列选中品牌下的模型
  const pool = DATA.models.filter(m => state.brands.size === 0 || state.brands.has(m.brand_code));
  const seen = new Set();
  const items = [];
  for (const m of pool) {
    const key = `${m.brand_code}|${m.model_name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ key, label: m.model_name, brand: m.brand_name });
  }
  box.innerHTML = items.length
    ? items.map(it => `
        <span class="chip ${state.models.has(it.key) ? "active" : ""}" data-model="${esc(it.key)}" title="${esc(it.brand)}">
          ${esc(it.label)}
        </span>`).join("")
    : '<span class="chip dim">（无可用模型）</span>';
  box.querySelectorAll(".chip[data-model]").forEach(chip => chip.addEventListener("click", () => {
    const key = chip.dataset.model;
    state.models.has(key) ? state.models.delete(key) : state.models.add(key);
    renderAll();
  }));
}

/* =====================================================================
 * 渲染模块 2：热力图
 * 行 = 品牌(rowspan) + 模型变体名；列 = 6 个价格维度
 * ===================================================================== */
function heatColor(v, min, max, baseHex) {
  if (v === null || v === undefined || max <= 0) return rgba(baseHex, 0.06);
  if (max === min) return rgba(baseHex, 0.5);
  const lv = Math.log10(Math.max(v, 1e-6)), lmin = Math.log10(Math.max(min, 1e-6)), lmax = Math.log10(Math.max(max, 1e-6));
  const t = Math.min(1, Math.max(0, (lv - lmin) / (lmax - lmin)));
  return rgba(baseHex, 0.10 + 0.72 * t);
}

function renderHeatmap(rows) {
  const table = $("#heatmap");
  // 列范围（对数归一化用）
  const ranges = {};
  for (const d of DIMS) {
    const vals = rows.map(r => d.key === "cache_write_1h" ? cw1hValue(r) : r[d.key]).filter(v => v !== null && v !== undefined);
    ranges[d.key] = { min: Math.min(...vals, 0), max: Math.max(...vals, 1) };
  }

  let html = `<thead><tr><th>品牌</th><th>模型</th>${DIMS.map(d => `<th>${d.label}</th>`).join("")}</tr></thead><tbody>`;

  // 按品牌分组
  const byBrand = new Map();
  for (const r of rows) {
    if (!byBrand.has(r.brandCode)) byBrand.set(r.brandCode, []);
    byBrand.get(r.brandCode).push(r);
  }

  for (const [code, list] of byBrand) {
    list.forEach((r, i) => {
      html += `<tr data-row="${r.rowId}">`;
      if (i === 0) html += `<td class="axis-brand" rowspan="${list.length}" data-brand="${esc(code)}">${esc(r.brand)}</td>`;
      html += `<td class="axis-model" data-row="${r.rowId}"><span>${esc(r.model)}</span>` +
              (variantLabel(r) ? `<span class="variant">${esc(variantLabel(r))}</span>` : "") + `</td>`;
      for (const d of DIMS) {
        const raw = d.key === "cache_write_1h" ? r.cw1hFallback : false;
        const v = d.key === "cache_write_1h" ? cw1hValue(r) : r[d.key];
        const { min, max } = ranges[d.key];
        const style = `background:${heatColor(v, min, max, BRAND_COLORS[code] || "#888")}`;
        html += `<td class="cell ${raw ? "fallback" : ""}" style="${style}" data-row="${r.rowId}">` +
                `${fmt(v)}${r.isPromo ? '<span class="promo-tag">折</span>' : ""}</td>`;
      }
      html += `</tr>`;
    });
  }
  html += `</tbody>`;
  table.innerHTML = html;

  // 行高亮 + 单元格浮窗
  table.querySelectorAll("td.cell, td.axis-model").forEach(cell => {
    const rid = cell.dataset.row;
    cell.addEventListener("mouseenter", (e) => {
      table.querySelectorAll("tr.hl").forEach(tr => tr.classList.remove("hl"));
      const tr = table.querySelector(`tr[data-row="${CSS.escape(rid)}"]`);
      if (tr) tr.classList.add("hl");
      const r = rows.find(x => x.rowId === rid);
      if (r) showTooltip(`<div class="tt-title">${esc(r.brand)} · ${esc(fullName(r))}</div>` + rowInfoHtml(r), e);
    });
    cell.addEventListener("mousemove", moveTooltip);
    cell.addEventListener("mouseleave", () => { hideTooltip(); table.querySelectorAll("tr.hl").forEach(tr => tr.classList.remove("hl")); });
  });

  // 品牌轴浮窗：显示该品牌全部模型的完整信息
  table.querySelectorAll("td.axis-brand").forEach(td => {
    td.addEventListener("mouseenter", (e) => {
      const code = td.dataset.brand;
      const list = rows.filter(r => r.brandCode === code);
      showTooltip(`<div class="tt-title">${esc(list[0]?.brand || code)}（${list.length} 条定价）</div>` + brandInfoHtml(list[0].brand, list), e);
    });
    td.addEventListener("mousemove", moveTooltip);
    td.addEventListener("mouseleave", hideTooltip);
  });

  const fbCount = rows.filter(r => r.cw1hFallback).length;
  $("#heatmapFoot").textContent =
    `共 ${rows.length} 条定价 · 颜色深浅为该列内相对水平（对数刻度）` +
    (fbCount ? ` · ${fbCount} 条「缓存写入价格1h」为空，已按规则回退显示 5min 数据（斜体）` : "") +
    (state.showPromo ? " · 当前展示限时折扣价" : " · 当前展示原价");
}

/* =====================================================================
 * 渲染模块 3：柱状图（单列不换列；阶梯在同一条柱内分段，颜色渐浅）
 * ===================================================================== */
function groupBars(rows) {
  // 分组键：品牌 + 模型 + 缓存模式（时段/输入阶梯作为同一条柱的分段）
  const groups = new Map();
  for (const r of rows) {
    const key = `${r.brandCode}|||${r.model}|||${r.cacheMode}`;
    if (!groups.has(key)) groups.set(key, { brand: r.brand, brandCode: r.brandCode, model: r.model, cacheMode: r.cacheMode, segs: [] });
    groups.get(key).segs.push(r);
  }
  return [...groups.values()];
}

function renderBarChart(rows) {
  const box = $("#barchart");
  const dim = DIMS.find(d => d.key === state.barDim);
  const groups = groupBars(rows);

  if (!groups.length) {
    box.innerHTML = `<div class="barchart-empty">当前筛选条件下没有可展示的数据</div>`;
    $("#barFoot").textContent = "";
    return;
  }

  // 每条柱的取值 = 各分段该维度之和（单分段即其本身）
  const totals = groups.map(g => g.segs.reduce((s, r) => s + (dim.key === "cache_write_1h" ? cw1hValue(r) : (r[dim.key] ?? 0)), 0));
  const max = Math.max(...totals, 1);

  let html = "";
  groups.forEach((g, gi) => {
    const color = BRAND_COLORS[g.brandCode] || "#888";
    const total = totals[gi];
    const pct = (total / max) * 100;
    const n = g.segs.length;
    const variantTxt = [g.cacheMode].filter(Boolean).join(" · ");
    html += `<div class="barrow">
      <div class="blabel" data-tip="${esc(g.brand + " · " + g.model + (variantTxt ? "（" + variantTxt + "）" : ""))}">
        ${esc(g.model)}${variantTxt ? ` <span class="variant">${esc(variantTxt)}</span>` : ""}
      </div>
      <div class="track" style="flex:0 0 calc(${pct.toFixed(2)}% - 0px)">`;
    g.segs.forEach((r, si) => {
      const v = dim.key === "cache_write_1h" ? cw1hValue(r) : r[dim.key];
      const segPct = total > 0 ? (v / total) * 100 : 0;
      // 阶梯 1 → N 颜色渐浅
      const segColor = n === 1 ? color : lighten(color, 0.55 * (si / (n - 1)));
      const label = n > 1 ? `${fmt(v)}` : "";
      html += `<div class="seg" data-seg="${r.rowId}" style="width:${segPct.toFixed(2)}%;background:${segColor}"
                 title="">${label}</div>`;
    });
    html += `</div></div>`;
  });
  box.innerHTML = html;

  // 分段浮窗：显示该分段对应模型的全部信息
  const allRows = rows;
  box.querySelectorAll(".seg").forEach(seg => {
    seg.addEventListener("mouseenter", (e) => {
      const r = allRows.find(x => x.rowId === seg.dataset.seg);
      if (r) showTooltip(`<div class="tt-title">${esc(r.brand)} · ${esc(fullName(r))}</div>${rowInfoHtml(r)}`, e);
    });
    seg.addEventListener("mousemove", moveTooltip);
    seg.addEventListener("mouseleave", hideTooltip);
  });
  // 标签浮窗
  box.querySelectorAll(".blabel").forEach(lab => {
    lab.addEventListener("mouseenter", (e) => showTooltip(`<div class="tt-title">${esc(lab.dataset.tip || "")}</div>`, e));
    lab.addEventListener("mousemove", moveTooltip);
    lab.addEventListener("mouseleave", hideTooltip);
  });

  const segNote = groups.some(g => g.segs.length > 1)
    ? " · 含阶梯/时段/输入区间的模型已合并为一条柱，分段颜色由深至浅表示阶梯1→N" : "";
  $("#barFoot").textContent = `维度：${dim.label} · 条柱数 ${groups.length}${segNote}`;
}

function renderLegend() {
  const codesInData = [...new Set(DATA.models.map(m => m.brand_code))];
  $("#brandLegend").innerHTML = codesInData.map(c =>
    `<span class="lg"><span class="sw" style="background:${BRAND_COLORS[c] || "#888"}"></span>${esc(c)}</span>`).join("");
}

/* =====================================================================
 * 渲染模块 4：订阅套餐表（含品牌 / 类型筛选）
 * ===================================================================== */
const PLAN_TYPES = Object.keys(PLAN_TYPE);   // personal / team / enterprise

function filterPlans() {
  return DATA.plans.filter(p => {
    const brandOk = state.planBrands.size === 0 || state.planBrands.has(p.brand_code);
    const typeOk = state.planTypes.size === 0 || state.planTypes.has(p.plan_type);
    return brandOk && typeOk;
  });
}

function renderPlanFilters() {
  const brandBox = $("#planBrandFilters");
  brandBox.innerHTML = DATA.brands.map(b => `
    <span class="chip ${state.planBrands.has(b.code) ? "active" : ""}" data-pbrand="${esc(b.code)}">
      ${esc(b.name)}
    </span>`).join("");
  brandBox.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    const code = chip.dataset.pbrand;
    state.planBrands.has(code) ? state.planBrands.delete(code) : state.planBrands.add(code);
    renderPlanFilters();
    renderPlans();
  }));

  const typeBox = $("#planTypeFilters");
  typeBox.innerHTML = PLAN_TYPES.map(t => `
    <span class="chip ${state.planTypes.has(t) ? "active" : ""}" data-ptype="${esc(t)}">
      ${PLAN_TYPE[t]}
    </span>`).join("");
  typeBox.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    const t = chip.dataset.ptype;
    state.planTypes.has(t) ? state.planTypes.delete(t) : state.planTypes.add(t);
    renderPlanFilters();
    renderPlans();
  }));
}

function renderPlans() {
  const plans = filterPlans();
  if (!plans.length) {
    $("#planTable").innerHTML = `
      <thead><tr><th>品牌</th><th>套餐</th><th>类型</th><th>额度</th><th>月付</th><th>季付</th><th>年付</th><th>备注</th></tr></thead>
      <tbody><tr><td colspan="8" style="padding:24px;color:#7a88a6">当前筛选条件下没有匹配的套餐</td></tr></tbody>`;
    $("#planFoot").textContent = "无匹配结果，请调整筛选条件";
    return;
  }
  const rows = plans.map(p => {
    const priceOf = (cycle) => {
      const pr = p.prices.find(x => x.cycle === cycle);
      if (!pr) return "—";
      // 与官方价模块规则一致：勾选后仅显示折扣价（划线原价作参照）；无折扣 → 原价
      if (state.planPromo && pr.promo !== null && pr.promo !== undefined)
        return `<span class="strike">${pr.list}</span> <span class="promo-price">${pr.promo}</span>`;
      return `${pr.list}`;
    };
    const credits = p.credits_text
      ? esc(p.credits_text)
      : (p.credits_value !== null ? `${Number(p.credits_value).toLocaleString()} ${esc(p.credits_unit || "")}` : "—");
    return `<tr>
      <td>${esc(p.brand_name)}</td>
      <td style="text-align:left">${esc(p.plan_name)}</td>
      <td><span class="type-pill">${PLAN_TYPE[p.plan_type] || esc(p.plan_type)}</span></td>
      <td style="text-align:left;white-space:normal;min-width:180px">${credits}</td>
      <td>${priceOf("month")}</td>
      <td>${priceOf("quarter")}</td>
      <td>${priceOf("year")}</td>
      <td style="text-align:left;white-space:normal">${esc(p.remark || "")}</td>
    </tr>`;
  }).join("");
  $("#planTable").innerHTML = `
    <thead><tr><th>品牌</th><th>套餐</th><th>类型</th><th>额度</th><th>月付</th><th>季付</th><th>年付</th><th>备注</th></tr></thead>
    <tbody>${rows}</tbody>`;

  const promoCnt = plans.filter(p => p.prices.some(x => x.promo !== null && x.promo !== undefined)).length;
  $("#planFoot").textContent =
    `当前筛选下共 ${plans.length} 个套餐，其中 ${promoCnt} 个含限时折扣` +
    (state.planPromo
      ? " · 当前展示折扣价（划线为原价），无折扣的套餐仍显示原价"
      : " · 当前展示原价；勾选右上角「显示限时折扣价」可切换为折扣价");
}

/* =====================================================================
 * 控制器模块
 * ===================================================================== */
function renderAll() {
  renderBrandFilters();
  renderModelFilters();
  const rows = filterRows(buildRows());
  renderHeatmap(rows);
  renderBarChart(rows);
}

function init() {
  // 维度选择器
  $("#barDim").innerHTML = DIMS.map(d => `<option value="${d.key}">${d.label}</option>`).join("");
  $("#barDim").addEventListener("change", (e) => { state.barDim = e.target.value; renderAll(); });

  // 折扣开关（官方价模块）
  const toggle = $("#promoToggle");
  toggle.addEventListener("change", () => {
    state.showPromo = toggle.checked;
    toggle.closest(".promo-toggle").classList.toggle("on", toggle.checked);
    renderAll();
  });

  // 缓存模式选择（官方价模块）
  $("#cacheModeSel").addEventListener("change", (e) => {
    state.cacheMode = e.target.value;
    renderAll();
  });

  // 折扣开关（套餐模块，规则与官方价一致）
  const planToggle = $("#planPromoToggle");
  planToggle.addEventListener("change", () => {
    state.planPromo = planToggle.checked;
    planToggle.closest(".promo-toggle").classList.toggle("on", planToggle.checked);
    renderPlans();
  });

  renderLegend();
  renderAll();
  renderPlanFilters();
  renderPlans();
}

document.addEventListener("DOMContentLoaded", init);