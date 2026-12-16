#!/usr/bin/env node
/**
 * 生成“顾问实验室 / Portfolio Lab”需要的可复现数据：
 *   public/data/portfolio-lab-data.json
 *   public/data/portfolio-lab-data.js   (window.PORTFOLIO_LAB_DATA = ...)
 *
 * 内容：
 * 1. 代表性场外基金的最新披露股票持仓（用于重叠度初筛）
 * 2. 基金累计净值 vs 指数收盘价的 3 年跟踪误差 / 跟踪偏离
 * 3. 数据源、方法、局限性与数据质量检查
 *
 * 说明：
 * - ETF 联接基金的“股票持仓”常常只披露少量直接持股，不能等同于完整穿透持仓；
 *   因此本数据同时保留 benchmark 暴露，重叠度以“指数暴露 + 披露持仓”双口径呈现。
 * - 跟踪误差用基金累计净值（近似含分红再投）与指数价格收盘值对比；
 *   指数为价格指数，不含分红，且 QDII 含汇率/时区影响，只能作为初筛。
 *
 * 用法：npm run data:portfolio
 */

import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT, 'public/data');
const ASSET_JSON = resolve(ROOT, 'public/data/asset-data.json');

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const TIMEOUT_MS = 25000;

const FUND_BENCHMARKS = [
  { code: '110020', name: '易方达沪深300ETF联接A', group: 'cn_300', benchmark: '000300.SH', benchmarkName: '沪深300' },
  { code: '160119', name: '南方中证500ETF联接(LOF)A', group: 'cn_500', benchmark: '000905.SH', benchmarkName: '中证500' },
  { code: '016630', name: '易方达中证1000ETF联接A', group: 'cn_1000', benchmark: '000852.SH', benchmarkName: '中证1000' },
  { code: '009051', name: '易方达中证红利ETF联接发起式A', group: 'cn_dividend', benchmark: '000922.CSI', benchmarkName: '中证红利' },
  { code: '000948', name: '华夏沪港通恒生ETF联接A', group: 'hk_hsi', benchmark: 'HSI.HI', benchmarkName: '恒生指数' },
  { code: '020988', name: '南方恒生科技ETF发起联接(QDII)A', group: 'hk_hstech', benchmark: 'HSTECH.HI', benchmarkName: '恒生科技' },
  { code: '017641', name: '摩根标普500指数(QDII)人民币A', group: 'us_sp500', benchmark: 'SPX.GI', benchmarkName: '标普500' },
  { code: '270042', name: '广发纳斯达克100ETF联接人民币(QDII)A', group: 'us_ndx', benchmark: 'NDX.GI', benchmarkName: '纳斯达克100' },
];

const INDEX_EXPOSURE = {
  cn_300: { region: 'A股', style: '大盘宽基', relatedTo: ['cn_500', 'cn_1000', 'cn_dividend'], note: '与中证500/1000成分不重叠，但同受A股系统性风险影响。' },
  cn_500: { region: 'A股', style: '中盘宽基', relatedTo: ['cn_300', 'cn_1000'], note: '与沪深300成分不重叠，但同属A股贝塔。' },
  cn_1000: { region: 'A股', style: '小盘宽基', relatedTo: ['cn_500', 'cn_300'], note: '小盘波动更高，和沪深300/中证500相关性低于其内部。' },
  cn_dividend: { region: 'A股', style: '红利/价值', relatedTo: ['cn_300'], note: '红利指数与大盘价值股存在部分行业重叠。' },
  hk_hsi: { region: '港股', style: '港股大盘', relatedTo: [], note: '港股大盘，含港币/美元汇率暴露。' },
  hk_hstech: { region: '港股', style: '港股科技', relatedTo: ['hk_hsi', 'us_ndx'], note: '科技权重高，与纳指100、恒生指数存在风格相关性。' },
  us_sp500: { region: '美股', style: '美股大盘', relatedTo: ['us_ndx'], note: '与纳指100存在部分重仓股重叠。' },
  us_ndx: { region: '美股', style: '美股科技', relatedTo: ['us_sp500', 'hk_hstech'], note: '科技权重显著高于标普500。' },
};

