function SuggestionsPanel({ topic }) {
  const recommendations = {
    'Student': [
      'Align your coursework with career goals and build a daily study routine.',
      'Reflect on your strengths before choosing a major or internship path.',
      'Use planning tools to balance academics and wellbeing each term.'
    ],
    'Professional': [
      'Focus on transferable skills to pivot into roles that match your values.',
      'Refine your resume with measurable achievements and confident language.',
      'Practice thoughtful interview stories centered on growth and impact.'
    ],
    'Couple': [
      'Start conversations with curiosity instead of assumptions.',
      'Establish a shared calm ritual like weekly check-ins or gratitude review.',
      'Build trust through consistent listening and small acts of care.'
    ],
    'Wellness': [
      'Identify the smallest daily habit that eases stress and repeat it.',
      'Set clear boundaries to protect your energy and restore balance.',
      'Use breathing or grounding tools whenever overwhelm starts to rise.'
    ],
    'Teen': [
      'Choose one realistic goal today and break it into weekly steps.',
      'Talk openly about how you feel instead of minimizing your experience.',
      'Find a trusted adult who can help you stay focused and supported.'
    ],
    'Family': [
      'Create space for each member to share needs without judgment.',
      'Set one small family goal and celebrate progress together.',
      'Use calm language to reconnect after conflict and stay solution-focused.'
    ]
  };

  const messages = recommendations[topic] || recommendations.Student;

  return (
    <section className="space-y-4 rounded-[2rem] border border-violet-500/15 bg-slate-900/80 p-6 shadow-glow">
      <h3 className="text-2xl font-semibold text-white">AI-inspired insights</h3>
      <p className="text-slate-400">Practical guidance based on your service focus, delivered in a calm, modern tone.</p>
      <div className="grid gap-4 md:grid-cols-2">
        {messages.map((item) => (
          <div key={item} className="rounded-3xl bg-slate-950/90 p-4 text-slate-200 shadow-inner shadow-black/40">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

export default SuggestionsPanel;
