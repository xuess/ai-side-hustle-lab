#!/usr/bin/env node
/**
 * 抓取资产配置专题需要的公开数据（免费接口，无需 key）：
 * 1. 指数估值：韭圈儿公开 API（PE/PB/股息率/风险溢价及历史分位）
 * 2. 场外基金：天天基金基金档案「费率/购买信息」页面（费率、限购、状态、规模）
 *
 * 输出：
 *   public/data/asset-data.json
 *   public/data/asset-data.js   (window.ASSET_DATA = ...)
 *
 * 用法：npm run data:refresh
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT, 'public/data');

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const TIMEOUT_MS = 20000;
const CONCURRENCY = 6;

const SOURCES = [
  {
    name: '韭圈儿指数估值',
    url: 'https://funddb.cn/',
    api: 'https://ai2.jiucaishuo.com/api/index-valuation',
    note: 'PE/PB/股息率/风险溢价及近 10 年历史分位；免费公开接口，无需 key。',
  },
  {
    name: '天天基金基金档案',
    url: 'https://fundf10.eastmoney.com/',
    api: 'https://fundf10.eastmoney.com/jjfl_{code}.html',
    note: '基金费率、申购状态、单日限额、起购金额、规模等；免费公开页面。',
  },
  {
    name: '东方财富中美国债收益率',
    url: 'https://data.eastmoney.com/cjsj/zmgzsyl.html',
    api: 'https://datacenter.eastmoney.com/api/data/get?type=RPTA_WEB_TREASURYYIELD',
    note: '中国/美国国债收益率曲线最新值，用于债券票息/久期与风险溢价参考；免费公开接口。',
  },
];

/** 估值面板关注的指数（代码与韭圈儿一致） */
const INDEX_TARGETS = [
  { code: '000300.SH', name: '沪深300', category: 'A股宽基', role: 'A股核心宽基' },
  { code: '000905.SH', name: '中证500', category: 'A股宽基', role: 'A股中盘' },
  { code: '000852.SH', name: '中证1000', category: 'A股宽基', role: 'A股小盘' },
  { code: '000922.CSI', name: '中证红利', category: 'A股策略', role: '高股息/价值' },
  { code: 'HSI.HI', name: '恒生指数', category: '港股', role: '港股大盘' },
  {
    code: 'HSTECH.HI',
    name: '恒生科技',
    category: '港股',
    role: '港股科技',
    historyNote: '指数 2020-07 发布，历史分位仅约 5-6 年，分位参考性弱于 10 年数据',
  },
  { code: 'SPX.GI', name: '标普500', category: '美股', role: '美股大盘' },
  { code: 'NDX.GI', name: '纳斯达克100', category: '美股', role: '美股科技' },
];

/** 基金池分组：每组对应一个指数/资产角色 */
const GROUPS = [
  { key: 'cn_300', name: '沪深300', category: 'A股宽基', indexCode: '000300.SH', role: 'A股核心', note: '' },
  { key: 'cn_500', name: '中证500', category: 'A股宽基', indexCode: '000905.SH', role: 'A股中盘', note: '' },
  { key: 'cn_1000', name: '中证1000', category: 'A股宽基', indexCode: '000852.SH', role: 'A股小盘', note: '' },
  { key: 'cn_dividend', name: '中证红利', category: 'A股策略', indexCode: '000922.CSI', role: '高股息/价值', note: '' },
  { key: 'hk_hsi', name: '恒生指数', category: '港股', indexCode: 'HSI.HI', role: '港股大盘', note: '' },
  { key: 'hk_hstech', name: '恒生科技', category: '港股', indexCode: 'HSTECH.HI', role: '港股科技', note: '' },
  { key: 'us_sp500', name: '标普500', category: '美股QDII', indexCode: 'SPX.GI', role: '美股大盘', note: '' },
  { key: 'us_ndx', name: '纳斯达克100', category: '美股QDII', indexCode: 'NDX.GI', role: '美股科技', note: '' },
  { key: 'bond_rate', name: '中债7-10年国开债', category: '债券', indexCode: '', role: '利率债/久期', note: '' },
  { key: 'bond_short', name: '短债', category: '债券', indexCode: '', role: '中短债/流动性', note: '' },
  { key: 'cash', name: '现金/货币', category: '现金', indexCode: '', role: '现金管理', note: '' },
  { key: 'gold', name: '黄金', category: '黄金', indexCode: '', role: '黄金ETF联接', note: '' },
];

