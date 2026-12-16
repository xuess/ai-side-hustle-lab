import { useEffect, useMemo, useState } from 'react'
import type { Direction } from '../types'
import { directions, familyMap } from '../data/directions'
import { quizQuestions, scoreDirections } from '../data/quiz'
import { Icon, Reveal, SectionHead } from './ui'

const STORAGE_KEY = 'ai-lab.quiz.v1'
const RESULTS_KEY = 'ai-lab.quizResults.v1'

function loadAnswers(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, string>) : {}
  } catch {
    return {}
  }
}

function optionLabel(questionId: string, value: string): string {
  const question = quizQuestions.find((item) => item.id === questionId)
  return question?.options.find((option) => option.value === value)?.label ?? value
}

export function Quiz({
  onOpenDirection,
  onSetPlan,
}: {
  onOpenDirection: (direction: Direction) => void
  onSetPlan: (direction: Direction) => void
}) {
  const initialAnswers = useMemo(loadAnswers, [])
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers)
  const [step, setStep] = useState(0)
  const [showResult, setShowResult] = useState(() =>
    quizQuestions.every((question) => Boolean(initialAnswers[question.id])),
  )

  const current = quizQuestions[step]
  const selected = answers[current.id]
  const answeredCount = Object.keys(answers).filter((key) =>
    quizQuestions.some((question) => question.id === key),
  ).length

  const results = useMemo(() => scoreDirections(directions, answers).slice(0, 3), [answers])

  useEffect(() => {
    if (!showResult || results.length === 0) return
    try {
      window.localStorage.setItem(
        RESULTS_KEY,
        JSON.stringify({
          updatedAt: Date.now(),
          answers,
          top: results.map((result) => ({
            id: result.direction.id,
            name: result.direction.name,
            family: result.direction.family,
            score: result.score,
            reasons: result.reasons,
          })),
        }),
      )
    } catch {
      // ignore unavailable storage
    }
  }, [results, answers, showResult])

  function selectOption(value: string) {
    const next = { ...answers, [current.id]: value }
    setAnswers(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // localStorage may be unavailable; the quiz still works in memory.
    }
  }

  function goNext() {
    if (!selected) return
    if (step < quizQuestions.length - 1) {
      setStep(step + 1)
      return
    }
    setShowResult(true)
  }

  function reset() {
    setAnswers({})
    setStep(0)
    setShowResult(false)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
      window.localStorage.removeItem(RESULTS_KEY)
    } catch {
      // ignore
    }
  }

  const summary = [
    { id: 'time', prefix: '每周 ', suffix: '' },
    { id: 'work', prefix: '', suffix: '' },
    { id: 'goal', prefix: '', suffix: '' },
    { id: 'aiLevel', prefix: 'AI 水平 ', suffix: '' },
    { id: 'face', prefix: '', suffix: '' },
    { id: 'horizon', prefix: '回报周期 ', suffix: '' },
  ]

  return (
    <section className="section quiz" id="quiz">
      <div className="container">
        <SectionHead
          index="03"
          eyebrow="FIND YOUR LANE"
          title={
            <>
              3 分钟，
              <br />
              找到你的 AI 副业切入点。
            </>
          }
          sub="没有标准答案。选你真实的情况，不是你想成为的样子。结果只是决策辅助，不是命运。"
        />

        <Reveal>
          <div className="quiz-card">
            {!showResult ? (
              <>
                <div className="quiz-top">
                  <span className="mono">
                    QUESTION {String(step + 1).padStart(2, '0')} / {String(quizQuestions.length).padStart(2, '0')}
                  </span>
                  <span className="mono muted">{Math.round((step / quizQuestions.length) * 100)}%</span>
                </div>
                <div className="quiz-progress">
                  <span style={{ width: `${(step / quizQuestions.length) * 100}%` }} />
                </div>

                <h3 className="quiz-question">{current.title}</h3>
                <p className="quiz-sub">{current.subtitle}</p>

                <div className={`quiz-options ${current.options.length === 5 ? 'is-five' : ''}`}>
                  {current.options.map((option, index) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`quiz-option ${selected === option.value ? 'is-selected' : ''}`}
                      onClick={() => selectOption(option.value)}
                      aria-pressed={selected === option.value}
                    >
                      <span className="quiz-letter">{String.fromCharCode(65 + index)}</span>
                      <span className="quiz-option-text">
                        <strong>{option.label}</strong>
                        <small>{option.hint}</small>
                      </span>
                      {selected === option.value ? (
                        <span className="quiz-check">
                          <Icon name="check" size={16} />
                        </span>
                      ) : null}
                    </button>
                  ))}
                </div>

                <div className="quiz-nav">
                  <button
                    className="btn btn-ghost btn-small"
                    type="button"
                    onClick={() => setStep(Math.max(0, step - 1))}
                    disabled={step === 0}
                  >
                    上一题
                  </button>
                  <div className="quiz-nav-right">
                    <span className="quiz-answered mono muted">{answeredCount} / {quizQuestions.length} 已答</span>
                    <button
                      className="btn btn-primary btn-small"
                      type="button"
                      onClick={goNext}
                      disabled={!selected}
                    >
                      {step === quizQuestions.length - 1 ? '看结果' : '下一题'}
                      <Icon name="arrow" size={15} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="quiz-result">
                <div className="quiz-result-head">
                  <div>
                    <span className="eyebrow">YOUR TOP 3</span>
                    <h3>先跑这三个里的一个。</h3>
                    <p>
                      匹配度高不代表轻松，只代表它和你的时间、优势、风险偏好更合拍。前三个接近时，不要继续算分——选那个你今晚就能开始、且最愿意接触其客户的。
                    </p>
                  </div>
                  <button className="text-btn" type="button" onClick={reset}>
                    <Icon name="reset" size={14} />
                    重新测试
                  </button>
                </div>

                <div className="answer-summary">
                  {summary.map((item) => {
                    const value = answers[item.id]
                    if (!value) return null
                    return (
                      <span className="answer-chip" key={item.id}>
                        {item.prefix}
                        {optionLabel(item.id, value)}
                        {item.suffix}
                      </span>
                    )
                  })}
                </div>

                <div className="result-list">
                  {results.map((result, index) => {
                    const family = familyMap[result.direction.family]
                    return (
                      <div className="result-row" key={result.direction.id}>
                        <span className="result-rank">{String(index + 1).padStart(2, '0')}</span>
                        <div className="result-main">
                          <div className="result-title">
                            <h4>{result.direction.name}</h4>
                            <span style={{ color: family.color }}>{family.label}</span>
                          </div>
                          <p className="result-tagline">{result.direction.tagline}</p>
                          <div className="reason-chips">
                            {result.reasons.map((reason) => (
                              <span className="reason-chip" key={reason}>
                                {reason}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="result-score">
                          <span className="match-num">{result.score}%</span>
                          <span className="match-track">
                            <span style={{ width: `${result.score}%` }} />
                          </span>
                          <span className="match-label">匹配度</span>
                        </div>
                        <div className="result-actions">
                          <button
                            className="btn btn-primary btn-small"
                            type="button"
                            onClick={() => onSetPlan(result.direction)}
                          >
                            设为计划
                          </button>
                          <button
                            className="btn btn-ghost btn-small"
                            type="button"
                            onClick={() => onOpenDirection(result.direction)}
                          >
                            作战卡
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="quiz-result-foot">
                  <p>
                    不确定？把前三个的“启动成本”和“首单周期”对比一下，选那个失败成本最低的。
                  </p>
                  <a className="text-btn accent" href="#map">
                    看全部 16 个方向
                    <Icon name="arrow" size={14} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
