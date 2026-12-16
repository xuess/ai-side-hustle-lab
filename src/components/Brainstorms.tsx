import { useRef, useState } from 'react'
import { brainstorms } from '../data/brainstorms'
import { Icon, Reveal, SectionHead } from './ui'

export function Brainstorms() {
  const [highlightId, setHighlightId] = useState<string | null>(null)
  const timeoutRef = useRef<number | null>(null)

  function shuffle() {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    const pool = brainstorms.filter((item) => item.id !== highlightId)
    const picked = pool[Math.floor(Math.random() * pool.length)]
    if (!picked) return
    setHighlightId(picked.id)
    window.setTimeout(() => {
      document.getElementById(`brainstorm-${picked.id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 50)
    timeoutRef.current = window.setTimeout(() => setHighlightId(null), 4000)
  }

  return (
    <section className="section brainstorms" id="brainstorms">
      <div className="container">
        <SectionHead
          index="06"
          eyebrow="WILDCARD IDEAS"
          title={
            <>
              12 个 AI 脑洞，
              <br />
              不那么卷，但可能适合你。
            </>
          }
          sub="不适合所有人。每个都附了第一步和最大风险。先看，不急着做；有感觉的，记下来，放进你的下一个 90 天。"
          action={
            <button className="btn btn-ghost btn-small shuffle-btn" type="button" onClick={shuffle}>
              <Icon name="shuffle" size={15} />
              随机抽一个
            </button>
          }
        />

        <div className="brain-grid">
          {brainstorms.map((idea, index) => (
            <Reveal key={idea.id} delay={Math.min(index, 5) * 45}>
              <article
                id={`brainstorm-${idea.id}`}
                className={`brain-card ${highlightId === idea.id ? 'is-highlighted' : ''}`}
              >
                <div className="brain-top">
                  <span className="brain-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="brain-tag">{idea.tag}</span>
                </div>

                <h3>{idea.title}</h3>
                <p className="brain-one">{idea.oneLiner}</p>
                <p className="brain-price">{idea.price}</p>

                <details className="brain-details">
                  <summary>展开：为什么 / 第一步 / 风险</summary>
                  <div className="brain-detail-body">
                    <p>
                      <strong>为什么可能成立</strong>
                      {idea.why}
                    </p>
                    <p>
                      <strong>第一步</strong>
                      {idea.firstStep}
                    </p>
                    <p>
                      <strong>最大风险</strong>
                      {idea.risk}
                    </p>
                  </div>
                </details>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="brain-note">
          <Icon name="spark" size={18} />
          <p>
            脑洞不是商业模式。先把“谁付钱、为什么现在付、交付什么”写清楚，再决定要不要投入一个周末。
          </p>
        </div>
      </div>
    </section>
  )
}
