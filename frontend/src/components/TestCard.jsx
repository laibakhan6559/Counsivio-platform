function TestCard({ prompt }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-glow transition hover:-translate-y-1 hover:border-violet-500/30">
      <p className="text-slate-200">{prompt}</p>
    </div>
  );
}

export default TestCard;
