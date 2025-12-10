// ============================
// MAIN.JS - Cars House Website
// ============================

// DOM Elements
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const carsContainer = document.getElementById('carsContainer');
const carsCount = document.getElementById('carsCount');
const filterButtons = document.querySelectorAll('.filter-btn');

// ============================
// ENHANCED MOBILE NAVIGATION
// ============================
function initMobileNavigation() {
    if (!mobileToggle || !navLinks) return;
    
    const menuIcon = mobileToggle.querySelector('i');
    
    // Toggle mobile menu
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        
        if (menuIcon) {
            menuIcon.classList.toggle('fa-bars');
            menuIcon.classList.toggle('fa-times');
        }
    });
    
    // Close menu when clicking links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            if (menuIcon) {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('active') && 
            !navLinks.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            if (menuIcon) {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
        }
    });
    
    // Close menu on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            if (menuIcon) {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
        }
    });
}

// ============================
// SMOOTH SCROLLING
// ============================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (navLinks?.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    mobileToggle?.classList.remove('active');
                    const menuIcon = mobileToggle?.querySelector('i');
                    if (menuIcon) {
                        menuIcon.classList.remove('fa-times');
                        menuIcon.classList.add('fa-bars');
                    }
                }
                
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================
// CAR MANAGEMENT
// ============================
function renderCars(carArray) {
    if (!carsContainer) return;
    
    carsContainer.innerHTML = '';
    if (carsCount) carsCount.textContent = carArray.length;
    
    if (carArray.length === 0) {
        carsContainer.innerHTML = `
            <div class="no-cars" style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--gray);">
                <i class="fas fa-car" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i>
                <h3>No cars found in this category</h3>
                <p>Try selecting a different filter or check back soon for new arrivals.</p>
            </div>
        `;
        return;
    }
    
    carArray.forEach(car => {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <div class="car-badge">${car.badge}</div>
            <div class="car-img">
                <img src="${car.image}" alt="${car.make} ${car.model}" 
                     onerror="this.src='https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070'">
            </div>
            <div class="car-details">
                <h3 class="car-title">${car.make} ${car.model}</h3>
                <div class="car-specs">
                    <span><i class="fas fa-calendar-alt"></i> ${car.year}</span>
                    <span><i class="fas fa-palette"></i> ${car.color}</span>
                    <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                </div>
                <div class="car-specs">
                    <span><i class="fas fa-cog"></i> ${car.transmission}</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.mileage}</span>
                </div>
                <div class="car-price">M${car.price.toLocaleString()}</div>
                <div class="car-actions">
                    <a href="https://wa.me/26658739222?text=Hi! I'm interested in the ${car.make} ${car.model} ${car.year} (M${car.price.toLocaleString()}) - ${car.color}" 
                       target="_blank" class="btn-whatsapp">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </a>
                    <button class="btn-details" data-car='${JSON.stringify(car)}'>
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        `;
        carsContainer.appendChild(card);
    });
    
    // Add event listeners to details buttons
    document.querySelectorAll('.btn-details').forEach(button => {
        button.addEventListener('click', function() {
            const carData = JSON.parse(this.getAttribute('data-car'));
            showCarDetailsModal(carData);
        });
    });
}

function filterCars(filter) {
    let filteredCars = cars;
    
    if (filter === 'VW') {
        filteredCars = cars.filter(car => car.make === 'VW');
    } else if (filter === 'Toyota') {
        filteredCars = cars.filter(car => car.make === 'Toyota');
    } else if (filter === 'BMW') {
        filteredCars = cars.filter(car => car.make === 'BMW');
    } else if (filter === 'Budget') {
        filteredCars = cars.filter(car => car.price <= 80000);
    }
    
    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });
    
    renderCars(filteredCars);
}

function initCarFilters() {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            filterCars(filter);
        });
    });
}

// Car Details Modal Function
function showCarDetailsModal(car) {
    // Create modal if it doesn't exist
    if (!document.querySelector('.car-modal')) {
        const modalHTML = `
            <div class="car-modal" style="display: none;">
                <div class="modal-overlay"></div>
                <div class="modal-content">
                    <button class="modal-close">&times;</button>
                    <div class="modal-body"></div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Add modal styles if not already present
        if (!document.querySelector('#modal-styles')) {
            const modalStyles = `
                <style id="modal-styles">
                    .car-modal {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        z-index: 2000;
                    }
                    .modal-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0, 0, 0, 0.7);
                        backdrop-filter: blur(5px);
                    }
                    .modal-content {
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        background: white;
                        width: 90%;
                        max-width: 800px;
                        max-height: 90vh;
                        overflow-y: auto;
                        border-radius: 12px;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                        animation: modalSlideIn 0.3s ease;
                    }
                    @keyframes modalSlideIn {
                        from { opacity: 0; transform: translate(-50%, -60%); }
                        to { opacity: 1; transform: translate(-50%, -50%); }
                    }
                    .modal-close {
                        position: absolute;
                        top: 15px;
                        right: 15px;
                        background: #ff5722;
                        color: white;
                        border: none;
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        font-size: 24px;
                        cursor: pointer;
                        z-index: 10;
                        transition: all 0.4s ease;
                    }
                    .modal-close:hover {
                        background: #e64a19;
                        transform: rotate(90deg);
                    }
                    .modal-body {
                        padding: 40px;
                    }
                    @media (max-width: 768px) {
                        .modal-content { width: 95%; max-height: 85vh; }
                        .modal-body { padding: 30px 20px; }
                    }
                </style>
            `;
            document.head.insertAdjacentHTML('beforeend', modalStyles);
        }
    }
    
    const modal = document.querySelector('.car-modal');
    const modalBody = modal.querySelector('.modal-body');
    const modalClose = modal.querySelector('.modal-close');
    const modalOverlay = modal.querySelector('.modal-overlay');
    
    // Populate modal with car details
    modalBody.innerHTML = `
        <div class="modal-car-details">
            <h3>${car.make} ${car.model}</h3>
            <span class="modal-category" style="display: inline-block; background: linear-gradient(135deg, #ff5722 0%, #ff8a65 100%); color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.9rem; font-weight: 600; margin-bottom: 20px;">${car.badge}</span>
            
            <div class="modal-specs" style="color: #6c757d; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #eee;">
                <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-bottom: 10px;">
                    <span><i class="fas fa-calendar-alt"></i> ${car.year}</span>
                    <span><i class="fas fa-palette"></i> ${car.color}</span>
                    <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                </div>
                <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                    <span><i class="fas fa-cog"></i> ${car.transmission}</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.mileage}</span>
                </div>
            </div>
            
            <div class="modal-price" style="font-size: 2.2rem; font-weight: 800; color: #ffc107; margin-bottom: 30px;">
                M${car.price.toLocaleString()}
            </div>
            
            <div class="modal-description">
                <h4 style="color: #0f1a3d; margin: 20px 0 10px; font-size: 1.2rem;">Vehicle Description</h4>
                <p style="color: #6c757d; line-height: 1.6; margin-bottom: 15px;">
                    This ${car.make} ${car.model} ${car.year} is in excellent condition with full service history. 
                    Available in ${car.color} color with ${car.transmission} transmission. 
                    Perfect for ${car.badge === 'Family' ? 'family use' : 'daily commuting'} with low mileage.
                </p>
                
                <h4 style="color: #0f1a3d; margin: 20px 0 10px; font-size: 1.2rem;">Key Features</h4>
                <ul style="list-style: none; padding-left: 0; margin-bottom: 20px;">
                    <li style="padding: 8px 0; padding-left: 25px; position: relative; color: #6c757d;">
                        <span style="position: absolute; left: 0; color: #28a745; font-weight: bold;">✓</span> Low Mileage (${car.mileage})
                    </li>
                    <li style="padding: 8px 0; padding-left: 25px; position: relative; color: #6c757d;">
                        <span style="position: absolute; left: 0; color: #28a745; font-weight: bold;">✓</span> Full Service History
                    </li>
                    <li style="padding: 8px 0; padding-left: 25px; position: relative; color: #6c757d;">
                        <span style="position: absolute; left: 0; color: #28a745; font-weight: bold;">✓</span> Excellent Mechanical Condition
                    </li>
                    <li style="padding: 8px 0; padding-left: 25px; position: relative; color: #6c757d;">
                        <span style="position: absolute; left: 0; color: #28a745; font-weight: bold;">✓</span> No Accident History
                    </li>
                    <li style="padding: 8px 0; padding-left: 25px; position: relative; color: #6c757d;">
                        <span style="position: absolute; left: 0; color: #28a745; font-weight: bold;">✓</span> Test Drive Available
                    </li>
                </ul>
                
                <h4 style="color: #0f1a3d; margin: 20px 0 10px; font-size: 1.2rem;">Contact Information</h4>
                <p style="color: #6c757d; line-height: 1.6; margin-bottom: 15px;">
                    Interested in this vehicle? Contact us now to schedule a test drive or request more information.
                </p>
            </div>
            
            <div class="modal-actions" style="display: flex; gap: 15px; margin-top: 30px; flex-wrap: wrap;">
                <a href="https://wa.me/26658739222?text=Hi! I'm interested in the ${car.make} ${car.model} ${car.year} (M${car.price.toLocaleString()}) - ${car.color}. Can you provide more details and schedule a test drive?" 
                   target="_blank" class="btn-whatsapp modal-btn" style="flex: 1; min-width: 200px; padding: 15px; background: #25D366; color: white; border: none; border-radius: 8px; font-weight: 600; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; transition: all 0.4s ease;">
                    <i class="fab fa-whatsapp"></i> Contact on WhatsApp
                </a>
                <button class="btn-call modal-btn" style="flex: 1; min-width: 200px; padding: 15px; background: #0f1a3d; color: white; border: none; border-radius: 8px; font-weight: 600; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; transition: all 0.4s ease;" onclick="window.location.href='tel:+26658739222'">
                    <i class="fas fa-phone"></i> Call Now
                </button>
            </div>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Close modal events
    modalClose.onclick = function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    modalOverlay.onclick = function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    // Close modal with ESC key
    document.addEventListener('keydown', function closeOnEsc(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.removeEventListener('keydown', closeOnEsc);
        }
    });
}

// Global function for car details (backward compatibility)
window.showCarDetails = function(make, model, year, price, color) {
    const car = {
        make: make,
        model: model,
        year: year,
        price: price,
        color: color,
        badge: "Good Value",
        fuel: "Petrol",
        transmission: "Automatic",
        mileage: "Low Mileage"
    };
    showCarDetailsModal(car);
};

// ============================
// VISUAL EFFECTS
// ============================
function initVisualEffects() {
    // Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #ff5722, #ffc107);
        z-index: 1001;
        width: 0%;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    // Back to Top Button
    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #ff5722 0%, #ff8a65 100%);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.4s ease;
        box-shadow: 0 4px 15px rgba(255, 87, 34, 0.3);
        font-size: 1.2rem;
    `;
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(backToTop);
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        // Progress bar
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
        
        // Back to top button
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
            backToTop.style.transform = 'translateY(0)';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
            backToTop.style.transform = 'translateY(20px)';
        }
        
        // Header effect
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });
    
    // Loading animation
    window.addEventListener('load', () => {
        const loading = document.createElement('div');
        loading.className = 'loading';
        loading.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0f1a3d 0%, #1a2b5c 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        `;
        loading.innerHTML = `
            <div class="loader" style="width: 50px; height: 50px; border: 3px solid rgba(255, 255, 255, 0.1); border-top: 3px solid #ff5722; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <style>
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        `;
        document.body.appendChild(loading);
        
        setTimeout(() => {
            loading.style.opacity = '0';
            setTimeout(() => {
                loading.remove();
            }, 500);
        }, 1000);
    });
    
    // Hover glow effects
    document.querySelectorAll('.cta-button, .btn-whatsapp, .btn-details').forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.classList.add('glow-on-hover');
        });
        
        button.addEventListener('mouseleave', () => {
            button.classList.remove('glow-on-hover');
        });
    });
}

