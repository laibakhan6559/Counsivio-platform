import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center rounded-[2rem] border border-violet-500/20 bg-slate-900/80 p-12 text-center shadow-glow">
      <p className="text-sm uppercase tracking-[0.25em] text-violet-300">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-400">The page you were looking for does not exist. Return to the homepage to explore counseling services.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
