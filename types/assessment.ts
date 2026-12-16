export type Answer = 'yes' | 'partial' | 'no' | null

export type ContractType = 'fci' | 'cui'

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
  level: 1 | 2
  contractType: ContractType
  sprsScore: number       // Level 2: SPRS 0–110; Level 1: practices met 0–17
  maxScore: number        // Level 2: 110; Level 1: 17
  practicesAtRisk: number
  criticalGaps: Gap[]
  domainScores: DomainScore[]
  riskLevel: 'critical' | 'high' | 'medium' | 'low'
}
