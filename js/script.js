// ===== Global Variables =====
let isLoading = true;
let currentTheme = localStorage.getItem('theme') || 'light';
let typingTexts = [
    'مطور تطبيقات Flutter',
    'مطور Android محترف', 
    'مطور iOS متخصص',
    'مصمم UI/UX إبداعي',
    'مطور Full Stack',
    'خبير Firebase'
];
let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let progressInterval;

// ===== DOM Content Loaded =====
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// ===== Initialize Website =====
function initializeWebsite() {
    // Set initial theme
    setTheme(currentTheme);
    
    // Initialize loading screen (تم دمجها في دالة واحدة)
    initializeLoadingScreen();
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize typing animation
    initializeTypingAnimation();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize counters
    initializeCounters();
    
    // Initialize skill bars
    initializeSkillBars();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize contact form
    initializeContactForm();
    
    // Initialize back to top button
    initializeBackToTop();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize theme toggle
    initializeThemeToggle();
    
    // Initialize code icons effects
    initializeCodeIcons();
    
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }
    
    console.log('🚀 موقع المهندس رشاد الناموس تم تحميله بنجاح!');
}

// ===== Loading Screen - دالة واحدة محسنة =====
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressFill = document.querySelector('.progress-fill');
    const progressPercentage = document.querySelector('.progress-percentage');
    const loadingStatus = document.querySelector('.loading-status');
    
    if (!loadingScreen) return;
    
    let progress = 0;
    const totalSteps = 100;
    const stepDuration = 30; // مللي ثانية - أسرع قليلاً
    
    function updateLoadingStatus(progress) {
        let status = '';
        
        if (progress < 20) {
            status = 'جاري تهيئة البيانات...';
        } else if (progress < 40) {
            status = 'تحميل الأصول...';
        } else if (progress < 60) {
            status = 'معالجة الصور...';
        } else if (progress < 80) {
            status = 'تهيئة الواجهة...';
        } else {
            status = 'جاري الإكمال...';
        }
        
        if (loadingStatus) {
            loadingStatus.textContent = status;
        }
    }
    
    function simulateLoading() {
        progressInterval = setInterval(() => {
            progress += 1;
            
            // تحديث شريط التقدم
            if (progressFill) {
                progressFill.style.width = progress + '%';
            }
            if (progressPercentage) {
                progressPercentage.textContent = progress + '%';
            }
            
            // تحديث حالة التحميل
            updateLoadingStatus(progress);
            
            if (progress >= totalSteps) {
                clearInterval(progressInterval);
                finishLoading();
            }
        }, stepDuration);
    }
    
    function finishLoading() {
        // تأخير بسيط قبل الإخفاء
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            isLoading = false;
            
            // إزالة شاشة التحميل من DOM بعد الانتهاء
            setTimeout(() => {
                if (loadingScreen.parentElement) {
                    loadingScreen.remove();
                }
            }, 1000);
        }, 500);
    }
    
    // بدء محاكاة التحميل بعد تأخير بسيط
    setTimeout(simulateLoading, 500);
    
    // إخفاء شاشة التحميل إذا استغرقت وقتاً طويلاً (فقط للسلامة)
    setTimeout(() => {
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            clearInterval(progressInterval);
            finishLoading();
        }
    }, 6000); // أقصى وقت للتحميل 6 ثواني
}

// ===== Navigation =====
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar) return;
    
    // Navbar scroll effect
    function handleScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.contains('active');
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = isActive ? 'auto' : 'hidden';
        });
    }
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle && navMenu) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Active link highlighting
    function updateActiveLink() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
}

// ===== Mobile Menu Enhancement =====
function initializeMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (!navToggle || !navMenu) return;
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    function closeMobileMenu() {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ===== Typing Animation =====
function initializeTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;
    
    let typingTimeout;
    
    function typeText() {
        const currentText = typingTexts[currentTextIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && currentCharIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
            typeSpeed = 500; // Pause before next text
        }
        
        typingTimeout = setTimeout(typeText, typeSpeed);
    }
    
    // Start typing animation after loading
    setTimeout(typeText, 1000);
    
    // Cleanup function
    return () => {
        if (typingTimeout) {
            clearTimeout(typingTimeout);
        }
    };
}

