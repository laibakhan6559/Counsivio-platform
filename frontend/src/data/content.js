const pages = [
  {
    slug: 'student-counseling',
    title: 'Student Counseling',
    description: 'Discover your academic strengths, sharpen study habits, and choose a path that fits your goals.',
    details: ['Academic planning', 'Career direction', 'Exam confidence'],
    prompts: ['I feel uncertain about my major choice.', 'I need support managing school pressure.', 'I want stronger long-term planning skills.'],
    profile: 'Student'
  },
  {
    slug: 'job-counseling',
    title: 'Job Counseling',
    description: 'Map your skills to meaningful careers, improve your job search, and build a confident professional brand.',
    details: ['Resume strategy', 'career pivoting', 'interview prep'],
    prompts: ['I want a career aligned with my values.', 'I need direction for a job transition.', 'I want a stronger professional narrative.'],
    profile: 'Professional'
  },
  {
    slug: 'couple-counseling',
    title: 'Couple Counseling',
    description: 'Strengthen communication, resolve tension, and build healthy relationship rhythms together.',
    details: ['Communication', 'trust building', 'future planning'],
    prompts: ['We need clearer communication.', 'We want tools to manage conflict.', 'We want to reconnect with shared goals.'],
    profile: 'Couple'
  },
  {
    slug: 'stress-anxiety',
    title: 'Stress & Anxiety',
    description: 'Learn calming strategies, confidence tools, and emotional grounding practices for modern life.',
    details: ['Mindfulness', 'stress relief', 'emotional support'],
    prompts: ['I feel overwhelmed a lot of the time.', 'I want to manage anxiety with practical tools.', 'I need healthier daily balance.'],
    profile: 'Wellness'
  },
  {
    slug: 'teenage-counseling',
    title: 'Teenage Counseling',
    description: 'Explore identity, build resilience, and foster clarity through the challenges of adolescence.',
    details: ['Self-esteem', 'peer pressure', 'academic balance'],
    prompts: ['I want to feel more confident at school.', 'I need better stress management skills.', 'I want help shaping my future direction.'],
    profile: 'Teen'
  },
  {
    slug: 'family-therapy',
    title: 'Family Therapy',
    description: 'Create better family connection, resolve patterns, and bring calm to your shared home life.',
    details: ['Healthy systems', 'emotional safety', 'shared goals'],
    prompts: ['We want stronger family boundaries.', 'We need better listening skills.', 'We want to navigate change together.'],
    profile: 'Family'
  }
];

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Students', path: '/student-counseling' },
  { label: 'Job', path: '/job-counseling' },
  { label: 'Couple', path: '/couple-counseling' },
  { label: 'Stress', path: '/stress-anxiety' },
  { label: 'Teenage', path: '/teenage-counseling' },
  { label: 'Family', path: '/family-therapy' },
  { label: 'Contact', path: '/contact' }
];

const featurePanels = [
  {
    title: 'AI-like guidance',
    description: 'A rule-based assistant that listens to your goals and returns practical, confidence-building next steps.'
  },
  {
    title: 'Personality insights',
    description: 'Custom test prompts support clearer self-understanding for career and wellness decisions.'
  },
  {
    title: 'Online booking',
    description: 'Secure session scheduling powered by Express and MongoDB with fast, polished form interaction.'
  }
];

export { pages, navItems, featurePanels };
