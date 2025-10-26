// Portfolio Website JavaScript - Enhanced Interactive Features

// Global variables
let currentFilter = 'all';
let lightboxOpen = false;

// Main initialization function
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

function initializePortfolio() {
    console.log('🚀 Portfolio website initialized with enhanced features!');
    
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    initializeContactForm();
    initializeSkillAnimations();
    initializeProjectInteractions();
    initializeLightbox();
    initializeFormValidation();
    initializeRealTimeFeedback();
    
    // Add loading animation completion
    document.body.classList.add('loaded');
}

// Enhanced Navigation functionality with hamburger menu
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle navigation menu visibility - Main hamburger function
    function toggleMenu() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        const newState = !isExpanded;
        
        // Update ARIA attributes for accessibility
        navToggle.setAttribute('aria-expanded', newState);
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when menu is open
        document.body.style.overflow = newState ? 'hidden' : '';
        
        console.log(`Navigation menu ${newState ? 'opened' : 'closed'}`);
    }

    // Event listener for hamburger menu
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMenu);
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                if (navMenu.classList.contains('active')) {
                    toggleMenu();
                }
            }
        });
    }

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Enhanced smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                smoothScrollToSection(targetSection);
            }
        });
    });

    // Smooth scrolling implementation with easing
    function smoothScrollToSection(targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight - 20;
        
        // Custom smooth scrolling with easing animation
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 1000; // 1 second
        let startTime = null;

        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }

        function animateScroll(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = ease(timeElapsed, startPosition, distance, duration);
            
            window.scrollTo(0, run);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animateScroll);
            }
        }

        requestAnimationFrame(animateScroll);
    }
}

// Enhanced scroll effects and header behavior
function initializeScrollEffects() {
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    let ticking = false;

    // Optimized scroll handler using requestAnimationFrame
    function updateOnScroll() {
        const scrollTop = window.pageYOffset;
        
        // Header scroll effect with smoother transitions
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update active navigation link
        updateActiveNavLink(sections, navLinks);
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick);

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger skill animations when skills section is visible
                if (entry.target.id === 'skills') {
                    animateSkillBars();
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink(sections, navLinks) {
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.removeAttribute('aria-current');
                link.classList.remove('active');
            });
            
            if (navLinks[index]) {
                navLinks[index].setAttribute('aria-current', 'page');
                navLinks[index].classList.add('active');
            }
        }
    });
}

// Enhanced project interactions with filtering
function initializeProjectInteractions() {
    createProjectFilters();
    addProjectHoverEffects();
    initializeProjectCards();
}

// Create filter buttons for projects section
function createProjectFilters() {
    const projectsSection = document.querySelector('#projects');
    if (!projectsSection) return;

    const filterContainer = document.createElement('div');
    filterContainer.className = 'project-filters';
    filterContainer.innerHTML = `
        <button class="filter-btn active" data-filter="all">All Projects</button>
        <button class="filter-btn" data-filter="web">Web Development</button>
        <button class="filter-btn" data-filter="mobile">Mobile Apps</button>
        <button class="filter-btn" data-filter="design">UI/UX Design</button>
    `;

    const projectsGrid = document.querySelector('.projects-grid');
    projectsSection.insertBefore(filterContainer, projectsGrid);

    // Add filter functionality
    const filterButtons = filterContainer.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            filterProjects(filter);
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add filter styles
    const filterStyles = `
        <style>
        .project-filters {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 3rem;
            flex-wrap: wrap;
        }
        .filter-btn {
            padding: 0.75rem 1.5rem;
            border: 2px solid #667eea;
            background: transparent;
            color: #667eea;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        .filter-btn:hover,
        .filter-btn.active {
            background: #667eea;
            color: white;
            transform: translateY(-2px);
        }
        .project-card.hidden {
            opacity: 0;
            transform: scale(0.8);
            pointer-events: none;
        }
        .project-card {
            transition: all 0.4s ease;
        }
        </style>
    `;
    document.head.insertAdjacentHTML('beforeend', filterStyles);
}

