import { useEffect, useMemo, useState } from 'react'
import { Icon, Reveal, SectionHead, formatMoney } from './ui'

const STORAGE_KEY = 'ai-lab.budget.v1'
const DEFAULT_BUDGET = 10000

const budgetItems = [
  {
    key: 'tools',
    label: 'AI 工具与 API',
    hint: '模型订阅、图像/视频、自动化、域名',
    color: 'var(--sky)',
  },
  {
    key: 'samples',
    label: '样品与素材',
    hint: '样片、打印、拍摄道具、包装',
    color: 'var(--orange)',
  },
  {
    key: 'traffic',
    label: '获客测试',
    hint: '小额投流、咖啡局、线下物料',
    color: 'var(--pink)',
  },
  {
    key: 'buffer',
    label: '现金缓冲',
    hint: '不花。留给第二次尝试和意外',
    color: 'var(--lime)',
  },
] as const

type BudgetKey = (typeof budgetItems)[number]['key']

interface BudgetState {
  total: number
  items: Record<BudgetKey, number>
  target: number
  hours: number
  aiCost: number
}

function recommendedFor(total: number): Record<BudgetKey, number> {
  const tools = Math.round(total * 0.15)
  const samples = Math.round(total * 0.1)
  const traffic = Math.round(total * 0.15)
  return {
    tools,
    samples,
    traffic,
    buffer: Math.max(0, total - tools - samples - traffic),
  }
}

function loadState(): BudgetState {
  const fallback: BudgetState = {
    total: DEFAULT_BUDGET,
    items: recommendedFor(DEFAULT_BUDGET),
    target: 5000,
    hours: 20,
    aiCost: 300,
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<BudgetState>
    const total = Number(parsed.total)
    const safeTotal = Number.isFinite(total) ? Math.max(2000, Math.min(50000, total)) : DEFAULT_BUDGET
    const items = { ...recommendedFor(safeTotal), ...(parsed.items ?? {}) }
    return {
      total: safeTotal,
      items,
      target: Number.isFinite(Number(parsed.target)) ? Number(parsed.target) : fallback.target,
      hours: Number.isFinite(Number(parsed.hours)) ? Number(parsed.hours) : fallback.hours,
      aiCost: Number.isFinite(Number(parsed.aiCost)) ? Number(parsed.aiCost) : fallback.aiCost,
    }
  } catch {
    return fallback
  }
}

function hourlyVerdict(value: number) {
  if (value < 50) return '偏低：可能要靠量，或者提高客单价。'
  if (value < 120) return '可行：服务型副业的常见区间。'
  if (value < 300) return '偏高：需要专业壁垒或高客单。'
  return '很高：纯卖时间很难，必须用产品、团队或内容杠杆。'
}

