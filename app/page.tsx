import Link from 'next/link'

const circumference = 2 * Math.PI * 54 // 339.3

function ScoreMockup() {
  const score = 72
  const fill = (score / 110) * circumference // 222.1

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-7 shadow-2xl">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
        <span className="text-slate-500 text-xs">Sample assessment result</span>
      </div>

      <div className="flex items-center gap-6 mb-7">
        <div className="relative shrink-0">
          <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
            <circle cx="60" cy="60" r="54" fill="none" stroke="#334155" strokeWidth="9" />
            <circle
              cx="60" cy="60" r="54" fill="none"
              stroke="#F59E0B" strokeWidth="9"
              strokeDasharray={`${fill} ${circumference}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-white leading-none">72</span>
            <span className="text-slate-400 text-xs mt-0.5">/110</span>
          </div>
        </div>
        <div>
          <span className="text-amber-400 font-semibold text-sm">High Risk</span>
          <p className="text-slate-300 text-sm mt-1">38 pts below threshold</p>
          <p className="text-slate-500 text-xs mt-2">Not eligible for C3PAO audit</p>
        </div>
      </div>

      <p className="text-slate-600 text-xs font-medium mb-3">Critical gaps</p>
      <div className="space-y-2">
        {[
          { domain: 'Identity & Auth', issue: 'MFA not enforced', pts: -22 },
          { domain: 'Config Management', issue: 'Patches 60+ days old', pts: -16 },
          { domain: 'System Integrity', issue: 'No endpoint protection', pts: -7 },
        ].map(gap => (
          <div key={gap.issue} className="flex items-center justify-between bg-slate-900/60 rounded-lg px-4 py-3">
            <div>
              <p className="text-xs text-slate-500">{gap.domain}</p>
              <p className="text-sm text-slate-200">{gap.issue}</p>
            </div>
            <span className="text-red-400 text-sm font-semibold tabular-nums">{gap.pts}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const checkIcon = (
  <svg className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
)

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-white text-xl tracking-tight">CMMCReady</span>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
              Sign in
            </Link>
            <Link
              href="/assessment"
              className="bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              Get My Free Score
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              What&apos;s your<br />estimated SPRS score?
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed mb-10 max-w-lg">
              Every defense contractor has one. Most have never seen it.
              If yours is low, your next DoD contract review will tell you — the hard way.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/assessment"
                className="inline-block bg-amber-500 hover:bg-amber-400 text-black font-bold text-lg px-10 py-4 rounded-xl transition-colors"
              >
                Get My Free Score
              </Link>
              <a
                href="https://calendly.com/cmmcready"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-slate-300 hover:text-white text-sm font-medium underline underline-offset-4 decoration-slate-600 hover:decoration-slate-400 transition-colors"
              >
                Have questions? Book a 15-min call
              </a>
            </div>
            <p className="text-slate-600 text-sm mt-4">13 questions · 4 minutes · No account required</p>
          </div>
          <ScoreMockup />
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-3 gap-8">
          {[
            { n: '120,000+', label: 'defense contractors mandated by the DoD' },
            { n: '$30K–$150K', label: 'what consultants charge to do this manually' },
            { n: 'Level 1 & 2', label: 'CMMC levels covered — from basic to full certification' },
          ].map(s => (
            <div key={s.n}>
              <p className="text-3xl font-bold text-white mb-1">{s.n}</p>
              <p className="text-slate-500 text-sm leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-white mb-14">How it works</h2>
          <div className="space-y-12">
            {[
              {
                n: '1',
                title: 'Take the free assessment',
                body: 'Plain-English questions that identify your CMMC level, estimate your SPRS score, and map every gap across your required practices. No security expertise needed. Takes 4 minutes.',
              },
              {
                n: '2',
                title: 'See exactly where you stand',
                body: 'AI maps your answers to every required CMMC practice — Level 1 or Level 2. You get your estimated SPRS score, risk level, and a prioritized list of what to fix first.',
              },
              {
                n: '3',
                title: 'Get every document you need',
                body: 'AI generates your required policies, System Security Plan, Plan of Action & Milestones, and evidence package — what consultants charge $30K–$150K to produce.',
              },
            ].map(step => (
              <div key={step.n} className="flex gap-8 items-start">
                <span className="text-6xl font-bold text-slate-800 leading-none shrink-0 select-none w-10 mt-1">
                  {step.n}
                </span>
                <div>
                  <h3 className="text-white font-semibold text-xl mb-2">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed max-w-xl">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="border-b border-slate-800 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-white mb-3">Everything you need to get compliant</h2>
          <p className="text-slate-400 mb-12 max-w-lg">
            Whether you need Level 1 self-attestation or full Level 2 C3PAO certification, CMMCReady generates everything required.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                name: 'System Security Plan (SSP)',
                desc: 'Auto-built from your answers. Worth $10K–$30K from a consultant.',
              },
              {
                name: 'Plan of Action & Milestones',
                desc: 'Every gap logged with recommended fix dates. Updates as you close gaps.',
              },
              {
                name: '14 required policy documents',
                desc: 'One per control family, pre-filled with your company details. Ready to sign.',
              },
              {
                name: 'Evidence tracker',
                desc: 'Per-practice upload slots. One-click export of your complete evidence package.',
              },
              {
                name: 'Audit readiness score',
                desc: "Live 0–110 score. When you hit 110, you're ready to book your C3PAO audit.",
              },
              {
                name: 'AI remediation guides',
                desc: 'Plain-English technical steps for each gap, specific to your environment.',
              },
            ].map(item => (
              <div key={item.name} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  {checkIcon}
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">{item.name}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-950">
        <div className="max-w-2xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl font-bold text-white mb-5">Start with your free score</h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Most defense contractors have no idea what their estimated SPRS score is.
            Find out in 4 minutes — before your next contract review forces you to.
          </p>
          <Link
            href="/assessment"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-black font-bold text-lg px-12 py-4 rounded-xl transition-colors"
          >
            Get My Free Score
          </Link>
          <p className="text-slate-700 text-sm mt-5">No account required · 13 questions · Takes 4 minutes</p>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-700">
        © 2025 CMMCReady · Not affiliated with CMMC-AB or the Department of Defense
      </footer>
    </main>
  )
}