// Filter projects by category - Main filtering function
function filterProjects(category) {
    const projectCards = document.querySelectorAll('.project-card');
    currentFilter = category;
    
    projectCards.forEach((card, index) => {
        const cardCategory = card.getAttribute('data-category') || 'web';
        
        if (category === 'all' || cardCategory === category) {
            // Show card with staggered animation
            setTimeout(() => {
                card.classList.remove('hidden');
            }, index * 100);
        } else {
            // Hide card
            card.classList.add('hidden');
        }
    });
    
    console.log(`Filtered projects by category: ${category}`);
}

// Add project hover effects and interactions
function addProjectHoverEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        // Add data attributes for filtering (simulate different categories)
        const categories = ['web', 'mobile', 'design'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        card.setAttribute('data-category', randomCategory);
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Enhanced project card interactions
function initializeProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        // Keyboard navigation
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const image = this.querySelector('.project-image img');
                if (image) {
                    openLightbox(image.src, this.querySelector('.project-title').textContent);
                }
            }
        });

        // Click to open lightbox
        const projectImage = card.querySelector('.project-image');
        if (projectImage) {
            projectImage.addEventListener('click', function() {
                const img = this.querySelector('img');
                const title = card.querySelector('.project-title').textContent;
                openLightbox(img.src, title);
            });
        }
    });
}

// Lightbox functionality for project images
function initializeLightbox() {
    createLightboxHTML();
    addLightboxEventListeners();
}

