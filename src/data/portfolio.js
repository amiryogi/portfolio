// Personal Information
export const personalInfo = {
    name: "Amir Shrestha",
    title: "Full Stack Developer",
    tagline: "Crafting Digital Experiences",
    description: "Passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Node.js, and modern cloud technologies. I love turning complex problems into elegant solutions.",
    email: "amirsvi766@gmail.com",
    phone: "9861158271",
    location: "Panauti",
    resumeUrl: "#",
    social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        dribbble: "https://dribbble.com"
    },
    stats: [
        { label: "Years Experience", value: "5+" },
        { label: "Projects Completed", value: "50+" },
        { label: "Happy Clients", value: "30+" },
        { label: "Code Commits", value: "2K+" }
    ]
};

// Projects Data
export const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built for scalability and performance.",
        image: null, // Will be generated
        category: "fullstack",
        tech: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true
    },
    {
        id: 2,
        title: "Task Management App",
        description: "Collaborative project management tool with drag-and-drop functionality, real-time updates, and team collaboration features.",
        image: null,
        category: "fullstack",
        tech: ["Next.js", "PostgreSQL", "Socket.io", "TailwindCSS"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true
    },
    {
        id: 3,
        title: "AI Chat Interface",
        description: "Modern chat interface with AI-powered responses, streaming support, and beautiful animations. Features dark/light mode and markdown rendering.",
        image: null,
        category: "frontend",
        tech: ["React", "Framer Motion", "OpenAI API", "TailwindCSS"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true
    },
    {
        id: 4,
        title: "Real Estate Platform",
        description: "Property listing platform with advanced search, interactive maps, virtual tours, and agent booking system.",
        image: null,
        category: "fullstack",
        tech: ["React", "Node.js", "MySQL", "Google Maps API"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false
    },
    {
        id: 5,
        title: "Portfolio Dashboard",
        description: "Personal finance dashboard tracking investments, expenses, and net worth with interactive charts and insights.",
        image: null,
        category: "frontend",
        tech: ["React", "Chart.js", "TailwindCSS", "Firebase"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false
    },
    {
        id: 6,
        title: "Social Media API",
        description: "RESTful API for a social media platform with authentication, posts, comments, likes, and real-time notifications.",
        image: null,
        category: "backend",
        tech: ["Node.js", "Express", "MongoDB", "JWT", "Redis"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: false
    }
];

// Experience Data
export const experience = [
    {
        id: 1,
        role: "Senior Full Stack Developer",
        company: "Tech Innovators Inc.",
        companyUrl: "https://example.com",
        duration: "2022 - Present",
        location: "San Francisco, CA",
        description: [
            "Lead development of microservices architecture serving 1M+ users",
            "Mentored junior developers and established coding standards",
            "Reduced API response time by 40% through optimization",
            "Implemented CI/CD pipelines reducing deployment time by 60%"
        ],
        tech: ["React", "Node.js", "AWS", "MongoDB", "Docker"]
    },
    {
        id: 2,
        role: "Full Stack Developer",
        company: "Digital Solutions Co.",
        companyUrl: "https://example.com",
        duration: "2020 - 2022",
        location: "Austin, TX",
        description: [
            "Built and maintained 15+ client web applications",
            "Developed reusable component library used across projects",
            "Integrated third-party APIs and payment gateways",
            "Collaborated with design team to implement pixel-perfect UIs"
        ],
        tech: ["React", "Express", "PostgreSQL", "TailwindCSS"]
    },
    {
        id: 3,
        role: "Frontend Developer",
        company: "StartupXYZ",
        companyUrl: "https://example.com",
        duration: "2019 - 2020",
        location: "Remote",
        description: [
            "Developed responsive web applications using React",
            "Implemented real-time features using WebSockets",
            "Improved website performance scores by 35%",
            "Created interactive data visualizations"
        ],
        tech: ["React", "JavaScript", "SCSS", "Chart.js"]
    },
    {
        id: 4,
        role: "Junior Web Developer",
        company: "WebCraft Agency",
        companyUrl: "https://example.com",
        duration: "2018 - 2019",
        location: "New York, NY",
        description: [
            "Built responsive websites for various clients",
            "Learned modern JavaScript frameworks",
            "Participated in code reviews and team meetings",
            "Maintained and updated legacy codebases"
        ],
        tech: ["HTML", "CSS", "JavaScript", "jQuery", "PHP"]
    }
];

// Navigation Links
export const navLinks = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Experience", to: "experience" },
    { name: "Contact", to: "contact" }
];
