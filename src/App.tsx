import { useState } from 'react'
import type { Direction } from './types'
import { directionById } from './data/directions'
import { DirectionDrawer } from './components/DirectionDrawer'
import { DirectionMap } from './components/DirectionMap'
import { Plan } from './components/Plan'
import { Quiz } from './components/Quiz'
import { Scripts } from './components/Scripts'
import { Brainstorms } from './components/Brainstorms'
import { Budget } from './components/Budget'
import { AntiPatterns, Footer } from './components/Outro'
import { Hero, Nav, Reality, Thesis } from './components/Top'

const PLAN_DIRECTION_KEY = 'ai-lab.planDirection.v1'
const PLAN_META_KEY = 'ai-lab.planMeta.v1'

function Marquee() {
  const items = ['卖结果，不卖工具', '先服务，再产品', 'AI 做 70%，人做 30%', '先收钱，再交付', '合规是护城河', '一次只跑一个场景']

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function scrollToId(id: string) {
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, 120)
}

function scrollToPlan() {
  window.setTimeout(() => {
    const shell = document.querySelector('.plan-shell')
    if (!shell) {
      document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    window.scrollTo({
      top: shell.getBoundingClientRect().top + window.scrollY - 90,
      behavior: 'smooth',
    })
  }, 120)
}

export default function App() {
  const [selectedDirection, setSelectedDirection] = useState<Direction | null>(null)
  const [planDirection, setPlanDirection] = useState<Direction | null>(() => {
    try {
      const id = window.localStorage.getItem(PLAN_DIRECTION_KEY)
      return id ? directionById(id) ?? null : null
    } catch {
      return null
    }
  })

  function setPlan(direction: Direction) {
    setPlanDirection(direction)
    setSelectedDirection(null)
    try {
      window.localStorage.setItem(PLAN_DIRECTION_KEY, direction.id)
      const raw = window.localStorage.getItem(PLAN_META_KEY)
      const meta = raw ? (JSON.parse(raw) as { directionId?: string; startedAt?: number }) : null
      if (!meta || meta.directionId !== direction.id || !Number.isFinite(Number(meta.startedAt))) {
        window.localStorage.setItem(
          PLAN_META_KEY,
          JSON.stringify({ directionId: direction.id, startedAt: Date.now() }),
        )
      }
    } catch {
      // ignore
    }
    scrollToPlan()
  }

  return (
    <>
      <Nav />

      <main>
        <Hero />
        <Marquee />
        <Thesis />
        <Reality />
        <DirectionMap onOpenDirection={setSelectedDirection} onSetPlan={setPlan} />
        <Quiz onOpenDirection={setSelectedDirection} onSetPlan={setPlan} />
        <Plan
          direction={planDirection}
          onSetPlan={setPlan}
          onOpenDirection={setSelectedDirection}
          onOpenMap={() => scrollToId('map')}
        />
        <Scripts />
        <Brainstorms />
        <Budget />
        <AntiPatterns />
      </main>

      <Footer />

      <DirectionDrawer
        direction={selectedDirection}
        onClose={() => setSelectedDirection(null)}
        onSetPlan={setPlan}
        onOpenScripts={() => {
          setSelectedDirection(null)
          scrollToId('scripts')
        }}
      />
    </>
  )
}
