export default function HomeUniqueSection() {
  return (
    <section className="space-y-10 rounded-[2rem] border border-violet-500/10 bg-slate-950/90 p-10 shadow-glow">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Why Counsivio is unique</p>
        <h2 className="text-3xl font-semibold text-white">Personalized clarity that feels modern and human.</h2>
        <p className="max-w-3xl text-slate-400">
          Counsivio brings together emotional awareness, practical life strategy, and simple insights so you can move forward without overwhelm.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 text-slate-300 shadow-glow">
          <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Personalized guidance</p>
          <p className="mt-4 text-white">Recommendations shaped around your goals, values, and life context.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 text-slate-300 shadow-glow">
          <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Emotional + practical</p>
          <p className="mt-4 text-white">Support that balances how you feel with what you can do next.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 text-slate-300 shadow-glow">
          <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Simple solutions</p>
          <p className="mt-4 text-white">Clear, understandable steps instead of jargon or overcomplication.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 text-slate-300 shadow-glow">
          <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Modern insights</p>
          <p className="mt-4 text-white">AI-assisted thinking combines modern perspective with human care.</p>
        </div>
      </div>
    </section>
  );
}
