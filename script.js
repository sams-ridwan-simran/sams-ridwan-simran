// script.js - Interactive functionality for Sams Ridwan Simran Portfolio

// ============================================================
// 1. AOS (Animate On Scroll) Initialization
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-in-out'
    });
});

// ============================================================
// 2. Typed.js - Dynamic Text Animation
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement) {
        var typed = new Typed('#typed-text', {
            strings: [
                'UI/UX Designer',
                'Product Designer',
                'Mobile App Designer',
                'Web Interface Designer',
                'Creative Thinker',
                'User Experience Enthusiast'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            loop: true,
            backDelay: 2000,
            startDelay: 500
        });
    }
});

// ============================================================
// 3. Dark/Light Theme Toggle
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check local storage or system preference
    if (localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }

    // Toggle theme on button click
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            htmlElement.classList.toggle('dark');
            
            if (htmlElement.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }
});

// ============================================================
// 4. Sticky Navbar with Shadow Effect on Scroll
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 20) {
                navbar.classList.add('shadow-md');
                navbar.classList.add('bg-opacity-90');
            } else {
                navbar.classList.remove('shadow-md');
                navbar.classList.remove('bg-opacity-90');
            }
        });
    }
});

// ============================================================
// 5. Mobile Menu Toggle (Hamburger Menu)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.md\\:flex.space-x-6');
    
    if (mobileMenuBtn && navLinks) {
        // Create mobile menu container if it doesn't exist
        let mobileMenu = document.getElementById('mobile-menu');
        
        if (!mobileMenu) {
            mobileMenu = document.createElement('div');
            mobileMenu.id = 'mobile-menu';
            mobileMenu.className = 'hidden md:hidden glass mt-2 p-4 rounded-2xl shadow-xl';
            mobileMenu.style.position = 'absolute';
            mobileMenu.style.top = '100%';
            mobileMenu.style.left = '0';
            mobileMenu.style.right = '0';
            mobileMenu.style.zIndex = '100';
            
            // Clone nav links for mobile
            const navClone = navLinks.cloneNode(true);
            navClone.className = 'flex flex-col space-y-3 text-center text-sm font-medium';
            // Remove hover classes and style for mobile
            navClone.querySelectorAll('a').forEach(link => {
                link.className = 'block py-2 hover:text-brand-500 transition';
            });
            
            mobileMenu.appendChild(navClone);
            navbar.parentNode.appendChild(mobileMenu);
        }
        
        // Toggle mobile menu
        mobileMenuBtn.addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            if (menu) {
                menu.classList.toggle('hidden');
            }
        });
        
        // Close menu when clicking a link
        document.addEventListener('click', function(e) {
            const menu = document.getElementById('mobile-menu');
            if (menu && !menu.classList.contains('hidden')) {
                const isClickInsideMenu = menu.contains(e.target);
                const isClickOnBtn = mobileMenuBtn.contains(e.target);
                
                if (!isClickInsideMenu && !isClickOnBtn) {
                    menu.classList.add('hidden');
                }
            }
        });
    }
});

// ============================================================
// 6. Smooth Scroll for Anchor Links (Fallback)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#" or empty
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
                
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ============================================================
// 7. Progress Bar Animation on Scroll (Intersection Observer)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const progressBars = document.querySelectorAll('.progress-bar-fill');
    
    if (progressBars.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // The width is already set inline, but we can re-trigger animation
                    const bar = entry.target;
                    const currentWidth = bar.style.width;
                    
                    // Reset width to 0 then back to animate
                    bar.style.transition = 'none';
                    bar.style.width = '0%';
                    
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-in-out';
                        bar.style.width = currentWidth;
                    }, 50);
                    
                    observer.unobserve(bar); // Only animate once
                }
            });
        }, { threshold: 0.3 });
        
        progressBars.forEach(bar => observer.observe(bar));
    }
});

// ============================================================
// 8. Contact Form Handler (with validation)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#contact form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('border-red-500', 'dark:border-red-500');
                    input.classList.remove('border-gray-300', 'dark:border-gray-600');
                } else {
                    input.classList.remove('border-red-500', 'dark:border-red-500');
                    input.classList.add('border-gray-300', 'dark:border-gray-600');
                }
            });
            
            if (isValid) {
                // Show success message
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
                submitBtn.disabled = true;
                
                // Simulate sending (in real scenario, you'd use fetch/axios)
                setTimeout(() => {
                    alert('✅ Message sent successfully! I\'ll get back to you soon.');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    this.reset();
                    
                    // Reset any error states
                    inputs.forEach(input => {
                        input.classList.remove('border-red-500', 'dark:border-red-500');
                        input.classList.add('border-gray-300', 'dark:border-gray-600');
                    });
                }, 1500);
            } else {
                alert('⚠️ Please fill in all required fields.');
            }
        });
        
        // Remove error styling on input
        contactForm.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.classList.remove('border-red-500', 'dark:border-red-500');
                    this.classList.add('border-gray-300', 'dark:border-gray-600');
                }
            });
        });
    }
});

// ============================================================
// 9. Resume Download Tracking (optional analytics)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const downloadBtns = document.querySelectorAll('a[download]');
    
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('📄 Resume download initiated: ' + this.getAttribute('href'));
            // You can add analytics tracking here if needed
        });
    });
});

// ============================================================
// 10. Lazy Load Images (performance enhancement)
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// ============================================================
// 11. Keyboard Accessibility - Close mobile menu with ESC
// ============================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
});

// ============================================================
// 12. Console Branding (just for fun)
// ============================================================
console.log('%c SAMS RIDWAN SIMRAN %c UI/UX Designer Portfolio ',
    'background: #6366f1; color: white; font-size: 16px; font-weight: bold; padding: 6px 12px; border-radius: 4px 0 0 4px;',
    'background: #1e293b; color: #f3f4f6; font-size: 16px; padding: 6px 12px; border-radius: 0 4px 4px 0;'
);
console.log('🚀 Designed & Built with ❤️ by Sams Ridwan Simran');