export default function HomeDifferenceSection() {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glow">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Why Counsivio is different</p>
          <h2 className="text-3xl font-semibold text-white">Clarity, compassion, and thoughtful direction.</h2>
          <p className="max-w-2xl text-slate-400">
            Counsivio combines emotional insight with practical career and relationship guidance. Each session is crafted to help you feel understood, steady, and ready to act.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-950/90 p-5 text-slate-300">
              <p className="font-semibold text-white">Human-centered approach</p>
              <p className="mt-2 text-sm text-slate-400">Real listening and responses that fit your life.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-5 text-slate-300">
              <p className="font-semibold text-white">Clear next steps</p>
              <p className="mt-2 text-sm text-slate-400">Actionable guidance for your career, relationships, or wellbeing.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/90 p-5 text-slate-300">
              <p className="font-semibold text-white">Accessible support</p>
              <p className="mt-2 text-sm text-slate-400">Online sessions that are easy to schedule and return to.</p>
            </div>
          </div>
        </div>
        <div className="space-y-4 rounded-[2rem] bg-gradient-to-br from-violet-500/10 via-slate-900/70 to-slate-950/95 p-8 text-slate-200 shadow-glow">
          <h3 className="text-2xl font-semibold text-white">Designed for people who need more than advice.</h3>
          <ul className="space-y-3 text-slate-300">
            <li>• Support for feeling lost, stuck, or overwhelmed.</li>
            <li>• Personalized direction for long-term clarity.</li>
            <li>• Practical steps that feel achievable and empowering.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
