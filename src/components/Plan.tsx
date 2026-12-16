import { useEffect, useMemo, useState } from 'react'
import type { Direction } from '../types'
import { directionById, directions, families, familyMap } from '../data/directions'
import { buildPlan } from '../data/plan'
import { Icon, Reveal, SectionHead } from './ui'

const STORAGE_KEY = 'ai-lab.plan.v1'

function loadDone(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

const quickPicks = ['video-avatar', 'visual-ecom', 'product-templates']

export function Plan({
  direction,
  onSetPlan,
  onOpenDirection,
  onOpenMap,
}: {
  direction: Direction | null
  onSetPlan: (direction: Direction) => void
  onOpenDirection: (direction: Direction) => void
  onOpenMap: () => void
}) {
  const [activePhase, setActivePhase] = useState('p1')
  const [done, setDone] = useState<Record<string, boolean>>(() => loadDone())
  const [confirmClear, setConfirmClear] = useState(false)

  const phases = useMemo(() => (direction ? buildPlan(direction) : []), [direction])
  const totalTasks = phases.reduce((sum, phase) => sum + phase.tasks.length, 0)
  const completedTasks = phases.reduce(
    (sum, phase) => sum + phase.tasks.filter((task) => done[task.id]).length,
    0,
  )
  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const currentPhase = phases.find((phase) => phase.id === activePhase) ?? phases[0]
  const nextTasks = phases
    .flatMap((phase) => phase.tasks.filter((task) => !done[task.id]))
    .slice(0, 3)

  useEffect(() => {
    setActivePhase('p1')
    setConfirmClear(false)
  }, [direction?.id])

  function toggleTask(id: string) {
    setDone((current) => {
      const next = { ...current, [id]: !current[id] }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  function clearProgress() {
    if (!direction) return
    if (!confirmClear) {
      setConfirmClear(true)
      window.setTimeout(() => setConfirmClear(false), 3500)
      return
    }
    setDone((current) => {
      const next = { ...current }
      phases.forEach((phase) => phase.tasks.forEach((task) => delete next[task.id]))
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
    setConfirmClear(false)
  }

  function downloadPlan() {
    if (!direction) return
    const lines: string[] = [
      `# 90 天副业实验：${direction.name}`,
      '',
      `> ${direction.tagline}`,
      '',
      `- 启动成本：¥${direction.cost.min.toLocaleString('zh-CN')}-${direction.cost.max.toLocaleString('zh-CN')}`,
      `- 首单周期：${direction.firstSale.min}-${direction.firstSale.max} 周`,
      `- 月收入潜力：¥${direction.monthly.min.toLocaleString('zh-CN')}-${direction.monthly.max.toLocaleString('zh-CN')}`,
      `- 每周投入：${direction.hours}`,
      `- 止损线：${direction.kill}`,
      '',
    ]

    phases.forEach((phase) => {
      lines.push(`## ${phase.label}（${phase.range}）`, '', `目标：${phase.goal}`, '')
      phase.tasks.forEach((task) => {
        lines.push(`- [${done[task.id] ? 'x' : ' '}] ${task.text}`)
      })
      lines.push('')
    })

    lines.push('---', '', '来自「第一笔钱实验室」· 先收钱，再交付。')

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `90天计划-${direction.name}.md`
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="section plan" id="plan">
      <div className="container">
        <SectionHead
          index="04"
          eyebrow="90-DAY WAR ROOM"
          title={
            <>
              选一个 AI 场景，
              <br />
              把它拆成 90 天。
            </>
          }
          sub="计划不是用来“完成”的，是用来帮你判断：这件事值不值得继续。勾选会保存在本机。"
        />

        <Reveal>
          <div className="plan-shell">
            <div className="plan-head">
              <div>
                <span className="eyebrow">YOUR EXPERIMENT</span>
                <h3>{direction ? direction.name : '先选一个方向'}</h3>
                <p>
                  {direction
                    ? `${direction.tagline} · 每周 ${direction.hours.replace('每周 ', '')}`
                    : '从 16 个 AI 方向里选一个，或者先做一次 3 分钟选择器。'}
                </p>
              </div>

              <label className="plan-select">
                <span className="sr-only">选择方向</span>
                <select
                  value={direction?.id ?? ''}
                  onChange={(event) => {
                    const next = directionById(event.target.value)
                    if (next) onSetPlan(next)
                  }}
                >
                  <option value="" disabled>
                    选择一个方向
                  </option>
                  {families.map((family) => (
                    <optgroup key={family.id} label={family.label}>
                      {directions
                        .filter((item) => item.family === family.id)
                        .map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <Icon name="chevron" size={14} />
              </label>
            </div>

            {direction ? (
              <>
                <div className="plan-overview">
                  <div className="plan-progress-big">
                    <span className="plan-progress-num">{progress}%</span>
                    <span className="plan-progress-label">
                      {completedTasks} / {totalTasks} 已完成
                    </span>
                  </div>
                  <div className="plan-progress-track">
                    <span style={{ width: `${progress}%` }} />
                  </div>
                  <div className="plan-overview-meta">
                    <span className="family-chip" style={{ color: familyMap[direction.family].color }}>
                      <span
                        className="family-dot"
                        style={{ background: familyMap[direction.family].color }}
                      />
                      {familyMap[direction.family].label}
                    </span>
                    <span className="mono muted">首单目标：{direction.firstSale.min}-{direction.firstSale.max} 周</span>
                  </div>
                </div>

                <div className="plan-grid">
                  <div className="plan-main">
                    <div className="phase-tabs" role="tablist" aria-label="90 天阶段">
                      {phases.map((phase) => (
                        <button
                          key={phase.id}
                          type="button"
                          role="tab"
                          aria-selected={activePhase === phase.id}
                          className={`phase-tab ${activePhase === phase.id ? 'is-active' : ''}`}
                          onClick={() => setActivePhase(phase.id)}
                        >
                          <span className="phase-range">{phase.range}</span>
                          <strong>{phase.label}</strong>
                        </button>
                      ))}
                    </div>

                    {currentPhase ? (
                      <>
                        <div className="phase-goal">
                          <span className="mono">GOAL</span>
                          <p>{currentPhase.goal}</p>
                        </div>

                        <ul className="task-list">
                          {currentPhase.tasks.map((task) => (
                            <li className={`task ${done[task.id] ? 'is-done' : ''}`} key={task.id}>
                              <label>
                                <input
                                  type="checkbox"
                                  checked={Boolean(done[task.id])}
                                  onChange={() => toggleTask(task.id)}
                                />
                                <span className="task-check">
                                  <Icon name="check" size={13} />
                                </span>
                                <span className="task-text">{task.text}</span>
                              </label>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </div>

                  <aside className="plan-side">
                    <div className="side-card">
                      <span className="side-label">THIS WEEK / 这周只做三件事</span>
                      {nextTasks.length > 0 ? (
                        <ol className="side-list">
                          {nextTasks.map((task) => (
                            <li key={task.id}>{task.text}</li>
                          ))}
                        </ol>
                      ) : (
                        <p className="side-done">90 天任务已清空。复盘数据，写下一个 90 天实验，或按止损线换方向。</p>
                      )}
                    </div>

                    <div className="side-card is-warn">
                      <span className="side-label">KILL CRITERIA / 止损线</span>
                      <p>{direction.kill}</p>
                    </div>

                    <div className="side-card">
                      <span className="side-label">BUDGET / 预算提醒</span>
                      <p>首单前 AI 工具订阅 ≤ 试错预算 15%；现金缓冲 ≥ 50%。不要为了“看起来专业”先买一堆工具。</p>
                    </div>

                    <button className="text-btn side-link" type="button" onClick={() => onOpenDirection(direction)}>
                      打开完整作战卡
                      <Icon name="arrow" size={14} />
                    </button>
                  </aside>
                </div>

                <div className="plan-actions">
                  <div className="plan-actions-left">
                    <button className="btn btn-ghost btn-small" type="button" onClick={downloadPlan}>
                      <Icon name="download" size={15} />
                      下载 Markdown
                    </button>
                    <button className="text-btn" type="button" onClick={clearProgress}>
                      <Icon name="reset" size={14} />
                      {confirmClear ? '再点一次确认清空' : '清空进度'}
                    </button>
                  </div>
                  <span className="mono muted plan-saved">进度自动保存在本机</span>
                </div>
              </>
            ) : (
              <div className="plan-empty">
                <span className="plan-empty-icon">
                  <Icon name="spark" size={24} />
                </span>
                <h4>还没有选方向</h4>
                <p>先选一个失败成本最低的，不用选“最赚钱”的。90 天后你可以换，但不要同时跑三个。</p>
                <div className="quick-picks">
                  {quickPicks.map((id) => {
                    const item = directionById(id)
                    if (!item) return null
                    return (
                      <button key={id} type="button" onClick={() => onSetPlan(item)}>
                        <span style={{ color: familyMap[item.family].color }}>{familyMap[item.family].label}</span>
                        {item.name}
                        <Icon name="arrow" size={13} />
                      </button>
                    )
                  })}
                </div>
                <button className="btn btn-primary btn-small" type="button" onClick={onOpenMap}>
                  去方向地图选一个
                  <Icon name="arrow" size={15} />
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
