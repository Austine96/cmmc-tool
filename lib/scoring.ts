import type { Answer, AssessmentResult, ContractType, Gap, DomainScore } from '@/types/assessment'
import { level1Questions, level2Questions } from './questions'

const LEVEL2_DOMAIN_MAX: Record<string, number> = {
  'Access Control': 22,
  'Audit & Accountability': 9,
  'Awareness & Training': 3,
  'Configuration Management': 9,
  'Identification & Authentication': 11,
  'Incident Response': 3,
  'Maintenance': 6,
  'Media Protection': 9,
  'Personnel Security': 2,
  'Physical Protection': 6,
  'Risk Assessment': 3,
  'Security Assessment': 4,
  'System & Communications Protection': 16,
  'System & Information Integrity': 7,
}

const LEVEL1_DOMAIN_MAX: Record<string, number> = {
  'Access Control': 4,
  'Identification & Authentication': 2,
  'Media Protection': 1,
  'Physical Protection': 4,
  'System & Communications Protection': 2,
  'System & Information Integrity': 4,
}

function calculateLevel1Score(answers: Record<number, Answer>): AssessmentResult {
  let totalPointsLost = 0
  const gaps: Gap[] = []
  const domainPointsLost: Record<string, number> = {}

  for (const question of level1Questions) {
    const answer = answers[question.id]
    if (!answer || answer === null) continue

    const option = question.options.find(o => o.value === answer)
    if (!option) continue

    const pointsLost = option.pointsLost
    totalPointsLost += pointsLost

    const pointsPerDomain = pointsLost / question.domains.length
    for (const domain of question.domains) {
      domainPointsLost[domain] = (domainPointsLost[domain] ?? 0) + pointsPerDomain
    }

    if (pointsLost > 0) {
      const severity: Gap['severity'] =
        pointsLost >= 3 ? 'critical' : pointsLost >= 2 ? 'high' : 'medium'
      gaps.push({
        questionId: question.id,
        questionText: question.text,
        domains: question.domains,
        severity,
        pointsLost,
        answer,
      })
    }
  }

  gaps.sort((a, b) => b.pointsLost - a.pointsLost)

  const domainScores: DomainScore[] = Object.entries(LEVEL1_DOMAIN_MAX).map(([domain, maxScore]) => {
    const lost = domainPointsLost[domain] ?? 0
    const score = Math.max(0, maxScore - lost)
    return {
      domain,
      score: Math.round(score),
      maxScore,
      percentage: Math.round((score / maxScore) * 100),
    }
  })

  const practicesMet = 17 - totalPointsLost
  const riskLevel: AssessmentResult['riskLevel'] =
    practicesMet >= 15 ? 'low' :
    practicesMet >= 10 ? 'medium' :
    practicesMet >= 5  ? 'high' : 'critical'

  return {
    level: 1,
    contractType: 'fci',
    sprsScore: practicesMet,
    maxScore: 17,
    practicesAtRisk: totalPointsLost,
    criticalGaps: gaps,
    domainScores,
    riskLevel,
  }
}

function calculateLevel2Score(answers: Record<number, Answer>): AssessmentResult {
  let totalPointsLost = 0
  const gaps: Gap[] = []
  const domainPointsLost: Record<string, number> = {}

  for (const question of level2Questions) {
    const answer = answers[question.id]
    if (!answer || answer === null) continue

    const option = question.options.find(o => o.value === answer)
    if (!option) continue

    const pointsLost = option.pointsLost
    totalPointsLost += pointsLost

    const pointsPerDomain = pointsLost / question.domains.length
    for (const domain of question.domains) {
      domainPointsLost[domain] = (domainPointsLost[domain] ?? 0) + pointsPerDomain
    }

    if (pointsLost > 0) {
      const severity: Gap['severity'] =
        pointsLost >= 15 ? 'critical' : pointsLost >= 7 ? 'high' : 'medium'
      gaps.push({
        questionId: question.id,
        questionText: question.text,
        domains: question.domains,
        severity,
        pointsLost,
        answer,
      })
    }
  }

  gaps.sort((a, b) => b.pointsLost - a.pointsLost)

  const domainScores: DomainScore[] = Object.entries(LEVEL2_DOMAIN_MAX).map(([domain, maxScore]) => {
    const lost = domainPointsLost[domain] ?? 0
    const score = Math.max(0, maxScore - lost)
    return {
      domain,
      score: Math.round(score),
      maxScore,
      percentage: Math.round((score / maxScore) * 100),
    }
  })

  const sprsScore = 110 - totalPointsLost
  const practicesAtRisk = gaps.reduce((sum, g) => sum + g.pointsLost, 0)

  const riskLevel: AssessmentResult['riskLevel'] =
    sprsScore < 0  ? 'critical' :
    sprsScore < 50 ? 'high' :
    sprsScore < 90 ? 'medium' : 'low'

  return {
    level: 2,
    contractType: 'cui',
    sprsScore,
    maxScore: 110,
    practicesAtRisk,
    criticalGaps: gaps,
    domainScores,
    riskLevel,
  }
}

export function calculateScore(answers: Record<number, Answer>, contractType: ContractType = 'cui'): AssessmentResult {
  return contractType === 'fci'
    ? calculateLevel1Score(answers)
    : calculateLevel2Score(answers)
}
