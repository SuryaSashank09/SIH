let currentLang = 'en';
const heroSection = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const NAV_HEIGHT = 80;

let lastScrollY = window.pageYOffset;
let ticking = false;

function updateParallax() {
    if (heroContent) {
        const contentMoveY = lastScrollY * 0.1;
        const scaleFactor = 1 - (lastScrollY * 0.0002);
        
        heroContent.style.transform = 
            `translateY(${contentMoveY}px) 
             scale(${scaleFactor > 0.95 ? scaleFactor : 0.95})`;
    }
    ticking = false;
}

function handleScroll() {
    lastScrollY = window.pageYOffset;
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

// Loading screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1500);
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: `-${NAV_HEIGHT}px 0px -50px 0px`
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const sectionsToObserve = document.querySelectorAll(
        '.section-header, .problem-card, .feature-card, .impact-card'
    );
    
    sectionsToObserve.forEach(el => {
        const index = el.getAttribute('data-index');
        if (index !== null) {
            el.style.setProperty('--stagger-delay', `${parseInt(index) * 0.15}s`);
        }
        observer.observe(el);
    });

    handleScroll();
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    handleScroll();
    
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const targetPosition = target.offsetTop - NAV_HEIGHT;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Language toggle (continued)
window.toggleLanguage = function() {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    const elements = document.querySelectorAll('[data-en][data-hi]');
    
    elements.forEach(el => {
        const text = currentLang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-hi');
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = text;
        } else {
            el.textContent = text;
        }
    });

    const langBtn = document.querySelector('.lang-toggle');
    langBtn.textContent = currentLang === 'en' ? 'हिंदी' : 'English';
}

// Mouse tracking effect for hero content
if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { offsetWidth, offsetHeight } = heroSection;

        const rotationY = ((clientX / offsetWidth) - 0.5) * -10;
        const rotationX = ((clientY / offsetHeight) - 0.5) * 10;
        
        if (heroContent) {
            heroContent.style.transform = 
                `perspective(1000px) 
                 rotateX(${rotationX * 0.5}deg) 
                 rotateY(${rotationY * 0.5}deg) 
                 translateZ(5px)`;
        }
    });

    heroSection.addEventListener('mouseleave', () => {
        if (heroContent) {
            heroContent.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
        }
    });
}

// Utility functions for file management
function id() { return 'f_' + Math.random().toString(36).slice(2, 9); }
function nowISO() { return new Date().toISOString(); }

function readFiles() { return JSON.parse(localStorage.getItem('wpp_files') || '[]'); }
function writeFiles(arr) { localStorage.setItem('wpp_files', JSON.stringify(arr)); }

function escapeHtml(str) { 
    return String(str || '').replace(/[&<>"]/g, c => ({ 
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' 
    }[c])); 
}

// Download file helper
function downloadFile(fid) {
    const files = readFiles();
    const f = files.find(x => x.id === fid);
    if (!f) return alert('File not found');
    const a = document.createElement('a');
    a.href = f.data;
    a.download = f.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
}

// Goals management
function readGoals() { return JSON.parse(localStorage.getItem('wpp_goals') || '[]'); }
function writeGoals(arr) { localStorage.setItem('wpp_goals', JSON.stringify(arr)); }

// Expose utilities
window._wpp = { 
    readFiles, 
    writeFiles, 
    downloadFile,
    readGoals,
    writeGoals,
    clearAll: () => { 
        localStorage.removeItem('wpp_files'); 
        localStorage.removeItem('wpp_goals'); 
    } 
};