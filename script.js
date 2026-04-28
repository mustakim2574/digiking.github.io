// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Portfolio Filter
document.addEventListener('DOMContentLoaded', function() {
    // Portfolio filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Skills animation
    const skillProgress = document.querySelectorAll('.skill-progress');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.getAttribute('data-width');
                progress.style.width = width;
            }
        });
    }, observerOptions);

    skillProgress.forEach(progress => {
        observer.observe(progress);
    });

    // Star rating system
    const stars = document.querySelectorAll('#starRating i');
    const selectedRating = document.getElementById('selectedRating');
    let currentRating = 0;

    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = star.getAttribute('data-rating');
            selectedRating.textContent = currentRating;
            
            stars.forEach((s, index) => {
                if (index < currentRating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });

        star.addEventListener('mouseover', () => {
            const rating = star.getAttribute('data-rating');
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });

    document.getElementById('starRating').addEventListener('mouseleave', () => {
        stars.forEach((s, index) => {
            if (index < currentRating) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
        selectedRating.textContent = currentRating;
    });

    // Review form submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('reviewerName').value;
            const text = document.getElementById('reviewText').value;
            const rating = currentRating;

            // Add review to list (local storage simulation)
            addReview(name, text, rating);
            
            // Reset form
            reviewForm.reset();
            currentRating = 0;
            selectedRating.textContent = '0';
            stars.forEach(s => s.classList.remove('active'));
            
            alert('Thank you for your review! 🎉');
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your message has been sent to mustakimjamadar8010@gmail.com 📧');
            contactForm.reset();
        });
    }

    function addReview(name, text, rating) {
        const reviewsList = document.getElementById('reviewsList');
        const starsHtml = '★'.repeat(rating) + '☆'.repeat(5 - rating);
        
        const reviewHtml = `
            <div class="review-item">
                <div class="review-header">
                    <div class="reviewer-info">
                        <h4>${name}</h4>
                        <span>Kolhapur Client</span>
                    </div>
                    <div class="review-rating">${starsHtml}</div>
                </div>
                <p>"${text}"</p>
                <span class="review-date">Just now</span>
            </div>
        `;
        
        reviewsList.insertAdjacentHTML('afterbegin', reviewHtml);
    }
});

// Smooth scrolling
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