/**
 * 候选基金（场外）。每对 A/C 优先选同一只基金的不同份额类别，便于比较费率。
 * 这是示例候选池，不是推荐；规模、费率、限购会变，以最新页面为准。
 */
const PAIRS = [
  {
    id: 'cn_300_efund',
    group: 'cn_300',
    label: '易方达沪深300ETF联接',
    primary: true,
    funds: [
      { code: '110020', cls: 'A' },
      { code: '007339', cls: 'C' },
    ],
  },
  {
    id: 'cn_500_nf',
    group: 'cn_500',
    label: '南方中证500ETF联接(LOF)',
    primary: true,
    funds: [
      { code: '160119', cls: 'A' },
      { code: '004348', cls: 'C' },
    ],
  },
  {
    id: 'cn_1000_efund',
    group: 'cn_1000',
    label: '易方达中证1000ETF联接',
    primary: true,
    funds: [
      { code: '016630', cls: 'A' },
      { code: '016631', cls: 'C' },
    ],
  },
  {
    id: 'cn_dividend_efund',
    group: 'cn_dividend',
    label: '易方达中证红利ETF联接',
    primary: true,
    funds: [
      { code: '009051', cls: 'A' },
      { code: '009052', cls: 'C' },
    ],
  },
  {
    id: 'cn_dividend_zs',
    group: 'cn_dividend',
    label: '招商中证红利ETF联接',
    primary: false,
    funds: [
      { code: '012643', cls: 'A' },
      { code: '012644', cls: 'C' },
    ],
  },
  {
    id: 'hk_hsi_hx',
    group: 'hk_hsi',
    label: '华夏沪港通恒生ETF联接',
    primary: true,
    funds: [
      { code: '000948', cls: 'A' },
      { code: '005734', cls: 'C' },
    ],
  },
  {
    id: 'hk_hstech_nf',
    group: 'hk_hstech',
    label: '南方恒生科技ETF联接',
    primary: true,
    funds: [
      { code: '020988', cls: 'A' },
      { code: '020989', cls: 'C' },
    ],
  },
  {
    id: 'hk_hstech_efund',
    group: 'hk_hstech',
    label: '易方达恒生科技ETF联接',
    primary: false,
    funds: [
      { code: '013308', cls: 'A' },
      { code: '013309', cls: 'C' },
    ],
  },
  {
    id: 'us_sp500_bs',
    group: 'us_sp500',
    label: '博时标普500ETF联接',
    primary: true,
    funds: [
      { code: '050025', cls: 'A' },
      { code: '006075', cls: 'C' },
    ],
  },
  {
    id: 'us_sp500_mg',
    group: 'us_sp500',
    label: '摩根标普500指数(QDII)',
    primary: false,
    funds: [
      { code: '017641', cls: 'A' },
      { code: '019305', cls: 'C' },
    ],
  },
  {
    id: 'us_sp500_efund',
    group: 'us_sp500',
    label: '易方达标普500指数(QDII)',
    primary: false,
    funds: [
      { code: '161125', cls: 'A' },
      { code: '012860', cls: 'C' },
    ],
  },
  {
    id: 'us_ndx_gf',
    group: 'us_ndx',
    label: '广发纳斯达克100ETF联接(QDII)',
    primary: true,
    funds: [
      { code: '270042', cls: 'A' },
      { code: '006479', cls: 'C' },
    ],
  },
  {
    id: 'us_ndx_mg',
    group: 'us_ndx',
    label: '摩根纳斯达克100指数(QDII)',
    primary: false,
    funds: [
      { code: '019172', cls: 'A' },
      { code: '019173', cls: 'C' },
    ],
  },
  {
    id: 'us_ndx_nf',
    group: 'us_ndx',
    label: '南方纳斯达克100指数(QDII)',
    primary: false,
    funds: [
      { code: '016452', cls: 'A' },
      { code: '016453', cls: 'C' },
    ],
  },
  {
    id: 'bond_rate_efund',
    group: 'bond_rate',
    label: '易方达中债7-10年期国开行债券指数',
    primary: true,
    funds: [
      { code: '003358', cls: 'A' },
      { code: '009803', cls: 'C' },
    ],
  },
  {
    id: 'bond_short_hx',
    group: 'bond_short',
    label: '华夏短债债券',
    primary: true,
    funds: [
      { code: '004672', cls: 'A' },
      { code: '004673', cls: 'C' },
    ],
  },
  {
    id: 'cash_cd_nf',
    group: 'cash',
    label: '南方中证同业存单AAA指数7天持有',
    primary: true,
    funds: [{ code: '014430', cls: 'A', note: '7 天持有期：7 天内不可赎回' }],
  },
  {
    id: 'cash_yeb',
    group: 'cash',
    label: '天弘余额宝货币',
    primary: false,
    funds: [{ code: '000198', cls: '货币' }],
  },
  {
    id: 'gold_icbc',
    group: 'gold',
    label: '工银黄金ETF联接',
    primary: true,
    funds: [
      { code: '008142', cls: 'A' },
      { code: '008143', cls: 'C' },
    ],
  },
];