function createLightboxHTML() {
    const lightboxHTML = `
        <div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-hidden="true">
            <div class="lightbox-overlay"></div>
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
                <img class="lightbox-image" src="" alt="">
                <div class="lightbox-caption"></div>
                <div class="lightbox-controls">
                    <button class="lightbox-prev" aria-label="Previous image">&#8249;</button>
                    <button class="lightbox-next" aria-label="Next image">&#8250;</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', lightboxHTML);
    
    // Add lightbox styles
    const lightboxStyles = `
        <style>
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        .lightbox.active {
            opacity: 1;
            visibility: visible;
        }
        .lightbox-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(5px);
        }
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            text-align: center;
        }
        .lightbox-image {
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 10px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 2rem;
            cursor: pointer;
            padding: 10px;
            border-radius: 50%;
            transition: background 0.3s ease;
        }
        .lightbox-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        .lightbox-caption {
            color: white;
            margin-top: 1rem;
            font-size: 1.1rem;
            font-weight: 600;
        }
        .lightbox-controls {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 100%;
            display: flex;
            justify-content: space-between;
            padding: 0 2rem;
            pointer-events: none;
        }
        .lightbox-prev, .lightbox-next {
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            font-size: 2rem;
            padding: 1rem;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s ease;
            pointer-events: auto;
        }
        .lightbox-prev:hover, .lightbox-next:hover {
            background: rgba(255, 255, 255, 0.4);
            transform: scale(1.1);
        }
        @media (max-width: 768px) {
            .lightbox-controls {
                padding: 0 1rem;
            }
            .lightbox-prev, .lightbox-next {
                font-size: 1.5rem;
                padding: 0.75rem;
            }
        }
        </style>
    `;
    document.head.insertAdjacentHTML('beforeend', lightboxStyles);
}

function addLightboxEventListeners() {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxOverlay = document.querySelector('.lightbox-overlay');
    
    // Close lightbox events
    [lightboxClose, lightboxOverlay].forEach(element => {
        element.addEventListener('click', closeLightbox);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightboxOpen) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    // Previous image functionality (can be enhanced)
                    break;
                case 'ArrowRight':
                    // Next image functionality (can be enhanced)
                    break;
            }
        }
    });
}

// Open lightbox with image - Main lightbox function
function openLightbox(imageSrc, caption = '') {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    
    lightboxImage.src = imageSrc;
    lightboxImage.alt = caption;
    lightboxCaption.textContent = caption;
    
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxOpen = true;
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
    
    // Focus management
    lightbox.focus();
    
    console.log(`Lightbox opened with image: ${caption}`);
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxOpen = false;
    
    // Restore body scrolling
    document.body.style.overflow = '';
    
    console.log('Lightbox closed');
}

// Enhanced contact form functionality with validation
function initializeContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) return;

    // Form submission with enhanced validation
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateCompleteForm(this)) {
            handleFormSubmission(this);
        } else {
            showFormStatus('Please correct the errors above before submitting.', 'error');
            // Focus on first error field
            const firstError = this.querySelector('.error');
            if (firstError) {
                firstError.focus();
            }
        }
    });
}

// Enhanced form validation
function initializeFormValidation() {
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    
    formInputs.forEach(input => {
        // Real-time validation on blur
        input.addEventListener('blur', function() {
            validateFieldRealTime(this);
        });
        
        // Clear errors on input
        input.addEventListener('input', function() {
            clearFieldError(this);
            // Provide immediate feedback on typing
            if (this.value.trim()) {
                validateFieldRealTime(this);
            }
        });
        
        // Enhanced keyboard support
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && this.type !== 'textarea') {
                e.preventDefault();
                const nextField = getNextFormField(this);
                if (nextField) {
                    nextField.focus();
                } else {
                    // Submit form if on last field
                    const submitButton = this.form.querySelector('[type="submit"]');
                    if (submitButton) {
                        submitButton.click();
                    }
                }
            }
        });
    });
}

// Real-time feedback implementation
function initializeRealTimeFeedback() {
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    
    formInputs.forEach(input => {
        // Add real-time character count for textarea
        if (input.tagName === 'TEXTAREA') {
            addCharacterCounter(input);
        }
        
        // Add email validation indicator
        if (input.type === 'email') {
            addEmailValidationIndicator(input);
        }
        
        // Add name validation indicator
        if (input.name === 'name') {
            addNameValidationIndicator(input);
        }
    });
}

// Add character counter for message field
function addCharacterCounter(textarea) {
    const counterHTML = `<div class="char-counter">
        <span class="char-count">0</span> / <span class="char-max">500</span> characters
        <div class="char-progress">
            <div class="char-progress-bar"></div>
        </div>
    </div>`;
    
    textarea.parentNode.insertAdjacentHTML('beforeend', counterHTML);
    
    const charCount = textarea.parentNode.querySelector('.char-count');
    const charProgressBar = textarea.parentNode.querySelector('.char-progress-bar');
    const maxChars = 500;
    
    textarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        const percentage = (currentLength / maxChars) * 100;
        
        charCount.textContent = currentLength;
        charProgressBar.style.width = `${Math.min(percentage, 100)}%`;
        
        // Color coding for visual feedback
        if (percentage > 90) {
            charProgressBar.style.background = '#e74c3c';
        } else if (percentage > 70) {
            charProgressBar.style.background = '#f39c12';
        } else {
            charProgressBar.style.background = '#27ae60';
        }
    });
    
    // Add counter styles
    const counterStyles = `
        <style>
        .char-counter {
            margin-top: 0.5rem;
            font-size: 0.85rem;
            color: #666;
        }
        .char-progress {
            width: 100%;
            height: 4px;
            background: #e0e0e0;
            border-radius: 2px;
            margin-top: 0.25rem;
            overflow: hidden;
        }
        .char-progress-bar {
            height: 100%;
            background: #27ae60;
            transition: all 0.3s ease;
            width: 0;
        }
        </style>
    `;
    document.head.insertAdjacentHTML('beforeend', counterStyles);
}

// Add email validation indicator with real-time feedback
function addEmailValidationIndicator(emailInput) {
    const indicatorHTML = '<div class="validation-indicator"></div>';
    emailInput.parentNode.insertAdjacentHTML('beforeend', indicatorHTML);
    
    const indicator = emailInput.parentNode.querySelector('.validation-indicator');
    
    emailInput.addEventListener('input', function() {
        const email = this.value.trim();
        
        if (email === '') {
            indicator.textContent = '';
            indicator.className = 'validation-indicator';
        } else if (isValidEmail(email)) {
            indicator.textContent = '✓ Valid email format';
            indicator.className = 'validation-indicator success';
        } else {
            indicator.textContent = '⚠ Invalid email format';
            indicator.className = 'validation-indicator error';
        }
    });
}

// Add name validation indicator with real-time feedback
function addNameValidationIndicator(nameInput) {
    const indicatorHTML = '<div class="validation-indicator"></div>';
    nameInput.parentNode.insertAdjacentHTML('beforeend', indicatorHTML);
    
    const indicator = nameInput.parentNode.querySelector('.validation-indicator');
    
    nameInput.addEventListener('input', function() {
        const name = this.value.trim();
        
        if (name === '') {
            indicator.textContent = '';
            indicator.className = 'validation-indicator';
        } else if (name.length < 2) {
            indicator.textContent = '⚠ Name too short';
            indicator.className = 'validation-indicator error';
        } else if (/\d/.test(name)) {
            indicator.textContent = '⚠ Name should not contain numbers';
            indicator.className = 'validation-indicator error';
        } else {
            indicator.textContent = '✓ Valid name';
            indicator.className = 'validation-indicator success';
        }
    });
}

// Enhanced field validation with comprehensive checks
function validateFieldRealTime(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Clear previous validation state
    clearFieldError(field);

    // Required field validation
    if (field.hasAttribute('required') && !value) {
        errorMessage = `${getFieldLabel(field)} is required.`;
        isValid = false;
    } else if (value) {
        // Specific validations based on field type
        switch(fieldType) {
            case 'email':
                if (!isValidEmail(value)) {
                    errorMessage = 'Please enter a valid email address.';
                    isValid = false;
                }
                break;
            case 'text':
                if (fieldName === 'name') {
                    if (value.length < 2) {
                        errorMessage = 'Name must be at least 2 characters long.';
                        isValid = false;
                    } else if (/\d/.test(value)) {
                        errorMessage = 'Name should not contain numbers.';
                        isValid = false;
                    } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
                        errorMessage = 'Name should only contain letters, spaces, hyphens, and apostrophes.';
                        isValid = false;
                    }
                }
                break;
        }
        
        // Textarea specific validation
        if (field.tagName === 'TEXTAREA' && fieldName === 'message') {
            if (value.length < 10) {
                errorMessage = 'Message should be at least 10 characters long.';
                isValid = false;
            } else if (value.length > 500) {
                errorMessage = 'Message should not exceed 500 characters.';
                isValid = false;
            }
        }
    }

    // Show/hide error with visual feedback
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
        field.classList.add('valid');
    }

    return isValid;
}

// Complete form validation before submission
function validateCompleteForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isFormValid = true;

    requiredFields.forEach(field => {
        if (!validateFieldRealTime(field)) {
            isFormValid = false;
        }
    });

    return isFormValid;
}

// Utility functions for form handling
function getNextFormField(currentField) {
    const formFields = Array.from(currentField.form.querySelectorAll('input, textarea, select'));
    const currentIndex = formFields.indexOf(currentField);
    return formFields[currentIndex + 1];
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function getFieldLabel(field) {
    const label = document.querySelector(`label[for="${field.id}"]`);
    return label ? label.textContent.replace('*', '').trim() : field.name;
}

function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    field.classList.add('error');
    field.classList.remove('valid');
    field.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
}

// Enhanced form submission with user feedback
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const statusElement = document.getElementById('form-status');
    
    // Show loading state with visual feedback
    const submitButton = form.querySelector('.form-submit');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending Message...';
    submitButton.disabled = true;
    
    // Add loading animation to button
    submitButton.style.background = 'linear-gradient(135deg, #95a5ea 0%, #8e7ba2 100%)';

    // Simulate form submission with realistic delay
    setTimeout(() => {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        submitButton.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        
        // Show success message with animation
        showFormStatus('🎉 Thank you! Your message has been sent successfully. I\'ll get back to you soon!', 'success');
        
        // Clear form with staggered animation
        const formInputs = form.querySelectorAll('input, textarea');
        formInputs.forEach((input, index) => {
            setTimeout(() => {
                input.value = '';
                input.classList.remove('valid');
                // Clear validation indicators
                const indicator = input.parentNode.querySelector('.validation-indicator');
                if (indicator) {
                    indicator.textContent = '';
                    indicator.className = 'validation-indicator';
                }
            }, index * 100);
        });
        
        // Analytics tracking
        trackFormSubmission(formData);
        
        // Focus back to first field for better UX
        setTimeout(() => {
            const firstField = form.querySelector('input, textarea');
            if (firstField) {
                firstField.focus();
            }
        }, 2000);
        
    }, 2000);
}

function showFormStatus(message, type) {
    const statusElement = document.getElementById('form-status');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `form-status ${type}`;
        statusElement.style.display = 'block';
        
        // Add entrance animation
        statusElement.style.opacity = '0';
        statusElement.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            statusElement.style.opacity = '1';
            statusElement.style.transform = 'translateY(0)';
        }, 100);
        
        // Auto-hide success messages
        if (type === 'success') {
            setTimeout(() => {
                statusElement.style.opacity = '0';
                setTimeout(() => {
                    statusElement.style.display = 'none';
                }, 300);
            }, 5000);
        }
    }
}

// Enhanced skill animations
function initializeSkillAnimations() {
    // This will be called when the skills section comes into view
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        }, index * 200);
    });
}

// Analytics and tracking
function trackFormSubmission(formData) {
    console.log('📊 Form submitted successfully:', {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        messageLength: formData.get('message').length,
        timestamp: new Date().toISOString()
    });
    
    // Example: Google Analytics event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
            event_category: 'Contact',
            event_label: 'Portfolio Contact Form',
            value: 1
        });
    }
}

// Error handling and debugging
window.addEventListener('error', function(e) {
    console.error('❌ JavaScript error:', e.error);
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('⚡ Page load performance:', {
                domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                totalTime: perfData.loadEventEnd - perfData.fetchStart
            });
        }, 0);
    });
}

// Add validation indicator styles
const validationStyles = `
    <style>
    .validation-indicator {
        font-size: 0.85rem;
        margin-top: 0.25rem;
        padding: 0.25rem 0;
        transition: all 0.3s ease;
    }
    .validation-indicator.success {
        color: #27ae60;
    }
    .validation-indicator.error {
        color: #e74c3c;
    }
    .form-input.valid,
    .form-textarea.valid {
        border-color: #27ae60;
        background: #f8fff8;
    }
    </style>
