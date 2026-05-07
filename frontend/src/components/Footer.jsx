function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-glow">
          <div className="space-y-6 rounded-[2rem] border border-violet-500/15 bg-slate-950/90 p-6 shadow-inner shadow-black/30">
            <p className="text-lg font-semibold text-white">Ready when you are</p>
            <p className="text-slate-400">Use the contact form or services section to reach out and schedule a session whenever you're ready.</p>
            <p>Available 24/7 for support</p>
            <p>Best Regards: Laiba Ashraf(Founder of Counsivio)</p>
          </div>
        </div>

        <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-glow">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Why Online Therapy Works</p>
            <h3 className="text-2xl font-semibold text-white">Counsivio brings guidance to your comfort zone.</h3>
            <p className="text-slate-400">
              Counsivio brings guidance to your comfort zone. You don't need to travel or wait. You get private, focused, and flexible support anytime, anywhere.
            </p>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/90 p-6 text-slate-300">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Connect</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-200">
                <a href="#" className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 transition hover:bg-violet-500/10 hover:text-white">Instagram</a>
                <a href="#" className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 transition hover:bg-violet-500/10 hover:text-white">LinkedIn</a>
                <a href="#" className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 transition hover:bg-violet-500/10 hover:text-white">Twitter</a>
              </div>
            </div>
            <div className="border-t border-white/10 pt-4 text-sm text-slate-400">
              <p>© Counsivio</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
