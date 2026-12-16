import { useState } from 'react'
import type { Script } from '../types'
import { scripts } from '../data/scripts'
import { Icon, Reveal, SectionHead, useCopy } from './ui'

const categories = ['全部', '获客', '成交', '合作', '内容']

function ScriptCard({ script }: { script: Script }) {
  const [open, setOpen] = useState(false)
  const { copied, copy } = useCopy(script.body)

  return (
    <article className="script-card">
      <div className="script-top">
        <span className="script-category">{script.category}</span>
        <button className={`copy-btn ${copied ? 'is-copied' : ''}`} type="button" onClick={copy}>
          <Icon name={copied ? 'check' : 'copy'} size={14} />
          {copied ? '已复制' : '复制全文'}
        </button>
      </div>

      <h3 className="script-title">{script.title}</h3>
      <p className="script-scene">{script.scene}</p>

      <button
        className={`script-toggle ${open ? 'is-open' : ''}`}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {open ? '收起' : '展开全文'}
        <Icon name="chevron" size={14} />
      </button>

      <div className={`script-body ${open ? 'is-open' : ''}`}>
        <pre>{script.body}</pre>
        <div className="script-tips">
          <span className="script-tips-label">使用提示</span>
          <ul>
            {script.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function Scripts() {
  const [category, setCategory] = useState('全部')
  const filtered = category === '全部' ? scripts : scripts.filter((script) => script.category === category)

  return (
    <section className="section scripts" id="scripts">
      <div className="container">
        <SectionHead
          index="05"
          eyebrow="SCRIPTS & TEMPLATES"
          title={
            <>
              10 个 AI 首单脚本，
              <br />
              先从 3 个开始。
            </>
          }
          sub="复制、替换方括号里的内容、发出去。不要追求完美，先发 10 条。真实案例比话术重要。"
          action={
            <div className="script-count">
              <span className="mono">{String(scripts.length).padStart(2, '0')}</span>
              <span>条可直接改</span>
            </div>
          }
        />

        <div className="script-filter">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`tab ${category === item ? 'is-active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="script-grid">
          {filtered.map((script, index) => (
            <Reveal key={script.id} delay={Math.min(index, 5) * 50}>
              <ScriptCard script={script} />
            </Reveal>
          ))}
        </div>

        <div className="script-principles">
          <span className="callout-label">发送前，检查这 4 件事</span>
          <div className="script-principles-grid">
            <div>
              <strong>01 / 不群发</strong>
              <p>第一条带一个具体案例或具体观察，证明你看过对方的店/内容。</p>
            </div>
            <div>
              <strong>02 / 先给再看</strong>
              <p>先发 demo、样片、清单，不要第一条就发报价单。</p>
            </div>
            <div>
              <strong>03 / 不承诺结果</strong>
              <p>承诺交付物、时间、修改次数，不承诺爆款、涨粉、包过。</p>
            </div>
            <div>
              <strong>04 / 3 天跟进</strong>
              <p>没回复就发一个新信息，然后停止。不要连续追问。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