`;
document.head.insertAdjacentHTML('beforeend', validationStyles);

console.log('✅ Enhanced portfolio JavaScript loaded successfully!');

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Smooth scrolling for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll effects and header behavior
function initializeScrollEffects() {
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        
        // Add/remove header shadow based on scroll
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update active navigation link
        updateActiveNavLink(sections, navLinks);
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections for animations
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink(sections, navLinks) {
    const scrollPosition = window.pageYOffset + 150;

    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.removeAttribute('aria-current');
                link.classList.remove('active');
            });
            
            if (navLinks[index]) {
                navLinks[index].setAttribute('aria-current', 'page');
                navLinks[index].classList.add('active');
            }
        }
    });
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission(this);
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
}

// Handle form submission
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const statusElement = document.getElementById('form-status');
    
    // Validate all fields
    const isValid = validateForm(form);
    
    if (!isValid) {
        showFormStatus('Please correct the errors above.', 'error');
        return;
    }

    // Show loading state
    const submitButton = form.querySelector('.form-submit');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showFormStatus('Thank you! Your message has been sent successfully.', 'success');
        form.reset();
        
        // Analytics tracking (if needed)
        trackFormSubmission(formData);
    }, 2000);
}

// Form validation functions
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        errorMessage = `${getFieldLabel(field)} is required.`;
        isValid = false;
    } else if (value) {
        // Validate email format
        if (fieldType === 'email' && !isValidEmail(value)) {
            errorMessage = 'Please enter a valid email address.';
            isValid = false;
        }
        
        // Validate name (no numbers)
        if (fieldName === 'name' && /\d/.test(value)) {
            errorMessage = 'Name should not contain numbers.';
            isValid = false;
        }
        
        // Validate message length
        if (fieldName === 'message' && value.length < 10) {
            errorMessage = 'Message should be at least 10 characters long.';
            isValid = false;
        }
    }

    // Show/hide error
    if (isValid) {
        clearError(field);
    } else {
        showError(field, errorMessage);
    }

    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function getFieldLabel(field) {
    const label = document.querySelector(`label[for="${field.id}"]`);
    return label ? label.textContent.replace('*', '').trim() : field.name;
}

function showError(field, message) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
}

function showFormStatus(message, type) {
    const statusElement = document.getElementById('form-status');
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.className = `form-status ${type}`;
        statusElement.style.display = 'block';
        
        // Auto-hide success messages
        if (type === 'success') {
            setTimeout(() => {
                statusElement.style.display = 'none';
            }, 5000);
        }
    }
}

// Skill bar animations
function initializeSkillAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkills = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                
                // Reset and animate
                progressBar.style.width = '0';
                setTimeout(() => {
                    progressBar.style.width = width;
                }, 100);
                
                observer.unobserve(progressBar);
            }
        });
    };

    const skillObserver = new IntersectionObserver(animateSkills, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Project card interactions
function initializeProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        // Keyboard navigation
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('.project-link');
                if (link) {
                    link.click();
                }
            }
        });

        // Mouse enter/leave effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Typing effect for hero section
function initializeTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const text = heroTitle.textContent;
    const highlight = heroTitle.querySelector('.highlight');
    
    if (highlight) {
        const highlightText = highlight.textContent;
        const beforeHighlight = text.substring(0, text.indexOf(highlightText));
        const afterHighlight = text.substring(text.indexOf(highlightText) + highlightText.length);
        
        // Create typing effect (optional enhancement)
        typeText(heroTitle, beforeHighlight, highlightText, afterHighlight);
    }
}

function typeText(element, before, highlight, after) {
    // This is a placeholder for a more complex typing animation
    // You could implement character-by-character typing here
    element.innerHTML = `${before}<span class="highlight">${highlight}</span>${after}`;
}

// Analytics and tracking
function trackFormSubmission(formData) {
    // Placeholder for analytics tracking
    console.log('Form submitted:', Object.fromEntries(formData));
    
    // Example: Google Analytics event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
            event_category: 'Contact',
            event_label: 'Portfolio Contact Form'
        });
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance optimization
const optimizedScrollHandler = throttle(function() {
    // Handle scroll events efficiently
    updateScrollProgress();
}, 16); // ~60fps

function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Update scroll progress indicator if it exists
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        progressBar.style.width = `${scrollPercent}%`;
    }
}

window.addEventListener('scroll', optimizedScrollHandler);

// Accessibility enhancements
document.addEventListener('keydown', function(e) {
    // Handle escape key for mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.focus();
        }
    }
});

// Dark mode toggle (bonus feature)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update button text/icon
    const toggleButton = document.querySelector('.dark-mode-toggle');
    if (toggleButton) {
        toggleButton.textContent = isDarkMode ? '☀️' : '🌙';
        toggleButton.setAttribute('aria-label', 
            isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
        );
    }
}

// Initialize dark mode from localStorage
function initializeDarkMode() {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You could send this to an error reporting service
});

// Progressive Web App features (if needed)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Initialize dark mode on page load
initializeDarkMode();