// ========== PORTFOLIO SCRIPT ==========
// This script dynamically populates content and handles interactions

document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    populateContent();
    setupNavigation();
    setupFormSubmission();
});

// ========== THEME TOGGLE FUNCTION ==========

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    document.body.classList.add(savedTheme + '-theme');
    updateThemeIcon(savedTheme);
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.body.classList.remove(currentTheme + '-theme');
        document.body.classList.add(newTheme + '-theme');
        
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ========== POPULATE CONTENT FUNCTIONS ==========

function populateContent() {
    populateHeroSection();
    populateAboutSection();
    populateSkillsSection();
    populateProjectsSection();
    populateContactSection();
}

function populateHeroSection() {
    document.getElementById('heroName').textContent = portfolioContent.hero.name;
    document.getElementById('heroTitle').textContent = portfolioContent.hero.title;
    document.getElementById('heroDescription').textContent = portfolioContent.hero.description;
    document.getElementById('footerName').textContent = portfolioContent.hero.name;
}

function populateAboutSection() {
    document.getElementById('aboutBio').textContent = portfolioContent.about.bio;
    document.getElementById('aboutExperience').textContent = portfolioContent.about.experience;
    document.getElementById('education').textContent = portfolioContent.about.education;
    document.getElementById('location').textContent = portfolioContent.about.location;
}

function populateSkillsSection() {
    const skillsContainer = document.getElementById('skillsContainer');
    skillsContainer.innerHTML = '';

    portfolioContent.skills.forEach(skillGroup => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        
        let itemsHTML = skillGroup.items.map(item => {
            // Generate random proficiency between 60-95%
            const proficiency = Math.floor(Math.random() * (95 - 60) + 60);
            return `
                <div class="skill-item">
                    <span class="skill-name">${item}</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-progress" style="width: ${proficiency}%"></div>
                </div>
            `;
        }).join('');
        
        skillCard.innerHTML = `
            <h3>${skillGroup.category}</h3>
            <div class="skill-items">
                ${itemsHTML}
            </div>
        `;
        
        skillsContainer.appendChild(skillCard);
    });
}

function populateProjectsSection() {
    const projectsContainer = document.getElementById('projectsContainer');
    projectsContainer.innerHTML = '';

    portfolioContent.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        const tagsHTML = project.technologies
            .map(tech => `<span class="tag">${tech}</span>`)
            .join('');
        
        projectCard.innerHTML = `
            <div class="project-image">${project.emoji}</div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${tagsHTML}
                </div>
            </div>
        `;
        
        projectsContainer.appendChild(projectCard);
    });
}

function populateContactSection() {
    document.getElementById('contactIntro').textContent = portfolioContent.contact.intro;
    
    const socialLinksContainer = document.getElementById('socialLinks');
    socialLinksContainer.innerHTML = '';

    portfolioContent.contact.social.forEach(social => {
        const socialLink = document.createElement('a');
        socialLink.href = social.url;
        socialLink.target = '_blank';
        socialLink.className = 'social-link';
        socialLink.textContent = social.name.charAt(0);
        socialLink.title = social.name;
        
        socialLinksContainer.appendChild(socialLink);
    });
}

// ========== NAVIGATION FUNCTIONS ==========

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Mark as active
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Handle scroll to set active navigation link
    window.addEventListener('scroll', () => {
        let current = '';
        
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ========== FORM SUBMISSION ==========

function setupFormSubmission() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Validate form
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Simulate form submission (replace with actual backend call if needed)
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// ========== SMOOTH SCROLL ENHANCEMENT ==========

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill and project cards
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const cards = document.querySelectorAll('.skill-card, .project-card, .info-item');
        cards.forEach(card => {
            observer.observe(card);
        });
    }, 100);
});
