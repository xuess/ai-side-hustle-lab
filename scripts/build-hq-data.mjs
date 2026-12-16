#!/usr/bin/env node
/**
 * 生成个人作战室（public/dashboard.html）需要的静态数据：
 *   public/data/hq-data.js   (window.HQ_DATA = ...)
 *   public/data/hq-data.json
 *
 * 数据源：src/data/directions.ts 与 src/data/plan.ts。
 * 目的：让静态作战室能读取主站的 16 个方向与 90 天任务模板，
 * 并与 localStorage（ai-lab.plan.v1 等）合成个人状态。
 *
 * 用法：npm run data:hq
 */

import { mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = resolve(ROOT, 'public/data')
const TEMP_DIR = resolve(ROOT, 'node_modules/.hq-build')

async function transpileToTemp(sourcePath, outName) {
  const source = await import('node:fs/promises').then((fs) => fs.readFile(sourcePath, 'utf8'))
  const js = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText
  const outFile = resolve(TEMP_DIR, outName)
  await mkdir(TEMP_DIR, { recursive: true })
  await writeFile(outFile, js, 'utf8')
  return outFile
}

async function main() {
  await rm(TEMP_DIR, { recursive: true, force: true })
  const directionsFile = await transpileToTemp(resolve(ROOT, 'src/data/directions.ts'), 'directions.mjs')
  const planFile = await transpileToTemp(resolve(ROOT, 'src/data/plan.ts'), 'plan.mjs')

  const { directions, families } = await import(directionsFile)
  const { buildPlan } = await import(planFile)

  const compactDirections = directions.map((direction) => ({
    id: direction.id,
    index: direction.index,
    name: direction.name,
    family: direction.family,
    tagline: direction.tagline,
    oneLiner: direction.oneLiner,
    cost: direction.cost,
    pricing: direction.pricing,
    firstSale: direction.firstSale,
    monthly: direction.monthly,
    hours: direction.hours,
    scores: direction.scores,
    deliverables: direction.deliverables,
    channels: direction.channels,
    risks: direction.risks,
    kill: direction.kill,
    compliance: direction.compliance,
    fit: direction.fit,
  }))

  const plans = Object.fromEntries(
    directions.map((direction) => [direction.id, buildPlan(direction)]),
  )

  const data = {
    generatedAt: new Date().toISOString(),
    families,
    directions: compactDirections,
    plans,
  }

  await mkdir(OUT_DIR, { recursive: true })
  const json = JSON.stringify(data, null, 2)
  await writeFile(resolve(OUT_DIR, 'hq-data.json'), json + '\n', 'utf8')
  await writeFile(
    resolve(OUT_DIR, 'hq-data.js'),
    `/* 自动生成：scripts/build-hq-data.mjs；源数据为 src/data/directions.ts 与 src/data/plan.ts */\nwindow.HQ_DATA = ${json};\n`,
    'utf8',
  )

  console.log(
    `✓ HQ 数据已生成：${families.length} 个家族 / ${directions.length} 个方向 / ${Object.keys(plans).length} 套 90 天计划`,
  )
}

main().catch((error) => {
  console.error('✗ HQ 数据生成失败：', error)
  process.exit(1)
})
