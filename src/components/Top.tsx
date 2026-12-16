import { useEffect, useState } from 'react'
import { families } from '../data/directions'
import { Icon, Reveal, SectionHead } from './ui'

const navLinks: { id: string; label: string; href?: string }[] = [
  { id: 'map', label: '方向地图' },
  { id: 'quiz', label: '找方向' },
  { id: 'plan', label: '90 天计划' },
  { id: 'scripts', label: '脚本库' },
  { id: 'brainstorms', label: '脑洞池' },
  { id: 'budget', label: '预算' },
  { id: 'hq', label: '作战室', href: '/dashboard.html' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('map')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY
      const height = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(top > 12)
      setProgress(height > 0 ? Math.min(100, (top / height) * 100) : 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner container">
        <a className="brand" href="#top" aria-label="回到顶部">
          <span className="brand-mark">AI</span>
          <span className="brand-text">
            <strong>AI 副业实验室</strong>
            <small>AI SIDE HUSTLE LAB</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="页面导航">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href ?? `#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
              aria-current={active === link.id ? 'true' : undefined}
              {...(link.href ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-primary btn-small nav-cta" href="#quiz">
          3 分钟找方向
          <Icon name="arrow" size={15} />
        </a>

        <button
          className="nav-menu-btn"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
        </button>

        {menuOpen ? (
          <div className="mobile-menu" id="mobile-menu">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href ?? `#${link.id}`}
                className={active === link.id ? 'is-active' : ''}
                onClick={() => setMenuOpen(false)}
                {...(link.href ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}

        <span className="nav-progress" style={{ width: `${progress}%` }} />
      </div>
    </header>
  )
}

function AIOrbit() {
  const cx = 260
  const cy = 260
  const nodeRadius = 182
  const nodes = families.map((family, index) => {
    const angle = -90 + index * 60
    const rad = (angle * Math.PI) / 180
    return {
      ...family,
      x: cx + Math.cos(rad) * nodeRadius,
      y: cy + Math.sin(rad) * nodeRadius,
      angle,
    }
  })

  return (
    <div className="hero-visual">
      <div className="ai-orbit-shell">
        <div className="radar-sweep" />
        <svg className="ai-orbit-svg" viewBox="0 0 520 520" role="img" aria-label="AI 副业的 6 个赛道：视频、图像、服务、指导、投研、产品">
          <defs>
            <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(215,255,63,0.16)" />
              <stop offset="60%" stopColor="rgba(215,255,63,0.03)" />
              <stop offset="100%" stopColor="rgba(215,255,63,0)" />
            </radialGradient>
          </defs>

          <circle cx={cx} cy={cy} r="250" fill="url(#orbitGlow)" />
          {[72, 130, 182, 236].map((r) => (
            <circle
              key={r}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="rgba(244,241,232,0.09)"
              strokeDasharray={r === 236 ? '2 9' : r === 182 ? '0' : '3 8'}
            />
          ))}
          <g className="orbit-ring-spin">
            <circle
              cx={cx}
              cy={cy}
              r="236"
              fill="none"
              stroke="rgba(215,255,63,0.18)"
              strokeDasharray="1 18"
            />
          </g>

          {nodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180
            return (
              <g key={node.id}>
                <line
                  x1={cx + Math.cos(rad) * 62}
                  y1={cy + Math.sin(rad) * 62}
                  x2={cx + Math.cos(rad) * 140}
                  y2={cy + Math.sin(rad) * 140}
                  stroke="rgba(244,241,232,0.14)"
                  strokeDasharray="2 5"
                />
                <circle
                  cx={cx + Math.cos(rad) * 154}
                  cy={cy + Math.sin(rad) * 154}
                  r="3"
                  fill={node.color}
                  opacity="0.7"
                />
              </g>
            )
          })}

          {[22, 96, 164, 238, 306, 344].map((angle, index) => {
            const rad = (angle * Math.PI) / 180
            return (
              <circle
                key={angle}
                cx={cx + Math.cos(rad) * (96 + (index % 3) * 42)}
                cy={cy + Math.sin(rad) * (96 + (index % 3) * 42)}
                r="2"
                fill="rgba(244,241,232,0.4)"
              />
            )
          })}

          {nodes.map((node) => (
            <g key={node.id} className="orbit-node">
              <circle
                cx={node.x}
                cy={node.y}
                r="43"
                fill="rgba(13,15,20,0.96)"
                stroke={node.color}
                strokeWidth="1.3"
              />
              <circle cx={node.x} cy={node.y} r="36" fill="none" stroke="rgba(255,255,255,0.06)" />
              <text x={node.x} y={node.y + 1} textAnchor="middle" dominantBaseline="middle" className="orbit-node-label">
                {node.label.replace('AI ', '')}
              </text>
            </g>
          ))}

          <circle cx={cx} cy={cy} r="58" fill="rgba(13,15,20,0.96)" stroke="rgba(215,255,63,0.5)" />
          <circle cx={cx} cy={cy} r="49" fill="none" stroke="rgba(215,255,63,0.14)" strokeDasharray="2 5" />
          <text x={cx} y={cy - 5} textAnchor="middle" className="orbit-center-ai">
            AI
          </text>
          <text x={cx} y={cy + 15} textAnchor="middle" className="orbit-center-sub">
            × SIDE
          </text>
        </svg>
      </div>

      <div className="radar-caption">
        <span className="pulse-dot" />
        6 个赛道 · 16 条路径
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="live-dot" />
            AI SIDE HUSTLE FIELD GUIDE · 2026
          </div>

          <h1>
            用 AI 做副业，
            <br />
            别从<span className="accent">学工具</span>开始。
          </h1>

          <p className="hero-sub">
            从“我想用 AI 赚钱”到“第一笔钱到账”，中间缺的不是工具，是一条可交付的路径。16 个
            AI 副业方向、实现路径、定价、首单脚本和 90 天计划。
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#quiz">
              3 分钟找方向
              <Icon name="arrow" />
            </a>
            <a className="btn btn-ghost" href="#map">
              先看 16 个方向
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="num">16</span>
              <span className="label">AI 副业方向</span>
            </div>
            <div className="hero-stat">
              <span className="num">6</span>
              <span className="label">赛道</span>
            </div>
            <div className="hero-stat">
              <span className="num">90</span>
              <span className="label">天实验周期</span>
            </div>
            <div className="hero-stat">
              <span className="num">¥10K</span>
              <span className="label">试错预算</span>
            </div>
          </div>
        </div>

        <AIOrbit />
      </div>
    </section>
  )
}

