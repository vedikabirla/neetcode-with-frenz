import type { WeeklyWeek } from '../types'

export const normalWeekPlan = [
  {
    day: 'Monday',
    activities: ['Solve one LeetCode problem of your choice.', 'Deep-dive into the week’s system design topic.'],
  },
  {
    day: 'Tuesday',
    activities: [
      'Solve one LeetCode problem of your choice.',
      'Familiarize yourself with a project you worked on that relates to the week’s system design topic. For example, if the topic is caching, choose a project where caching was involved. Practice telling the story aloud and answering technical follow-up questions.',
    ],
  },
  {
    day: 'Wednesday',
    activities: ['Meet on Zoom for 60 minutes of mock interviews. Tell your project stories to each other and give each other feedback.'],
  },
  {
    day: 'Thursday',
    activities: [
      'Solve one LeetCode problem of your choice.',
      'Spend about 30 minutes familiarizing yourself with the provided system architecture prompt for the week.',
    ],
  },
  {
    day: 'Friday',
    activities: [
      'Solve one LeetCode problem of your choice.',
      'Spend 60 minutes on a call solving the week’s system design problem together, live.',
    ],
  },
]

export const weeklyPlan: WeeklyWeek[] = [
  {
    label: 'Week 2',
    startDate: '2026-11-23',
    systemDesignTopic: 'Caching',
    restDays: {
      '2026-11-26': 'Thanksgiving · Rest day. The usual 30-minute review of a system architecture prompt, such as designing a URL shortener, is off for the holiday. LeetCode is optional.',
      '2026-11-27': 'Holiday rest day. The usual live call to solve the system design problem together is off for the holiday. LeetCode is optional.',
    },
    assignments: [
      {
        id: 'algorithm-practice',
        date: '2026-11-23',
        title: 'Solve One LeetCode Problem',
        category: 'Algorithm',
        duration: '30 minutes',
        required: true,
        instructions: 'Choose any LeetCode problem you want to practice and solve it.',
      },
      {
        id: 'study-caching',
        date: '2026-11-23',
        title: 'System Design Topic · Caching',
        category: 'System Design',
        duration: '20–25 minutes',
        required: true,
        instructions: [
          'Start with the caching section of the System Design Primer linked below. Focus on three things:',
          '• Why use a cache? Learn what a cache does and why it helps when the same data is read often.',
          '• How does cache-aside work? Follow the steps for a cache hit and a cache miss. Look for when the app reads from the database and writes to the cache.',
          '• How does cached data stay fresh? Learn the difference between letting an entry expire after a set time (TTL) and removing it when the underlying data changes (invalidation).',
        ].join('\n\n'),
        resources: [
          {
            label: 'Start here · ByteByteGo System Design 101',
            url: 'https://github.com/ByteByteGoHq/system-design-101',
            description: 'Visual explanations of common system design concepts and architecture patterns.',
          },
          {
            label: 'Go deeper · System Design Primer',
            url: 'https://github.com/donnemartin/system-design-primer',
            description: 'Free reference for fundamentals, caching strategies, and interview trade-offs.',
          },
          {
            label: 'Educative · Grokking Modern System Design Interview',
            url: 'https://www.educative.io/courses/grokking-the-system-design-interview',
            description: 'Interview-focused lessons on system design building blocks and worked examples.',
          },
          {
            label: 'Educative · Distributed Systems for Practitioners',
            url: 'https://www.educative.io/courses/distributed-systems-practitioners',
            description: 'Optional background on how distributed systems work and the trade-offs they introduce.',
          },
        ],
      },
      {
        id: 'algorithm-practice-tuesday',
        date: '2026-11-24',
        title: 'Solve One LeetCode Problem',
        category: 'Algorithm',
        duration: '20 minutes',
        required: true,
        instructions: 'Choose any LeetCode problem you want to practice and solve it.',
      },
      {
        id: 'project-story',
        date: '2026-11-24',
        title: 'Prepare a Project Story About Caching',
        category: 'Behavioral',
        duration: '30–45 minutes',
        required: true,
        instructions: 'Pick a real project where caching mattered and practice telling the story aloud. Explain the problem, your contribution, and what changed as a result.\n\nPrepare for caching follow-ups: What did you cache and why? How did you handle stale data? What trade-off did you make, and how did you know the cache helped?',
      },
      {
        id: 'mock-interviews',
        date: '2026-11-25',
        title: 'Group Mock Interviews',
        category: 'Meeting',
        duration: '60 minutes',
        required: true,
        instructions: 'Meet on Zoom. Take turns telling your project stories, asking follow-up questions, and giving each other feedback. For this week’s caching follow-ups, ask what was cached, why, and how the team handled stale data.',
      },
      {
        id: 'algorithm-practice-thursday',
        date: '2026-11-26',
        title: 'Solve One LeetCode Problem',
        category: 'Algorithm',
        duration: '20 minutes',
        required: false,
        instructions: 'If you feel like practicing, choose any LeetCode problem and solve it.',
      },
      {
        id: 'algorithm-practice-friday',
        date: '2026-11-27',
        title: 'Solve One LeetCode Problem',
        category: 'Algorithm',
        duration: '20 minutes',
        required: false,
        instructions: 'If you feel like practicing, choose any LeetCode problem and solve it.',
      },
    ],
  },
  {
    label: 'Week 3',
    startDate: '2026-11-30',
    systemDesignTopic: 'Load Balancing',
    assignments: [
      ...['2026-11-30', '2026-12-01', '2026-12-03', '2026-12-04'].map((date) => ({
        id: `algorithm-practice-${date}`,
        date,
        title: 'Solve One LeetCode Problem',
        category: 'Algorithm' as const,
        duration: '20–30 minutes',
        required: true,
        instructions: 'Choose any LeetCode problem you want to practice and solve it.',
      })),
      {
        id: 'study-load-balancing',
        date: '2026-11-30',
        title: 'System Design Topic · Load Balancing',
        category: 'System Design',
        duration: '20–25 minutes',
        required: true,
        instructions: [
          'Start with the load balancer section of the System Design Primer. Focus on three things:',
          '• Distributing requests across servers. Learn where the load balancer sits and how round-robin and least-connections routing choose a server.',
          '• Horizontal scaling. Learn how adding more application servers lets the service handle more traffic and why it helps if any server can handle any request.',
          '• Health checks and server failures. Learn what a health check looks for, how the load balancer stops sending new requests to a failing server, and when it starts sending traffic back.',
        ].join('\n\n'),
        resources: [
          {
            label: 'System Design Primer · Load balancer',
            url: 'https://github.com/donnemartin/system-design-primer#load-balancer',
            description: 'Covers request routing, unhealthy servers, and horizontal scaling.',
          },
        ],
      },
      {
        id: 'project-story',
        date: '2026-12-01',
        title: 'Prepare a Project Story',
        category: 'Behavioral',
        duration: '30–45 minutes',
        required: true,
        instructions: 'Choose a real project you worked on where load balancing, scaling, or handling server failures mattered. If none fits, choose another technically challenging project you worked on. Practice telling the story aloud. Explain the problem, what you contributed, a technical decision you made, and the result. If load balancing was involved, prepare to explain how traffic was routed and what happened when a server failed.',
      },
      {
        id: 'mock-interviews',
        date: '2026-12-02',
        title: 'Optional Group Mock Interviews',
        category: 'Meeting',
        duration: 'Up to 60 minutes',
        required: false,
        instructions: 'Ali and Layla can still meet if they’re available. Vedika can use the time to prepare for her Thursday interview. If you meet, take turns telling your project stories, asking follow-up questions, and giving each other feedback.',
      },
      {
        id: 'url-shortener-prep',
        date: '2026-12-03',
        title: 'Design a URL Shortener (Like Bitly) · Prompt Prep',
        category: 'System Design',
        duration: 'About 30 minutes',
        required: true,
        instructions: 'Familiarize yourself with the prompt: design a service that takes a long URL, returns a short link, and redirects visitors to the original URL when they open that link. Think about the two main flows: creating a link and following an existing one. Consider why redirects might get much more traffic than link creation.\n\nNo deliverable. Read the prompt, look up anything you’re curious about, or think through an approach or a few questions. We’ll solve it together Friday.',
        resources: [
          {
            label: 'Hello Interview · Design a URL Shortener Like Bitly',
            url: 'https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly',
            description: 'Start with Understanding the Problem for the core requirements. The rest is a worked example you can refer to as needed.',
          },
        ],
      },
      {
        id: 'url-shortener-group-design',
        date: '2026-12-04',
        title: 'Design a URL Shortener Together',
        category: 'Meeting',
        duration: '60 minutes',
        required: true,
        instructions: 'Meet on Google Meet and solve Thursday’s Bitly-style URL shortener problem together, live. Agree on the requirements, sketch how links are created and redirects are served, then discuss where a load balancer fits and what happens if a server goes down.',
      },
    ],
  },
]
