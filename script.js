// Mobile Navigation Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        menuToggle.style.transform = 'rotate(180deg)';
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        menuToggle.style.transform = 'rotate(0deg)';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        menuToggle.style.transform = 'rotate(0deg)';
    });
});

// Enhanced smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.offsetTop;
            const offsetPosition = elementPosition - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission with enhanced feedback
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show success message with animation
        showNotification(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`, 'success');
        
        // Add animation to reset
        const btn = this.querySelector('.btn');
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        btn.style.background = 'linear-gradient(135deg, #06d6a0, #118ab2)';
        
        setTimeout(() => {
            contactForm.reset();
            btn.innerHTML = 'Send Message';
            btn.style.background = '';
        }, 2000);
    });
}

// Enhanced active navigation link tracking
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= (sectionTop - 150)) {
            current = sectionId;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
            
            // Add animation to active link
            link.style.animation = 'none';
            link.offsetHeight; // Trigger reflow
            link.style.animation = 'activeLinkPulse 2s ease-in-out';
        }
    });
});

// Add CSS for active link animation
const style = document.createElement('style');
style.textContent = `
    @keyframes activeLinkPulse {
        0%, 100% {
            background-color: rgba(67, 97, 238, 0.1);
            box-shadow: 0 0 0 rgba(67, 97, 238, 0);
        }
        50% {
            background-color: rgba(67, 97, 238, 0.2);
            box-shadow: 0 0 20px rgba(67, 97, 238, 0.3);
        }
    }
`;
document.head.appendChild(style);

// Notification function with enhanced animations
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => existingNotification.remove(), 300);
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        </div>
        <div class="notification-content">
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        display: flex;
        align-items: center;
        padding: 1.2rem 1.5rem;
        background: ${type === 'success' ? 
            'linear-gradient(135deg, rgba(6, 214, 160, 0.9), rgba(17, 138, 178, 0.9))' : 
            'linear-gradient(135deg, rgba(255, 107, 53, 0.9), rgba(247, 37, 133, 0.9))'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 15px 35px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 400px;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
    `;
    
    // Add CSS for notification animations
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .notification-icon {
            margin-right: 15px;
            font-size: 1.5rem;
            animation: iconPop 0.3s ease-out;
        }
        
        @keyframes iconPop {
            0% {
                transform: scale(0);
            }
            70% {
                transform: scale(1.2);
            }
            100% {
                transform: scale(1);
            }
        }
        
        .notification-content {
            flex: 1;
            font-size: 0.95rem;
            line-height: 1.4;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 0.5rem;
            margin-left: 15px;
            border-radius: 6px;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: rotate(90deg);
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        notificationStyle.id = 'notification-styles';
        document.head.appendChild(notificationStyle);
    }
    
    document.body.appendChild(notification);
    
    // Add close button event
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Intersection Observer for animated elements
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add visible class for animations
            entry.target.classList.add('visible');
            
            // Special handling for project cards
            if (entry.target.classList.contains('project-card')) {
                entry.target.style.animationDelay = entry.target.dataset.delay || '0s';
            }
            
            // Stop observing after animation starts
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.value-item, .project-card, .contact-item, .form-group').forEach(el => {
    observer.observe(el);
});

// Add data-delay to project cards for staggered animation
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.dataset.delay = `${index * 0.2}s`;
});

// Add parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.home-content, .section-title');
    
    parallaxElements.forEach(el => {
        const speed = el.dataset.speed || 0.5;
        el.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
    });
});

// Initialize with parallax data-speed
document.querySelector('.home-content').dataset.speed = '0.5';
document.querySelectorAll('.section-title').forEach(title => {
    title.dataset.speed = '0.3';
});

// Logo hover effect
const logo = document.querySelector('.logo');
if (logo) {
    logo.addEventListener('mouseenter', () => {
        logo.style.animation = 'logoFloat 3s ease-in-out infinite';
    });
    
    logo.addEventListener('mouseleave', () => {
        logo.style.animation = 'logoFloat 6s ease-in-out infinite';
    });
}

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple element
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});