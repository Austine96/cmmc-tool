import type { Answer, AssessmentResult, Gap, DomainScore } from '@/types/assessment'
import { questions } from './questions'

const DOMAIN_MAX_SCORES: Record<string, number> = {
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

export function calculateScore(answers: Record<number, Answer>): AssessmentResult {
  let totalPointsLost = 0
  const gaps: Gap[] = []
  const domainPointsLost: Record<string, number> = {}

  for (const question of questions) {
    const answer = answers[question.id]
    if (!answer || answer === null) continue

    const option = question.options.find(o => o.value === answer)
    if (!option) continue

    const pointsLost = option.pointsLost
    totalPointsLost += pointsLost

    // Track per-domain points lost (distribute evenly across domains)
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

  const domainScores: DomainScore[] = Object.entries(DOMAIN_MAX_SCORES).map(([domain, maxScore]) => {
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
    sprsScore < 0 ? 'critical' :
    sprsScore < 50 ? 'high' :
    sprsScore < 90 ? 'medium' : 'low'

  return {
    sprsScore,
    practicesAtRisk,
    criticalGaps: gaps,
    domainScores,
    riskLevel,
  }
}
