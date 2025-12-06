// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initTypewriter();
    initProductCarousel();
    initPriceCalculator();
    initScrollAnimations();
    initWaterEffect();
    initMobileMenu();
});

// Text splitting animation
function initAnimations() {
    // Split text for character animations
    Splitting();
    
    // Animate hero title
    anime({
        targets: '[data-splitting] .char',
        translateY: [100, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 1400,
        delay: anime.stagger(30)
    });
}

// Typewriter effect
function initTypewriter() {
    const typed = new Typed('#typed-text', {
        strings: [
            'Air Mineral Premium dari Sumber Alam',
            'Hidrasi Optimal untuk Kehidupan Sehat',
            'Kualitas Terbaik untuk Keluarga Anda'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Product carousel
function initProductCarousel() {
    const splide = new Splide('#product-carousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '2rem',
        autoplay: true,
        interval: 4000,
        pauseOnHover: true,
        breakpoints: {
            1024: {
                perPage: 2,
            },
            640: {
                perPage: 1,
            }
        }
    });
    
    splide.mount();
}

// Price calculator
function initPriceCalculator() {
    const productSelect = document.getElementById('product-size');
    const quantityInput = document.getElementById('quantity');
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const totalEl = document.getElementById('total');
    
    const prices = {
        '220': 1200,
        '330': 1500,
        'gallon': 35000
    };
    
    function calculatePrice() {
        const selectedSize = productSelect.value;
        const quantity = parseInt(quantityInput.value) || 0;
        const unitPrice = prices[selectedSize];
        
        const subtotal = unitPrice * quantity;
        const discount = subtotal * 0.1; // 10% discount
        const total = subtotal - discount;
        
        subtotalEl.textContent = `Rp ${subtotal.toLocaleString()}`;
        discountEl.textContent = `- Rp ${discount.toLocaleString()}`;
        totalEl.textContent = `Rp ${total.toLocaleString()}`;
        
        updateChart(quantity, subtotal, discount, total);
    }
    
    function updateChart(quantity, subtotal, discount, total) {
        const chartDom = document.getElementById('price-chart');
        const myChart = echarts.init(chartDom);
        
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b}: Rp {c} ({d}%)'
            },
            legend: {
                orient: 'vertical',
                left: 'left',
                textStyle: {
                    fontSize: 12
                }
            },
            series: [
                {
                    name: 'Harga',
                    type: 'pie',
                    radius: ['40%', '70%'],
                    avoidLabelOverlap: false,
                    label: {
                        show: false,
                        position: 'center'
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: '16',
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: [
                        {value: total, name: 'Total Bayar', itemStyle: {color: '#1e3a8a'}},
                        {value: discount, name: 'Diskon', itemStyle: {color: '#10b981'}}
                    ]
                }
            ]
        };
        
        myChart.setOption(option);
    }
    
    productSelect.addEventListener('change', calculatePrice);
    quantityInput.addEventListener('input', calculatePrice);
    
    // Initial calculation
    calculatePrice();
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Water effect with p5.js
function initWaterEffect() {
    let particles = [];
    let canvas;
    
    function setup() {
        canvas = createCanvas(windowWidth, windowHeight);
        canvas.id('p5-canvas');
        canvas.parent('water-canvas');
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            particles.push(new WaterParticle());
        }
    }
    
    function draw() {
        clear();
        
        // Update and display particles
        for (let particle of particles) {
            particle.update();
            particle.display();
        }
    }
    
    function windowResized() {
        resizeCanvas(windowWidth, windowHeight);
    }
    
    // Water particle class
    class WaterParticle {
        constructor() {
            this.x = random(width);
            this.y = random(height);
            this.size = random(2, 8);
            this.speedX = random(-0.5, 0.5);
            this.speedY = random(-0.3, 0.3);
            this.opacity = random(0.1, 0.3);
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Wrap around edges
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
            
            // Gentle floating motion
            this.y += sin(frameCount * 0.01 + this.x * 0.01) * 0.2;
        }
        
        display() {
            fill(30, 58, 138, this.opacity * 255);
            noStroke();
            ellipse(this.x, this.y, this.size);
        }
    }
    
    // Make functions global for p5.js
    window.setup = setup;
    window.draw = draw;
    window.windowResized = windowResized;
}

// Mobile menu
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Toggle mobile menu (you can expand this functionality)
            console.log('Mobile menu clicked');
        });
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add click handlers for buttons
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-primary')) {
        e.preventDefault();
        
        // Show coming soon notification
        showNotification('Fitur segera hadir! Terima kasih atas minat Anda.');
    }
});

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-6 bg-blue-600 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Slide out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add hover effects to product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        anime({
            targets: this,
            scale: 1.02,
            duration: 300,
            easing: 'easeOutQuad'
        });
    });
    
    card.addEventListener('mouseleave', function() {
        anime({
            targets: this,
            scale: 1,
            duration: 300,
            easing: 'easeOutQuad'
        });
    });
});

// Parallax effect for hero image
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.floating-animation');
    
    if (heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate elements on load
    anime({
        targets: '.fade-in',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 1000,
        delay: anime.stagger(200),
        easing: 'easeOutQuad'
    });
});