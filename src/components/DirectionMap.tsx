import { useEffect, useMemo, useState } from 'react'
import type { Direction, FamilyId } from '../types'
import { directionById, directions, families, familyMap } from '../data/directions'
import { Icon, Reveal, ScoreBars, SectionHead } from './ui'

type SortKey = 'curated' | 'speed' | 'ticket' | 'cost' | 'leverage'

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'curated', label: '编辑推荐' },
  { value: 'speed', label: '首单最快' },
  { value: 'ticket', label: '客单价最高' },
  { value: 'cost', label: '启动成本最低' },
  { value: 'leverage', label: '最可积累' },
]

function shortMoney(value: number): string {
  if (value >= 1000) {
    const k = value / 1000
    return Number.isInteger(k) ? `${k}k` : `${k.toFixed(1)}k`
  }
  return `${value}`
}

function sortDirections(list: Direction[], sort: SortKey): Direction[] {
  const copy = [...list]
  switch (sort) {
    case 'speed':
      return copy.sort((a, b) => a.firstSale.max - b.firstSale.max || b.scores.speed - a.scores.speed)
    case 'ticket':
      return copy.sort((a, b) => b.scores.ticket - a.scores.ticket || b.monthly.max - a.monthly.max)
    case 'cost':
      return copy.sort((a, b) => a.cost.max - b.cost.max || b.scores.ease - a.scores.ease)
    case 'leverage':
      return copy.sort((a, b) => b.scores.leverage - a.scores.leverage || b.scores.moat - a.scores.moat)
    default:
      return copy.sort((a, b) => a.index - b.index)
  }
}

function DirectionCard({
  direction,
  onOpen,
  selected,
  onToggleCompare,
}: {
  direction: Direction
  onOpen: (direction: Direction) => void
  selected: boolean
  onToggleCompare: (id: string) => void
}) {
  const family = familyMap[direction.family]

  return (
    <article className={`dir-card family-${direction.family}`}>
      <button
        className="card-open"
        type="button"
        onClick={() => onOpen(direction)}
        aria-label={`查看 ${direction.name} 的作战卡`}
      />

      <div className="card-top">
        <span className="family-chip" style={{ color: family.color }}>
          <span className="family-dot" style={{ background: family.color }} />
          {family.label}
        </span>
        <span className="card-index">{String(direction.index).padStart(2, '0')}</span>
      </div>

      <h3 className="card-title">{direction.name}</h3>
      <p className="card-en">{direction.en}</p>
      <p className="card-tagline">{direction.tagline}</p>
      <p className="card-one">{direction.oneLiner}</p>

      <div className="card-metrics">
        <div className="metric">
          <span className="metric-value">
            ¥{shortMoney(direction.cost.min)}-{shortMoney(direction.cost.max)}
          </span>
          <span className="metric-label">启动成本</span>
        </div>
        <div className="metric">
          <span className="metric-value">
            {direction.firstSale.min}-{direction.firstSale.max} 周
          </span>
          <span className="metric-label">首单周期</span>
        </div>
        <div className="metric">
          <span className="metric-value">
            ¥{shortMoney(direction.monthly.min)}-{shortMoney(direction.monthly.max)}
          </span>
          <span className="metric-label">月收入潜力</span>
        </div>
      </div>

      <ScoreBars scores={direction.scores} />

      <div className="card-foot">
        <span className="card-link">
          查看作战卡
          <Icon name="arrow" size={15} />
        </span>
        <button
          type="button"
          className={`compare-toggle ${selected ? 'is-on' : ''}`}
          onClick={(event) => {
            event.stopPropagation()
            onToggleCompare(direction.id)
          }}
          aria-pressed={selected}
        >
          <Icon name={selected ? 'check' : 'plus'} size={14} />
          {selected ? '已加入' : '对比'}
        </button>
      </div>
    </article>
  )
}

