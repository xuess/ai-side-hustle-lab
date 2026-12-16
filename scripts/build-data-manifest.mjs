#!/usr/bin/env node
/**
 * 生成数据管道清单：
 *   public/data/data-manifest.json
 *   public/data/data-manifest.js
 *
 * 目的：
 * 1. 记录每个自动生成数据文件的 sha256、大小、更新时间；
 * 2. 让页面能展示“数据是否可复现、何时刷新、来自哪里”；
 * 3. 让未来排查问题时能快速判断数据版本。
 *
 * 用法：npm run data:manifest
 */

import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = resolve(ROOT, 'public/data');

const FILES = [
  {
    file: 'asset-data.json',
    script: 'scripts/fetch-asset-data.mjs',
    command: 'npm run data:refresh',
    description: '基金池、估值、中美国债收益率快照',
  },
  {
    file: 'asset-data.js',
    script: 'scripts/fetch-asset-data.mjs',
    command: 'npm run data:refresh',
    description: '资产配置专题运行时加载的数据文件',
  },
  {
    file: 'hq-data.json',
    script: 'scripts/build-hq-data.mjs',
    command: 'npm run data:hq',
    description: '个人作战室的方向与 90 天任务数据',
  },
  {
    file: 'hq-data.js',
    script: 'scripts/build-hq-data.mjs',
    command: 'npm run data:hq',
    description: '个人作战室运行时加载数据文件',
  },
  {
    file: 'portfolio-lab-data.json',
    script: 'scripts/fetch-portfolio-lab-data.mjs',
    command: 'npm run data:portfolio',
    description: '基金持仓披露、跟踪误差、指数暴露数据',
  },
  {
    file: 'portfolio-lab-data.js',
    script: 'scripts/fetch-portfolio-lab-data.mjs',
    command: 'npm run data:portfolio',
    description: '顾问实验室运行时加载数据文件',
  },
];

async function main() {
  const entries = [];
  for (const item of FILES) {
    const path = resolve(DATA_DIR, item.file);
    try {
      const [content, info] = await Promise.all([readFile(path), stat(path)]);
      entries.push({
        ...item,
        sizeBytes: info.size,
        sha256: createHash('sha256').update(content).digest('hex'),
        modifiedAt: info.mtime.toISOString(),
        status: 'ok',
      });
    } catch {
      entries.push({ ...item, status: 'missing' });
    }
  }

  const now = new Date();
  const manifest = {
    generatedAt: now.toISOString(),
    generatedAtBeijing: new Date(now.getTime() + 8 * 3600000)
      .toISOString()
      .replace('T', ' ')
      .replace('Z', '（北京时间）'),
    pipeline: [
      { id: 'asset', name: '资产配置快照', command: 'npm run data:refresh' },
      { id: 'hq', name: '个人作战室数据', command: 'npm run data:hq' },
      { id: 'portfolio', name: '组合尽调数据', command: 'npm run data:portfolio' },
      { id: 'all', name: '全部数据', command: 'npm run data' },
    ],
    files: entries,
  };

  await mkdir(DATA_DIR, { recursive: true });
  const json = JSON.stringify(manifest, null, 2);
  await writeFile(resolve(DATA_DIR, 'data-manifest.json'), json + '\n', 'utf8');
  await writeFile(
    resolve(DATA_DIR, 'data-manifest.js'),
    `/* 自动生成：scripts/build-data-manifest.mjs */\nwindow.DATA_MANIFEST = ${json};\n`,
    'utf8',
  );

  const missing = entries.filter((entry) => entry.status !== 'ok');
  console.log(`✓ 数据清单已生成：${entries.length} 个文件 / ${missing.length} 个缺失`);
  if (missing.length) {
    console.warn('⚠ 缺失文件：', missing.map((entry) => entry.file));
  }
}

main().catch((error) => {
  console.error('✗ 数据清单生成失败：', error);
  process.exit(1);
});
