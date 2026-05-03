export default function Page() {
  const features = [
    'Automated calendar scheduling via Cal.com integration',
    'Standardized question sets for consistent reference checks',
    'AI-powered call transcription and response recording',
    'PDF report generation with candidate assessments',
    'Multi-reference tracking per candidate',
    'Team collaboration and shared candidate pipelines',
  ]

  const faqs = [
    {
      q: 'How does the automated scheduling work?',
      a: 'RefCheck Pro integrates with Cal.com to send scheduling links directly to references. Once they book a time, the system automatically queues the standardized call workflow and notifies your team.'
    },
    {
      q: 'Are call transcriptions stored securely?',
      a: 'Yes. All transcriptions are encrypted at rest and in transit, stored in your private Supabase instance. Only authorized team members can access candidate reference data.'
    },
    {
      q: 'Can I customize the reference questions?',
      a: 'Absolutely. You can create custom question templates per role or department, ensuring every reference call covers the criteria that matter most to your hiring process.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          HR &amp; Recruiting Automation
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Automate Reference Check{' '}
          <span className="text-[#58a6ff]">Scheduling for HR</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Schedule reference calls automatically, conduct them with standardized questions,
          capture AI transcriptions, and generate polished PDF reports — all in one workflow.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-lg transition-colors duration-200"
        >
          Start Free Trial — $16/mo
        </a>
        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-[#8b949e]">
              <span className="text-[#58a6ff] mt-0.5 font-bold">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$16</div>
          <div className="text-[#8b949e] text-sm mb-6">per month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {['Unlimited reference requests', 'AI transcription included', 'PDF report generation', 'Cal.com scheduling integration', 'Priority email support'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#484f58] text-xs">
        © {new Date().getFullYear()} RefCheck Pro. All rights reserved.
      </footer>
    </main>
  )
}
