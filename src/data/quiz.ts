import type { Direction, MatchResult, QuizQuestion } from '../types'

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'time',
    title: '你每周能稳定拿出多少小时？',
    subtitle: '不是最理想的一周，是普通的一周。',
    options: [
      { value: '6', label: '5-8 小时', hint: '下班后 1 小时，周末留半天' },
      { value: '12', label: '8-15 小时', hint: '工作日 2 小时 + 周末一个下午' },
      { value: '20', label: '15-25 小时', hint: '接近半职，愿意牺牲一些休息' },
      { value: '28', label: '25 小时以上', hint: '可以全职试 3 个月' },
    ],
  },
  {
    id: 'work',
    title: '你更愿意做哪种工作？',
    subtitle: '选你不费劲就能做得下去的那一种，不是听起来最赚钱的。',
    options: [
      { value: 'video', label: '镜头前表达 / 做视频', hint: '口播、拍剪、做频道' },
      { value: 'visual', label: '做图 / 设计 / 审美', hint: '电商图、肖像、视觉' },
      { value: 'people', label: '与人沟通 / 卖服务', hint: '销售、交付、陪跑、组织' },
      { value: 'research', label: '研究 / 写作 / 分析', hint: '财报、行业、内容' },
      { value: 'tech', label: '搭工具 / 做流程', hint: 'Agent、自动化、产品' },
    ],
  },
  {
    id: 'goal',
    title: '你现在最想要什么？',
    subtitle: '只能选一个。不同的目标，适合完全不同的方向。',
    options: [
      { value: 'speed', label: '最快拿到首单', hint: '2-4 周内看到第一笔钱' },
      { value: 'ticket', label: '更高的客单价', hint: '一单顶几单，不想做低价' },
      { value: 'leverage', label: '能积累的资产', hint: '内容、产品、客户池，越做越值钱' },
      { value: 'stability', label: '低风险的稳定现金流', hint: '不要大起大落，能持续' },
    ],
  },
  {
    id: 'aiLevel',
    title: '你现在的 AI 水平？',
    subtitle: '诚实一点。不会可以学，但别高估自己。',
    options: [
      { value: '1', label: '只用过聊天', hint: '会问问题、复制结果' },
      { value: '2', label: '会写提示词', hint: '能让 AI 稳定产出文案/图' },
      { value: '3', label: '会搭工作流', hint: '用过 Coze/Dify/n8n 或自动化' },
      { value: '4', label: '会写代码 / API', hint: '能接 API、部署、做小工具' },
    ],
  },
  {
    id: 'face',
    title: '你愿意露脸或出声吗？',
    subtitle: '这会直接决定你做视频、直播，还是幕后制作。',
    options: [
      { value: 'yes', label: '愿意露脸', hint: '口播、直播、出镜都行' },
      { value: 'voice', label: '只用声音', hint: '可以配音，但不露脸' },
      { value: 'no', label: '不露脸', hint: '只做幕后、图文、工具' },
      { value: 'any', label: '都可以', hint: '看哪个方向更合适' },
    ],
  },
  {
    id: 'horizon',
    title: '你能接受多长的回报周期？',
    subtitle: '诚实一点。等不及的人，不适合做需要积累的方向。',
    options: [
      { value: '2', label: '2 周内', hint: '最好马上见到钱' },
      { value: '4', label: '1 个月内', hint: '可以等一个交付周期' },
      { value: '12', label: '3 个月内', hint: '愿意先积累再收钱' },
      { value: '24', label: '6 个月以上', hint: '看重长期复利' },
    ],
  },
]

function faceScore(user: string, fit: string): number {
  if (fit === 'any' || user === 'any') return 3
  if (user === fit) return 6
  if (user === 'no' && fit === 'yes') return -10
  if (user === 'no' && fit === 'voice') return -4
  if (user === 'voice' && fit === 'yes') return -6
  if (user === 'yes' && fit === 'no') return -2
  return 0
}

