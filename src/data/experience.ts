export interface Experience {
    id: number;
    company: string;
    role: string;
    period: string;
    description: string;
    technologies: string[];
}

export const experiences: Experience[] = [
    {
        id: 1,
        company: 'Shrinq',
        role: 'Software Engineer',
        period: 'May 2026 - Dec 2026',
        description: 'Developed real-time healthcare microservices, hybrid retrieval systems, and AI orchestration workflows. Achieved 94% accuracy on insurance benefits queries, reduced failed message processing by 30%, and reduced hallucinated insurance benefits guidance by 45%.',
        technologies: [
            'Python',
            'FastAPI',
            'Kafka',
            'WebSockets',
            'Qdrant',
            'Neo4j',
            'RAG',
            'GraphRAG',
            'LangGraph',
            'MCP'
        ]
    },
    {
        id: 2,
        company: 'Blue Horse Digital',
        role: 'Software Developer - AI',
        period: 'Sep 2025 - Apr 2026',
        description: 'Developed AI-powered backend services and multimedia pipelines for an education platform, integrating four Azure services to generate content across text, audio, and video. Established automated testing and CI/CD pipelines covering 50+ AI integration scenarios.',
        technologies: [
            'Python',
            'FastAPI',
            'React',
            'Azure OpenAI',
            'Azure AI Search',
            'Document Intelligence',
            'Azure AI Speech',
            'Pytest',
            'GitHub Actions'
        ]
    },
    {
        id: 3,
        company: 'George Mason University',
        role: 'Graduate Research Assistant',
        period: 'Jan 2025 - Aug 2025',
        description: 'Developed a browser-based research application for detecting watermarks in AI-generated text, supporting 7 ML detection models and 10+ reusable React components. Containerized and deployed the application on Red Hat OpenShift behind an Nginx reverse proxy.',
        technologies: [
            'Python',
            'FastAPI',
            'React',
            'Machine Learning',
            'JSON/YAML',
            'Linux',
            'OpenShift',
            'Nginx'
        ]
    },
    {
        id: 4,
        company: 'Cognizant',
        role: 'Software Developer',
        period: 'Dec 2021 - Jun 2023',
        description: 'Developed insurance billing and payment APIs using Java and Spring Boot. Implemented idempotency and asynchronous Kafka workflows, reducing duplicate payment submissions by 35% and billing update latency by 90%. Optimized PostgreSQL queries to reduce average API response time from 900 ms to 350 ms.',
        technologies: [
            'Java',
            'Spring Boot',
            'REST APIs',
            'PostgreSQL',
            'Kafka',
            'Microservices',
            'Event-Driven Architecture'
        ]
    }
];