/* ----------------------------- 工具函数 ----------------------------- */

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchText(url, { headers = {}, tries = 4 } = {}) {
  let lastErr;
  for (let attempt = 0; attempt < tries; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': UA,
          Accept: '*/*',
          ...headers,
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const text = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (text.length < 200) throw new Error(`响应过短 (${text.length} bytes)`);
      return text;
    } catch (err) {
      lastErr = err;
      if (attempt < tries - 1) await sleep(700 * (attempt + 1));
    }
  }
  throw new Error(`请求失败 ${url}: ${lastErr?.message || lastErr}`);
}

async function runPool(items, worker, concurrency = CONCURRENCY) {
  const results = new Array(items.length);
  let cursor = 0;
  async function runner() {
    for (;;) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, runner));
  return results;
}

function decodeHtml(s) {
  return String(s)
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function stripTags(html) {
  return decodeHtml(
    String(html)
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanCell(html) {
  return decodeHtml(String(html).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function parseHtmlTables(html) {
  const tables = [];
  const tableRe = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  let tm;
  while ((tm = tableRe.exec(html))) {
    const rows = [];
    const trRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let trm;
    while ((trm = trRe.exec(tm[1]))) {
      const cells = [];
      const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
      let cm;
      while ((cm = cellRe.exec(trm[1]))) cells.push(cleanCell(cm[1]));
      if (cells.length) rows.push(cells);
    }
    if (rows.length) tables.push(rows);
  }
  return tables;
}

function round(n, digits = 2) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return null;
  const f = 10 ** digits;
  return Math.round(Number(n) * f) / f;
}

function parseFeeValue(text) {
  if (!text) return { ratePct: null, fixedYuan: null };
  const pct = text.match(/([\d.]+)\s*%/);
  if (pct) return { ratePct: Number(pct[1]), fixedYuan: null };
  const fixed = text.match(/每笔\s*([\d,.]+)\s*元/);
  if (fixed) return { ratePct: null, fixedYuan: Number(fixed[1].replace(/,/g, '')) };
  if (/^0(\.0+)?\s*%?$/.test(text.trim())) return { ratePct: 0, fixedYuan: null };
  return { ratePct: null, fixedYuan: null };
}

function formatBeijing(date) {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
    .formatToParts(date)
    .reduce((acc, part) => {
      acc[part.type] = part.value;
      return acc;
    }, {});
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}（北京时间）`;
}

function amountToYuan(num, unit) {
  const n = Number(num);
  if (unit === '亿') return n * 1e8;
  if (unit === '万') return n * 1e4;
  return n;
}

function parseAmountRange(label) {
  const s = String(label || '').replace(/\s+/g, '');
  if (!s || s === '---' || s.includes('不限')) return { minYuan: 0, maxYuan: null };
  const unitMap = { 亿: '亿', 万: '万', 元: '元' };
  const lower = s.match(/(?:大于等于|不小于|≥)\s*([\d.]+)\s*(亿|万|元)/);
  const upperLt = s.match(/(?:小于|低于|<)\s*(?:等于)?\s*([\d.]+)\s*(亿|万|元)/);
  const upperLe = s.match(/小于等于\s*([\d.]+)\s*(亿|万|元)/);
  let minYuan = 0;
  let maxYuan = null;
  if (lower) minYuan = amountToYuan(lower[1], unitMap[lower[2]]);
  if (upperLe) maxYuan = amountToYuan(upperLe[1], unitMap[upperLe[2]]);
  else if (upperLt) {
    const isStrict = /小于(?!等于)/.test(upperLt[0]) || upperLt[0].startsWith('<');
    const val = amountToYuan(upperLt[1], unitMap[upperLt[2]]);
    maxYuan = isStrict ? val - 0.01 : val;
  }
  return { minYuan, maxYuan };
}

function unitToDays(num, unit) {
  const n = Number(num);
  if (unit === '年') return n * 365;
  if (unit === '月') return n * 30;
  if (unit === '周') return n * 7;
  return n;
}

function parseDaysRange(label) {
  const s = String(label || '').replace(/\s+/g, '');
  if (!s || s === '---' || s.includes('不收取')) return { minDays: 0, maxDays: null };
  const numUnit = '([\\d.]+)\\s*(年|月|周|天|日)';
  const lower = s.match(new RegExp(`(?:大于等于|不小于|≥)\\s*${numUnit}`));
  const upperLe = s.match(new RegExp(`小于等于\\s*${numUnit}`));
  const upperLt = s.match(new RegExp(`小于(?!等于)\\s*${numUnit}`));
  let minDays = 0;
  let maxDays = null;
  if (lower) minDays = unitToDays(lower[1], lower[2] === '日' ? '天' : lower[2]);
  if (upperLe) maxDays = unitToDays(upperLe[1], upperLe[2] === '日' ? '天' : upperLe[2]);
  else if (upperLt) maxDays = unitToDays(upperLt[1], upperLt[2] === '日' ? '天' : upperLt[2]) - 1;
  return { minDays: Math.round(minDays), maxDays: maxDays === null ? null : Math.round(maxDays) };
}

function parseTierFeeCell(cell) {
  const parts = String(cell || '')
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    const original = parseFeeValue(parts[0]);
    const current = parseFeeValue(parts[1]);
    return {
      currentRatePct: current.ratePct,
      currentFixedYuan: current.fixedYuan,
      originalRatePct: original.ratePct,
      originalFixedYuan: original.fixedYuan,
    };
  }
  const only = parseFeeValue(parts[0] || '');
  return {
    currentRatePct: only.ratePct,
    currentFixedYuan: only.fixedYuan,
    originalRatePct: only.ratePct,
    originalFixedYuan: only.fixedYuan,
  };
}

function parseMoneyYuan(text) {
  const s = String(text || '').replace(/\s+/g, '').replace(/,/g, '');
  if (!s || s === '无限额' || s === '---' || s === '—') return null;
  const m = s.match(/([\d.]+)\s*(亿|万)?元/);
  if (!m) return null;
  return amountToYuan(m[1], m[2] || '元');
}

/* ----------------------------- 抓取基金 ----------------------------- */

function parseFundHtml(code, html) {
  const tables = parseHtmlTables(html);
  const text = stripTags(html);
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  let name = '';
  if (titleMatch) {
    const t = decodeHtml(titleMatch[1]).trim();
    const m = t.match(/^(.+?)\(\d+\)基金费率/);
    name = m ? m[1].trim() : t.split('_')[0].trim();
  }

  // 状态：从购买信息区读取，避免抓到导航栏文字
  const statusM = text.match(/申购状态\s+(\S+)\s+赎回状态\s+(\S+)\s+定投状态\s+(\S+)/);
  const purchaseStatus = statusM ? statusM[1] : '';
  const redeemStatus = statusM ? statusM[2] : '';
  const sipStatus = statusM ? statusM[3] : '';

  const limitM = text.match(/日累计申购限额\s+(无限额|[\d.,]+(?:万|亿)?元)/);
  const dailyLimitText = limitM ? limitM[1] : '';
  const dailyLimitYuan = parseMoneyYuan(dailyLimitText);
  const minPurchaseM = text.match(/申购起点\s+([\d.]+元|---)/);
  const minSipM = text.match(/定投起点\s+([\d.]+元|---)/);
  const confirmBuyM = text.match(/买入确认日\s+(T\+\d+)/);
  const confirmSellM = text.match(/卖出确认日\s+(T\+\d+)/);

  const scaleM = text.match(/净资产规模：\s*([\d,.]+)\s*亿元/);
  const scaleDateM = text.match(/截止至：\s*([\d-]+)/);
  const typeM = text.match(/类型：\s*([^\s，。]+(?:\s*-\s*[^\s，。]+)?)/);
  const managerM = text.match(/管理人：\s*([^\s]+)/);
  const estM = text.match(/成立日期：\s*([\d-]+)/);
  const noTiantian = text.includes('该基金尚未开通天天基金代销') || text.includes('暂无相关数据');

  // 费率表：管理费/托管费/销售服务费
  const fees = { mgmtPct: 0, custodyPct: 0, salesPct: 0 };
  for (const rows of tables) {
    const flat = rows.flat().join(' ');
    if (flat.includes('管理费率') && flat.includes('托管费率') && flat.includes('销售服务费率')) {
      const getPct = (label) => {
        for (const row of rows) {
          for (let i = 0; i < row.length - 1; i += 1) {
            if (row[i].includes(label)) {
              const m = row[i + 1].match(/([\d.]+)\s*%/);
              if (m) return Number(m[1]);
            }
          }
        }
        return 0;
      };
      fees.mgmtPct = getPct('管理费率');
      fees.custodyPct = getPct('托管费率');
      fees.salesPct = getPct('销售服务费率');
      break;
    }
  }

  // 申购费率表：优先使用带「天天基金优惠费率」的折扣表
  const amountTables = tables.filter((rows) => rows.some((row) => row.join(' ').includes('适用金额')));
  const discountTable = amountTables.find((rows) =>
    rows.some((row) => row.join(' ').includes('原费率') || row.join(' ').includes('优惠费率')),
  );
  const plainTable = amountTables.find((rows) =>
    rows.some((row) => row.some((c) => c.trim() === '费率')) && !rows.some((row) => row.join(' ').includes('原费率')),
  );
  const purchaseTable = discountTable || plainTable || amountTables[0] || [];
  const purchaseTiers = [];
  for (const row of purchaseTable) {
    if (!row || row.length < 2) continue;
    if (row[0].includes('适用金额')) continue;
    const { minYuan, maxYuan } = parseAmountRange(row[0]);
    const cell = row[1];
    const feesCell = parseTierFeeCell(cell);
    if (feesCell.currentRatePct === null && feesCell.currentFixedYuan === null) continue;
    purchaseTiers.push({
      label: row[0].trim() || '全部金额',
      minYuan,
      maxYuan,
      currentRatePct: feesCell.currentRatePct,
      currentFixedYuan: feesCell.currentFixedYuan,
      originalRatePct: feesCell.originalRatePct,
      originalFixedYuan: feesCell.originalFixedYuan,
    });
  }
  if (!purchaseTiers.length) {
    purchaseTiers.push({
      label: '全部金额',
      minYuan: 0,
      maxYuan: null,
      currentRatePct: 0,
      currentFixedYuan: null,
      originalRatePct: 0,
      originalFixedYuan: null,
    });
  }

  // 赎回费率表
  const redeemTable =
    tables.find((rows) => rows.some((row) => row.join(' ').includes('适用期限')) && rows.some((row) => row.join(' ').includes('赎回费率'))) || [];
  const redeemTiers = [];
  let specialRedeemNote = '';
  for (const row of redeemTable) {
    if (!row || row.length < 2) continue;
    if (row[0].includes('适用期限') || row.join(' ').includes('赎回费率')) {
      if (row[0].includes('适用期限')) continue;
    }
    const label = row[0].trim();
    if (!label) continue;
    const rateM = String(row[1]).match(/([\d.]+)\s*%/);
    if (!rateM) continue;
    const ratePct = Number(rateM[1]);
    if (label.length > 40) {
      // 货币基金等特殊条款，只记录备注，不作为常规档位
      if (ratePct > 0) specialRedeemNote = '强制赎回费等特殊条款以基金合同为准';
      continue;
    }
    const { minDays, maxDays } = parseDaysRange(label);
    redeemTiers.push({ label, minDays, maxDays, ratePct });
  }
  if (!redeemTiers.length) {
    redeemTiers.push({ label: '持有期', minDays: 0, maxDays: null, ratePct: 0 });
  }
  redeemTiers.sort((a, b) => a.minDays - b.minDays);

  const out = {
    code,
    name,
    type: typeM ? typeM[1].trim() : '',
    manager: managerM ? managerM[1].trim() : '',
    established: estM ? estM[1] : '',
    scaleYi: scaleM ? Number(scaleM[1].replace(/,/g, '')) : null,
    scaleDate: scaleDateM ? scaleDateM[1] : '',
    purchaseStatus: purchaseStatus || '未知',
    redeemStatus: redeemStatus || '未知',
    sipStatus: sipStatus || '未知',
    sipSupported: sipStatus.includes('支持'),
    dailyLimitText: dailyLimitText || '—',
    dailyLimitYuan,
    minPurchaseText: minPurchaseM ? minPurchaseM[1] : '—',
    minPurchaseYuan: minPurchaseM && minPurchaseM[1] !== '---' ? Number(minPurchaseM[1].replace('元', '')) : null,
    minSipText: minSipM ? minSipM[1] : '—',
    confirmBuy: confirmBuyM ? confirmBuyM[1] : '',
    confirmSell: confirmSellM ? confirmSellM[1] : '',
    fees: {
      mgmtPct: round(fees.mgmtPct, 3),
      custodyPct: round(fees.custodyPct, 3),
      salesPct: round(fees.salesPct, 3),
      opPct: round(fees.mgmtPct + fees.custodyPct + fees.salesPct, 3),
    },
    purchaseTiers,
    purchaseHasDiscount: Boolean(discountTable),
    redeemTiers,
    specialRedeemNote,
    platformNote: noTiantian ? '天天基金未代销/无代销数据；限额与费率以实际销售平台（如支付宝、银行）为准' : '',
    sourceUrl: `https://fundf10.eastmoney.com/jjfl_${code}.html`,
    fetchedAt: new Date().toISOString(),
  };
  return out;
}

async function fetchFund(code) {
  const url = `https://fundf10.eastmoney.com/jjfl_${code}.html`;
  let lastErr;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const html = await fetchText(url, { tries: 2 });
      if (html.length < 5000) throw new Error(`页面过短 ${html.length}`);
      return parseFundHtml(code, html);
    } catch (err) {
      lastErr = err;
      await sleep(600 * (attempt + 1));
    }
  }
  throw new Error(`抓取基金 ${code} 失败: ${lastErr?.message || lastErr}`);
}

