import { AiFillRest } from 'react-icons/ai';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaX } from 'react-icons/fa6';
import { FiLink } from 'react-icons/fi';
import { SiNestjs, SiFlutter, SiDart, SiTypescript, SiPython, SiPostgresql, SiFirebase, SiDocker, SiGit, SiPytorch, SiTensorflow, SiMysql, SiGithubactions, SiSupabase, SiLangchain, SiScikitlearn } from 'react-icons/si';

export const portfolioData = {
    personalInfo: {
        name: "Foromo Pierre Guilavogui",
        title: "Software Engineer",
        subtitle: "Backend (NestJS) & Mobile (Flutter) | AI Enthusiast",
        bio: "I build scalable backend systems (NestJS) and high-performance mobile apps (Flutter). I clean up messy codebases and mentor junior developers to help them level up. Let’s turn ideas into reliable, intelligent products.",
        github: "https://github.com/YabGui224",
        linkedin: "https://linkedin.com/in/pierre-foromo-guilavogui", // Placeholder
    },
    socialLinks: [
        { name: "GitHub", url: "https://github.com/YabGui224", icon: FaGithub },
        { name: "LinkedIn", url: "https://linkedin.com/in/pierre-foromo-guilavogui", icon: FaLinkedin },
        { name: "X", url: "https://x.com/yaboigui24_", icon: FaX },
    ],
    skills: [
        {
            category: "Backend Development",
            items: [
                { name: "NestJS", icon: SiNestjs },
                { name: "TypeScript", icon: SiTypescript },
                { name: "PostgreSQL", icon: SiPostgresql },
                { name: "MySQL", icon: SiMysql },

            ]
        },
        {
            category: "Mobile Development",
            items: [
                { name: "Flutter", icon: SiFlutter },
                { name: "Dart", icon: SiDart },
                { name: "Firebase", icon: SiFirebase },
                { name: "Supabase", icon: SiSupabase },
                { name: "API Integration", icon: FiLink },
                { name: "Machine Learning Model Integration", icon: SiTensorflow },
            ]
        },
        {
            category: "Data & AI",
            items: [
                { name: "Python", icon: SiPython },
                { name: "LangChain", icon: SiLangchain },
                { name: "Scikit-learn", icon: SiScikitlearn },
                { name: "TensorFlow", icon: SiTensorflow },
                { name: "Power BI", icon: null }, // Generic icon or text
            ]
        },
        {
            category: "Tools",
            items: [
                { name: "Git", icon: SiGit },
                { name: "GitHub", icon: FaGithub },
                { name: "Docker", icon: SiDocker },
                { name: "GithubActions CI/CD", icon: SiGithubactions },
            ]
        }
    ],

    events: [
        {
            title: "IndabaXGN 2025",
            date: "2025-11-10",
            description: "IndabaX Guinée est un événement local affilié au Deep Learning Indaba, dédié à la promotion de l’intelligence artificielle et de l’apprentissage profond en Guinée",
            location: "Station IA de l'Institut Français de Guinée, sis au Pont du 8 Novembre (CCFG)",
            image: "/images/events/indabaX2025/poster.jpeg", // Placeholder
            gallery: [
                "/images/events/indabaX2025/img1.jpeg",
                "/images/events/indabaX2025/img2.jpeg",
                "/images/events/indabaX2025/img3.jpeg"
            ],
            details: "Indaba𝕏 Guinée réunit chercheurs, étudiants, professionnels et entreprises pour échanger sur les dernières avancées en intelligence artificielle et favoriser la collaboration scientifique et industrielle en Guinée. J’ai eu l’opportunité de participer à des conférences et ateliers sur l’IA et le deep learning, et de présenter notre projet Toumöla, qui a été récompensé comme meilleur poster IndabaXGN2025. Cette distinction me permettra ensuite de me rendre au Nigeria pour présenter le projet lors du Deep Learning Indaba 2026."
        },


    ],

    projects: [
        {
            title: "Fintech Data Dashboard", // Placeholder
            type: "public",
            category: "Data Analyse",
            description: `This project presents a comprehensive dashboard for a fintech company, designed to analyze branch performance, expenses, fraud, and customer behavior through interactive Power BI visualizations.
            It includes a robust data modeling approach, key performance indicators (KPIs), and a storytelling page that highlights revenue trends and the company’s main performance drivers.`,
            techStack: ["PowerBi", "PowerQuery", "DAX"],
            githubUrl: "https://github.com/YabGui224/fintech-bi-dashboard", // Placeholder
            tags: ["Data Analyse", "PowerBI"],
            image: "https://raw.githubusercontent.com/YabGui224/fintech-bi-dashboard/main/screenshots/overview.png",
            gallery: [
                "https://raw.githubusercontent.com/YabGui224/fintech-bi-dashboard/main/screenshots/budget_depenses.png",
                "https://raw.githubusercontent.com/YabGui224/fintech-bi-dashboard/main/screenshots/frauds.png",
                "https://raw.githubusercontent.com/YabGui224/fintech-bi-dashboard/main/screenshots/transactions.png",
            ]
        },
         {
            title: "SafeGuele", // Placeholder
            type: "private",
            category: "Mobile",
            description: "SafeGuele est une application mobile pour le suivi des enfants a partir des donees GPS provenant d'un Tracker  qui communique avec HiveMQ Broker ,développée avec Flutter et Firebase, implémentant des fonctionnalités telles que l'authentification des utilisateurs, la gestion des , et la gestion des dépenses.",
            techStack: ["Flutter", "Dart", "Firebase", "GetX State Management", "HiveMQ Broker", "MQTT", "Claude Code"],
            githubUrl: "", // Placeholder
            tags: ["Mobile", "Flutter", "Firebase"],
            image: "images/projects/safe1.jpeg",
            gallery: [
                "images/projects/safe2.jpeg",
                "images/projects/safe3.jpeg",
                "images/projects/safe4.jpeg",
            ]
        },
       
        {
            title: "WhatsApp Clone", // Placeholder
            type: "public",
            category: "Mobile",
            description: "A WhatsApp-like mobile application built with Flutter and Firebase, implementing core features such as user authentication, real-time chat (text, file, and audio messages), group creation, and status management.",
            techStack: ["Flutter", "Dart", "Firebase", "Storage", "Authentication", "Claude Code"],
            githubUrl: "https://github.com/YabGui224/whatsapp_clone",
            tags: ["Mobile", "Flutter", "Firebase"],
            image: "https://raw.githubusercontent.com/YabGui224/whatsapp_clone/main/screenshoots/yabchat2.jpeg",
            gallery: [
                "https://raw.githubusercontent.com/YabGui224/whatsapp_clone/main/screenshoots/yabchat1.jpeg",
                "https://raw.githubusercontent.com/YabGui224/whatsapp_clone/main/screenshoots/yabchat3.jpeg"
            ]
        },
        {
            title: "Event's Hype", // Placeholder
            type: "private",
            category: "Backend",
            description: "Badge Rapide automates the creation of personalized badges for your events. Upload your templates, add participants, and instantly generate professional-quality badges.",
            techStack: ["NestJS", "TypeScript", "MySQL", "Prisma", "Docker", "Nginx", "Redis", "VPS Hostinger", "Cloudflare R2"],
            githubUrl: "", // Placeholder
            tags: ["Backend", "API", "VPS"]
        },
        {
            title: "SaisieExpress", // Placeholder
            type: "private",
            category: "Backend",
            description: "SaisieExpress is a multi-company invoice management application based on OCR technology. It allows user authentication, creation and management of companies, management of users and files per company, bulk upload of PDF and image files, as well as the configuration of fields to be extracted automatically from documents.",
            techStack: ["NestJS", "TypeScript", "MySQL", "Prisma", "Docker/ Docker Compose", "Minio", "RabbitMQ", "Redis"],
            githubUrl: "", // Placeholder
            tags: ["Backend", "API", "MinIo"]
        },
        {
            title: "Expense Tracker App", // Placeholder
            type: "public",
            category: "Mobile",
            description: "Expense Tracker App is a mobile application built with Flutter and Firebase, implementing core features such as user authentication, real-time chat (text, file, and audio messages), group creation, and status management.",
            techStack: ["Flutter", "Dart", "SQLite", "Provider", "Shared Preferences", "Claude Code"],
            githubUrl: "https://github.com/YabGui224/expense_tracker", // Placeholder
            tags: ["Mobile", "Flutter", "Firebase"],
            image: "https://raw.githubusercontent.com/YabGui224/expense_tracker/main/screenshoots/expense1.jpeg",
            gallery: [
                "https://raw.githubusercontent.com/YabGui224/expense_tracker/main/screenshoots/expense2.jpeg",
                "https://raw.githubusercontent.com/YabGui224/expense_tracker/main/screenshoots/expense3.jpeg"
            ]
        },
         {
            title: "E-commerce Backend API Service", // Placeholder
            type: "public",
            category: "Backend",
            description: "A scalable REST API built with NestJS, Prisma, and PostgreSQL (Neon). It features robust authentication, role-based access control, user management, cart management, and sales history tracking.",
            techStack: ["NestJS", "TypeScript", "PostgreSQL", "Docker", "Swagger"],
            githubUrl: "https://github.com/YabGui224/api-ecommerce", // Placeholder
            tags: ["Backend", "API"]
        },
       
        
    ]
};
