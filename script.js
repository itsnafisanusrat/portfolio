// ==================== Custom Cursor ==================== 
const cursor = document.createElement('div');
cursor.classList.add('cursor');
document.body.appendChild(cursor);

const cursorGlow = document.createElement('div');
cursorGlow.classList.add('cursor-glow');
document.body.appendChild(cursorGlow);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.3;
    cursorY += (mouseY - cursorY) * 0.3;
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorGlow.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '0.8';
    cursorGlow.style.opacity = '0.5';
});

// ==================== Typing Effect for Hero Title ==================== 
let heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    function typeText() {
        if (index < originalText.length) {
            heroTitle.textContent += originalText.charAt(index);
            index++;
            setTimeout(typeText, 50);
        }
    }
    
    window.addEventListener('load', () => {
        setTimeout(typeText, 300);
    });
}

// ==================== Mobile Menu Toggle ==================== 
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// ==================== Scroll Animations ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getComputedStyle(entry.target).animation || 'fadeInUp 0.8s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item, .project-card, .timeline-item').forEach(el => {
    observer.observe(el);
});

// ==================== Project Modal ==================== 
const projectModal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

const projectData = {
    project1: {
        title: 'Web Application Security Testing',
        icon: 'fa-shield-alt',
        fullDescription: 'Comprehensive penetration testing of web applications focusing on OWASP Top 10 vulnerabilities including SQL Injection, XSS, CSRF, and authentication flaws with detailed vulnerability reports and remediation strategies.',
        details: [
            '<strong>Scope:</strong> Complete web application security assessment',
            '<strong>Tools Used:</strong> Burp Suite Professional, ZAP, Metasploit',
            '<strong>Vulnerabilities Tested:</strong> SQL Injection, XSS, CSRF, Authentication Bypass, Authorization Issues, Insecure Deserialization, XXE',
            '<strong>Deliverables:</strong> Detailed vulnerability report with CVSS scores, risk ratings, and step-by-step remediation guidance',
            '<strong>Time Period:</strong> December 2024 - January 2025',
            '<strong>Result:</strong> Successfully identified 12 high-risk vulnerabilities and provided comprehensive fixes'
        ],
        tags: ['Burp Suite', 'OWASP Top 10', 'Manual Testing', 'Security', 'Web Apps'],
        status: 'Completed'
    },
    project2: {
        title: 'Network Vulnerability Assessment',
        icon: 'fa-network-wired',
        fullDescription: 'Network reconnaissance and vulnerability scanning using industry-standard tools to identify security gaps, misconfigurations, and potential entry points for attackers. Includes port scanning, service enumeration, and exploitation attempts.',
        details: [
            '<strong>Scope:</strong> Complete network infrastructure assessment',
            '<strong>Tools Used:</strong> Nmap, Metasploit, Wireshark, Shodan, IP geolocation tools',
            '<strong>Assessment Steps:</strong> Passive reconnaissance, active scanning, service enumeration, vulnerability scanning, exploitation testing',
            '<strong>Findings:</strong> Identified outdated services, default credentials, open ports with unnecessary services, weak encryption',
            '<strong>Time Period:</strong> November 2024 - December 2024',
            '<strong>Impact:</strong> Provided prioritized recommendations for network hardening and segmentation'
        ],
        tags: ['Nmap', 'Metasploit', 'OSINT', 'Network Security', 'Infrastructure'],
        status: 'Completed'
    },
    project3: {
        title: 'Brand Identity & Design Portfolio',
        icon: 'fa-palette',
        fullDescription: 'Design-focused work including logo creation, brand identity systems, marketing materials, and digital/print media design using Adobe Creative Suite and Figma. Specializing in modern, minimalist design with strong visual hierarchy.',
        details: [
            '<strong>Services Offered:</strong> Logo design, brand guidelines, color scheme development, typography selection',
            '<strong>Tools Used:</strong> Adobe Photoshop, Illustrator, InDesign, Figma, Canva',
            '<strong>Projects Completed:</strong> 8+ brand identity projects, 15+ marketing materials, 12+ social media designs',
            '<strong>Design Specialization:</strong> Tech companies, cybersecurity startups, creative agencies',
            '<strong>Deliverables:</strong> Logo files, brand guidelines document, marketing templates, social media assets',
            '<strong>Client Satisfaction:</strong> 100% satisfaction rate with 5+ retainer clients'
        ],
        tags: ['Adobe Suite', 'Figma', 'Brand Design', 'UI/UX', 'Creative'],
        status: 'Ongoing'
    }
};

// Project Card Click Handlers
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        openProjectModal(projectId);
    });
});

function openProjectModal(projectId) {
    const project = projectData[projectId];
    
    let modalHTML = `
        <div class="project-modal-header">
            <i class="fas ${project.icon}"></i>
            <h2>${project.title}</h2>
            <span class="project-status">${project.status}</span>
        </div>
        <div class="project-modal-body">
            <p class="project-full-description">${project.fullDescription}</p>
            <div class="project-details">
                <h3>Project Details</h3>
                <ul>
                    ${project.details.map(detail => `<li>${detail}</li>`).join('')}
                </ul>
            </div>
            <div class="project-modal-tags">
                ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;
    
    modalBody.innerHTML = modalHTML;
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', closeProjectModal);

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

// ==================== Contact Form ==================== 
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = contactForm.querySelectorAll('input, textarea');
        const formData = {};
        
        inputs.forEach(input => {
            formData[input.name || input.placeholder] = input.value;
        });
        
        console.log('Form submitted:', formData);
        
        // Show success message
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Message Sent!';
        btn.style.backgroundColor = 'rgba(217, 125, 185, 0.3)';
        
        setTimeout(() => {
            contactForm.reset();
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    });
}

// ==================== Navigation Link Active State ==================== 
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== Smooth Scroll for Navigation ==================== 
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            }
        }
    });
});

// ==================== Skill Item Hover Effects ==================== 
const skillItems = document.querySelectorAll('.skill-item');

skillItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        const icon = item.querySelector('.skill-icon');
        icon.style.transform = 'scale(1.15) translateY(-15px)';
    });
    
    item.addEventListener('mouseleave', () => {
        const icon = item.querySelector('.skill-icon');
        icon.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== Page Load Animation ==================== 
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