export function scoreDirections(
  allDirections: Direction[],
  answers: Record<string, string>,
): MatchResult[] {
  const hours = Number(answers.time || 12)
  const work = answers.work || 'people'
  const goal = answers.goal || 'speed'
  const aiLevel = Number(answers.aiLevel || 2)
  const face = answers.face || 'any'
  const horizon = Number(answers.horizon || 4)

  const results = allDirections.map((direction) => {
    const d = direction
    let score = 50
    const reasons = new Set<string>()

    if (hours >= d.fit.minHours) {
      score += 7
      reasons.add(`每周 ${hours} 小时够用`)
    } else {
      score -= Math.min(15, (d.fit.minHours - hours) * 2)
    }

    const workTraits =
      work === 'people'
        ? ['people', 'sales', 'teaching']
        : work === 'research'
          ? ['research', 'writing']
          : work === 'visual'
            ? ['visual', 'creative']
            : work === 'tech'
              ? ['tech', 'product']
              : [work]
    const workMatch = workTraits.some((trait) => d.fit.traits.includes(trait))
    if (workMatch) {
      score += 14
      reasons.add('符合你愿意投入的方式')
    } else {
      score -= 8
    }

    if (work === 'people' && d.fit.traits.includes('people')) {
      score += 2
    }

    switch (goal) {
      case 'speed':
        score += (d.scores.speed - 3) * 7
        score += (d.scores.ease - 3) * 2
        if (d.scores.speed >= 4) reasons.add('首单速度快')
        break
      case 'ticket':
        score += (d.scores.ticket - 3) * 7
        if (d.scores.ticket >= 4) reasons.add('客单价空间大')
        break
      case 'leverage':
        score += (d.scores.leverage - 3) * 8
        if (d.scores.leverage >= 4) reasons.add('能积累长期资产')
        break
      case 'stability':
        score += (d.scores.moat - 3) * 5 + (5 - d.scores.social) * 2
        if (d.scores.moat >= 4) reasons.add('客户关系更稳')
        break
    }

    if (aiLevel >= d.fit.aiLevel) {
      score += 10
      reasons.add('你的 AI 水平能直接上手')
    } else {
      score -= (d.fit.aiLevel - aiLevel) * 6
    }

    score += faceScore(face, d.fit.onCamera)

    if (face === 'no' && d.fit.onCamera === 'no') reasons.add('不需要露脸')
    if (face === 'yes' && d.fit.onCamera === 'yes') reasons.add('可以发挥镜头表达')
    if (face === 'voice' && d.fit.onCamera === 'voice') reasons.add('只需要声音')

    if (horizon <= 2) {
      if (d.firstSale.max <= 2) {
        score += 10
        reasons.add('2 周内有机会收到首单')
      } else if (d.firstSale.max <= 4) {
        score += 2
      } else {
        score -= 15
      }
    } else if (horizon <= 4) {
      if (d.firstSale.max <= 4) {
        score += 10
        reasons.add('首单周期在 1 个月内')
      } else if (d.firstSale.max <= 6) {
        score += 2
      } else {
        score -= 10
      }
    } else if (horizon <= 12) {
      if (d.firstSale.max <= 12) {
        score += 8
        reasons.add('3 个月内能跑通首单')
      } else {
        score -= 6
      }
    } else {
      score += 5
      if (d.scores.leverage >= 4) {
        score += 3
        reasons.add('适合用 6 个月换复利')
      }
    }

    score = Math.round(48 + (score - 50) * 0.82)
    score = Math.max(38, Math.min(97, score))

    if (reasons.size < 3) {
      if (d.cost.min <= 1000) reasons.add('启动轻，适合先验证')
      if (d.monthly.max >= 8000) reasons.add('收入上限较高')
      if (d.fit.remote) reasons.add('可以远程交付')
    }

    return {
      direction: d,
      score,
      reasons: Array.from(reasons).slice(0, 4),
    }
  })

  return results.sort((a, b) => b.score - a.score)
}