/* ----------------------------- 抓取估值 ----------------------------- */

const FUNDDB_HEADERS = {
  Origin: 'https://funddb.cn',
  Referer: 'https://funddb.cn/',
};

async function fetchJson(url) {
  const text = await fetchText(url, { headers: FUNDDB_HEADERS, tries: 4 });
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`JSON 解析失败 ${url}: ${err.message}`);
  }
}

async function fetchValuations() {
  const categoryRows = [];
  for (const category of ['jx', 'gm', 'jw']) {
    const data = await fetchJson(
      `https://ai2.jiucaishuo.com/api/index-valuation?category=${encodeURIComponent(category)}`,
    );
    if (Array.isArray(data.rows)) categoryRows.push(...data.rows);
  }
  const rowByCode = new Map();
  for (const row of categoryRows) {
    if (row?.code && !rowByCode.has(row.code)) rowByCode.set(row.code, row);
  }

  const details = await runPool(
    INDEX_TARGETS,
    async (target) => {
      const detail = await fetchJson(
        `https://ai2.jiucaishuo.com/api/index-valuation/detail?code=${encodeURIComponent(target.code)}`,
      );
      return detail;
    },
    4,
  );

  return INDEX_TARGETS.map((target, index) => {
    const row = rowByCode.get(target.code) || {};
    const detail = details[index] || {};
    const table = Array.isArray(detail.table) ? detail.table : [];
    const metric = (name) => table.find((item) => item.name === name) || {};
    const peRow = metric('市盈率');
    const pbRow = metric('市净率');
    const divRow = metric('股息率');
    const erpRow = metric('风险溢价(差值)');
    const erpRatioRow = metric('风险溢价(比值)');
    const closeRow = metric('收盘价');
    const header = detail.header || {};
    return {
      code: target.code,
      name: target.name,
      category: target.category,
      role: target.role,
      historyNote: target.historyNote || '',
      pe: round(peRow.latest ?? row.pe, 2),
      pePct: round(peRow.percent ?? row.pe_pct, 1),
      pb: round(pbRow.latest ?? row.pb, 2),
      pbPct: round(pbRow.percent ?? row.pb_pct, 1),
      dividendYield: round(divRow.latest ?? row.xilv, 2),
      erp: round(erpRow.latest, 2),
      erpPct: round(erpRow.percent, 1),
      erpRatio: round(erpRatioRow.latest, 2),
      erpRatioPct: round(erpRatioRow.percent, 1),
      close: round(closeRow.latest, 2),
      ytd: round(row.ytd, 2),
      rawLabel: row.desc || '',
      updateDate: row.update_time || '',
      insufficientHistory: Boolean(row.insufficient),
      historyStart: row.start_date || '',
      detailLevel: header.level_desc || '',
      sourceStatusText: detail.status_text || '',
    };
  });
}

