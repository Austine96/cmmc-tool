export type Answer = 'yes' | 'partial' | 'no' | null

export interface Question {
  id: number
  text: string
  subtext: string
  domains: string[]
  practiceCount: number
  pointValue: number
  options: {
    label: string
    value: Answer
    pointsLost: number
  }[]
}

export interface Gap {
  questionId: number
  questionText: string
  domains: string[]
  severity: 'critical' | 'high' | 'medium'
  pointsLost: number
  answer: Answer
}

export interface DomainScore {
  domain: string
  score: number
  maxScore: number
  percentage: number
}

export interface AssessmentResult {
  sprsScore: number
  practicesAtRisk: number
  criticalGaps: Gap[]
  domainScores: DomainScore[]
  riskLevel: 'critical' | 'high' | 'medium' | 'low'
}