// ===== Scroll Animations =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Trigger specific animations
                if (entry.target.classList.contains('stat-item')) {
                    animateCounter(entry.target);
                }
                
                if (entry.target.classList.contains('skill-progress')) {
                    animateSkillBar(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll('.stat-item, .skill-progress, .service-card');
    animatedElements.forEach(el => observer.observe(el));
}

// ===== Counter Animation =====
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        animateCounterElement(counter);
    });
}

function animateCounterElement(counterElement) {
    const target = parseInt(counterElement.getAttribute('data-count'));
    let current = 0;
    const increment = target / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        counterElement.textContent = Math.floor(current);
    }, 20);
}

function animateCounter(element) {
    const counter = element.querySelector('[data-count]');
    if (!counter) return;
    
    animateCounterElement(counter);
}

// ===== Skill Bars Animation =====
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBar(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

function animateSkillBar(skillBar) {
    const width = skillBar.getAttribute('data-width');
    if (width) {
        setTimeout(() => {
            skillBar.style.width = width;
        }, 200);
    }
}

// ===== Contact Form =====
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    const messageTextarea = document.getElementById('message');
    const charCounter = document.getElementById('char-counter');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
    }
    
    if (messageTextarea && charCounter) {
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            charCounter.textContent = length;
            
            if (length > 500) {
                charCounter.style.color = '#ef4444';
            } else {
                charCounter.style.color = 'var(--text-light)';
            }
        });
    }
    
    // Initialize form validation
    initializeFormValidation();
}

function initializeFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(field.id + '-error');
    
    if (!errorElement) return true;
    
    // Clear previous error
    clearError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showError(field, 'هذا الحقل مطلوب');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(field, 'البريد الإلكتروني غير صحيح');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[967]{3}?[0-9]{9}$/;
        if (!phoneRegex.test(value.replace(/[- ]/g, ''))) {
            showError(field, 'رقم الهاتف غير صحيح');
            return false;
        }
    }
    
    // Message length validation
    if (field.id === 'message' && value.length < 10) {
        showError(field, 'الرسالة يجب أن تكون على الأقل 10 أحرف');
        return false;
    }
    
    return true;
}

function showError(field, message) {
    const errorElement = document.getElementById(field.id + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        field.style.borderColor = '#ef4444';
    }
}

function clearError(field) {
    const errorElement = document.getElementById(field.id + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        field.style.borderColor = 'var(--gray-200)';
    }
}