// ============================
// ANIMATED COUNTERS
// ============================
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function initCounterAnimations() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && !statNumber.classList.contains('animated')) {
                    const finalValue = parseInt(statNumber.textContent);
                    animateCounter(statNumber, 0, finalValue, 2000);
                    statNumber.classList.add('animated');
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stat-item').forEach(stat => {
        observer.observe(stat);
    });
}

// ============================
// TOUCH DEVICE OPTIMIZATIONS
// ============================
function initTouchOptimizations() {
    const isTouchDevice = () => {
        return 'ontouchstart' in window || 
               navigator.maxTouchPoints > 0 || 
               navigator.msMaxTouchPoints > 0;
    };
    
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
        
        // Touch feedback for cards
        document.querySelectorAll('.service-card, .car-card').forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transition = 'transform 0.2s ease';
                this.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
            
            card.addEventListener('touchcancel', function() {
                this.style.transform = 'scale(1)';
            });
        });
        
        // Prevent zoom on double-tap
        document.querySelectorAll('.cta-button, .btn-whatsapp, .btn-details').forEach(button => {
            button.addEventListener('touchstart', function(e) {
                if (e.touches.length > 1) {
                    e.preventDefault();
                }
            }, { passive: false });
        });
    }
}

// ============================
// FORM VALIDATION (if forms exist)
// ============================
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        let isValid = true;
        
        // Clear previous errors
        document.querySelectorAll('.error').forEach(el => el.remove());
        
        // Validate name
        if (!name.value.trim()) {
            showError(name, 'Name is required');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            showError(email, 'Valid email is required');
            isValid = false;
        }
        
        // Validate message
        if (!message.value.trim()) {
            showError(message, 'Message is required');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                alert('Thank you! Your message has been sent successfully.');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        }
    });
    
    function showError(input, message) {
        const error = document.createElement('div');
        error.className = 'error';
        error.style.cssText = 'color: #d32f2f; font-size: 0.85rem; margin-top: 5px;';
        error.textContent = message;
        input.parentNode.appendChild(error);
        input.style.borderColor = '#d32f2f';
    }
    
    // Clear error on input
    document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(input => {
        input.addEventListener('input', function() {
            this.style.borderColor = '';
            const error = this.parentNode.querySelector('.error');
            if (error) error.remove();
        });
    });
}

// ============================
// THEME TOGGLE (Optional)
// ============================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const icon = this.querySelector('i');
        
        if (document.body.classList.contains('dark-theme')) {
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// ============================
// STICKY HEADER FUNCTIONALITY
// ============================
function initStickyHeader() {
    const header = document.querySelector('header');
    if (!header) return;
    
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scroll Down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll Up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        lastScroll = currentScroll;
    });
}

// ============================
// LAZY LOADING IMAGES
// ============================
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ============================
// MAIN INITIALIZATION
// ============================
function init() {
    // Initialize all modules
    initMobileNavigation();
    initSmoothScrolling();
    initCarFilters();
    initVisualEffects();
    initCounterAnimations();
    initTouchOptimizations();
    initFormValidation();
    initThemeToggle();
    initStickyHeader();
    initLazyLoading();
    
    // Initial car render (if cars array exists)
    if (typeof cars !== 'undefined') {
        renderCars(cars);
    }
    
    // Log initialization
    console.log('🚗 Cars House Website Initialized Successfully!');
}

// ============================
// GLOBAL ERROR HANDLING
// ============================
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.message, e.filename, e.lineno);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
});

// ============================
// START APPLICATION
// ============================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}