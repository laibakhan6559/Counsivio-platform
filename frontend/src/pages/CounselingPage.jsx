import { useParams, Link } from 'react-router-dom';
import { pages } from '../data/content';
import TestCard from '../components/TestCard';
import SuggestionsPanel from '../components/SuggestionsPanel';

function CounselingPage() {
  const { pageSlug } = useParams();
  const page = pages.find((item) => item.slug === pageSlug);

  if (!page) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-12 text-center shadow-glow">
        <h2 className="text-3xl font-semibold text-white">Service not found</h2>
        <p className="mt-4 text-slate-400">Choose a valid path from the menu or return home to explore counseling options.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <section className="rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.17),transparent_35%),linear-gradient(135deg,#020617_0%,#111827_100%)] p-10 shadow-glow">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-200">
              Counseling Focus
            </div>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">{page.title}</h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">{page.description}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {page.details.map((detail) => (
                <div key={detail} className="rounded-3xl bg-slate-950/90 p-4 text-sm text-slate-200 shadow-inner shadow-black/40">
                  {detail}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-violet-500/15 bg-slate-900/80 p-7 shadow-glow">
            <h2 className="text-2xl font-semibold text-white">Personality test</h2>
            <p className="mt-3 text-slate-400">Answer these prompts to surface meaningful focus areas for your session.</p>
            <div className="mt-6 space-y-4">
              {page.prompts.map((prompt) => (
                <TestCard key={prompt} prompt={prompt} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <SuggestionsPanel topic={page.profile} />
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Session prep</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Prepare for the first meeting</h2>
            </div>
            <span className="rounded-full bg-violet-500/10 px-3 py-1 text-sm text-violet-200">Focused guidance</span>
          </div>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>• Bring a few examples of your biggest challenges and your desired outcomes.</p>
            <p>• Consider what support would feel most helpful: strategy, mindset, or relationship work.</p>
            <p>• Leave the rest to the counselor—Counsivio brings clarity to the conversation.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CounselingPage;
