export type TopicCategory = 'impromptu' | 'interview' | 'vocabulary' | 'deep';

export interface Topic {
  id: string;
  category: TopicCategory;
  text: string;
}

export const CATEGORY_LABELS: Record<TopicCategory, string> = {
  impromptu: 'Everyday & fun',
  interview: 'Interview prep',
  vocabulary: 'Word drill',
  deep: 'Big questions',
};

/** One-line coaching hint per category, shown under the topic card. */
export const CATEGORY_HINTS: Record<TopicCategory, string> = {
  impromptu: 'Speak first, polish later. Aim for a beginning, a middle and an end.',
  interview: 'Answer like a story: situation, what you did, and how it ended.',
  vocabulary: 'Use every listed word at least once. Any order, any story.',
  deep: 'Pick a side in the first sentence, then defend it with one example.',
};

/**
 * Random topics for impromptu speaking practice, in the spirit of
 * speechtopicgen.com. All entries are original to this app.
 */
export const TOPICS: Topic[] = [
  // Everyday & fun
  { id: 'topic-first-cold-day', category: 'impromptu', text: 'First cold day of the year' },
  { id: 'topic-meal-every-day', category: 'impromptu', text: 'A meal you could eat every day' },
  { id: 'topic-rainy-sunday', category: 'impromptu', text: 'The best way to spend a rainy Sunday' },
  { id: 'topic-phones-at-dinner', category: 'impromptu', text: 'Should phones be banned at the dinner table?' },
  { id: 'topic-street-food', category: 'impromptu', text: 'Your favourite street food, and why it wins' },
  { id: 'topic-skill-school', category: 'impromptu', text: 'A skill you wish school had taught you' },
  { id: 'topic-last-laugh', category: 'impromptu', text: 'The last thing that made you laugh out loud' },
  { id: 'topic-morning-routine', category: 'impromptu', text: 'Describe your morning routine' },
  { id: 'topic-city-spot', category: 'impromptu', text: 'A place in your city everyone should see once' },
  { id: 'topic-wfh-office', category: 'impromptu', text: 'Is working from home better than the office?' },
  { id: 'topic-app-cant-live', category: 'impromptu', text: 'The app you cannot live without' },
  { id: 'topic-teacher-remember', category: 'impromptu', text: 'A teacher you still remember' },
  { id: 'topic-free-day-no-phone', category: 'impromptu', text: 'One free day, no phone: what do you do?' },
  { id: 'topic-festival-memory', category: 'impromptu', text: 'Your favourite festival memory' },
  { id: 'topic-worth-every-rupee', category: 'impromptu', text: 'Something you bought that was worth every rupee' },
  { id: 'topic-habit-building', category: 'impromptu', text: 'A habit you are trying to build' },
  { id: 'topic-traffic-fix', category: 'impromptu', text: "Traffic in your city: one fix you would make" },
  { id: 'topic-movie-rewatch', category: 'impromptu', text: 'The movie you can watch again and again' },
  { id: 'topic-miss-being-kid', category: 'impromptu', text: 'What you miss about being a kid' },
  { id: 'topic-dream-weekend', category: 'impromptu', text: 'Your dream weekend trip' },
  { id: 'topic-tea-or-coffee', category: 'impromptu', text: 'Tea or coffee, and why' },
  { id: 'topic-small-thing-day', category: 'impromptu', text: 'A small thing that improves your whole day' },
  { id: 'topic-best-advice', category: 'impromptu', text: 'The best advice you ever got' },
  { id: 'topic-changed-mind', category: 'impromptu', text: 'Something you completely changed your mind about' },
  { id: 'topic-learn-new', category: 'impromptu', text: 'Your favourite way to learn something new' },
  { id: 'topic-terrible-job', category: 'impromptu', text: 'A job you would be terrible at' },
  { id: 'topic-good-friend', category: 'impromptu', text: 'What makes a good friend' },
  { id: 'topic-gadget-most', category: 'impromptu', text: 'The gadget you use the most' },
  { id: 'topic-risk-worked', category: 'impromptu', text: 'A risk you took that worked out' },
  { id: 'topic-master-instrument', category: 'impromptu', text: 'If you could master one instrument overnight' },
  { id: 'topic-favourite-time', category: 'impromptu', text: 'Your favourite time of day' },
  { id: 'topic-book-changed', category: 'impromptu', text: 'A book or video that changed how you think' },
  { id: 'topic-ideal-room', category: 'impromptu', text: 'What your ideal room looks like' },
  { id: 'topic-city-copy', category: 'impromptu', text: 'One thing your city should copy from another city' },
  { id: 'topic-hardest-explain', category: 'impromptu', text: 'The hardest thing you have had to explain to someone' },
  { id: 'topic-rule-breaking', category: 'impromptu', text: 'A rule that is worth breaking sometimes' },
  { id: 'topic-cant-sleep', category: 'impromptu', text: "What you do when you can't sleep" },
  { id: 'topic-first-notice', category: 'impromptu', text: 'The first thing you notice about a person' },
  { id: 'topic-compliment-remember', category: 'impromptu', text: 'A compliment you still remember' },
  { id: 'topic-success-year', category: 'impromptu', text: 'What success looks like for you this year' },

  // Interview prep
  { id: 'topic-tell-me-yourself', category: 'interview', text: 'Tell me about yourself' },
  { id: 'topic-why-hire', category: 'interview', text: 'Why should we hire you?' },
  { id: 'topic-proud-bug', category: 'interview', text: 'Describe a bug you are proud of fixing' },
  { id: 'topic-disagree-teammate', category: 'interview', text: 'Tell me about a time you disagreed with a teammate' },
  { id: 'topic-biggest-weakness', category: 'interview', text: 'What is your biggest weakness?' },
  { id: 'topic-three-years', category: 'interview', text: 'Where do you see yourself in three years?' },
  { id: 'topic-favourite-project', category: 'interview', text: 'Explain your favourite project in two minutes' },
  { id: 'topic-missed-deadline', category: 'interview', text: 'Tell me about a time you missed a deadline' },
  { id: 'topic-learn-technology', category: 'interview', text: 'How do you learn a new technology?' },
  { id: 'topic-took-initiative', category: 'interview', text: 'Describe a time you took initiative' },
  { id: 'topic-why-leave-role', category: 'interview', text: 'Why do you want to leave your current role?' },
  { id: 'topic-failure-taught', category: 'interview', text: 'Tell me about a failure and what it taught you' },
  { id: 'topic-unclear-requirements', category: 'interview', text: 'How do you handle unclear requirements?' },
  { id: 'topic-helped-junior', category: 'interview', text: 'Describe a time you helped a junior colleague' },
  { id: 'topic-manager-say', category: 'interview', text: 'What would your last manager say about you?' },
  { id: 'topic-resume-ninety', category: 'interview', text: 'Walk me through your resume in ninety seconds' },

  // Word drills: weave every listed word into one story
  { id: 'topic-words-kettle', category: 'vocabulary', text: 'Use all three in one short story: kettle, traffic, lucky' },
  { id: 'topic-words-borrow', category: 'vocabulary', text: 'Use all three in one short story: borrow, promise, rain' },
  { id: 'topic-words-window', category: 'vocabulary', text: 'Use all three in one short story: window, hurry, stranger' },
  { id: 'topic-words-garden', category: 'vocabulary', text: 'Use all three in one short story: garden, secret, bicycle' },
  { id: 'topic-words-mirror', category: 'vocabulary', text: 'Use all three in one short story: mirror, festival, lost' },
  { id: 'topic-words-bridge', category: 'vocabulary', text: 'Use all three in one short story: bridge, letter, midnight' },
  { id: 'topic-words-market', category: 'vocabulary', text: 'Use all three in one short story: market, umbrella, bargain' },
  { id: 'topic-words-train', category: 'vocabulary', text: 'Use all three in one short story: train, wallet, delay' },
  { id: 'topic-words-candle', category: 'vocabulary', text: 'Use all three in one short story: candle, staircase, whisper' },
  { id: 'topic-words-medicine', category: 'vocabulary', text: 'Use all three in one short story: medicine, neighbour, favour' },
  { id: 'topic-words-stubborn', category: 'vocabulary', text: 'Use all three in one short story: stubborn, recipe, apology' },
  { id: 'topic-words-horizon', category: 'vocabulary', text: 'Use all three in one short story: horizon, engine, courage' },

  // Big questions
  { id: 'topic-social-media-net', category: 'deep', text: 'Is social media a net good for society?' },
  { id: 'topic-ai-exams', category: 'deep', text: 'Should AI tools be allowed in college exams?' },
  { id: 'topic-privacy-online', category: 'deep', text: 'What does privacy mean when everything is online?' },
  { id: 'topic-specialist-generalist', category: 'deep', text: 'Is it better to be a specialist or a generalist?' },
  { id: 'topic-money-purpose', category: 'deep', text: 'Does money motivate people more than purpose?' },
  { id: 'topic-ban-cars-centre', category: 'deep', text: 'Should cities ban cars from their centres?' },
  { id: 'topic-ai-writes-code', category: 'deep', text: 'What will jobs look like when AI writes most code?' },
  { id: 'topic-space-worth', category: 'deep', text: 'Is space exploration worth its cost?' },
  { id: 'topic-voting-compulsory', category: 'deep', text: 'Should voting be compulsory?' },
  { id: 'topic-feel-home', category: 'deep', text: 'What makes a place feel like home?' },
  { id: 'topic-remote-lonelier', category: 'deep', text: 'Is remote work making us lonelier?' },
  { id: 'topic-transport-free', category: 'deep', text: 'Should public transport be free?' },
  { id: 'topic-subscription-everything', category: 'deep', text: 'What do we lose when everything becomes a subscription?' },
  { id: 'topic-competition-best', category: 'deep', text: 'Does competition bring out our best?' },
];

/** A random topic from the pool, avoiding an immediate repeat of `currentId` when possible. */
export function randomTopic(pool: Topic[], currentId?: string): Topic {
  if (pool.length === 0) throw new Error('randomTopic needs a non-empty pool');
  const candidates = pool.length > 1 ? pool.filter((t) => t.id !== currentId) : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}
