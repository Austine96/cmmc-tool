import type { Question } from '@/types/assessment'

export const questions: Question[] = [
  {
    id: 1,
    text: "Does every person at your company use their own unique login with two-factor authentication (MFA) to access work systems?",
    subtext: "MFA means a password plus a code sent to your phone or an app like Microsoft Authenticator or Google Authenticator.",
    domains: ["Identification & Authentication", "Access Control"],
    practiceCount: 11,
    pointValue: 22,
    options: [
      { label: "Yes — everyone uses MFA", value: "yes", pointsLost: 0 },
      { label: "Some people do, not everyone", value: "partial", pointsLost: 11 },
      { label: "No — we just use passwords", value: "no", pointsLost: 22 }
    ]
  },
  {
    id: 2,
    text: "When someone leaves your company, do you immediately disable their access to all systems, email, and files?",
    subtext: "This includes removing access on the same day they leave — not days or weeks later.",
    domains: ["Access Control", "Personnel Security"],
    practiceCount: 5,
    pointValue: 10,
    options: [
      { label: "Yes — same-day removal, every time", value: "yes", pointsLost: 0 },
      { label: "Usually within a few days", value: "partial", pointsLost: 5 },
      { label: "No formal process for this", value: "no", pointsLost: 10 }
    ]
  },
  {
    id: 3,
    text: "Are all laptops, desktops, and devices that touch defense data encrypted?",
    subtext: "Encryption scrambles data so it's unreadable if a device is stolen. BitLocker (Windows) or FileVault (Mac) are common tools.",
    domains: ["Media Protection", "System & Communications Protection"],
    practiceCount: 9,
    pointValue: 18,
    options: [
      { label: "Yes — all devices are encrypted", value: "yes", pointsLost: 0 },
      { label: "Some devices, not all", value: "partial", pointsLost: 9 },
      { label: "No — devices are not encrypted", value: "no", pointsLost: 18 }
    ]
  },
  {
    id: 4,
    text: "Does your company have a written policy for how employees should handle and protect sensitive defense information?",
    subtext: "This is a documented set of rules — not just word of mouth — covering things like who can access data, how it's stored, and how to report problems.",
    domains: ["Awareness & Training", "Configuration Management"],
    practiceCount: 6,
    pointValue: 12,
    options: [
      { label: "Yes — written and employees have read it", value: "yes", pointsLost: 0 },
      { label: "We have something informal or incomplete", value: "partial", pointsLost: 6 },
      { label: "No written policy exists", value: "no", pointsLost: 12 }
    ]
  },
  {
    id: 5,
    text: "Do you receive and apply security updates to all computers and software within 30 days of release?",
    subtext: "Security patches fix known vulnerabilities. Attackers exploit unpatched systems — this is one of the most common ways companies get breached.",
    domains: ["Configuration Management", "System & Information Integrity"],
    practiceCount: 8,
    pointValue: 16,
    options: [
      { label: "Yes — patches applied within 30 days", value: "yes", pointsLost: 0 },
      { label: "Sometimes — no consistent process", value: "partial", pointsLost: 8 },
      { label: "No — updates happen sporadically", value: "no", pointsLost: 16 }
    ]
  },
  {
    id: 6,
    text: "Do you keep logs of who accesses your systems and what they do — and review those logs regularly?",
    subtext: "Audit logs are records of logins, file access, and system changes. Required to detect and investigate security incidents.",
    domains: ["Audit & Accountability"],
    practiceCount: 9,
    pointValue: 9,
    options: [
      { label: "Yes — logs kept and reviewed regularly", value: "yes", pointsLost: 0 },
      { label: "Logs exist but rarely reviewed", value: "partial", pointsLost: 5 },
      { label: "No logging in place", value: "no", pointsLost: 9 }
    ]
  },
  {
    id: 7,
    text: "Do you have antivirus or endpoint protection software installed and active on all devices?",
    subtext: "Tools like Microsoft Defender, CrowdStrike, or similar that detect and block malware on your computers.",
    domains: ["System & Information Integrity"],
    practiceCount: 7,
    pointValue: 7,
    options: [
      { label: "Yes — all devices have active protection", value: "yes", pointsLost: 0 },
      { label: "Some devices, not all", value: "partial", pointsLost: 4 },
      { label: "No antivirus protection", value: "no", pointsLost: 7 }
    ]
  },
  {
    id: 8,
    text: "Is all defense-related data backed up regularly, and have you tested that you can actually restore from those backups?",
    subtext: "Backups protect against ransomware and hardware failure. The restore test confirms they actually work when needed.",
    domains: ["Configuration Management", "Risk Assessment"],
    practiceCount: 5,
    pointValue: 8,
    options: [
      { label: "Yes — regular backups with tested restores", value: "yes", pointsLost: 0 },
      { label: "Backups exist but never tested", value: "partial", pointsLost: 4 },
      { label: "No formal backup process", value: "no", pointsLost: 8 }
    ]
  },
  {
    id: 9,
    text: "Do you have a written incident response plan — a documented process for what to do if you get hacked or have a data breach?",
    subtext: "This plan tells your team exactly who to call, what steps to take, and how to report the incident within required timeframes.",
    domains: ["Incident Response"],
    practiceCount: 3,
    pointValue: 3,
    options: [
      { label: "Yes — documented and staff know it", value: "yes", pointsLost: 0 },
      { label: "Informal plan, not documented", value: "partial", pointsLost: 2 },
      { label: "No plan exists", value: "no", pointsLost: 3 }
    ]
  },
  {
    id: 10,
    text: "Is physical access to your servers, network equipment, and sensitive areas restricted to authorized employees only?",
    subtext: "Locked server rooms, badge access, visitor logs — physical security is as important as digital security under CMMC.",
    domains: ["Physical Protection"],
    practiceCount: 6,
    pointValue: 6,
    options: [
      { label: "Yes — physical access is controlled and logged", value: "yes", pointsLost: 0 },
      { label: "Partially controlled", value: "partial", pointsLost: 3 },
      { label: "No formal physical access controls", value: "no", pointsLost: 6 }
    ]
  },
  {
    id: 11,
    text: "Do employees receive security awareness training at least once a year covering phishing, password safety, and handling sensitive data?",
    subtext: "Formal training, not just a memo. CMMC requires documented proof that employees completed it.",
    domains: ["Awareness & Training"],
    practiceCount: 3,
    pointValue: 3,
    options: [
      { label: "Yes — annual training with records", value: "yes", pointsLost: 0 },
      { label: "Informal training, no records", value: "partial", pointsLost: 2 },
      { label: "No security training program", value: "no", pointsLost: 3 }
    ]
  },
  {
    id: 12,
    text: "Is all defense data transmitted over encrypted connections (HTTPS, VPN, or encrypted email)?",
    subtext: "Unencrypted data sent over email or plain HTTP can be intercepted. This covers how data moves between your systems and the DoD or subcontractors.",
    domains: ["System & Communications Protection"],
    practiceCount: 8,
    pointValue: 8,
    options: [
      { label: "Yes — all transmissions are encrypted", value: "yes", pointsLost: 0 },
      { label: "Most transmissions, not all", value: "partial", pointsLost: 4 },
      { label: "No — data sent without encryption", value: "no", pointsLost: 8 }
    ]
  },
  {
    id: 13,
    text: "Have you identified and documented all the systems, devices, and applications that store or process defense-related information?",
    subtext: "This is called your 'system boundary' or asset inventory — a list of everything in scope for CMMC. Without it, you can't assess or protect what you don't know you have.",
    domains: ["Configuration Management", "Risk Assessment", "Security Assessment"],
    practiceCount: 7,
    pointValue: 7,
    options: [
      { label: "Yes — documented and kept up to date", value: "yes", pointsLost: 0 },
      { label: "Partial list, not fully documented", value: "partial", pointsLost: 4 },
      { label: "No asset inventory exists", value: "no", pointsLost: 7 }
    ]
  }
]
