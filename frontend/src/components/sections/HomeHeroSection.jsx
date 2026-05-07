import { Link } from 'react-router-dom';

export default function HomeHeroSection() {
  return (
    <section className="rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.18),transparent_35%),linear-gradient(135deg,#020617_0%,#0f172a_100%)] p-10 shadow-glow sm:p-12">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">Who I Am</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            I am the voice that helps you understand yourself when the world feels confusing. Counsivio is not just counseling — it's a journey towards clarity, confidence, and purpose.
          </p>
          <div className="space-y-3 rounded-[2rem] border border-violet-500/15 bg-slate-950/90 p-6 shadow-glow">
            <h2 className="text-2xl font-semibold text-white">What I Offer to the World</h2>
            <p className="text-slate-400">
              I offer guidance, emotional clarity, and practical direction to students, professionals, couples, and families who feel lost, stuck, or overwhelmed.
            </p>
          </div>
          <Link to="/student-counseling" className="inline-flex items-center justify-center rounded-full bg-violet-500 px-8 py-4 text-base font-semibold text-white transition hover:bg-violet-400">
            Start Your Journey
          </Link>
        </div>
        <div className="rounded-[2rem] border border-violet-500/10 bg-slate-950/90 p-10 text-slate-300 shadow-glow">
          <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Counsivio</p>
          <h2 className="mt-6 text-3xl font-semibold text-white">A calm, modern space for real transformation.</h2>
          <p className="mt-4 leading-7 text-slate-400">
            Every session is designed to connect your inner clarity with practical next steps — empowering you to move forward with confidence and purpose.
          </p>
          <div className="mt-8 space-y-4">
            <div className="rounded-3xl bg-slate-900/90 p-5">
              <p className="text-sm text-violet-300">Online therapy works because it removes friction, keeps access private, and allows care to fit your schedule.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/90 p-5">
                <p className="font-semibold text-white">Focused support</p>
                <p className="mt-2 text-slate-400">You receive targeted guidance for your exact challenge, fast.</p>
              </div>
              <div className="rounded-3xl bg-slate-900/90 p-5">
                <p className="font-semibold text-white">Flexible access</p>
                <p className="mt-2 text-slate-400">Sessions adapt to your life, whether you are studying, working, or caring for family.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
