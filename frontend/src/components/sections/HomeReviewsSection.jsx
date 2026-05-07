const testimonials = [
  {
    name: 'Aisha M.',
    role: 'Graduate Student',
    quote: 'Counsivio helped me understand my strengths and choose a path that felt true to me. Every step felt grounded and supportive.'
  },
  {
    name: 'Jordan K.',
    role: 'Career Changer',
    quote: 'The guidance was practical, clear, and compassionate. I felt confident pursuing a career shift with a better plan.'
  },
  {
    name: 'Priya S.',
    role: 'Young Parent',
    quote: 'The counseling felt modern and real. I found calm in a time of overwhelm and a clear sense of purpose for my family.'
  }
];

export default function HomeReviewsSection() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Customer Reviews</p>
        <h2 className="text-3xl font-semibold text-white">What clients say about Counsivio.</h2>
        <p className="max-w-2xl text-slate-400">Real feedback from users who found direction, confidence, and calm through our counseling support.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glow">
            <p className="text-slate-300">“{testimonial.quote}”</p>
            <div className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-400">
              <p className="font-semibold text-white">{testimonial.name}</p>
              <p>{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
