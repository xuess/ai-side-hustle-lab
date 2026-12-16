export type FamilyId = 'video' | 'visual' | 'service' | 'coach' | 'invest' | 'product'

export interface CostItem {
  label: string
  amount: string
}

export interface Step {
  title: string
  detail: string
  time: string
}

export interface Scores {
  speed: number
  ticket: number
  leverage: number
  moat: number
  ease: number
  social: number
}

export interface Direction {
  id: string
  index: number
  name: string
  en: string
  family: FamilyId
  tagline: string
  oneLiner: string
  whyNow: string
  cost: {
    min: number
    max: number
    note: string
    items: CostItem[]
  }
  pricing: {
    model: string
    range: string
    note: string
  }
  firstSale: {
    min: number
    max: number
  }
  monthly: {
    min: number
    max: number
  }
  hours: string
  scores: Scores
  aiLeverage: string
  humanEdge: string
  toolStack: string[]
  path: {
    phase: string
    detail: string
  }[]
  firstSteps: Step[]
  channels: string[]
  deliverables: string[]
  risks: string[]
  goodFit: string[]
  badFit: string[]
  math: string
  kill: string
  tags: string[]
  compliance: string
  fit: {
    traits: string[]
    aiLevel: 1 | 2 | 3 | 4
    onCamera: 'yes' | 'voice' | 'no' | 'any'
    capital: 'low' | 'mid' | 'high'
    inventory: boolean
    minHours: number
    remote: boolean
  }
}

export interface Family {
  id: FamilyId
  label: string
  en: string
  desc: string
  color: string
}

export interface Script {
  id: string
  category: string
  title: string
  scene: string
  body: string
  tips: string[]
}

export interface Brainstorm {
  id: string
  title: string
  oneLiner: string
  why: string
  firstStep: string
  risk: string
  price: string
  tag: string
}

export interface QuizOption {
  value: string
  label: string
  hint: string
}

export interface QuizQuestion {
  id: string
  title: string
  subtitle: string
  options: QuizOption[]
}

export interface MatchResult {
  direction: Direction
  score: number
  reasons: string[]
}

export interface PlanTask {
  id: string
  text: string
}

export interface PlanPhase {
  id: string
  label: string
  range: string
  goal: string
  tasks: PlanTask[]
}
