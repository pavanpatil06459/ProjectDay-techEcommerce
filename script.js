 // Product hover effects
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const angleX = (y - centerY) / 20;
                const angleY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
                card.querySelector('.product-image-container').style.transform = `translateZ(30px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
                card.querySelector('.product-image-container').style.transform = 'translateZ(0)';
            });
        });

        // Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Cart button animation
        const cartBtn = document.querySelector('.cart-btn');
        if (cartBtn) {
            cartBtn.addEventListener('click', () => {
                cartBtn.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    cartBtn.style.transform = 'scale(1)';
                }, 300);
            });
        }

        // Newsletter form submission
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = newsletterForm.querySelector('input');
                input.value = '';
                input.placeholder = 'Thank you for subscribing!';
                setTimeout(() => {
                    input.placeholder = 'Enter your email';
                }, 3000);
            });
        }

        // Hero text animation
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroBtn = document.querySelector('.hero-btn');

        // This is just for demonstration - the CSS animations are already handling this
        setTimeout(() => {
            if (heroTitle) heroTitle.style.opacity = '1';
            if (heroSubtitle) heroSubtitle.style.opacity = '1';
            if (heroBtn) heroBtn.style.opacity = '1';
        }, 500);
