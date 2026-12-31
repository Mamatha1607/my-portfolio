export interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    background: string;
    color: string;
    github?: string;
    demo?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: 'MeetIQ',
        category: 'AI ENGINEERING',
        description: 'An AI-powered meeting intelligence platform with real-time transcription, automated summaries, and action-item extraction. Built with fault-tolerant background processing, worker recovery, duplicate-task prevention, and secure authentication, validated through 70+ passing automated tests.',
        technologies: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Celery', 'Whisper', 'Gemini', 'WebSockets', 'FFmpeg', 'Pytest'],
        background: '#f5e6d3',
        color: '#190d08',
        github: 'https://github.com/Mamatha1607/MeetIQ'
    },
    {
        id: 2,
        title: 'Connectly',
        category: 'REAL-TIME APPLICATION',
        description: 'A real-time group chat application with live messaging, private rooms, authentication, notifications, and room administration.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
        background: '#a46540',
        color: '#fff0dd',
        github: 'https://github.com/Mamatha1607/connectly-group-chat-application'
    },
    {
        id: 3,
        title: 'Collaborative Task Manager',
        category: 'FULL-STACK DEVELOPMENT',
        description: 'A task management application with secure authentication, task organization, priorities, due dates, and REST APIs.',
        technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
        background: '#382018',
        color: '#ffe7c5',
        github: 'https://github.com/Mamatha1607/fullstack-collaborative-task-manager',
        demo: 'https://taskmanager-eight-tau.vercel.app'
    },
    {
        id: 4,
        title: 'Student Survey Application',
        category: 'JAVA FULL STACK',
        description: 'A full-stack survey management system for submitting, viewing, updating, and deleting student survey responses.',
        technologies: ['Angular', 'Spring Boot', 'Node.js', 'MySQL', 'TypeScript'],
        background: '#dfc4a5',
        color: '#190d08',
        github: 'https://github.com/Mamatha1607/A-Full-Stack-Student-Survey-Application'
    },
    {
        id: 5,
        title: 'Customer Churn Prediction',
        category: 'MACHINE LEARNING',
        description: 'A machine learning project analyzing 7,043 telecommunications customers to predict churn, achieving 82% classification accuracy using logistic regression.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
        background: '#75462e',
        color: '#ffe7c5',
        github: 'https://github.com/Mamatha1607/customer-churn-prediction'
    },
    {
        id: 6,
        title: 'LoyaltyFirst',
        category: 'JAVA & MOBILE DEVELOPMENT',
        description: 'A three-tier customer loyalty system supporting reward points, transaction history, prize redemption, and family point allocation through an Android application.',
        technologies: ['Java', 'Android', 'JSP', 'Servlets', 'MySQL', 'JDBC'],
        background: '#f5e6d3',
        color: '#190d08',
        github: 'https://github.com/Mamatha1607/CustomerLoyaltySystem-Java-Android'
    }
];


