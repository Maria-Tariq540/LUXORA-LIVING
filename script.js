/**
 * LUXORA LIVING - MASTER VANILLA JAVASCRIPT ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Sticky Navbar Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Cart & Wishlist State Management ---
    let cart = JSON.parse(localStorage.getItem('luxora_cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('luxora_wishlist')) || [];

    const updateBadges = () => {
        const cartCount = document.getElementById('cartCount');
        const wishlistCount = document.getElementById('wishlistCount');
        
        if (cartCount) {
            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            cartCount.innerText = totalItems;
        }
        if (wishlistCount) {
            wishlistCount.innerText = wishlist.length;
        }
    };

    const showToast = (message) => {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'luxora-toast';
        toast.innerText = message;
        container.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    };

    // Add to Cart Listeners
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.dataset.id;
            const name = btn.dataset.name;
            const price = parseFloat(btn.dataset.price);

            const existing = cart.find(item => item.id === id);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ id, name, price, qty: 1 });
            }

            localStorage.setItem('luxora_cart', JSON.stringify(cart));
            updateBadges();
            showToast(`${name} added to your private collection.`);
        });
    });

    // Wishlist Toggle Listeners
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const index = wishlist.indexOf(id);

            if (index > -1) {
                wishlist.splice(index, 1);
                btn.classList.remove('active');
                showToast('Item removed from wishlist.');
            } else {
                wishlist.push(id);
                btn.classList.add('active');
                showToast('Item saved to your wishlist.');
            }

            localStorage.setItem('luxora_wishlist', JSON.stringify(wishlist));
            updateBadges();
        });
    });

    updateBadges();

    // --- 3. Interactive Catalog Filter Engine ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            productItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- 4. Scroll Reveal Animations ---
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal-element').forEach(el => revealObserver.observe(el));

    // --- 5. Statistics Counter Acceleration ---
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'), 10);
                let startVal = 0;
                const duration = 2000;
                const startTime = performance.now();

                const updateCount = (currentTime) => {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeProgress = progress * (2 - progress);
                    
                    target.innerText = Math.floor(easeProgress * endVal);

                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        target.innerText = endVal;
                    }
                };

                requestAnimationFrame(updateCount);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter-num').forEach(num => counterObserver.observe(num));

    // --- 6. Hardware-Accelerated Dynamic Mouse Glow Tracker ---
    const glowEl = document.getElementById('mouseGlow');
    if (glowEl) {
        let mouseX = 0, mouseY = 0;
        let currentX = 0, currentY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const renderGlow = () => {
            currentX += (mouseX - currentX) * 0.1;
            currentY += (mouseY - currentY) * 0.1;
            glowEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0px) translate(-50%, -50%)`;
            requestAnimationFrame(renderGlow);
        };
        requestAnimationFrame(renderGlow);
    }

    // --- 7. Contact Advisory Form Handling ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thank you. Your inquiry has been transmitted to our private client team.');
            contactForm.reset();
        });
    }
});