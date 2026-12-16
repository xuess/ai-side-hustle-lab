import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Scores } from '../types'

export type IconName =
  | 'arrow'
  | 'close'
  | 'copy'
  | 'check'
  | 'search'
  | 'spark'
  | 'shuffle'
  | 'download'
  | 'reset'
  | 'chevron'
  | 'plus'
  | 'external'
  | 'menu'

const iconPaths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </>
  ),
  check: <path d="M20 6L9 17l-5-5" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </>
  ),
  spark: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />,
  shuffle: <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />,
  download: <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />,
  reset: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
  chevron: <path d="M6 9l6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  external: <path d="M14 3h7v7M21 3l-9 9M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
}

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function SectionHead({
  index,
  eyebrow,
  title,
  sub,
  action,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  sub?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="section-head">
      <div className="section-head-main">
        <div className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span>{eyebrow}</span>
        </div>
        <h2 className="section-title">{title}</h2>
        {sub ? <p className="section-sub">{sub}</p> : null}
      </div>
      {action ? <div className="section-head-action">{action}</div> : null}
    </div>
  )
}

const scoreLabels: Record<keyof Scores, string> = {
  speed: '首单速度',
  ticket: '客单价',
  leverage: '可积累性',
  moat: '壁垒',
  ease: '易启动',
  social: '社交消耗',
}

export function ScoreBars({
  scores,
  keys = ['speed', 'ticket', 'leverage'],
}: {
  scores: Scores
  keys?: (keyof Scores)[]
}) {
  return (
    <div className="score-bars">
      {keys.map((key) => (
        <div className="score-row" key={key}>
          <span className="score-label">{scoreLabels[key]}</span>
          <span className="score-track">
            <span className="score-fill" style={{ width: `${(scores[key] / 5) * 100}%` }} />
          </span>
          <span className="score-value">{scores[key]}</span>
        </div>
      ))}
    </div>
  )
}

export function formatMoney(value: number): string {
  return `¥${value.toLocaleString('zh-CN')}`
}

export function formatRange(min: number, max: number): string {
  if (min === 0) return `¥0-${max.toLocaleString('zh-CN')}`
  return `${formatMoney(min)}-${max.toLocaleString('zh-CN')}`
}

export function useCopy(text: string, resetMs = 1800) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), resetMs)
  }

  return { copied, copy }
}
