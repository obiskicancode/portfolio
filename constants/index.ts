import {
  IProject,
  IProjectStack,
  ProjectStatus,
  ProjectType,
} from '@/types/project/project.types'

export const coreCompetencies = [
  'Backend Architecture',
  'API Design',
  'Database Management',
  'Functional Frontend',
]

export const stack: IProjectStack = {
  backend: {
    languages: ['TypeScript', 'JavaScript', 'Python'],
    tools: ['Node.js'],
    frameworks: ['NestJS', 'Fastify', 'Express'],
  },
  frontend: {
    languages: ['TypeScript', 'JavaScript'],
    tools: ['Tailwind CSS', 'Shadcn/UI', 'Zustand'],
    frameworks: ['Next.js', 'React'],
  },
  infrastructure: {
    virtualization: ['Docker'],
    // orchestration: ['Kubernetes'],
    messaging: ['RabbitMQ'],
    discovery: ['Consul'],
  },
  persistence: {
    databases: ['PostgreSQL', 'MongoDB', 'MySQL'],
    orm: ['Prisma', 'TypeORM'],
    caches: ['Redis'],
    storages: ['AWS S3', 'Cloudinary'],
  },
  networking: {
    monitoring: ['Prometheus', 'Grafana'],
    logging: ['Elasticsearch', 'Logstash', 'Kibana'],
    tracing: ['Jaeger'],
  },
}

export const projects: IProject[] = [
  {
    name: 'W-Commerce',
    image: 'w-commerce.webp',
    description:
      'W-Commerce is a headless commerce engine built for social sellers, designed to power sales through messaging platforms like WhatsApp using AI',
    type: ProjectType.API,
    status: ProjectStatus.IN_PROGRESS,
    stack: {
      backend: {
        languages: ['TypeScript'],
        frameworks: ['NestJS'],
      },
      persistence: {
        databases: ['PostgreSQL', 'Redis'],
      },
      infrastructure: {
        messaging: ['RabbitMQ'],
        virtualization: ['Docker'],
      },
    },
    links: {
      github: 'https://github.com/obiskicancode/Headless-Commerce-Engine',
      live: '',
    },
  },
  {
    name: 'Quill',
    image: 'quill.webp',
    description:
      'A full-stack booking platform that lets guests search rooms, pay online, and manage their stay without an account. Staff run the hotel from one admin dashboard covering reservations, availability, rates, enquiries and content',
    type: ProjectType.WEB,
    status: ProjectStatus.LIVE,
    stack: {
      backend: {
        languages: ['TypeScript'],
        frameworks: ['NestJS'],
      },
      frontend: {
        languages: ['TypeScript'],
        tools: ['Tailwind CSS'],
        frameworks: ['Next.js'],
      },
      persistence: {
        databases: ['PostgreSQL', 'Redis'],
      },
      infrastructure: {
        virtualization: ['Docker'],
      },
    },
    links: {
      github: 'https://github.com/obiskicancode/quill/',
      live: 'https://quill.obiski.dev/',
    },
  },
  {
    name: 'Origin',
    image: 'origin.webp',
    description:
      'An AI-powered student evaluation system utilizing local LLMs and transcription models to automatically verify student defenses',
    type: ProjectType.API,
    status: ProjectStatus.LIVE,
    stack: {
      backend: {
        languages: ['TypeScript', 'Python'],
        frameworks: ['NestJS'],
        tools: ['Ollama', 'Gemma 4', 'Whisper'],
      },
      frontend: {
        languages: ['TypeScript'],
        frameworks: ['Next.js'],
      },
      infrastructure: {
        virtualization: ['Docker'],
      },
    },
    links: {
      github: 'https://github.com/obiskicancode/Origin',
      live: '',
    },
  },
  {
    name: 'Distributed Notification System',
    image: 'dns.webp',
    description:
      'A scalable microservice system that can handle high volumes of notifications across multiple channels (Email, push)',
    status: ProjectStatus.LIVE,
    type: ProjectType.API,
    stack: {
      backend: {
        languages: ['TypeScript'],
        frameworks: ['NestJS'],
      },
      infrastructure: {
        messaging: ['RabbitMQ'],
        virtualization: ['Docker'],
      },
      persistence: {
        databases: ['MySQL', 'Redis'],
      },
    },
    links: {
      github:
        'https://github.com/obiskicancode/Distributed-Notification-System',
      live: 'https://dns.obiski.dev/docs',
    },
  },
  {
    name: 'Log Analyser Agent',
    image: 'log-analyser.webp',
    description:
      'An intelligent AI-powered log analysis system built that analyzes server logs, detects issues, and provides actionable recommendations',
    type: ProjectType.API,
    status: ProjectStatus.LIVE,
    stack: {
      backend: {
        languages: ['TypeScript'],
        tools: ['Gemini'],
        frameworks: ['Mastra', 'Node.js'],
      },
    },
    links: {
      github: 'https://github.com/obiskicancode/log-analyzer-agent',
      live: '',
    },
  },
  {
    name: 'DevLinks',
    image: 'devlinks.webp',
    type: ProjectType.WEB,
    status: ProjectStatus.LIVE,
    description:
      'Link management system for developers to organize and share their resources',
    stack: {
      backend: {
        languages: ['TypeScript'],
        frameworks: ['NestJS', 'Express'],
      },
      frontend: {
        languages: ['TypeScript'],
        tools: ['Tailwind CSS'],
        frameworks: ['Next.js'],
      },
      persistence: {
        orm: ['MongoDB'],
      },
    },
    links: {
      github: 'https://github.com/obiskicancode/link-sharing-app/',
      live: 'https://tinyurl.com/cah2yhdh',
    },
  },
  {
    name: 'Notes',
    image: 'notes.webp',
    description:
      'A cross-platform notes app to capture, manage, and sync your ideas across all devices',
    type: ProjectType.WEB,
    status: ProjectStatus.LIVE,
    stack: {
      frontend: {
        languages: ['TypeScript'],
        tools: ['Tailwind CSS'],
        frameworks: ['Next.js'],
      },
      backend: {
        languages: ['TypeScript'],
        frameworks: ['Express'],
      },
      persistence: {
        databases: ['MongoDB'],
      },
    },
    links: {
      github: 'https://github.com/obiskicancode/notes',
      live: 'https://tinyurl.com/e65r9cdd',
    },
  },
] as const
