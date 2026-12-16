import { useEffect, useRef } from 'react'
import type { Direction, Scores } from '../types'
import { familyMap } from '../data/directions'
import { Icon, ScoreBars, formatMoney } from './ui'

function RadarChart({ scores }: { scores: Scores }) {
  const axes: { key: keyof Scores; label: string }[] = [
    { key: 'speed', label: '速度' },
    { key: 'ticket', label: '客单' },
    { key: 'leverage', label: '杠杆' },
    { key: 'moat', label: '壁垒' },
    { key: 'ease', label: '易启动' },
  ]
  const cx = 150
  const cy = 138
  const maxR = 96
  const angleFor = (index: number) => -Math.PI / 2 + (index * 2 * Math.PI) / axes.length
  const point = (index: number, value: number) => {
    const radius = (value / 5) * maxR
    return {
      x: cx + Math.cos(angleFor(index)) * radius,
      y: cy + Math.sin(angleFor(index)) * radius,
    }
  }
  const dataPoints = axes.map((axis, index) => point(index, scores[axis.key]))
  const polygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <svg className="radar-chart" viewBox="0 0 300 285" role="img" aria-label="方向能力雷达图">
      {[1, 2, 3, 4, 5].map((level) => {
        const points = axes
          .map((_, index) => {
            const p = point(index, level)
            return `${p.x},${p.y}`
          })
          .join(' ')
        return (
          <polygon
            key={level}
            points={points}
            fill={level === 5 ? 'rgba(215,255,63,0.03)' : 'none'}
            stroke="rgba(244,241,232,0.12)"
            strokeWidth="1"
          />
        )
      })}

      {axes.map((axis, index) => {
        const outer = point(index, 5)
        const label = point(index, 6.35)
        return (
          <g key={axis.key}>
            <line x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="rgba(244,241,232,0.1)" />
            <text
              x={label.x}
              y={label.y}
              fill="rgba(244,241,232,0.62)"
              fontSize="11"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {axis.label}
            </text>
          </g>
        )
      })}

      <polygon points={polygon} fill="rgba(215,255,63,0.18)" stroke="var(--lime)" strokeWidth="2" />
      {dataPoints.map((p, index) => (
        <circle key={index} cx={p.x} cy={p.y} r="3.4" fill="var(--lime)" />
      ))}
    </svg>
  )
}