function CompareModal({
  selected,
  onClose,
  onOpen,
  onSetPlan,
}: {
  selected: Direction[]
  onClose: () => void
  onOpen: (direction: Direction) => void
  onSetPlan: (direction: Direction) => void
}) {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const rows: { label: string; render: (direction: Direction) => string }[] = [
    { label: '启动成本', render: (d) => `¥${d.cost.min.toLocaleString('zh-CN')}-${d.cost.max.toLocaleString('zh-CN')}` },
    { label: '首单周期', render: (d) => `${d.firstSale.min}-${d.firstSale.max} 周` },
    {
      label: '月收入潜力',
      render: (d) => `¥${d.monthly.min.toLocaleString('zh-CN')}-${d.monthly.max.toLocaleString('zh-CN')}`,
    },
    { label: '每周投入', render: (d) => d.hours.replace('每周 ', '') },
    { label: '首单速度', render: (d) => `${d.scores.speed} / 5` },
    { label: '客单价', render: (d) => `${d.scores.ticket} / 5` },
    { label: '可积累性', render: (d) => `${d.scores.leverage} / 5` },
    { label: '壁垒', render: (d) => `${d.scores.moat} / 5` },
    { label: '易启动', render: (d) => `${d.scores.ease} / 5` },
    { label: '适合谁', render: (d) => d.goodFit[0] },
  ]

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="compare-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <span className="eyebrow">SIDE BY SIDE</span>
            <h3 id="compare-title">把候选方向放在一起看</h3>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="关闭对比">
            <Icon name="close" />
          </button>
        </div>

        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th>维度</th>
                {selected.map((direction) => (
                  <th key={direction.id}>
                    <span className="compare-family" style={{ color: familyMap[direction.family].color }}>
                      {familyMap[direction.family].label}
                    </span>
                    {direction.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  {selected.map((direction) => (
                    <td key={direction.id}>{row.render(direction)}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td>下一步</td>
                {selected.map((direction) => (
                  <td key={direction.id}>
                    <div className="compare-actions-cell">
                      <button className="text-btn" type="button" onClick={() => onOpen(direction)}>
                        作战卡
                      </button>
                      <button className="text-btn accent" type="button" onClick={() => onSetPlan(direction)}>
                        设为计划
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function DirectionMap({
  onOpenDirection,
  onSetPlan,
}: {
  onOpenDirection: (direction: Direction) => void
  onSetPlan: (direction: Direction) => void
}) {
  const [family, setFamily] = useState<FamilyId | 'all'>('all')
  const [sort, setSort] = useState<SortKey>('curated')
  const [query, setQuery] = useState('')
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [compareOpen, setCompareOpen] = useState(false)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    const list = directions.filter((direction) => {
      if (family !== 'all' && direction.family !== family) return false
      if (!normalized) return true
      const haystack = [
        direction.name,
        direction.en,
        direction.tagline,
        direction.oneLiner,
        direction.tags.join(' '),
        familyMap[direction.family].label,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(normalized)
    })
    return sortDirections(list, sort)
  }, [family, sort, query])

  const selectedDirections = compareIds
    .map((id) => directionById(id))
    .filter((direction): direction is Direction => Boolean(direction))

  function toggleCompare(id: string) {
    setCompareIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id)
      if (current.length >= 3) return [...current.slice(1), id]
      return [...current, id]
    })
  }

  useEffect(() => {
    if (compareOpen && selectedDirections.length < 2) setCompareOpen(false)
  }, [compareOpen, selectedDirections.length])

  return (
    <section className="section map" id="map">
      <div className="container">
        <SectionHead
          index="02"
          eyebrow="DIRECTION MAP"
          title={
            <>
              16 个 AI 方向，
              <br />
              先选一个 90 天实验。
            </>
          }
          sub="不是让你全做，是让你选一个先跑。每个方向都标了启动成本、首单周期、月收入潜力、实现路径和止损线。点开看完整作战卡。"
          action={
            <div className="map-count">
              <span className="mono">{String(filtered.length).padStart(2, '0')}</span>
              <span>/ 16 个 AI 方向</span>
            </div>
          }
        />

        <div className="map-controls">
          <div className="tabs" role="group" aria-label="按类型筛选">
            <button
              type="button"
              className={`tab ${family === 'all' ? 'is-active' : ''}`}
              onClick={() => setFamily('all')}
            >
              全部
            </button>
            {families.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`tab ${family === item.id ? 'is-active' : ''}`}
                onClick={() => setFamily(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="controls-right">
            <label className="search-box">
              <Icon name="search" size={16} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜方向、行业、关键词"
                aria-label="搜索方向"
              />
            </label>
            <label className="sort-box">
              <span className="sr-only">排序</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={14} />
            </label>
          </div>
        </div>

        <div className="cards">
          {filtered.map((direction, index) => (
            <Reveal key={direction.id} delay={Math.min(index, 6) * 45}>
              <DirectionCard
                direction={direction}
                onOpen={onOpenDirection}
                selected={compareIds.includes(direction.id)}
                onToggleCompare={toggleCompare}
              />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>没有找到匹配的方向。</p>
            <button
              className="text-btn accent"
              type="button"
              onClick={() => {
                setQuery('')
                setFamily('all')
              }}
            >
              清空筛选
            </button>
          </div>
        ) : null}

        <div className="map-footnote">
          <span className="mono">NOTE</span>
          收入区间是 2026 年公开报价、从业者访谈和平台数据的交叉参考，不是承诺。不同城市、行业和个人能力差异很大。
        </div>
      </div>

      {compareIds.length > 0 ? (
        <div className="compare-bar">
          <div className="compare-chips">
            {selectedDirections.map((direction) => (
              <span className="compare-chip" key={direction.id}>
                {direction.name}
                <button
                  type="button"
                  onClick={() => toggleCompare(direction.id)}
                  aria-label={`移除 ${direction.name}`}
                >
                  <Icon name="close" size={12} />
                </button>
              </span>
            ))}
          </div>
          <div className="compare-bar-actions">
            <button className="text-btn" type="button" onClick={() => setCompareIds([])}>
              清空
            </button>
            <button
              className="btn btn-primary btn-small"
              type="button"
              disabled={selectedDirections.length < 2}
              onClick={() => setCompareOpen(true)}
            >
              对比 {selectedDirections.length}/3
              <Icon name="arrow" size={14} />
            </button>
          </div>
        </div>
      ) : null}

      {compareOpen ? (
        <CompareModal
          selected={selectedDirections}
          onClose={() => setCompareOpen(false)}
          onOpen={(direction) => {
            setCompareOpen(false)
            onOpenDirection(direction)
          }}
          onSetPlan={(direction) => {
            setCompareOpen(false)
            onSetPlan(direction)
          }}
        />
      ) : null}
    </section>
  )
}