const SOURCES = [
  {
    name: '天天基金基金持仓',
    url: 'https://fundf10.eastmoney.com/ccmx_{code}.html',
    api: 'https://fundf10.eastmoney.com/FundArchivesDatas.aspx?type=jjcc',
    note: '最新披露的股票投资明细；ETF 联接基金可能只披露少量直接持股，不等于完整穿透持仓。',
  },
  {
    name: '天天基金累计净值',
    url: 'https://fund.eastmoney.com/{code}.html',
    api: 'https://fund.eastmoney.com/pingzhongdata/{code}.js',
    note: '用于近似基金总回报；实际分红、拆分和费率以基金公告为准。',
  },
  {
    name: '韭圈儿指数历史',
    url: 'https://funddb.cn/',
    api: 'https://ai2.jiucaishuo.com/api/index-valuation/history',
    note: '指数收盘价历史；用于跟踪误差/跟踪偏离初筛。',
  },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeHtml(value) {
  return String(value)
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripTags(value) {
  return decodeHtml(String(value).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function round(value, digits = 4) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return null;
  const factor = 10 ** digits;
  return Math.round(Number(value) * factor) / factor;
}

async function fetchText(url, { headers = {}, tries = 4 } = {}) {
  let lastError;
  for (let attempt = 0; attempt < tries; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': UA,
          Accept: '*/*',
          ...headers,
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const text = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (text.length < 30) throw new Error(`响应过短 ${text.length}`);
      return text;
    } catch (error) {
      lastError = error;
      if (attempt < tries - 1) await sleep(600 * (attempt + 1));
    }
  }
  throw new Error(`请求失败 ${url}: ${lastError?.message || lastError}`);
}

function extractAssignedArray(text, variableName) {
  const start = text.indexOf(`var ${variableName} =`);
  if (start === -1) return null;
  const arrayStart = text.indexOf('[', start);
  if (arrayStart === -1) return null;
  let depth = 0;
  let inString = false;
  let quote = '';
  for (let i = arrayStart; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (ch === '\\') {
        i += 1;
        continue;
      }
      if (ch === quote) inString = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = true;
      quote = ch;
      continue;
    }
    if (ch === '[') depth += 1;
    if (ch === ']') {
      depth -= 1;
      if (depth === 0) {
        const raw = text.slice(arrayStart, i + 1);
        try {
          return JSON.parse(raw);
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function dateKeyFromTimestamp(timestamp) {
  const date = new Date(Number(timestamp));
  if (Number.isNaN(date.getTime())) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

async function fetchFundAccumulatedNav(code) {
  const text = await fetchText(`https://fund.eastmoney.com/pingzhongdata/${code}.js`, {
    headers: { Referer: `https://fund.eastmoney.com/${code}.html` },
  });
  const nav = extractAssignedArray(text, 'Data_ACWorthTrend');
  if (!Array.isArray(nav) || !nav.length) return null;
  const points = nav
    .map((item) => {
      const key = dateKeyFromTimestamp(item[0]);
      const value = Number(item[1]);
      return key && Number.isFinite(value) ? { date: key, value } : null;
    })
    .filter(Boolean);
  return points.length ? points : null;
}

async function fetchIndexHistory(code) {
  const url = `https://ai2.jiucaishuo.com/api/index-valuation/history?code=${encodeURIComponent(
    code,
  )}&metric=pe&years2=10`;
  const text = await fetchText(url, {
    headers: { Origin: 'https://funddb.cn', Referer: 'https://funddb.cn/' },
  });
  const data = JSON.parse(text);
  const series = Array.isArray(data.series) ? data.series : [];
  const points = series
    .map((item) => {
      const value = Number(item.close);
      const date = String(item.date || '').slice(0, 10);
      return date && Number.isFinite(value) ? { date, value } : null;
    })
    .filter(Boolean);
  return points.length ? points : null;
}

function computeTrackingMetrics(fundPoints, indexPoints, years = 3) {
  if (!fundPoints?.length || !indexPoints?.length) return null;
  const cutoff = new Date();
  cutoff.setFullYear(cutoff.getFullYear() - years);
  const cutoffKey = cutoff.toISOString().slice(0, 10);

  const indexMap = new Map(indexPoints.map((point) => [point.date, point.value]));
  const aligned = fundPoints
    .filter((point) => point.date >= cutoffKey && indexMap.has(point.date))
    .map((point) => ({ date: point.date, fund: point.value, index: indexMap.get(point.date) }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (aligned.length < 100) return null;

  const diffs = [];
  const fundReturns = [];
  const indexReturns = [];
  for (let i = 1; i < aligned.length; i += 1) {
    const prev = aligned[i - 1];
    const cur = aligned[i];
    const dayGap = (new Date(cur.date) - new Date(prev.date)) / 86400000;
    if (dayGap <= 0 || dayGap > 7) continue;
    if (prev.fund <= 0 || prev.index <= 0) continue;
    const fundReturn = cur.fund / prev.fund - 1;
    const indexReturn = cur.index / prev.index - 1;
    fundReturns.push(fundReturn);
    indexReturns.push(indexReturn);
    diffs.push(fundReturn - indexReturn);
  }

  if (diffs.length < 80) return null;

  const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = (values, mu = mean(values)) =>
    values.reduce((sum, value) => sum + (value - mu) ** 2, 0) / Math.max(1, values.length - 1);
  const std = (values) => Math.sqrt(variance(values));

  const fundAnnual = (mean(fundReturns) * 252) * 100;
  const indexAnnual = (mean(indexReturns) * 252) * 100;
  const trackingError = std(diffs) * Math.sqrt(252) * 100;
  const trackingDifference = fundAnnual - indexAnnual;

  const fundMean = mean(fundReturns);
  const indexMean = mean(indexReturns);
  const fundStd = std(fundReturns);
  const indexStd = std(indexReturns);
  const covariance = fundReturns.reduce(
    (sum, value, index) => sum + (value - fundMean) * (indexReturns[index] - indexMean),
    0,
  ) / Math.max(1, fundReturns.length - 1);
  const correlation = fundStd > 0 && indexStd > 0 ? covariance / (fundStd * indexStd) : null;
  const beta = indexStd > 0 ? covariance / (indexStd ** 2) : null;
  const rSquared = correlation === null ? null : correlation ** 2;

  const first = aligned[0];
  const last = aligned[aligned.length - 1];
  const cumulativeFund = (last.fund / first.fund - 1) * 100;
  const cumulativeIndex = (last.index / first.index - 1) * 100;

  return {
    windowYears: years,
    observations: diffs.length,
    startDate: first.date,
    endDate: last.date,
    fundAnnualizedPct: round(fundAnnual, 3),
    benchmarkAnnualizedPct: round(indexAnnual, 3),
    trackingErrorPct: round(trackingError, 3),
    trackingDifferencePct: round(trackingDifference, 3),
    cumulativeFundPct: round(cumulativeFund, 2),
    cumulativeBenchmarkPct: round(cumulativeIndex, 2),
    beta: round(beta, 3),
    rSquared: round(rSquared, 3),
  };
}

async function fetchFundHoldings(code) {
  const year = new Date().getFullYear();
  const url = `https://fundf10.eastmoney.com/FundArchivesDatas.aspx?type=jjcc&code=${code}&topline=10000&year=${year}&month=&rt=0.913877030254846`;
  const text = await fetchText(url, {
    headers: { Referer: `https://fundf10.eastmoney.com/ccmx_${code}.html` },
    tries: 3,
  });

  const quarterMatch = text.match(/(\d{4})年(\d)季度股票投资明细/);
  const asOfMatch = text.match(/截止至：<font[^>]*>([\d-]+)/);
  const tbodyStart = text.indexOf('<tbody>');
  const tbodyEnd = text.indexOf('</tbody>', tbodyStart);
  if (tbodyStart === -1 || tbodyEnd === -1) {
    return { code, quarter: null, asOf: null, holdings: [], disclosedStockPct: 0, available: false };
  }

  const table = text.slice(tbodyStart, tbodyEnd);
  const rows = [...table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)];
  const holdings = [];
  rows.forEach((match) => {
    const cells = [...match[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((cell) => stripTags(cell[1]));
    if (cells.length < 7) return;
    const stockCode = cells[1];
    const stockName = cells[2];
    const pctRaw = cells[6].replace('%', '').replace(/,/g, '');
    const pct = Number(pctRaw);
    if (!stockCode || !stockName || !Number.isFinite(pct)) return;
    holdings.push({ code: stockCode, name: stockName, pct: round(pct, 4) });
  });

  return {
    code,
    quarter: quarterMatch ? `${quarterMatch[1]}Q${quarterMatch[2]}` : null,
    asOf: asOfMatch ? asOfMatch[1] : null,
    holdings: holdings.slice(0, 20),
    disclosedStockPct: round(holdings.reduce((sum, item) => sum + item.pct, 0), 4),
    available: holdings.length > 0,
  };
}

async function runPool(items, worker, concurrency = 4) {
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

function dataQualityChecks(output) {
  const checks = [];
  const holdingsAvailable = output.funds.filter((fund) => fund.holdings?.available).length;
  const trackingAvailable = output.funds.filter((fund) => fund.tracking).length;
  const lowDisclosure = output.funds.filter(
    (fund) => fund.holdings?.available && fund.holdings.disclosedStockPct < 10,
  );

  checks.push({
    name: '基金覆盖',
    expected: `${FUND_BENCHMARKS.length}`,
    actual: `${output.funds.length}`,
    status: output.funds.length === FUND_BENCHMARKS.length ? 'pass' : 'fail',
  });
  checks.push({
    name: '披露持仓可用',
    expected: '≥ 1',
    actual: `${holdingsAvailable}`,
    status: holdingsAvailable >= 1 ? 'pass' : 'fail',
  });
  checks.push({
    name: '跟踪指标可用',
    expected: '≥ 4',
    actual: `${trackingAvailable}`,
    status: trackingAvailable >= 4 ? 'pass' : 'fail',
  });
  checks.push({
    name: 'ETF 联接持仓披露不足提示',
    expected: '已标注',
    actual: lowDisclosure.length ? `已标记 ${lowDisclosure.length} 只低披露基金` : '无低披露基金',
    status: 'pass',
  });
  return checks;
}

function sha256(text) {
  return createHash('sha256').update(text).digest('hex');
}

async function main() {
  let assetData;
  try {
    assetData = JSON.parse(await readFile(ASSET_JSON, 'utf8'));
  } catch {
    throw new Error('缺少 public/data/asset-data.json；请先运行 npm run data:refresh');
  }

  const fundMetaMap = new Map((assetData.funds || []).map((fund) => [fund.code, fund]));

  console.log(`→ 抓取 ${FUND_BENCHMARKS.length} 只代表基金的持仓与净值…`);
  const holdings = await runPool(
    FUND_BENCHMARKS.map((fund) => fund.code),
    (code) => fetchFundHoldings(code),
    4,
  );
  const navs = await runPool(
    FUND_BENCHMARKS.map((fund) => fund.code),
    (code) => fetchFundAccumulatedNav(code),
    4,
  );

  console.log('→ 抓取指数历史并计算跟踪指标…');
  const benchmarkHistories = new Map();
  for (const benchmark of FUND_BENCHMARKS) {
    if (benchmarkHistories.has(benchmark.benchmark)) continue;
    benchmarkHistories.set(benchmark.benchmark, await fetchIndexHistory(benchmark.benchmark));
  }

  const funds = FUND_BENCHMARKS.map((fund, index) => {
    const meta = fundMetaMap.get(fund.code) || {};
    const tracking = computeTrackingMetrics(navs[index], benchmarkHistories.get(fund.benchmark), 3);
    return {
      code: fund.code,
      name: meta.name || fund.name,
      group: fund.group,
      family: meta.type || '',
      benchmark: fund.benchmark,
      benchmarkName: fund.benchmarkName,
      indexExposure: INDEX_EXPOSURE[fund.group] || null,
      fees: meta.fees || null,
      scaleDate: meta.scaleDate || '',
      purchaseStatus: meta.purchaseStatus || '',
      holdings: holdings[index],
      tracking,
      trackingNote:
        '累计净值近似基金总回报；指数为价格指数，不含分红。QDII 另含汇率与时区影响，跟踪误差仅作初筛。',
    };
  });

  const now = new Date();
  const generatedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(
    now.getSeconds(),
  ).padStart(2, '0')}（北京时间）`;

  const output = {
    generatedAt,
    generatedAtIso: now.toISOString(),
    sources: SOURCES,
    methodology: {
      holdings:
        '取天天基金最新披露的股票投资明细。ETF 联接基金可能只披露少量直接持股，不能等同于完整穿透持仓；重叠度必须与 benchmark 暴露一起看。',
      tracking:
        '用基金累计净值近似总回报，与韭圈儿指数收盘价按日期对齐，计算近 3 年日收益差的标准差并年化。指数为价格指数，不含分红；QDII 另有汇率/时区影响。',
      overlap:
        '重叠度提供两个口径：1) 披露持仓的重叠，仅作初筛；2) benchmark 指数暴露，用于判断同一指数、同一地区、同一风格的重复风险。',
      limitations: [
        '没有完整穿透到 ETF 底层持仓，因此披露持仓重叠可能低估真实重叠。',
        '没有交易成本、申赎确认时差、税费和分红处理差异。',
        'QDII 跟踪误差受汇率、交易日历和净值滞后影响。',
        '债券、黄金、现金类基金不适用股票持仓重叠分析。',
      ],
    },
    funds,
    dataQualityChecks: [],
  };

  output.dataQualityChecks = dataQualityChecks(output);

  await mkdir(OUT_DIR, { recursive: true });
  const json = JSON.stringify(output, null, 2);
  await writeFile(resolve(OUT_DIR, 'portfolio-lab-data.json'), json + '\n', 'utf8');
  await writeFile(
    resolve(OUT_DIR, 'portfolio-lab-data.js'),
    `/* 自动生成：scripts/fetch-portfolio-lab-data.mjs；刷新请运行 npm run data:portfolio */\nwindow.PORTFOLIO_LAB_DATA = ${json};\n`,
    'utf8',
  );

  const failedChecks = output.dataQualityChecks.filter((check) => check.status !== 'pass');
  console.log(
    `✓ 已写入 portfolio-lab-data.js：${funds.length} 只基金 / ${funds.filter((f) => f.tracking).length} 个跟踪指标 / ${funds.filter((f) => f.holdings?.available).length} 个披露持仓`,
  );
  if (failedChecks.length) {
    console.warn('⚠ 数据质量检查未全部通过：', failedChecks);
  }
}

main().catch((error) => {
  console.error('✗ Portfolio Lab 数据抓取失败：', error);
  process.exit(1);
});
