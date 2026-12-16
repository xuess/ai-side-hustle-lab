import type { Direction, PlanPhase } from '../types'

export function buildPlan(direction: Direction): PlanPhase[] {
  const d = direction
  const firstDeliverables = d.deliverables.slice(0, 3).join('、')
  const firstTools = d.toolStack.slice(0, 3).join('、')

  return [
    {
      id: 'p1',
      label: '验证需求',
      range: '第 1-2 周',
      goal: d.path[0]?.detail ?? '做一个最小样品，找 20 个目标客户验证。',
      tasks: [
        { id: `${d.id}-p1-1`, text: `写下你的“一句话交付”：${d.oneLiner}` },
        { id: `${d.id}-p1-2`, text: '列出 20 个具体目标客户/用户：他们是谁、在哪、现在怎么解决。' },
        { id: `${d.id}-p1-3`, text: `做一个最小样品：${d.firstSteps[0]?.title ?? '做出第一个可展示的成果'}。` },
        { id: `${d.id}-p1-4`, text: `定一个“试单价”和“正价”，参考：${d.pricing.range}。` },
        { id: `${d.id}-p1-5`, text: `准备工具栈：${firstTools}。` },
        { id: `${d.id}-p1-6`, text: '发 3 条内容，公开记录你正在做的 AI 实验。' },
      ],
    },
    {
      id: 'p2',
      label: '首单交付',
      range: '第 3-4 周',
      goal: d.path[1]?.detail ?? '拿到第一笔定金，完成一次真实交付。',
      tasks: [
        { id: `${d.id}-p2-1`, text: '每天触达 5 个人，用脚本库，不群发。' },
        { id: `${d.id}-p2-2`, text: '给 10 个人一次 15 分钟免费诊断：限时，不免费交付。' },
        { id: `${d.id}-p2-3`, text: '争取 3 个意向，其中至少 1 个付定金。' },
        { id: `${d.id}-p2-4`, text: `首单只承诺 ${d.firstSale.min}-${d.firstSale.max} 周内能交付的范围。` },
        { id: `${d.id}-p2-5`, text: '收到定金后，先确认验收标准、AI 使用边界和合规授权。' },
        { id: `${d.id}-p2-6`, text: '记录每次拒绝的理由，周末复盘一次。' },
      ],
    },
    {
      id: 'p3',
      label: '案例放大',
      range: '第 5-8 周',
      goal: d.path[2]?.detail ?? '把首单变成案例、评价和转介绍。',
      tasks: [
        { id: `${d.id}-p3-1`, text: `首单交付：${firstDeliverables}。` },
        { id: `${d.id}-p3-2`, text: '超出预期 10%，但不要无限加需求。' },
        { id: `${d.id}-p3-3`, text: '收 1 条文字评价 + 1 个可公开的前后对比。' },
        { id: `${d.id}-p3-4`, text: '把报价提高 20-30%，更新介绍页/商品页。' },
        { id: `${d.id}-p3-5`, text: '请首单客户转介绍 1 个人。' },
        { id: `${d.id}-p3-6`, text: '把交付流程写成 SOP，记录实际耗时和 AI 工具成本。' },
      ],
    },
    {
      id: 'p4',
      label: '系统化',
      range: '第 9-12 周',
      goal: d.path[3]?.detail ?? '判断这件事值不值得加码，而不是靠感觉坚持。',
      tasks: [
        { id: `${d.id}-p4-1`, text: '目标：2 个复购或转介绍客户。' },
        { id: `${d.id}-p4-2`, text: '设计一个月度/套餐产品，降低每次销售的成本。' },
        { id: `${d.id}-p4-3`, text: '算清真实时薪：收入 ÷ 实际投入小时（含 AI 工具成本）。' },
        { id: `${d.id}-p4-4`, text: `决定加码还是换方向，对照止损线：${d.kill}` },
        { id: `${d.id}-p4-5`, text: '写下下一个 90 天实验，只保留一个核心指标。' },
        { id: `${d.id}-p4-6`, text: '复盘 AI 工具账单和合规风险，砍掉不用的订阅。' },
      ],
    },
  ]
}