const principles = [
  {
    index: '01',
    title: '卖结果，不卖工具。',
    body: '客户不为“会用 AI”付钱，只为“视频能发、客服能回、报告能看”付钱。先把交付物说清楚，再谈工具。',
  },
  {
    index: '02',
    title: '先服务，再产品。',
    body: '先用 AI 服务赚现金流，再把重复交付变成模板、工具、课程。首单前不要做完整产品。',
  },
  {
    index: '03',
    title: '人机分工。',
    body: 'AI 做 70% 的初稿和批量，人做 30% 的判断、审美、信任和交付。AI 越便宜，人的判断越值钱。',
  },
]

export function Thesis() {
  return (
    <section className="section thesis" id="thesis">
      <div className="container">
        <Reveal>
          <p className="thesis-kicker">THE ONE THING</p>
          <p className="thesis-quote">
            “AI 把生产成本打到了地板价，
            <br />
            但把 <em>信任</em> 和 <em>分发</em> 变得更贵。”
          </p>
        </Reveal>

        <div className="principles">
          {principles.map((principle, index) => (
            <Reveal key={principle.index} delay={index * 80}>
              <article className="principle">
                <span className="principle-index">{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const realityStats = [
  {
    big: '3-6 周',
    label: '服务型 AI 副业首单的常见周期',
    note: '不是 3 天，也不是“发一条就爆”。',
  },
  {
    big: '0-3,000',
    label: '前 3 个月的真实月收入区间',
    note: '少数人更高，但别拿幸存者当基准。',
  },
  {
    big: '70 / 30',
    label: 'AI 初稿 / 人工判断的比例',
    note: 'AI 做批量，人做审美、核验和交付。',
  },
  {
    big: '1 个',
    label: '一次只跑一个场景',
    note: '同时做视频、投研、课程，等于都没做。',
  },
]

const myths = [
  {
    myth: '会用 AI 就能赚钱。',
    fact: '能交付一个具体结果，才能赚钱。',
  },
  {
    myth: 'AI 视频发出去就有流量。',
    fact: '选题、脚本、分发、信任才是流量。',
  },
  {
    myth: 'AI 投资能稳赚。',
    fact: 'AI 只能辅助研究，不能消除市场风险。',
  },
]

export function Reality() {
  return (
    <section className="section reality" id="reality">
      <div className="container">
        <SectionHead
          index="01"
          eyebrow="REALITY CHECK"
          title="AI 副业的真相，和网上说的不太一样"
          sub="这份地图不保证你赚钱，只帮你少花冤枉钱、少走 3 个月弯路。先把预期拉回地面，再谈执行。"
        />

        <div className="reality-grid">
          {realityStats.map((stat, index) => (
            <Reveal key={stat.big} delay={index * 60}>
              <article className="reality-card">
                <span className="reality-big">{stat.big}</span>
                <span className="reality-label">{stat.label}</span>
                <span className="reality-note">{stat.note}</span>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="myth-list">
            {myths.map((item) => (
              <div className="myth-row" key={item.myth}>
                <span className="myth-side myth-bad">
                  <span className="myth-mark">×</span>
                  {item.myth}
                </span>
                <span className="myth-arrow">→</span>
                <span className="myth-side myth-good">
                  <span className="myth-mark">✓</span>
                  {item.fact}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="reality-callout">
            <span className="callout-label">如果只记住一句话</span>
            <p>先卖 10 次服务，再考虑做产品。AI 让你做得更快，但不会替你找到第一个客户。</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="compliance-strip">
            <span className="callout-label">合规提醒 / 投资方向</span>
            <p>
              本站的“AI 投研”只讨论研究支持、内容与工具，不构成投资建议，不荐股、不承诺收益、不代客理财。
              涉及证券、医疗、法律、广告、版权的内容，请先核对当地法规与平台规则。
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