export function DirectionDrawer({
  direction,
  onClose,
  onSetPlan,
  onOpenScripts,
}: {
  direction: Direction | null
  onClose: () => void
  onSetPlan: (direction: Direction) => void
  onOpenScripts: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!direction) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [direction, onClose])

  if (!direction) return null

  const family = familyMap[direction.family]

  return (
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="drawer-top">
          <div className="drawer-top-meta">
            <span className="family-chip" style={{ color: family.color }}>
              <span className="family-dot" style={{ background: family.color }} />
              {family.label}
            </span>
            <span className="mono muted">NO. {String(direction.index).padStart(2, '0')}</span>
          </div>
          <button ref={closeRef} className="icon-btn" type="button" onClick={onClose} aria-label="关闭作战卡">
            <Icon name="close" />
          </button>
        </div>

        <div className="drawer-body">
          <header className="drawer-header">
            <p className="drawer-en">{direction.en}</p>
            <h2 id="drawer-title">{direction.name}</h2>
            <p className="drawer-tagline">{direction.tagline}</p>
            <p className="drawer-one">{direction.oneLiner}</p>
          </header>

          <div className="drawer-metrics">
            <div>
              <span className="metric-label">启动成本</span>
              <strong>
                ¥{direction.cost.min.toLocaleString('zh-CN')}-{direction.cost.max.toLocaleString('zh-CN')}
              </strong>
            </div>
            <div>
              <span className="metric-label">首单周期</span>
              <strong>
                {direction.firstSale.min}-{direction.firstSale.max} 周
              </strong>
            </div>
            <div>
              <span className="metric-label">月收入潜力</span>
              <strong>
                ¥{direction.monthly.min.toLocaleString('zh-CN')}-{direction.monthly.max.toLocaleString('zh-CN')}
              </strong>
            </div>
            <div>
              <span className="metric-label">每周投入</span>
              <strong>{direction.hours.replace('每周 ', '')}</strong>
            </div>
          </div>

          <section className="drawer-section">
            <h3 className="drawer-label">WHY NOW / 为什么是现在</h3>
            <p className="drawer-prose">{direction.whyNow}</p>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">AI × HUMAN / 人机分工</h3>
            <div className="ai-human-grid">
              <div className="ai-human-card is-ai">
                <span>AI 做什么</span>
                <p>{direction.aiLeverage}</p>
              </div>
              <div className="ai-human-card is-human">
                <span>人做什么</span>
                <p>{direction.humanEdge}</p>
              </div>
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">THE MATH / 钱怎么算</h3>
            <div className="money-grid">
              <div className="money-card">
                <span className="money-label">启动成本拆解</span>
                <ul className="plain-list">
                  {direction.cost.items.map((item) => (
                    <li key={item.label}>
                      <span>{item.label}</span>
                      <span className="mono">{item.amount}</span>
                    </li>
                  ))}
                </ul>
                <p className="money-note">{direction.cost.note}</p>
              </div>
              <div className="money-card">
                <span className="money-label">怎么收费</span>
                <p className="money-model">{direction.pricing.model}</p>
                <p className="money-range">{direction.pricing.range}</p>
                <p className="money-note">{direction.pricing.note}</p>
                <p className="money-example">{direction.math}</p>
              </div>
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">IMPLEMENTATION / 实现路径</h3>
            <div className="path-timeline">
              {direction.path.map((item, index) => (
                <div className="path-step" key={item.phase}>
                  <span className="path-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{item.phase}</strong>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">FIRST SALE / 首单动作</h3>
            <ol className="step-list">
              {direction.firstSteps.map((step, index) => (
                <li className="step" key={step.title}>
                  <span className="step-num">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="step-head">
                      <strong>{step.title}</strong>
                      <span className="mono step-time">{step.time}</span>
                    </div>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">CHANNELS / 去哪找人</h3>
            <div className="chips">
              {direction.channels.map((channel) => (
                <span className="chip" key={channel}>
                  {channel}
                </span>
              ))}
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">TOOL STACK / 工具栈</h3>
            <div className="chips">
              {direction.toolStack.map((tool) => (
                <span className="chip tool-chip" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">DELIVERABLES / 交付什么</h3>
            <ul className="check-list">
              {direction.deliverables.map((item) => (
                <li key={item}>
                  <Icon name="check" size={14} />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">SCORE / 能力画像</h3>
            <div className="radar-wrap">
              <RadarChart scores={direction.scores} />
              <div className="radar-side">
                <ScoreBars scores={direction.scores} keys={['speed', 'ticket', 'leverage', 'moat', 'ease']} />
                <div className="social-score">
                  <span className="score-label">社交消耗</span>
                  <span className="score-track">
                    <span className="score-fill" style={{ width: `${(direction.scores.social / 5) * 100}%` }} />
                  </span>
                  <span className="score-value">{direction.scores.social}</span>
                </div>
                <p className="radar-note">
                  “社交消耗”越高，越需要主动沟通和线下触达。它不是缺点，取决于你的能量类型。
                </p>
              </div>
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">FIT / 适合与不适合</h3>
            <div className="fit-grid">
              <div className="fit-card is-good">
                <span className="fit-label">适合你，如果</span>
                <ul className="plain-list">
                  {direction.goodFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="fit-card is-bad">
                <span className="fit-label">先别选，如果</span>
                <ul className="plain-list">
                  {direction.badFit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-label">RISKS / 风险与边界</h3>
            <ul className="risk-list">
              {direction.risks.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </section>

          <section className="drawer-section">
            <div className="compliance-callout">
              <span className="callout-label">COMPLIANCE / 合规提醒</span>
              <p>{direction.compliance}</p>
            </div>
          </section>

          <section className="drawer-section">
            <div className="kill-callout">
              <span className="callout-label">止损线 / KILL CRITERIA</span>
              <p>{direction.kill}</p>
            </div>
          </section>
        </div>

        <div className="drawer-footer">
          <button className="btn btn-primary" type="button" onClick={() => onSetPlan(direction)}>
            设为我的 90 天计划
            <Icon name="arrow" />
          </button>
          <button className="btn btn-ghost" type="button" onClick={onOpenScripts}>
            去脚本库
          </button>
        </div>
      </aside>
    </div>
  )
}