/* ----------------------------- 宏观利率 ----------------------------- */

async function fetchMacro() {
  const url =
    'https://datacenter.eastmoney.com/api/data/get?type=RPTA_WEB_TREASURYYIELD&sty=ALL&st=SOLAR_DATE&sr=-1&token=894050c76af8597a853f5b408b759f5d&p=1&ps=3&pageNo=1&pageNum=1';
  const text = await fetchText(url, { tries: 4 });
  const json = JSON.parse(text);
  const rows = json?.result?.data || [];
  const row = rows.find((r) => r && r.SOLAR_DATE) || {};
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? round(v, 4) : null);
  return {
    date: String(row.SOLAR_DATE || '').slice(0, 10),
    china2y: num(row.EMM00588704),
    china5y: num(row.EMM00166462),
    china10y: num(row.EMM00166466),
    china30y: num(row.EMM00166469),
    chinaSpread10_2: num(row.EMM01276014),
    us2y: num(row.EMG00001306),
    us5y: num(row.EMG00001308),
    us10y: num(row.EMG00001310),
    us30y: num(row.EMG00001312),
    usSpread10_2: num(row.EMG01339436),
  };
}

/* ----------------------------- 主流程 ----------------------------- */

async function main() {
  console.log('→ 抓取中美国债收益率（东方财富）…');
  const macro = await fetchMacro();
  console.log(
    `  中国10Y=${macro.china10y}% 美国10Y=${macro.us10y}% 日期=${macro.date}`,
  );

  console.log('→ 抓取指数估值（韭圈儿）…');
  const valuations = await fetchValuations();
  for (const v of valuations) {
    console.log(
      `  ${v.code.padEnd(11)} ${v.name.padEnd(7)} PE=${v.pe} (${v.pePct}%) PB=${v.pb} (${v.pbPct}%) ERP=${v.erp} (${v.erpPct}%) ${v.updateDate}`,
    );
  }

  const pairMeta = new Map();
  const fundMeta = [];
  for (const pair of PAIRS) {
    pairMeta.set(pair.id, {
      id: pair.id,
      group: pair.group,
      label: pair.label,
      primary: Boolean(pair.primary),
      aCode: pair.funds.find((f) => f.cls === 'A')?.code || pair.funds[0]?.code || null,
      cCode: pair.funds.find((f) => f.cls === 'C')?.code || null,
    });
    for (const fund of pair.funds) {
      fundMeta.push({
        code: fund.code,
        pairId: pair.id,
        group: pair.group,
        shareClass: fund.cls,
        catalogNote: fund.note || '',
      });
    }
  }

  console.log(`→ 抓取 ${fundMeta.length} 只候选基金（天天基金档案）…`);
  const parsedFunds = await runPool(
    fundMeta,
    async (meta) => {
      const fund = await fetchFund(meta.code);
      return { ...fund, ...meta };
    },
    CONCURRENCY,
  );

  const funds = parsedFunds.sort((a, b) => {
    const pairOrder = [...pairMeta.keys()];
    const pa = pairOrder.indexOf(a.pairId);
    const pb = pairOrder.indexOf(b.pairId);
    if (pa !== pb) return pa - pb;
    return (a.shareClass === 'A' ? 0 : 1) - (b.shareClass === 'A' ? 0 : 1);
  });

  for (const f of funds) {
    console.log(
      `  ${f.code} ${f.shareClass.padEnd(2)} ${f.name.slice(0, 28).padEnd(30)} ${f.purchaseStatus.padEnd(4)} 限额=${f.dailyLimitText.padEnd(8)} 运作=${f.fees.opPct}% 规模=${f.scaleYi ?? '—'}亿`,
    );
  }

  const now = new Date();
  const beijingText = formatBeijing(now);

  const data = {
    generatedAt: beijingText,
    generatedAtIso: now.toISOString(),
    sources: SOURCES,
    methodology: {
      valuation:
        '指数估值来自韭圈儿公开接口：PE/PB/股息率为最新值，分位数为近 10 年历史分位（部分指数历史不足 10 年）；风险溢价(差值) = 1/PE - 对应市场 10 年期国债收益率，数值越高、分位越高表示股票相对债券越便宜。不同数据商口径可能不同（例如中证官网与韭圈儿 PE 可能不一致），不要混用分位。',
      funds:
        '基金费率、状态、限购、起购、规模均取自天天基金基金档案页面的公开信息快照。申购费为页面展示的「天天基金优惠费率」，其他平台可能不同；管理费/托管费/销售服务费按年从基金资产中计提；赎回费按持有期阶梯收取。限购是动态的，下单前务必以销售平台和基金公司最新公告为准。',
      feeEstimate:
        '页面中的费用测算为近似估算：申购费按金额×费率（固定费按每笔固定金额）；运作费按年费率×持有年限简单折算（实际按日计提、已体现在净值中）；未考虑净值涨跌、税费、平台差异、转换费与强制赎回条款。',
      macro:
        '中美国债收益率来自东方财富公开接口最新值，用于债券票息/久期与股债性价比参考，不代表未来利率走势；数据可能滞后，投资前请核对最新值。',
    },
    valuationRule: {
      description:
        '三票制：PE 分位、PB 分位、风险溢价(差值)分位各投一票。三项各按 低/中/高 计 +1/0/-1 分，总分 ≥ +2 为绿灯，≤ -1 为红灯，其余为黄灯。',
      thresholds: {
        pePct: { low: 30, high: 70, lowScore: 1, midScore: 0, highScore: -1 },
        pbPct: { low: 30, high: 70, lowScore: 1, midScore: 0, highScore: -1 },
        erpPct: { low: 30, high: 70, highScore: 1, midScore: 0, lowScore: -1 },
        greenMinScore: 2,
        redMaxScore: -1,
      },
    },
    groups: GROUPS,
    pairs: [...pairMeta.values()],
    funds,
    valuations,
    macro,
  };

  await mkdir(OUT_DIR, { recursive: true });
  const json = JSON.stringify(data, null, 2);
  await writeFile(resolve(OUT_DIR, 'asset-data.json'), json + '\n', 'utf8');
  await writeFile(
    resolve(OUT_DIR, 'asset-data.js'),
    `/* 自动生成：scripts/fetch-asset-data.mjs；请勿手改，刷新请运行 npm run data:refresh */\nwindow.ASSET_DATA = ${json};\n`,
    'utf8',
  );
  console.log(`✓ 已写入 public/data/asset-data.json 与 asset-data.js（${beijingText}）`);
}

main().catch((err) => {
  console.error('✗ 抓取失败：', err);
  process.exit(1);
});
