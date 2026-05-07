import { pages } from '../../data/content';
import ServiceCard from '../ServiceCard';

export default function HomeServicesSection() {
  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Services</p>
        <h2 className="text-3xl font-semibold text-white">Counsivio supports every stage of your journey.</h2>
        <p className="max-w-2xl text-slate-400">
          Explore one of six personalized counseling paths for students, professionals, couples, stress management, teenagers, and families.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {pages.map((page) => (
          <ServiceCard key={page.slug} title={page.title} description={page.description} path={`/${page.slug}`} />
        ))}
      </div>
    </section>
  );
}
