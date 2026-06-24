// ========== PORTFOLIO CONTENT ==========
// Modify the content below to personalize your portfolio

const portfolioContent = {
    // Hero Section
    hero: {
        name: "John Doe",
        title: "Frontend Developer",
        description: "I'm a passionate frontend developer with a keen interest in building beautiful and responsive web applications. Fresh graduate ready to contribute my skills and learn from experienced professionals."
    },

    // About Section
    about: {
        bio: "I am a dedicated frontend developer with a strong foundation in HTML, CSS, and JavaScript. I'm passionate about creating user-friendly and visually appealing web applications. As a fresher, I'm eager to learn new technologies and best practices in web development.",
        experience: "During my academic projects and internships, I've worked on various web development projects where I honed my skills in responsive design, UI/UX implementation, and modern JavaScript frameworks.",
        education: "B.Tech in Information Technology - 2024",
        location: "New Delhi, India"
    },

    // Skills Section
    skills: [
        {
            category: "Frontend",
            items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Design"]
        },
        {
            category: "Frameworks & Libraries",
            items: ["React", "Bootstrap", "Tailwind CSS"]
        },
        {
            category: "Tools & Platforms",
            items: ["Git & GitHub", "VS Code", "Figma", "Firebase"]
        },
        {
            category: "Soft Skills",
            items: ["Problem Solving", "Communication", "Team Collaboration", "Time Management"]
        }
    ],

    // Projects Section
    projects: [
        {
            title: "Personal Blog Website",
            description: "A responsive blog website built with HTML, CSS, and JavaScript. Features include article listing, search functionality, and a clean design.",
            technologies: ["HTML5", "CSS3", "JavaScript"],
            emoji: "📝",
            link: "#"
        },
        {
            title: "Weather Application",
            description: "A real-time weather app that fetches data from an external API. Users can search for any location and view detailed weather information.",
            technologies: ["React", "JavaScript", "API Integration"],
            emoji: "🌤️",
            link: "#"
        },
        {
            title: "Todo List App",
            description: "A task management application with features like add, edit, delete, and mark tasks as complete. Data persists using localStorage.",
            technologies: ["JavaScript", "localStorage", "CSS3"],
            emoji: "✅",
            link: "#"
        },
        {
            title: "E-commerce Product Page",
            description: "A responsive product display page with filters, sorting, and shopping cart functionality. Demonstrates modern UI/UX principles.",
            technologies: ["HTML5", "CSS3", "JavaScript"],
            emoji: "🛍️",
            link: "#"
        }
    ],

    // Contact Section
    contact: {
        intro: "I'm always open to new opportunities and collaborations. Feel free to reach out to me through the form below or connect with me on social media.",
        email: "john.doe@email.com",
        phone: "+91-XXXXXXXXXX",
        social: [
            {
                name: "LinkedIn",
                url: "https://linkedin.com",
                username: "johndoe"
            },
            {
                name: "GitHub",
                url: "https://github.com",
                username: "johndoe"
            },
            {
                name: "Twitter",
                url: "https://twitter.com",
                username: "@johndoe"
            }
        ]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioContent;
}
