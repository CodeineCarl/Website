// Casino Cards Portfolio - Interactive JavaScript

// ==== SMOOTH SCROLL TO SECTION ====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ==== PARALLAX EFFECT FOR DECORATIVE CHIPS ====
window.addEventListener('scroll', () => {
    const parallaxItems = document.querySelectorAll('.parallax-item');
    const scrolled = window.pageYOffset;

    parallaxItems.forEach(item => {
        const speed = item.dataset.speed || 1;
        const yPos = -(scrolled * speed / 10);
        item.style.transform = `translateY(${yPos}px)`;
    });
});

// ==== FORM VALIDATION ====
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const messageError = document.getElementById('messageError');
const successMessage = document.getElementById('successMessage');

// Validation functions
function validateName() {
    const nameValue = nameInput.value.trim();

    if (nameValue === '') {
        showError(nameInput, nameError, 'Name is required');
        return false;
    }

    if (nameValue.length < 2) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        return false;
    }

    if (!/^[a-zA-Z\s'-]+$/.test(nameValue)) {
        showError(nameInput, nameError, 'Name can only contain letters');
        return false;
    }

    clearError(nameInput, nameError);
    return true;
}

function validateEmail() {
    const emailValue = emailInput.value.trim();

    if (emailValue === '') {
        showError(emailInput, emailError, 'Email is required');
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
        showError(emailInput, emailError, 'Please enter a valid email');
        return false;
    }

    clearError(emailInput, emailError);
    return true;
}

function validatePhone() {
    const phoneValue = phoneInput.value.trim();

    if (phoneValue === '') {
        clearError(phoneInput, phoneError);
        return true;
    }

    const cleanPhone = phoneValue.replace(/[\s\-\(\)\.]/g, '');

    if (!/^\+?\d{10,15}$/.test(cleanPhone)) {
        showError(phoneInput, phoneError, 'Please enter a valid phone number');
        return false;
    }

    clearError(phoneInput, phoneError);
    return true;
}

function validateMessage() {
    const messageValue = messageInput.value.trim();

    if (messageValue === '') {
        showError(messageInput, messageError, 'Message is required');
        return false;
    }

    if (messageValue.length < 10) {
        showError(messageInput, messageError, 'Message must be at least 10 characters');
        return false;
    }

    if (messageValue.length > 1000) {
        showError(messageInput, messageError, 'Message must not exceed 1000 characters');
        return false;
    }

    clearError(messageInput, messageError);
    return true;
}

function showError(input, errorElement, message) {
    input.parentElement.style.borderColor = 'var(--red-chip)';
    errorElement.textContent = message;
}

function clearError(input, errorElement) {
    input.parentElement.style.borderColor = '';
    errorElement.textContent = '';
}

// Real-time validation
nameInput.addEventListener('blur', validateName);
nameInput.addEventListener('input', () => {
    if (nameError.textContent) validateName();
});

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', () => {
    if (emailError.textContent) validateEmail();
});

phoneInput.addEventListener('blur', validatePhone);
phoneInput.addEventListener('input', () => {
    if (phoneError.textContent) validatePhone();
});

messageInput.addEventListener('blur', validateMessage);
messageInput.addEventListener('input', () => {
    if (messageError.textContent) validateMessage();
});

// Form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Hide previous success message
    successMessage.classList.remove('show');

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isMessageValid = validateMessage();

    // If all validations pass
    if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
        // Show success message
        successMessage.classList.add('show');

        // Reset form
        contactForm.reset();

        // Clear all error states
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(phoneInput, phoneError);
        clearError(messageInput, messageError);

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);

        console.log('Form submitted successfully!');
    } else {
        // Find first error and scroll to it
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.parentElement.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
});

// ==== CHIP BUTTON RIPPLE EFFECT ====
document.querySelectorAll('.chip-button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Ripple is handled by CSS ::before pseudo-element
        // Add rotation animation
        this.style.transform = 'rotate(5deg) scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// ==== SKILL CHIP INTERACTIONS ====
document.querySelectorAll('.skill-chip').forEach(chip => {
    chip.addEventListener('click', function() {
        const skill = this.dataset.skill;
        console.log(`Skill selected: ${skill}`);

        // Add a pulse effect
        this.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});

// Pulse animation for skill chips
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1) translateY(0); }
        50% { transform: scale(1.1) translateY(-12px); }
    }
`;
document.head.appendChild(style);

// ==== CARD TILT ON MOUSE MOVE (3D effect) ====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        const cardInner = this.querySelector('.card-inner');
        if (!cardInner.style.transform.includes('rotateY(180deg)')) {
            this.style.transform = `
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.05)
            `;
        }
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ==== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ====
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for fade-in animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.project-card, .skill-chip, .dealer-card');

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// ==== FEATURED CARD CAROUSEL (Optional Enhancement) ====
const featuredCard = document.getElementById('featuredCard');
let isCardFlipped = false;

if (featuredCard) {
    featuredCard.addEventListener('click', () => {
        isCardFlipped = !isCardFlipped;
        if (isCardFlipped) {
            featuredCard.querySelector('.card-inner').style.transform = 'rotateY(180deg)';
        } else {
            featuredCard.querySelector('.card-inner').style.transform = 'rotateY(0deg)';
        }
    });
}

// ==== KEYBOARD SHORTCUTS ====
document.addEventListener('keydown', (e) => {
    // Press 'H' to go to hero/home
    if (e.key === 'h' || e.key === 'H') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Press 'P' to go to projects
    if (e.key === 'p' || e.key === 'P') {
        scrollToSection('projects');
    }

    // Press 'C' to go to contact
    if (e.key === 'c' || e.key === 'C') {
        scrollToSection('contact');
    }
});

// ==== MUSIC PLAYER ENHANCEMENTS ====
document.addEventListener('DOMContentLoaded', () => {
    const musicPlayers = document.querySelectorAll('.music-player-item');

    musicPlayers.forEach((player, index) => {
        // Add entrance animation with stagger
        player.style.opacity = '0';
        player.style.transform = 'translateY(20px)';

        setTimeout(() => {
            player.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            player.style.opacity = '1';
            player.style.transform = 'translateY(0)';
        }, index * 100);

        // Add click highlight effect
        player.addEventListener('click', function() {
            this.style.borderColor = 'var(--gold)';
            setTimeout(() => {
                this.style.borderColor = '';
            }, 1000);
        });
    });
});

// ==== CONSOLE WELCOME MESSAGE ====
console.log('%c🎰 Welcome to the Casino Cards Portfolio! 🎰',
    'font-size: 20px; font-weight: bold; color: #D4AF37; text-shadow: 2px 2px 4px #000;');
console.log('%cKeyboard Shortcuts:',
    'font-size: 14px; color: #1E6B3C; font-weight: bold;');
console.log('%c  H - Home', 'color: #666;');
console.log('%c  P - Projects', 'color: #666;');
console.log('%c  C - Contact', 'color: #666;');
console.log('%c\n🎵 Enjoy the music playlist! 🎵', 'color: #D4AF37; font-weight: bold;');
