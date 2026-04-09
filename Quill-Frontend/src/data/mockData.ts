export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  tags: string[];
  thumbnail: string;
  date: string;
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
  replies?: Comment[];
}

export const mockArticles: Article[] = [
  {
    id: "1",
    title: "The Art of Slowing Down in a Fast-Paced World",
    excerpt: "In a culture obsessed with productivity, there's a quiet revolution brewing — one that asks us to pause, breathe, and rediscover the beauty in stillness.",
    content: `In a culture obsessed with productivity, there's a quiet revolution brewing — one that asks us to pause, breathe, and rediscover the beauty in stillness.\n\nWe wake to alarms, rush through mornings, and spend our days chasing deadlines that seem to multiply. But what if the most productive thing we could do was... nothing?\n\nThe concept of "slow living" isn't about laziness or rejecting ambition. It's about intentionality. It's choosing depth over breadth, presence over performance.\n\nI spent a month practicing deliberate slowness. I walked without podcasts. I cooked without timers. I read books without highlighting quotes for social media. And what I discovered was startling — the world didn't fall apart. In fact, it became richer.\n\nThe morning light looked different when I wasn't rushing past it. Conversations deepened when I wasn't glancing at my phone. Ideas arrived unbidden, like birds settling on a still pond.\n\nThis isn't a prescription. It's an invitation. To notice the steam rising from your coffee. To feel the weight of a book in your hands. To remember that you are a human being, not a human doing.`,
    author: "Amara Osei",
    readTime: "6 min read",
    tags: ["Philosophy", "Wellness"],
    thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    date: "March 15, 2026",
  },
  {
    id: "2",
    title: "Designing for Emotion: Beyond the Interface",
    excerpt: "Great design doesn't just solve problems — it makes people feel something. A deep dive into emotional design principles that transform digital experiences.",
    content: `Great design doesn't just solve problems — it makes people feel something. The best digital products don't merely function well; they create emotional resonance that keeps people coming back.\n\nWhen Don Norman wrote about emotional design, he identified three levels: visceral, behavioral, and reflective. The visceral is immediate — the gasp when you first see a beautiful interface. The behavioral is about the pleasure of use — how satisfying it feels to swipe, tap, and interact. The reflective is the story we tell ourselves about the product after we've used it.\n\nMost designers focus on the behavioral level. They optimize flows, reduce friction, and increase conversion rates. But the truly memorable products nail all three levels simultaneously.`,
    author: "Lena Moreau",
    readTime: "8 min read",
    tags: ["Design", "Technology"],
    thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
    date: "March 12, 2026",
  },
  {
    id: "3",
    title: "Letters from Kyoto: Finding Home in Transit",
    excerpt: "Between the bamboo groves and ancient temples, I found something unexpected — a sense of belonging in a place I'd never been before.",
    content: `Between the bamboo groves and ancient temples, I found something unexpected — a sense of belonging in a place I'd never been before.\n\nKyoto doesn't rush to greet you. It reveals itself slowly, like a scroll painting unrolling in gentle increments. You might miss it entirely if you're moving too fast — the way morning mist clings to the Philosopher's Path, the sound of wooden sandals on stone, the scent of incense drifting from a temple you didn't plan to visit.`,
    author: "Julian Reeves",
    readTime: "5 min read",
    tags: ["Travel", "Culture"],
    thumbnail: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=400&fit=crop",
    date: "March 10, 2026",
  },
  {
    id: "4",
    title: "The Quiet Power of Small Habits",
    excerpt: "Forget massive transformations. The most profound changes in my life came from tiny, almost invisible shifts repeated with quiet consistency.",
    content: `Forget massive transformations. The most profound changes in my life came from tiny, almost invisible shifts repeated with quiet consistency.\n\nWe're sold on the myth of the overnight success, the dramatic pivot, the sudden breakthrough. But the reality of meaningful change is far less cinematic and far more beautiful.`,
    author: "Sofia Chen",
    readTime: "4 min read",
    tags: ["Wellness", "Philosophy"],
    thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
    date: "March 8, 2026",
  },
  {
    id: "5",
    title: "Why the Best Code Reads Like Prose",
    excerpt: "Clean code isn't just about performance — it's about communication. The best engineers write code that tells a story other humans can follow.",
    content: `Clean code isn't just about performance — it's about communication. The best engineers write code that tells a story other humans can follow.\n\nThere's a reason we call it a programming "language." Like any form of writing, code has rhythm, structure, and voice. And like good prose, the best code is clear, concise, and considerate of its reader.`,
    author: "Marcus Webb",
    readTime: "7 min read",
    tags: ["Technology", "Design"],
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
    date: "March 5, 2026",
  },
  {
    id: "6",
    title: "The Science of Golden Hour Light",
    excerpt: "Photographers chase it, painters immortalize it, and scientists can finally explain why golden hour light feels so magical to the human eye.",
    content: `Photographers chase it, painters immortalize it, and scientists can finally explain why golden hour light feels so magical to the human eye.\n\nDuring golden hour, sunlight travels through more of the atmosphere, scattering shorter wavelengths and leaving the warm reds, oranges, and golds that bathe the world in that ethereal glow.`,
    author: "Iris Tanaka",
    readTime: "5 min read",
    tags: ["Science", "Culture"],
    thumbnail: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=600&h=400&fit=crop",
    date: "March 3, 2026",
  },
];

export const mockComments: Comment[] = [
  {
    id: "c1",
    author: "Elena Vasquez",
    content: "This resonated deeply with me. I've been trying to practice more intentional living and this article perfectly captures why it matters.",
    date: "2 hours ago",
    replies: [
      {
        id: "c1r1",
        author: "Amara Osei",
        content: "Thank you, Elena. It's a journey, not a destination. Be gentle with yourself along the way.",
        date: "1 hour ago",
      },
    ],
  },
  {
    id: "c2",
    author: "Thomas Park",
    content: "Beautiful writing. The metaphor about birds settling on a still pond will stay with me for a long time.",
    date: "5 hours ago",
  },
  {
    id: "c3",
    author: "Nina Blackwell",
    content: "I tried the 'walking without podcasts' experiment last week. It felt uncomfortable at first, then surprisingly freeing.",
    date: "1 day ago",
  },
];
