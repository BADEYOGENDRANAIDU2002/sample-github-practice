// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // Initialize the application
    initializeApp();
});

// Main initialization function
function initializeApp() {
    setupEventListeners();
    setupNavigation();
    addScrollAnimations();
}

// Event listeners setup
function setupEventListeners() {
    // Button click handler
    const clickButton = document.getElementById('clickButton');
    const outputDiv = document.getElementById('output');
    
    if (clickButton && outputDiv) {
        clickButton.addEventListener('click', function() {
            handleButtonClick();
        });
    }
    
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
}

// Handle button click
function handleButtonClick() {
    const outputDiv = document.getElementById('output');
    const clickButton = document.getElementById('clickButton');
    
    // Generate random message
    const messages = [
        "Hello! Thanks for clicking the button!",
        "You just triggered some JavaScript magic! 🎉",
        "Button clicked successfully! Great job!",
        "JavaScript is working perfectly! ✨",
        "Welcome to interactive web development!"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Show output with animation
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = `<strong>${randomMessage}</strong><br><small>Timestamp: ${new Date().toLocaleTimeString()}</small>`;
    
    // Add pulse effect to button
    clickButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        clickButton.style.transform = '';
    }, 150);
    
    // Add celebration animation
    celebrateClick();
}

// Handle navigation clicks
function handleNavClick(e) {
    e.preventDefault();
    
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        // Add highlight effect
        targetSection.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
        setTimeout(() => {
            targetSection.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        }, 2000);
    }
}

// Setup smooth navigation
function setupNavigation() {
    // Add current time to footer
    const footer = document.querySelector('footer p');
    if (footer) {
        const currentTime = new Date().toLocaleString();
        footer.innerHTML = footer.innerHTML.replace('All rights reserved', `All rights reserved | Last updated: ${currentTime}`);
    }
}

// Add scroll animations
function addScrollAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Celebration effect for button clicks
function celebrateClick() {
    // Create floating confetti effect
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingElement('🎉', 'celebration');
        }, i * 100);
    }
}

// Create floating animation elements
function createFloatingElement(symbol, className) {
    const element = document.createElement('div');
    element.textContent = symbol;
    element.className = className;
    element.style.cssText = `
        position: fixed;
        font-size: 2rem;
        pointer-events: none;
        z-index: 1000;
        left: ${Math.random() * window.innerWidth}px;
        top: ${window.innerHeight - 100}px;
        animation: floatUp 2s ease-out forwards;
    `;
    
    document.body.appendChild(element);
    
    setTimeout(() => {
        element.remove();
    }, 2000);
}

// Add CSS animation for floating elements
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(0.5);
        }
        50% {
            opacity: 0.8;
            transform: translateY(-100px) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-200px) scale(0.8);
        }
    }
    
    .celebration {
        animation: floatUp 2s ease-out forwards;
    }
`;
document.head.appendChild(style);

// Utility functions
function getCurrentSection() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;
    
    for (let section of sections) {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            return section.id;
        }
    }
    
    return null;
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Log successful script load
console.log('JavaScript file loaded successfully!');
