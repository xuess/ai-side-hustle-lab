#!/usr/bin/env node
/**
 * 顾问实验室自动验证。
 *
 * 验证四层：
 * 1. 页面结构：8 个核心 section 与关键交互 ID 是否存在；
 * 2. 数据结构：portfolio-lab-data 是否有 8 只基金、8 个跟踪指标、质量检查是否通过；
 * 3. 数据管道：data-manifest 是否覆盖 6 个数据文件且全部 status=ok；
 * 4. 模型 sanity：用独立实现复算提取期护栏是否延长存活年限。
 *
 * 用法：npm run validate
 */

import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const results = [];

function check(name, condition, detail = '') {
  results.push({ name, status: condition ? 'pass' : 'fail', detail });
  return condition;
}

function assertNumber(value, { min = -Infinity, max = Infinity } = {}) {
  return Number.isFinite(Number(value)) && Number(value) >= min && Number(value) <= max;
}

async function readJson(path) {
  return JSON.parse(await readFile(resolve(ROOT, path), 'utf8'));
}

function simulateDecumulation({ stress = false, guardrail = false } = {}) {
  const startPortfolio = 2000000;
  const annualSpending = 80000;
  const years = 30;
  const nominalReturn = 0.05;
  const inflation = 0.02;
  const bucketYears = 3;
  const stressShock = -0.25;
  const guardrailDrop = -0.2;
  const guardrailCut = 0.1;

  let invested = startPortfolio - annualSpending * bucketYears;
  let cash = annualSpending * bucketYears;
  let spending = annualSpending;
  let peak = startPortfolio;
  let active = false;
  let survivalYears = 0;

  for (let year = 1; year <= years; year += 1) {
    const growth = stress && year <= 2 ? stressShock : nominalReturn;
    invested *= 1 + growth;
    if (guardrail && !active && invested + cash <= peak * (1 + guardrailDrop)) {
      spending *= 1 - guardrailCut;
      active = true;
    }
    if (cash >= spending) {
      cash -= spending;
    } else {
      invested -= spending - cash;
      cash = 0;
    }
    const total = invested + cash;
    if (total <= 0) break;
    peak = Math.max(peak, total);
    survivalYears = year;
    spending *= 1 + inflation;
  }
  return { survivalYears, active };
}

async function main() {
  const html = await readFile(resolve(ROOT, 'public/advisor-lab.html'), 'utf8');
  const requiredSections = [
    'id="balance"',
    'id="decisions"',
    'id="accounts"',
    'id="portfolio"',
    'id="funnel"',
    'id="decumulation"',
    'id="pipeline"',
    'id="validation"',
  ];
  requiredSections.forEach((section) => {
    check(`页面结构 ${section}`, html.includes(section));
  });

  const requiredIds = [
    'balanceMetrics', 'decisionList', 'accountMetrics', 'portfolioFundRows',
    'overlapRows', 'benchmarkOverlapRows', 'funnelMetrics', 'decumMetrics',
    'manifestRows', 'expertChecks', 'exportAllBtn',
  ];
  requiredIds.forEach((id) => {
    check(`交互元素 #${id}`, html.includes(`id="${id}"`));
  });

  const portfolio = await readJson('public/data/portfolio-lab-data.json');
  check('组合数据覆盖 8 只基金', portfolio.funds?.length === 8, `实际 ${portfolio.funds?.length}`);
  check(
    '组合数据有 8 个跟踪指标',
    portfolio.funds?.filter((fund) => fund.tracking).length === 8,
    `实际 ${portfolio.funds?.filter((fund) => fund.tracking).length}`,
  );
  check(
    '组合披露持仓可用',
    portfolio.funds?.filter((fund) => fund.holdings?.available).length >= 1,
    `实际 ${portfolio.funds?.filter((fund) => fund.holdings?.available).length}`,
  );
  check(
    '组合质量检查全部通过',
    (portfolio.dataQualityChecks || []).length > 0 &&
      portfolio.dataQualityChecks.every((item) => item.status === 'pass'),
  );
  check(
    '组合数据记录局限性',
    Array.isArray(portfolio.methodology?.limitations) && portfolio.methodology.limitations.length >= 3,
  );

  const manifest = await readJson('public/data/data-manifest.json');
  check(
    '数据清单覆盖 6 个文件',
    manifest.files?.length === 6,
    `实际 ${manifest.files?.length}`,
  );
  check(
    '数据清单全部可用',
    (manifest.files || []).every((file) => file.status === 'ok'),
  );
  check(
    '数据清单记录 hash',
    (manifest.files || []).every((file) => typeof file.sha256 === 'string' && file.sha256.length === 64),
  );

  const stress = simulateDecumulation({ stress: true });
  const guarded = simulateDecumulation({ stress: true, guardrail: true });
  check('提取期压力情景可运行', assertNumber(stress.survivalYears, { min: 1, max: 30 }));
  check('护栏触发降支出', guarded.active === true);
  check(
    '护栏延长压力情景存活年限',
    guarded.survivalYears > stress.survivalYears,
    `无护栏 ${stress.survivalYears} 年 / 有护栏 ${guarded.survivalYears} 年`,
  );

  const failed = results.filter((item) => item.status !== 'pass');
  results.forEach((item) => {
    const line = `${item.status === 'pass' ? '✓' : '✗'} ${item.name}${item.detail ? ` · ${item.detail}` : ''}`;
    if (item.status === 'pass') console.log(line);
    else console.error(line);
  });
  console.log(`\n验证结果：${results.length - failed.length}/${results.length} 通过`);
  if (failed.length) process.exit(1);
}

main().catch((error) => {
  console.error('✗ 顾问实验室验证失败：', error);
  process.exit(1);
});