async function handleFormSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('.submit-btn');
    const formData = new FormData(form);
    
    // Validate all fields
    let isValid = true;
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('يرجى تصحيح الأخطاء في النموذج', 'error');
        return;
    }
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Get form data
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            budget: formData.get('budget'),
            timeline: formData.get('timeline'),
            message: formData.get('message'),
            newsletter: formData.get('newsletter')
        };
        
        // Create WhatsApp message
        const whatsappMessage = createWhatsAppMessage(data);
        
        // Open WhatsApp
        window.open(`https://wa.me/967771154277?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
        
        // Show success message
        showNotification('تم إرسال رسالتك بنجاح! سيتم توجيهك إلى واتساب للمتابعة.', 'success');
        
        // Reset form
        form.reset();
        const charCounter = document.getElementById('char-counter');
        if (charCounter) {
            charCounter.textContent = '0';
        }
        
    } catch (error) {
        console.error('Error submitting form:', error);
        showNotification('حدث خطأ في إرسال الرسالة. يرجى المحاولة مرة أخرى أو التواصل مباشرة عبر واتساب.', 'error');
    } finally {
        // Hide loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

function createWhatsAppMessage(data) {
    let message = `🚀 *طلب خدمة جديد من موقع المهندس رشاد الناموس*\n\n`;
    message += `👤 *الاسم:* ${data.name}\n`;
    message += `📧 *البريد الإلكتروني:* ${data.email}\n`;
    
    if (data.phone) {
        message += `📱 *رقم الهاتف:* ${data.phone}\n`;
    }
    
    if (data.service) {
        const serviceNames = {
            'flutter': 'تطوير تطبيق Flutter',
            'android': 'تطوير تطبيق Android', 
            'ios': 'تطوير تطبيق iOS',
            'web': 'تطوير موقع ويب',
            'ui-ux': 'تصميم UI/UX',
            'consultation': 'استشارة تقنية',
            'other': 'أخرى'
        };
        message += `🛠️ *نوع الخدمة:* ${serviceNames[data.service] || data.service}\n`;
    }
    
    if (data.budget) {
        message += `💰 *الميزانية:* ${data.budget}\n`;
    }
    
    if (data.timeline) {
        message += `⏰ *الجدول الزمني:* ${data.timeline}\n`;
    }
    
    message += `\n📝 *تفاصيل المشروع:*\n${data.message}\n\n`;
    message += `✨ *تم الإرسال من موقع المهندس رشاد الناموس*`;
    
    return message;
}

// ===== Services Scroll Function =====
function scrollToContact(serviceType) {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        // Set the service type in the dropdown
        const serviceSelect = document.getElementById('service');
        if (serviceSelect) {
            serviceSelect.value = serviceType;
        }
        
        // Scroll to contact section
        contactSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ===== Back to Top Button =====
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        function toggleBackToTop() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        window.addEventListener('scroll', toggleBackToTop);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Initialize on load
        toggleBackToTop();
    }
}

// ===== Smooth Scrolling =====
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

function closeMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (navToggle) {
            navToggle.classList.remove('active');
        }
        document.body.style.overflow = 'auto';
    }
}

// ===== Theme Toggle =====
function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        updateThemeIcon();
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

function updateThemeIcon() {
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle?.querySelector('i');
    
    if (icon) {
        icon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ===== Code Icons Effects =====
function initializeCodeIcons() {
    const codeIcons = document.querySelectorAll('.code-icon');
    
    // تأثير عشوائي للأيقونات
    codeIcons.forEach(icon => {
        // سرعة عشوائية للحركة
        const randomSpeed = 6 + Math.random() * 4;
        icon.style.animationDuration = `${randomSpeed}s`;
        
        // حجم عشوائي طفيف
        const randomScale = 0.8 + Math.random() * 0.4;
        icon.style.transform = `scale(${randomScale})`;
        
        // تأثير عند المرور بالفأرة
        icon.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.zIndex = '10';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.zIndex = '1';
        });
    });
}

// ===== Notifications =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const iconClass = type === 'success' ? 'fa-check-circle' : 
                     type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${iconClass}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '0.75rem',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        zIndex: '10000',
        maxWidth: '400px',
        animation: 'slideInRight 0.3s ease-out'
    });
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ===== Add Notification Styles =====
function addNotificationStyles() {
    if (document.getElementById('notification-styles')) return;
    
    const notificationStyles = document.createElement('style');
    notificationStyles.id = 'notification-styles';
    notificationStyles.textContent = `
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
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            cursor: pointer;
            padding: 0.25rem;
            border-radius: 0.25rem;
            transition: background-color 0.2s;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    `;
    
    document.head.appendChild(notificationStyles);
}

// ===== Initialize Notification Styles =====
addNotificationStyles();

// ===== Console Welcome Message =====
console.log(`
🚀 مرحباً بك في موقع المهندس رشاد الناموس!

👨‍💻 المطور: المهندس رشاد الناموس
📧 البريد الإلكتروني: rashadalnamos@gmail.com
📱 واتساب: +967-771154277

💼 التخصص: تطوير تطبيقات الموبايل
🛠️ التقنيات: Flutter, Android, iOS, Firebase

✨ هذا الموقع تم تطويره بأحدث التقنيات والمعايير
🎨 تصميم متجاوب وحديث
⚡ أداء محسن وسرعة عالية
🔒 آمن ومحمي

📞 للتواصل والاستفسارات:
https://wa.me/967771154277
`);

// ===== Export functions for global access =====
window.scrollToContact = scrollToContact;
window.showNotification = showNotification;