export function Budget() {
  const initial = useMemo(loadState, [])
  const [budgetTotal, setBudgetTotal] = useState(initial.total)
  const [budget, setBudget] = useState<Record<BudgetKey, number>>(initial.items)
  const [target, setTarget] = useState(initial.target)
  const [hours, setHours] = useState(initial.hours)
  const [aiCost, setAiCost] = useState(initial.aiCost)

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ total: budgetTotal, items: budget, target, hours, aiCost }),
      )
    } catch {
      // ignore unavailable storage
    }
  }, [budgetTotal, budget, target, hours, aiCost])

  const total = Object.values(budget).reduce((sum, value) => sum + value, 0)
  const remaining = budgetTotal - total
  const netTarget = Math.max(0, target - aiCost)
  const hourly = netTarget / (Math.max(hours, 2) * 4.33)

  const warnings = useMemo(() => {
    const list: string[] = []
    if (total > budgetTotal) list.push(`超预算 ${formatMoney(total - budgetTotal)}，先减掉一项。`)
    if (budget.buffer < budgetTotal * 0.5) list.push(`缓冲金低于 ${formatMoney(Math.round(budgetTotal * 0.5))}。先把它补回来，再谈投流。`)
    if (budget.tools > budgetTotal * 0.15) list.push('AI 工具订阅超过预算 15%，先砍掉不用的。')
    if (budget.traffic > budgetTotal * 0.15) list.push('首单前获客测试超过预算 15%，风险偏高。')
    if (aiCost > Math.max(300, target * 0.2)) list.push('AI 工具成本偏高：先问“它帮我更快收到首单了吗”。')
    if (total < budgetTotal) list.push(`还有 ${formatMoney(budgetTotal - total)} 没分配，建议放进缓冲金。`)
    return list
  }, [budget, total, budgetTotal, aiCost, target])

  function update(key: BudgetKey, value: number) {
    setBudget((current) => ({ ...current, [key]: value }))
  }

  function updateTotal(value: number) {
    setBudgetTotal(value)
    setBudget(recommendedFor(value))
  }

  return (
    <section className="section budget" id="budget">
      <div className="container">
        <SectionHead
          index="07"
          eyebrow="MONEY & MATH"
          title={
            <>
              AI 工具的账，
              <br />
              怎么算才不亏。
            </>
          }
          sub="试错预算不是必须花完的钱，是“最多亏得起”的实验预算。先定总额，再分配；每一笔都对应一个验证目标。调整会自动保存在本机。"
        />

        <div className="budget-grid">
          <Reveal>
            <div className="budget-card">
              <div className="budget-card-head">
                <div>
                  <span className="eyebrow">ALLOCATE</span>
                  <h3>你的试错预算</h3>
                </div>
                <button
                  className="text-btn"
                  type="button"
                  onClick={() => setBudget(recommendedFor(budgetTotal))}
                >
                  <Icon name="reset" size={14} />
                  恢复推荐
                </button>
              </div>

              <label className="budget-row budget-total-row">
                <span className="budget-row-head">
                  <span className="budget-row-name">
                    <i style={{ background: 'var(--lime)' }} />
                    试错预算总额
                  </span>
                  <span className="mono">{formatMoney(budgetTotal)}</span>
                </span>
                <input
                  type="range"
                  min={2000}
                  max={50000}
                  step={1000}
                  value={budgetTotal}
                  onChange={(event) => updateTotal(Number(event.target.value))}
                  style={{ accentColor: 'var(--lime)' }}
                />
                <span className="budget-row-hint">
                  改总额会按 15% 工具 / 10% 样品 / 15% 获客 / 60% 缓冲重算；再按实际情况微调。
                </span>
              </label>

              <div className="budget-bar" aria-hidden="true">
                {budgetItems.map((item) =>
                  budget[item.key] > 0 ? (
                    <span
                      key={item.key}
                      style={{
                        width: `${Math.min(100, (budget[item.key] / budgetTotal) * 100)}%`,
                        background: item.color,
                      }}
                    />
                  ) : null,
                )}
                {remaining > 0 ? (
                  <span className="budget-unallocated" style={{ width: `${(remaining / budgetTotal) * 100}%` }} />
                ) : null}
              </div>

              <div className="budget-total">
                <span>
                  已分配 <strong>{formatMoney(total)}</strong> / {formatMoney(budgetTotal)}
                </span>
                <span className={remaining < 0 ? 'is-over' : ''}>
                  {remaining >= 0 ? `剩余 ${formatMoney(remaining)}` : `超预算 ${formatMoney(Math.abs(remaining))}`}
                </span>
              </div>

              <div className="budget-rows">
                {budgetItems.map((item) => (
                  <label className="budget-row" key={item.key}>
                    <span className="budget-row-head">
                      <span className="budget-row-name">
                        <i style={{ background: item.color }} />
                        {item.label}
                      </span>
                      <span className="mono">{formatMoney(budget[item.key])}</span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={budgetTotal}
                      step={500}
                      value={budget[item.key]}
                      onChange={(event) => update(item.key, Number(event.target.value))}
                      style={{ accentColor: item.color }}
                    />
                    <span className="budget-row-hint">{item.hint}</span>
                  </label>
                ))}
              </div>

              {warnings.length > 0 ? (
                <ul className="budget-warnings">
                  {warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              ) : (
                <p className="budget-ok">
                  <Icon name="check" size={14} />
                  分配合理：有缓冲、有测试、没有超支。
                </p>
              )}
            </div>
          </Reveal>

          <div className="budget-side">
            <Reveal delay={80}>
              <div className="calc-card">
                <div className="calc-head">
                  <span className="eyebrow">REALITY CHECK</span>
                  <h3>你的目标，需要多高的时薪？</h3>
                </div>

                <label className="calc-row">
                  <span>
                    目标月收入
                    <strong>{formatMoney(target)}</strong>
                  </span>
                  <input
                    type="range"
                    min={1000}
                    max={30000}
                    step={500}
                    value={target}
                    onChange={(event) => setTarget(Number(event.target.value))}
                  />
                </label>

                <label className="calc-row">
                  <span>
                    每周投入
                    <strong>{hours} 小时</strong>
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={40}
                    step={1}
                    value={hours}
                    onChange={(event) => setHours(Number(event.target.value))}
                  />
                </label>

                <label className="calc-row">
                  <span>
                    AI 工具成本 / 月
                    <strong>{formatMoney(aiCost)}</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={3000}
                    step={50}
                    value={aiCost}
                    onChange={(event) => setAiCost(Number(event.target.value))}
                  />
                </label>

                <div className="calc-result">
                  <span className="calc-result-num">{formatMoney(Math.round(hourly))}</span>
                  <span className="calc-result-unit">/ 净有效小时</span>
                </div>
                <p className="calc-verdict">
                  {formatMoney(target)} 目标 − {formatMoney(aiCost)} AI 成本 = {formatMoney(netTarget)} 净目标。
                  {hourlyVerdict(hourly)}
                </p>

                <div className="calc-orders">
                  <div>
                    <span>客单 ¥300</span>
                    <strong>{Math.ceil(target / 300)} 单/月</strong>
                  </div>
                  <div>
                    <span>客单 ¥1,000</span>
                    <strong>{Math.ceil(target / 1000)} 单/月</strong>
                  </div>
                  <div>
                    <span>客单 ¥3,000</span>
                    <strong>{Math.ceil(target / 3000)} 单/月</strong>
                  </div>
                </div>

                <p className="calc-note">
                  公式：（目标月收入 − AI 工具成本）÷（每周小时 × 4.33）。单量不含复购、转介绍和税费。它帮你判断：这个方向是卖时间，还是卖结果。
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rules-card">
                <span className="eyebrow">RULES</span>
                <h3>花钱的 4 条纪律</h3>
                <ul className="rules-list">
                  <li>首单前，AI 工具订阅 ≤ 试错预算的 15%。</li>
                  <li>现金缓冲 ≥ 试错预算的 50%，不到最后不动。</li>
                  <li>不为“缓解焦虑”买超过 ¥500 的 AI 副业课。</li>
                  <li>每一笔支出，写下一个验证目标。</li>
                </ul>
                <p className="rules-note">
                  如果一项支出不能回答“这会帮我更快收到首单/交付更好吗”，就先别花。副业收入先补应急金、保险和高息债，再进入长期配置；见{' '}
                  <a href="./asset-allocation.html" target="_blank" rel="noreferrer">
                    资产配置专题
                  </a>{' '}
                  与 <code>capital-ladder.md</code>。
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
