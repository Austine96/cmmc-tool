import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex justify-between items-center max-w-6xl mx-auto">
        <span className="font-bold text-gray-900 text-lg">CMMCReady</span>
        <Link
          href="/assessment"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Free Assessment →
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          For Defense Contractors Under 50 Employees
        </div>
        <h1 className="text-5xl font-black text-gray-900 leading-tight mb-6">
          Know your CMMC score<br />in 4 minutes. Fix it fast.
        </h1>
        <p className="text-xl text-gray-500 mb-10 leading-relaxed">
          120,000+ small defense contractors need CMMC Level 2 certification.
          Consultants charge $30K–$150K to do it. We do it for a fraction of the cost —
          with AI that generates every document you need.
        </p>
        <Link
          href="/assessment"
          className="inline-block px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg rounded-xl transition-colors"
        >
          Get Your Free SPRS Score
        </Link>
        <p className="text-sm text-gray-400 mt-4">13 questions · No account required · Takes 4 minutes</p>
      </section>

      {/* Social proof strip */}
      <section className="bg-gray-50 border-y border-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-6 text-center">
          <div>
            <p className="text-3xl font-black text-gray-900">120K+</p>
            <p className="text-sm text-gray-500 mt-1">Defense contractors mandated by DoD</p>
          </div>
          <div>
            <p className="text-3xl font-black text-gray-900">$30K–$150K</p>
            <p className="text-sm text-gray-500 mt-1">What consultants charge to do this</p>
          </div>
          <div>
            <p className="text-3xl font-black text-gray-900">110</p>
            <p className="text-sm text-gray-500 mt-1">Practices across 14 security domains</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-14">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Take the free assessment',
              desc: '13 plain-English questions cover all 14 CMMC domains. See your SPRS score and every gap — instantly.',
            },
            {
              step: '02',
              title: 'AI generates your documents',
              desc: 'Upload existing documents or start from zero. AI generates your SSP, POA&M, and all 14 required policies.',
            },
            {
              step: '03',
              title: 'Get certified',
              desc: 'Fix gaps using step-by-step technical guides. Track evidence. When you hit 110, book your C3PAO audit.',
            },
          ].map(item => (
            <div key={item.step} className="bg-gray-50 rounded-2xl p-7">
              <span className="text-5xl font-black text-blue-100">{item.step}</span>
              <h3 className="font-bold text-gray-900 text-lg mt-3 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-900 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Start with a free SPRS score check</h2>
        <p className="text-blue-200 mb-8 max-w-lg mx-auto">
          Most defense contractors have no idea what their SPRS score is. Find out in 4 minutes — before your next contract review.
        </p>
        <Link
          href="/assessment"
          className="inline-block px-10 py-4 bg-white hover:bg-blue-50 text-blue-900 font-bold text-lg rounded-xl transition-colors"
        >
          Take the Free Assessment
        </Link>
      </section>

      <footer className="text-center py-8 text-xs text-gray-400">
        © {new Date().getFullYear()} CMMCReady · Not affiliated with CMMC-AB or the DoD
      </footer>
    </main>
  )
}
